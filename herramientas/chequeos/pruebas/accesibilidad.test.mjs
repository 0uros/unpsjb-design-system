import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { revisar } from '../accesibilidad.mjs';

const pagina = cuerpo => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Prueba</title><link rel="icon" href="data:,"><style>button, summary, input { min-width: 48px; min-height: 32px; margin: 8px }</style></head>
<body style="background:#fff;color:#000;color-scheme:light"><main><h1>Prueba</h1>${cuerpo}</main></body></html>`;

async function correr(cuerpo, excepciones) {
  const raiz = mkdtempSync(join(tmpdir(), 'a11y-'));
  try {
    mkdirSync(join(raiz, 'muestras'));
    writeFileSync(join(raiz, 'muestras', 'x.html'), pagina(cuerpo));
    return await revisar({ raiz, excepciones });
  } finally {
    rmSync(raiz, { recursive: true, force: true });
  }
}
const hay = (r, ...partes) => assert.ok(r.errores.some(e => partes.every(p => e.includes(p))), `no apareció ${partes.join(' + ')} en:\n${r.errores.join('\n')}`);
const SIN_NOMBRE = '<button type="button" id="mudo"></button>';

test('sano: sin errores, y abre los estados', async () => {
  const r = await correr(`<details><summary>Más</summary><p>Texto</p></details>
    <button type="button" id="abrir">Abrir</button><dialog id="d" aria-label="Aviso"><p>Hola</p><button>Cerrar</button></dialog>
    <script>abrir.onclick = () => d.showModal();</script>`);
  assert.deepEqual(r.errores, []);
  assert.match(r.resumen, /x\.html 2/);
});

test('botón sin nombre al cargar', async () => {
  const r = await correr(SIN_NOMBRE);
  hay(r, 'button-name', '#mudo', 'al cargar', 'claro 390px');
});

test('falla que solo se ve dentro de un acordeón o de un modal', async () => {
  const r = await correr(`<details><summary>Más</summary>${SIN_NOMBRE}</details>
    <button type="button" id="abrir">Abrir</button><dialog id="d" aria-label="Aviso"><input id="suelto"><button>Cerrar</button></dialog>
    <script>abrir.onclick = () => d.showModal();</script>`);
  hay(r, 'button-name', '#mudo', 'con 1 details abierto');
  hay(r, 'label', '#suelto', 'botón "Abrir" abierto');
  assert.ok(!r.errores.some(e => e.includes('al cargar')), r.errores.join('\n'));
});

test('diálogo que nada abre, y página que no abre ningún estado', async () => {
  const r = await correr('<dialog id="perdido" aria-label="Aviso"><p>Hola</p></dialog>');
  hay(r, 'no se abrió ningún estado');
  hay(r, 'perdido', 'no se abrió nunca');
});

test('error de JavaScript y página en blanco', async () => {
  hay(await correr('<script>noExiste();</script>'), 'error de JavaScript', 'noExiste');
  hay(await correr('<script>document.body.innerHTML = "";</script>'), 'en blanco');
});

test('una excepción tapa solo su falla y queda como usada', async () => {
  const clave = 'button-name|x.html|#mudo';
  const r = await correr(SIN_NOMBRE, [{ clave, tipo: 'exclusión', motivo: 'prueba' }]);
  assert.deepEqual(r.errores, []);
  assert.deepEqual(r.usadas, [clave]);
});
