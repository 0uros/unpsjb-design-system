import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisar } from '../tokens.mjs';
import { copiaRota, excepciones } from './copia.mjs';

const correr = (t, cambios) => revisar({ raiz: copiaRota(t, cambios), excepciones: excepciones('tokens') });
const hay = (r, patron) => assert.ok(r.errores.some(e => patron.test(e)), r.errores.join('\n') || 'sin errores');
const CSS = 'sistema/unpsjb.css';

test('el repo tal cual no tiene errores', async t => {
  assert.deepEqual((await correr(t)).errores, []);
});

test('un token distinto en claro', async t => {
  hay(await correr(t, { [CSS]: ['--color-tinta-2: #4a5d74;', '--color-tinta-2: #4a5d75;'] }),
    /unpsjb\.css:\d+: --color-tinta-2 en claro vale #4a5d75/);
});

test('un token distinto en oscuro, en los dos bloques', async t => {
  hay(await correr(t, { [CSS]: [/(--color-cat-2: )#22d3ee/g, '$1#22d3ef'] }), /--color-cat-2 en oscuro vale #22d3ef/);
});

test('los bloques oscuros distintos entre sí', async t => {
  // Solo el primero: el bloque "según el sistema".
  hay(await correr(t, { [CSS]: ['--color-linea: #2a4058;', '--color-linea: #2a4059;'] }),
    /bloques oscuros de ":root" difieren en --color-linea/);
});

test('un bloque oscuro suelto en un módulo', async t => {
  hay(await correr(t, { 'sistema/unpsjb-planos.css': [':root[data-tema="oscuro"] .plano {', ':root[data-tema="oscuro"] .otra {'] }),
    /unpsjb-planos\.css:\d+: los bloques oscuros/);
});

test('un color del papel distinto en la hoja', async t => {
  hay(await correr(t, { 'sistema/unpsjb-documentos.css': ['--color-tinta-2: #333d49;', '--color-tinta-2: #333d4a;'] }),
    /dice papel-tinta-2: #333d49/);
});

test('un color sin variable y una variable con un color que no está en el encabezado', async t => {
  const r = await correr(t, {
    'DESIGN.md': ['  seleccion: "#1f4a7a"', '  seleccion: "#1f4a7a"\n  inventado: "#123456"'],
    [CSS]: ['--color-acento: #ff9900;', '--color-acento: #ff9900;\n  --color-suelto: #654321;'],
  });
  hay(r, /inventado .* no tiene variable --color-inventado/);
  hay(r, /--color-suelto en claro vale #654321/);
});
