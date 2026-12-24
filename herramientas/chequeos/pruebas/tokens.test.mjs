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
    /unpsjb\.css:\d+: --color-tinta-2 vale #4a5d75 en/);
});

test('un token distinto en oscuro, en los dos bloques', async t => {
  hay(await correr(t, { [CSS]: [/(--color-cat-2: )#22d3ee/g, '$1#22d3ef'] }), /--color-cat-2 vale #22d3ef/);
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
    /tiene que ser papel-tinta-2 \(#333d49\)/);
});

test('un color sin variable y una variable con un color que no está en el encabezado', async t => {
  const r = await correr(t, {
    'DESIGN.md': ['  seleccion: "#1f4a7a"', '  seleccion: "#1f4a7a"\n  inventado: "#123456"'],
    [CSS]: ['--color-acento: #ff9900;', '--color-acento: #ff9900;\n  --color-suelto: #654321;'],
  });
  hay(r, /inventado .* no corresponde a ninguna variable/);
  hay(r, /--color-suelto no está prevista/);
});

const agregar = (css, texto) => ({ [css]: [/$/, `\n${texto}\n`] });

test('A: una variable no acepta otro color del encabezado, en claro ni en oscuro', async t => {
  hay(await correr(t, { [CSS]: ['--color-info: #004992;', '--color-info: #122234;'] }), /--color-info vale #122234 en ":root"/);
  hay(await correr(t, { [CSS]: [/(--color-toast-error: )#be123c/g, '$1#047857'] }), /--color-toast-error vale #047857/);
});

test('A: una variable fuera de la tabla', async t => {
  hay(await correr(t, { [CSS]: ['--color-acento: #ff9900;', '--color-acento: #ff9900;\n  --color-nueva: #004992;'] }),
    /--color-nueva no está prevista/);
});

test('B: la franja oscura y la impresión', async t => {
  hay(await correr(t, { [CSS]: [/(\.pie--oscuro \{\s+color-scheme: dark;\s+--color-fondo: )#0b1826/, '$1#122234'] }),
    /--color-fondo vale #122234 en "\.franja--oscura, \.pie--oscuro"/);
  hay(await correr(t, { [CSS]: [/(:root:root:root \{[^}]*--color-tinta: )#000000/, '$1#0f2438'] }),
    /--color-tinta vale #0f2438 en ":root:root:root"/);
});

test('B: una variable redefinida donde no está prevista', async t => {
  for (const [css, regla] of [
    [CSS, ':root[data-tema="claro"] { --color-info: #004992; }'],
    [CSS, '@media screen { :root { --color-info: #004992; } }'],
    [CSS, 'html { --color-info: #004992; }'],
    ['sistema/unpsjb-agenda.css', ':root { --color-info: #004992; }'],
  ]) hay(await correr(t, agregar(css, regla)), /--color-info no está prevista/);
  hay(await correr(t, agregar(CSS, ':root { --color-info: #122234; }')), /--color-info vale #122234/);
});

test('B: los colores del video', async t => {
  hay(await correr(t, { 'sistema/unpsjb-video.css': ['rgb(0 0 0 / 0.75)', 'rgb(0 0 0 / 0.5)'] }), /--color-video-barra vale/);
});

test('C: una línea del encabezado que no se puede leer, una repetida y una borrada', async t => {
  const con = linea => ({ 'DESIGN.md': ['  seleccion: "#1f4a7a"', `  seleccion: "#1f4a7a"\n${linea}`] });
  hay(await correr(t, con("  otra: '#123456'")), /no se puede leer el color "otra/);
  hay(await correr(t, con('  otra: "rebeccapurple"')), /no se puede leer el color "otra/);
  hay(await correr(t, con('  seleccion: "#1f4a7a"')), /la clave seleccion está repetida/);
  hay(await correr(t, { 'DESIGN.md': ['  seleccion: "#1f4a7a"\n', ''] }), /falta el color "seleccion"/);
});
