// Corre armar.sh sobre una copia temporal y compara el resultado con skill/.
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

const archivos = dir => existsSync(dir)
  ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => !e.isDirectory()).map(e => relative(dir, join(e.parentPath, e.name)))
  : [];

export async function revisar({ raiz }) {
  const errores = [];
  const copia = mkdtempSync(join(tmpdir(), 'skill-unpsjb-'));
  try {
    // skill/ no se copia: así lo que armar.sh no genera queda como "de más" en el repo.
    for (const p of ['DESIGN.md', 'diseno', 'herramientas/skill']) cpSync(join(raiz, p), join(copia, p), { recursive: true });
    execFileSync('bash', [join(copia, 'herramientas/skill/armar.sh')], { stdio: 'pipe' });

    const viejo = join(raiz, 'skill'), nuevo = join(copia, 'skill');
    const enRepo = new Set(archivos(viejo)), armados = new Set(archivos(nuevo));
    for (const f of [...new Set([...enRepo, ...armados])].sort()) {
      if (!enRepo.has(f)) errores.push(`skill/${f}: falta (armar.sh lo genera)`);
      else if (!armados.has(f)) errores.push(`skill/${f}: sobra (armar.sh no lo genera)`);
      else {
        const a = readFileSync(join(viejo, f), 'utf8').split('\n'), b = readFileSync(join(nuevo, f), 'utf8').split('\n');
        const i = Array.from({ length: Math.max(a.length, b.length) }, (_, n) => n).find(n => a[n] !== b[n]);
        if (i !== undefined) errores.push(`skill/${f}:${i + 1}: desactualizado, dice "${(a[i] ?? '').slice(0, 80)}" y debería decir "${(b[i] ?? '').slice(0, 80)}"`);
      }
    }
    if (errores.length) errores.push('Para rearmarlo: bash herramientas/skill/armar.sh');
    return { errores, avisos: [], usadas: [], resumen: `${armados.size} archivos comparados` };
  } finally {
    rmSync(copia, { recursive: true, force: true });
  }
}
