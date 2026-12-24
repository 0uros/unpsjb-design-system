import assert from 'node:assert/strict';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { revisar } from '../valores.mjs';

const raiz = resolve(fileURLToPath(import.meta.url), '../../../..');
const excepciones = JSON.parse(readFileSync(join(raiz, 'herramientas/chequeos/excepciones.json'), 'utf8')).valores;
const HOJA = 'sistema/unpsjb.css';
const lineas = readFileSync(join(raiz, HOJA), 'utf8').split('\n').length;

// Copia sistema/ a una carpeta temporal y le agrega CSS al final de unpsjb.css.
async function con(css, lista = excepciones, otras = {}) {
  const copia = mkdtempSync(join(tmpdir(), 'valores-'));
  try {
    cpSync(join(raiz, 'sistema'), join(copia, 'sistema'), { recursive: true, filter: f => !/assets|fonts/.test(f) });
    appendFileSync(join(copia, HOJA), css);
    for (const [archivo, texto] of Object.entries(otras)) {
      mkdirSync(join(copia, archivo, '..'), { recursive: true });
      writeFileSync(join(copia, archivo), texto);
    }
    return await revisar({ raiz: copia, excepciones: lista });
  } finally {
    rmSync(copia, { recursive: true, force: true });
  }
}

// Espera un solo error, en la línea pedida (contada dentro de lo agregado).
async function falla(css, linea, que) {
  const { errores } = await con(css);
  assert.equal(errores.length, 1, errores.join('\n') || `no saltó: ${css}`);
  assert.ok(errores[0].startsWith(`${HOJA}:${lineas + linea - 1} `), errores[0]);
  assert.match(errores[0], que);
}
const sana = async css => assert.deepEqual((await con(css)).errores, []);

test('el repo tal como está pasa', () => sana(''));

