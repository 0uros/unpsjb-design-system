// axe en todas las muestras, en claro y oscuro, a 1280 y 390 px, al cargar y con cada estado abierto.
//
// Reglas: todas las de WCAG 2.0, 2.1 y 2.2, niveles A y AA, más label-content-name-mismatch
// (experimental). Quedan afuera las "best-practice" (opiniones de axe, no son WCAG), las AAA
// (no es el objetivo) y las demás experimentales (dan falsos positivos).
//
// Tema: se cambia con prefers-color-scheme y no con data-tema. Los dos definen los mismos tokens
// y el primero llega también a las páginas que no miran data-tema (portal-wifi.html).
import { createRequire } from 'node:module';
import { ANCHOS, TEMAS, abrirPagina, conNavegador, enParalelo, recorrerEstados, rutasDe } from './navegador.mjs';

const axe = createRequire(import.meta.url)('axe-core');
const OPCIONES = {
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'] },
  rules: { 'label-content-name-mismatch': { enabled: true } },
  resultTypes: ['violations', 'incomplete'],
};
const TEMA = { light: 'claro', dark: 'oscuro' };

export async function revisar({ raiz, excepciones = [] }) {
  const fallas = new Map();      // clave → { texto, donde }
  const dudas = new Map();       // "regla, página" → selectores
  const errores = [], avisos = [], abiertos = new Map(), externos = new Set(), dialogos = new Map();
  let rutas = [];

  await conNavegador([raiz], async (navegador, [base]) => {
    rutas = await rutasDe(navegador, base, raiz);
    const trabajos = rutas.flatMap(ruta => ANCHOS.map(ancho => ({ ruta, ancho })));
    await enParalelo(trabajos, async ({ ruta, ancho }) => {
      const pagina = ruta.replace('muestras/', '');
      const p = await abrirPagina(navegador, base, ruta, ancho);
      const revisarTemas = async (estado, incluir) => {
        for (const tema of TEMAS) {
          await p.page.emulateMedia({ colorScheme: tema });
          if (!await p.page.evaluate(() => !!window.axe)) await p.page.addScriptTag({ content: axe.source });
          const r = await p.page.evaluate(([incluir, o]) => window.axe.run(incluir ? { include: incluir } : document, o), [incluir, OPCIONES]);
          const donde = `${TEMA[tema]} ${ancho}px ${estado}`;
          for (const v of r.violations) for (const n of v.nodes) {
            const selector = n.target.join(' ');
            const clave = `${v.id}|${pagina}|${selector}`;
            if (!fallas.has(clave)) fallas.set(clave, { texto: `${v.id} en ${pagina}: ${selector} (${n.failureSummary.split('\n').slice(1).join('; ').trim()})`, donde: new Set() });
            fallas.get(clave).donde.add(donde);
          }
          for (const v of r.incomplete) {
            const k = `${v.id} en ${pagina}`;
            if (!dudas.has(k)) dudas.set(k, new Set());
            for (const n of v.nodes) dudas.get(k).add(n.target.join(' '));
          }
        }
      };
      try {
        await p.cargar();
        const vacia = await p.page.evaluate(() => !document.body?.innerText.trim());
        if (vacia) errores.push(`${pagina} (${ancho}px): la página quedó en blanco`);
        await revisarTemas('al cargar', null);
        const hay = await p.page.evaluate(() => document.querySelectorAll('dialog, details:not([open])').length);
        const r = await recorrerEstados(p, (d, incluir) => revisarTemas(`con ${d.nombre} abierto`, incluir));
        const cuantos = r.abiertos.reduce((n, d) => n + (d.cuantos ?? 1), 0);
        abiertos.set(pagina, Math.max(abiertos.get(pagina) ?? 0, cuantos));
        if (hay && !cuantos) errores.push(`${pagina} (${ancho}px): tiene <dialog> o <details> y no se abrió ningún estado`);
        if (r.sinAbrir.length) avisos.push(`${pagina} (${ancho}px): no abren nada: ${r.sinAbrir.join(', ')}`);
        // Un diálogo puede tener botón en un solo ancho: se juzga al final, juntando los dos.
        const de = dialogos.get(pagina) ?? { todos: r.dialogos, abiertos: new Set() };
        r.dialogosAbiertos.forEach(i => de.abiertos.add(i));
        dialogos.set(pagina, de);
      } catch (e) {
        errores.push(`${pagina} (${ancho}px): no se pudo revisar: ${e.message}`);
      } finally {
        for (const e of p.errores) errores.push(`${pagina} (${ancho}px): ${e}`);
        p.externos.forEach(u => externos.add(`${pagina}: ${u}`));
        await p.cerrar();
      }
    });
  });

  const usadas = new Set();
  const sumar = (clave, texto) => {
    if (excepciones.some(e => e.clave === clave)) usadas.add(clave);
    else errores.push(`${texto} [clave: ${clave}]`);
  };
  for (const [pagina, d] of dialogos) d.todos.forEach((id, i) => {
    if (!d.abiertos.has(i)) sumar(`dialogo-sin-abrir|${pagina}|${id}`, `${pagina}: el diálogo ${id} no se abrió nunca, quedó sin revisar`);
  });
  for (const [clave, f] of [...fallas].sort()) sumar(clave, `${f.texto} — ${[...f.donde].join(' · ')}`);
  for (const [k, nodos] of [...dudas].sort()) avisos.push(`axe no pudo decidir (incomplete): ${k}: ${nodos.size} elemento(s)`);
  for (const u of [...externos].sort()) avisos.push(`pedido externo bloqueado: ${u}`);
  const estados = [...abiertos].sort().filter(([, n]) => n).map(([p, n]) => `${p} ${n}`).join(', ');
  return { errores, avisos: avisos.sort(), usadas: [...usadas], resumen: `${rutas.length} páginas × 2 temas × 2 anchos; estados abiertos: ${estados || 'ninguno'}` };
}
