// axe en todas las muestras, en claro y oscuro, a 1280 y 390 px, al cargar y con cada estado abierto.
//
// Reglas: todas las de WCAG 2.0, 2.1 y 2.2, niveles A y AA, más label-content-name-mismatch
// (experimental). Quedan afuera las "best-practice" (opiniones de axe, no son WCAG), las AAA
// (no es el objetivo) y las demás experimentales (dan falsos positivos).
//
// Tema: se cambia con prefers-color-scheme y no con data-tema. Los dos definen los mismos tokens
// y el primero llega también a las páginas que no miran data-tema (portal-wifi.html).
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ANCHOS, TEMAS, conNavegador, explorar, rutasDe } from './navegador.mjs';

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
  const sueltas = new Map();     // clave → texto (disparadores que no abren, diálogos sin abrir)
  const errores = new Set(), avisos = [], externos = new Set(), dialogos = new Map(), cuenta = new Map();
  let rutas = [];
  let esperados = {};
  try { esperados = JSON.parse(readFileSync(join(raiz, 'herramientas/chequeos/estados.json'), 'utf8')); }
  catch (e) { errores.add(`No se pudo leer herramientas/chequeos/estados.json: ${e.message}`); }
  const vistas = new Set();      // pantallas ya pasadas por axe: un DOM igual da lo mismo
  const nombreDe = t => t.ruta.replace('muestras/', '');

  await conNavegador([raiz], async (navegador, [base]) => {
    rutas = await rutasDe(navegador, base, raiz);
    const trabajos = rutas.flatMap(ruta => ANCHOS.map(ancho => ({ base, ruta, ancho })));
    await explorar(navegador, trabajos, {
      alEstado: async (p, t, { pasos, incluir }) => {
        const { base } = t;
        const pagina = nombreDe(t);
        const estado = pasos.length ? `con ${pasos.map(d => d.nombre).join(' → ')} abierto` : 'al cargar';
        if (!pasos.length) {
          if (await p.page.evaluate(() => !document.body?.innerText.trim())) errores.add(`${pagina} (${t.ancho}px): la página quedó en blanco`);
          const hay = await p.page.evaluate(() => document.querySelectorAll('dialog, details:not([open])').length);
          const k = `${pagina}|${t.ancho}`;
          cuenta.set(k, { n: cuenta.get(k)?.n ?? 0, hay });
        } else {
          const k = `${pagina}|${t.ancho}`;
          cuenta.get(k).n += pasos.at(-1).cuantos ?? 1;
        }
        const dom = await p.page.evaluate(() => document.documentElement.outerHTML.replace(/ data-chq=""/g, '')
          + [...document.querySelectorAll(':popover-open')].map(window.chq.camino));
        const igual = `${pagina}|${t.ancho}|${createHash('sha1').update(dom).digest('base64')}`;
        if (vistas.has(igual)) return;
        vistas.add(igual);
        // Por dirección y no pegado: así Chrome lo compila una sola vez.
        await p.page.addScriptTag({ url: `${base}/__axe.js` });
        for (const tema of TEMAS) {
          await p.page.emulateMedia({ colorScheme: tema });
          const r = await p.page.evaluate(([incluir, o]) => window.axe.run(incluir ? { include: incluir } : document, o), [incluir, OPCIONES]);
          const donde = `${TEMA[tema]} ${t.ancho}px ${estado}`;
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
        await p.page.emulateMedia({ colorScheme: 'light' });
      },
      noEnsucia: true,
      // Un diálogo puede tener botón en un solo ancho: se juzga al final, juntando todo.
      dialogos: (t, todos, abiertos) => {
        const d = dialogos.get(nombreDe(t)) ?? { todos: new Set(), abiertos: new Set() };
        todos.forEach(x => d.todos.add(x));
        abiertos.forEach(x => d.abiertos.add(x));
        dialogos.set(nombreDe(t), d);
      },
      alFallo: (t, tipo, texto) => {
        const pagina = nombreDe(t);
        if (tipo === 'no-abre') sueltas.set(`no-abre|${pagina}|${texto}`, `${pagina}: ${texto} no abre nada`);
        else errores.add(`${pagina} (${t.ancho}px): ${tipo === 'roto' ? 'no se pudo revisar ' : ''}${texto}`);
      },
      alCerrar: (t, p) => {
        for (const e of p.errores) errores.add(`${nombreDe(t)} (${t.ancho}px): ${e}`);
        p.externos.forEach(u => externos.add(`${nombreDe(t)}: ${u}`));
      },
    });
  }, { '/__axe.js': axe.source });

  for (const [k, { n, hay }] of [...cuenta].sort()) {
    const [pagina, ancho] = k.split('|');
    if (hay && !n) errores.add(`${pagina} (${ancho}px): tiene <dialog> o <details> y no se abrió ningún estado`);
    const esperado = esperados[pagina]?.[ancho];
    if (esperado === undefined) avisos.push(`estados.json no dice cuántos estados esperar en ${pagina} a ${ancho}px (hoy: ${n})`);
    else if (n < esperado) errores.add(`${pagina} (${ancho}px): se abrieron ${n} estados y se esperaban ${esperado}`);
    else if (n > esperado) avisos.push(`estados.json está viejo: ${pagina} a ${ancho}px abre ${n} estados y dice ${esperado}`);
  }
  for (const pagina of Object.keys(esperados)) if (!cuenta.has(`${pagina}|${ANCHOS[0]}`)) errores.add(`estados.json nombra ${pagina}, que no se revisó`);
  for (const [pagina, d] of dialogos) for (const id of d.todos) {
    if (!d.abiertos.has(id)) sueltas.set(`dialogo-sin-abrir|${pagina}|${id}`, `${pagina}: el diálogo ${id} no se abrió nunca, quedó sin revisar`);
  }

  const usadas = new Set();
  const sumar = (clave, texto) => {
    if (excepciones.some(e => e.clave === clave)) usadas.add(clave);
    else errores.add(`${texto} [clave: ${clave}]`);
  };
  for (const [clave, texto] of [...sueltas].sort()) sumar(clave, texto);
  for (const [clave, f] of [...fallas].sort()) sumar(clave, `${f.texto} — ${[...f.donde].sort().join(' · ')}`);
  for (const [k, nodos] of [...dudas].sort()) avisos.push(`axe no pudo decidir (incomplete): ${k}: ${nodos.size} elemento(s)`);
  for (const u of [...externos].sort()) avisos.push(`pedido externo bloqueado: ${u}`);
  const estados = [...cuenta].sort().filter(([, c]) => c.n).map(([k, c]) => `${k.replace('|', ' ')}px ${c.n}`).join(', ');
  return { errores: [...errores], avisos: avisos.sort(), usadas: [...usadas], resumen: `${rutas.length} páginas × 2 temas × 2 anchos; estados abiertos: ${estados || 'ninguno'}`, estados: Object.fromEntries([...cuenta].map(([k, c]) => [k, c.n])) };
}