test('hex suelto', async () => {
  await falla('.x { color: #fff; }', 1, /color suelto #fff/);
  await falla('.x { color: var(--nada, #abcdef); }', 1, /#abcdef/);
});

test('hex en varias líneas, en at-rules y con anidamiento', async () => {
  await falla('.x {\n  background: linear-gradient(\n    to right,\n    #123456 0, red);\n}', 4, /#123456/);
  await falla('@supports (gap: 1px) {\n  @media screen, print {\n    .x { color: #000; }\n  }\n}', 3, /#000/);
  await falla('.x {\n  & .y { border-color: #00000080 }\n}', 2, /#00000080/);
});

test('z-index suelto', async () => {
  for (const v of ['5', '-1', 'calc(var(--capa-menu) + 1)', 'var(--capa-menu, 3)']) await falla(`.x { z-index: ${v}; }`, 1, /z-index/);
  await sana('.x { z-index: auto; } .y { z-index: var(--capa-menu) !important; }');
});

test('letra de menos de 13px', async () => {
  await falla('.x { font-size: 12px; }', 1, /12px/);
  await falla('.x { font: 700 12px/1.4 var(--fuente-texto); }', 1, /12px/);
  await falla('.x { font-size: 0.75rem; }', 1, /12px/);
  await falla('.x { font-size: 9pt; }', 1, /12px/);
  await falla('.x { font-size: clamp(11px, 2vw, 20px); }', 1, /no se puede saber/);
  await falla('.x { font-size: min(12px, 2vw); }', 1, /12px/);
  await falla('.x { font-size: calc(10 * var(--u)); }', 1, /10px/);
  await falla('.x { font-size: 0.9em; }', 1, /no se puede saber/);
  await falla('.x { font-size: 80%; }', 1, /no se puede saber/);
  await falla(':root { --texto-mini: 400 0.75rem/1.4 var(--fuente-texto); }\n.x { font: var(--texto-mini); }', 1, /12px/);
  await falla(':root { --chico: 12px; }\n.x { font-size: var(--chico); }', 2, /12px/);
});

test('letra que llega a 13px', () => sana(
  '.x { font-size: 13px; } .y { font-size: max(13px, 1vw); } .z { font-size: calc(1rem + 1vw); } .w { font: inherit; } .v { font-size: 1.2em; }'));

test('impresión, comentarios y cadenas no saltan', () => sana(`
/* .x { color: #fff; z-index: 9; font-size: 8px; } */
@media print { .x { color: #fff; z-index: 9; font-size: 8px; } @supports (gap: 1px) { .y { color: #000 } } }
.z { @media only print { color: #000; } }
@page otra { @bottom-right { color: #333; font: 9px/1 serif; } }
.w::after { content: "/* #fff; { z-index: 9 }"; background: url(#abc); }
.v { --color-mio: #fff; }
`));

test('una excepción tapa su error y queda anotada como usada', async () => {
  const clave = `${HOJA} | .x | z-index`;
  const r = await con('.x { z-index: 9; }', [...excepciones, { clave, tipo: 'exclusión', motivo: 'prueba' }]);
  assert.deepEqual(r.errores, []);
  assert.ok(r.usadas.includes(clave));
});

// Espera que entre los errores estén estos.
async function salta(css, ...esperados) {
  const { errores } = await con(css);
  for (const que of esperados) assert.ok(errores.some(e => que.test(e)), `falta ${que} en: ${css}\n${errores.join('\n')}`);
}

test('hoja sin cerrar', async () => {
  await salta('@media screen{.x{font-size:8px', /8px/, /sin cerrar.*bloque/);
  await salta('.x{color:#fff;font-size:8px', /#fff/, /8px/, /sin cerrar.*bloque/);
  await salta('.x{width:calc(1px', /sin cerrar.*paréntesis/);
  await salta('.x::after{content:"a', /sin cerrar.*comilla/);
  await salta('/* sin fin', /sin cerrar.*comentario/);
  await salta('}', /llave de más/);
});

test('resta escondida en un factor negativo', () =>
  falla('.x { font-size: calc(20px + -1 * 5vw); }', 1, /no se puede saber/));

test('muchas definiciones de una variable: ninguna se recorta', async () => {
  const defs = n => Array.from({ length: n }, (_, i) => `.d${i} { --muchas: ${20 + i}px; }`).join(' ');
  await falla(`${defs(12)} .z { --muchas: 8px; }\n.x { font-size: var(--muchas); }`, 2, /8px/);
  await falla(`${defs(300)}\n.x { font-size: var(--muchas); }`, 2, /demasiadas/);
});

test('capas inventadas o redefinidas', async () => {
  await falla('.x { --capa-menu: 9999; z-index: var(--capa-menu); }', 1, /--capa-menu se define fuera/);
  await salta(':root { --capa-mia: 9999; }\n@media screen { :root { --capa-fija: 1; } }\n.x { z-index: var(--capa-nada); }', /no existe: --capa-nada/, /--capa-fija se define fuera/);
  await salta('.y { --capa-mia: 9999; z-index: var(--capa-mia); }', /no existe: --capa-mia/);
});

test('hex en una variable que no es de color o en un url(data:)', async () => {
  await falla('.x { --espacio-raro: #fff; }', 1, /#fff/);
  await falla('.x { background: url("data:image/svg+xml,<svg fill=\'%23fff\'/>"); }', 1, /%23fff/);
  await falla('.x { background: url(data:image/svg+xml,<svg fill="#abc"/>); }', 1, /#abc/);
  await sana('.x { --color-mio: #fff; background: url("a.svg#abc"); }');
});

test('--u no se redefine fuera de la cartelera', () => falla('.x { --u: 0.1px; }', 1, /--u se redefine/));

test('hojas en subcarpetas y con extensión .CSS', async () => {
  const { errores } = await con('', excepciones, { 'sistema/extra/a.css': '.x{color:#fff}', 'sistema/B.CSS': '.x{z-index:9}' });
  assert.equal(errores.length, 2, errores.join('\n'));
  assert.ok(errores.some(e => e.startsWith('sistema/extra/a.css:1 ')) && errores.some(e => e.startsWith('sistema/B.CSS:1 ')));
});
