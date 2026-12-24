// Copia temporal del repo, con errores a propósito, para las pruebas.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, '../../..');

export const excepciones = parte => JSON.parse(readFileSync(join(aqui, '../excepciones.json'), 'utf8'))[parte];

// cambios: { archivo: [busca, pone] o una lista de esos pares }
export function copiaRota(t, cambios = {}) {
  const copia = mkdtempSync(join(tmpdir(), 'chequeo-'));
  t.after(() => rmSync(copia, { recursive: true, force: true }));
  for (const p of ['DESIGN.md', 'diseno', 'sistema', 'skill', 'herramientas/skill'])
    cpSync(join(raiz, p), join(copia, p), { recursive: true, filter: f => !/\/(assets|fonts)$/.test(f) });
  for (const [archivo, pares] of Object.entries(cambios)) {
    let texto = readFileSync(join(copia, archivo), 'utf8');
    for (const [busca, pone] of Array.isArray(pares[0]) ? pares : [pares]) {
      const nuevo = texto.replace(busca, pone);
      assert.notEqual(nuevo, texto, `el cambio de la prueba no encontró ${busca} en ${archivo}`);
      texto = nuevo;
    }
    writeFileSync(join(copia, archivo), texto);
  }
  return copia;
}
