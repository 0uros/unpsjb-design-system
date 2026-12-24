import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { revisar } from '../skill.mjs';
import { copiaRota } from './copia.mjs';

// Una copia con el skill recién armado, así no depende de cómo esté el del repo.
function sana(t) {
  const raiz = copiaRota(t);
  execFileSync('bash', [join(raiz, 'herramientas/skill/armar.sh')], { stdio: 'pipe' });
  return raiz;
}
const hay = (r, patron) => assert.ok(r.errores.some(e => patron.test(e)), r.errores.join('\n') || 'sin errores');

test('recién armado no tiene errores y no toca la carpeta que revisa', async t => {
  const raiz = sana(t);
  const antes = readFileSync(join(raiz, 'skill/design-md-unpsjb/SKILL.md'), 'utf8');
  assert.deepEqual((await revisar({ raiz })).errores, []);
  assert.equal(readFileSync(join(raiz, 'skill/design-md-unpsjb/SKILL.md'), 'utf8'), antes);
});

test('skill viejo: cambió DESIGN.md y no se rearmó', async t => {
  const raiz = sana(t);
  writeFileSync(join(raiz, 'DESIGN.md'), readFileSync(join(raiz, 'DESIGN.md'), 'utf8') + '\nAlgo nuevo.\n');
  hay(await revisar({ raiz }), /SKILL\.md:\d+: desactualizado/);
});

test('un archivo de más y uno de menos', async t => {
  const raiz = sana(t);
  writeFileSync(join(raiz, 'skill/design-md-unpsjb/diseno/99-viejo.md'), 'x');
  rmSync(join(raiz, 'skill/design-md-unpsjb/diseno/21-planos.md'));
  const r = await revisar({ raiz });
  hay(r, /99-viejo\.md: sobra/);
  hay(r, /21-planos\.md: falta/);
});
