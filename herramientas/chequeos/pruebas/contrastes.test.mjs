import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisar } from '../contrastes.mjs';
import { leerColor, contraste } from '../color.mjs';
import { copiaRota, excepciones } from './copia.mjs';

const correr = async (t, cambios, extra = []) =>
  revisar({ raiz: copiaRota(t, cambios), excepciones: [...excepciones('contrastes'), ...extra] });
const hay = (r, patron) => assert.ok(r.errores.some(e => patron.test(e)), r.errores.join('\n') || 'sin errores');

test('el repo tal cual no tiene errores', async t => {
  const r = await correr(t);
  assert.deepEqual(r.errores, []);
});

test('una cifra falsa', async t => {
  hay(await correr(t, { 'DESIGN.md': ['| 14.6:1 sobre `fondo`', '| 15.9:1 sobre `fondo`'] }),
    /^DESIGN\.md:\d+: escrito 15\.9:1, medido 14\.\d\d:1 \(tinta \/ fondo\)/);
});

test('"o más" es una garantía: no se redondea hacia arriba', async t => {
  // El peor caso mide 4.96: "5,0:1 o más" es falso aunque 4.96 redondee a 5,0.
  hay(await correr(t, { 'DESIGN.md': ['4,9:1 o más', '5,0:1 o más'] }), /escrito 5,0:1 o más, medido 4\.96:1/);
});

test('una cifra nueva sin asociar, aunque repita una que ya está', async t => {
  hay(await correr(t, { 'diseno/14-gobernanza.md': [/$/, '\nOtra vez 14.6:1.\n'] }),
    /14-gobernanza\.md:\d+: cifra 14\.6:1 sin asociar/);
});

test('una frase repetida no se acepta en silencio', async t => {
  hay(await correr(t, { 'DESIGN.md': [/$/, '\n| Texto principal. | 14.6:1 sobre `fondo` |\n'] }), /aparece 2/);
});

test('una entrada que ya no encuentra su cifra', async t => {
  hay(await correr(t, { 'DESIGN.md': ['| 14.6:1 sobre `fondo` |', '| — |'] }), /aparece 0/);
});

test('un par que no llega al mínimo, con la cifra bien escrita', async t => {
  const v = contraste(leerColor('#a9b6c6'), leerColor('#ffffff')).toFixed(1);
  const cambios = { 'DESIGN.md': [
    ['  linea-control: "#7b8ca1"', '  linea-control: "#a9b6c6"'],
    ['| 3.4:1 sobre `panel` |', `| ${v}:1 sobre \`panel\` |`],
  ] };
  const patron = /linea-control \/ panel da [\d.]+:1 y el mínimo es 3:1/;
  hay(await correr(t, cambios), patron);
  // Con la decisión anotada deja de fallar ese par.
  const r = await correr(t, cambios, [{ clave: 'linea-control / panel', tipo: 'decisión de Agustín', motivo: 'prueba' }]);
  assert.ok(r.usadas.includes('linea-control / panel'));
  assert.ok(!r.errores.some(e => patron.test(e)));
});

test('el mínimo se compara sin redondear', async t => {
  // #777777 sobre blanco da 4.48: "4.5" sería la cifra redondeada, pero no alcanza.
  const r = await correr(t, { 'DESIGN.md': [
    ['  tinta: "#0f2438"', '  tinta: "#777777"'],
    ['| 14.6:1 sobre `fondo`', '| 4.1:1 sobre `fondo`'],
    ['13.5:1 (`tinta` sobre `tinte`)', '4.5:1 (`tinta` sobre `tinte`)'],
  ] });
  hay(r, /tinta \/ tinte da [34]\.\d\d:1 y el mínimo es 4\.5:1/);
});

const nuevo = texto => ({ 'diseno/14-gobernanza.md': [/$/, `\n${texto}\n`] });

test('D: una cifra escrita de otra forma', async t => {
  for (const f of ['2.0 : 1', '2,0∶1', '**2.0**:1', '`2.0`:1', 'de 2.0 a 1'])
    hay(await correr(t, nuevo(`Da ${f} sobre blanco.`)), /14-gobernanza\.md:\d+: cifra escrita como/);
  hay(await correr(t, nuevo('Da sí,2.0:1 sobre blanco.')), /cifra 2\.0:1 sin asociar/);
});

test('E: cambiar un valor excluido', async t => {
  const r = await correr(t, { 'DESIGN.md': ['incluidos los bordes de los controles (3:1)', 'incluidos los bordes de los controles (2:1)'] });
  hay(r, /cifra 2:1 sin asociar/);
  assert.ok(!r.usadas.some(c => c.includes('incluidos los bordes')));
  // Ni cambiando a la vez la exclusión: un umbral es 3 o 4.5.
  hay(await correr(t, { 'DESIGN.md': ['controles (3:1) y no', 'controles (2:1) y no'] },
    [{ clave: 'DESIGN.md: controles (2:1) y no', tipo: 'exclusión', motivo: 'Es el umbral de WCAG.' }]), /que es 3:1 o 4\.5:1/);
  hay(await correr(t, { 'DESIGN.md': ['Proporción 2,11:1', 'Proporción 2,2:1'] }), /cifra 2,2:1 sin asociar/);
});

test('F: redondear no cruza un umbral', async t => {
  hay(await correr(t, { 'diseno/21-planos.md': ['sola da 2.9:1', 'sola da 3:1'] }), /que llega a 3:1, pero mide 2\.94:1/);
});

test('la opacidad de la barra de cámara sale del CSS', async t => {
  hay(await correr(t, { 'sistema/unpsjb-video.css': ['rgb(0 0 0 / 0.75)', 'rgb(0 0 0 / 0.5)'] }),
    /16-agenda-y-camaras\.md:\d+: escrito 10:1 o más, medido/);
});
