// Lo que comparten accesibilidad.mjs y capturas.mjs: servidor local, un solo Chrome,
// carga repetible de una página y recorrido de sus estados abiertos.
import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
// "Hoy" para todas las muestras: un martes de octubre de 2026 a media mañana.
const HORA = new Date('2026-10-13T10:30:00-03:00');
export const ANCHOS = [1280, 390];
export const TEMAS = ['light', 'dark'];

export const paginasDe = raiz => readdirSync(join(raiz, 'muestras')).filter(n => n.endsWith('.html')).sort();

async function servir(raiz) {
  const base = await realpath(raiz);
  const servidor = createServer(async (req, res) => {
    try {
      // realpath: un enlace dentro de raiz tampoco puede sacar nada de afuera.
      const archivo = await realpath(resolve(base, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname)));
      if (!archivo.startsWith(base + sep)) throw new Error('afuera');
      const cuerpo = await readFile(archivo);
      res.writeHead(200, { 'content-type': TIPOS[extname(archivo)] ?? 'application/octet-stream' }).end(cuerpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((listo, mal) => servidor.once('error', mal).listen(0, '127.0.0.1', listo));
  return servidor;
}

/** Levanta un servidor por raíz y un Chrome, y cierra todo aunque algo falle. */
export async function conNavegador(raices, hacer) {
  if (!existsSync('/usr/bin/google-chrome')) throw new Error('Falta Google Chrome en /usr/bin/google-chrome: instalalo para correr este chequeo.');
  const servidores = [];
  let navegador;
  try {
    for (const raiz of raices) servidores.push(await servir(raiz));
    navegador = await chromium.launch({ channel: 'chrome', args: ['--disable-partial-raster', '--disable-skia-runtime-opts', '--force-color-profile=srgb'] });
    return await hacer(navegador, servidores.map(s => `http://127.0.0.1:${s.address().port}`));
  } finally {
    await navegador?.close();
    for (const s of servidores) { s.closeAllConnections(); s.close(); }
  }
}

export async function enParalelo(tareas, hacer, limite = 4) {
  const cola = [...tareas];
  await Promise.all(Array.from({ length: limite }, async () => { while (cola.length) await hacer(cola.shift()); }));
}

/** Una pestaña con hora, zona, idioma fijos, sin animaciones y sin internet. */
export async function abrirPagina(navegador, base, ruta, ancho) {
  const contexto = await navegador.newContext({ viewport: { width: ancho, height: 800 }, locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires', reducedMotion: 'reduce', colorScheme: 'light' });
  const page = await contexto.newPage();
  const errores = new Set(), externos = new Set();
  let enVuelo = 0;
  await page.clock.setFixedTime(HORA);
  await page.addInitScript(() => {
    localStorage.clear(); sessionStorage.clear();   // un borrador del editor no puede pasar de un estado al siguiente
    window.setInterval = () => 0;          // carteleras que rotan solas y cuentas regresivas
    window.print = () => {};
    addEventListener('submit', e => { if (e.target.method !== 'dialog') e.preventDefault(); }, true);
  });
  await contexto.route('**/*', r => {
    const url = r.request().url();
    if (url.startsWith(base + '/')) return r.continue();
    externos.add(url);
    return r.abort();
  });
  page.on('request', () => enVuelo++);
  page.on('requestfinished', () => enVuelo--);
  page.on('requestfailed', () => enVuelo--);
  page.on('pageerror', e => errores.add(`error de JavaScript: ${e.message}`));
  page.on('console', m => {
    const url = m.location().url;
    if (m.type() === 'error' && !externos.has(url) && !url.endsWith('/favicon.ico')) errores.add(`error en la consola: ${m.text()}${url ? ` (${url.replace(base, '')})` : ''}`);
  });
  const quieta = async () => {
    for (let i = 0; i < 200 && enVuelo > 0; i++) await page.waitForTimeout(25);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
  };
  const cargar = async () => {
    const r = await page.goto(`${base}/${ruta}`, { waitUntil: 'load' });
    if (!r?.ok()) errores.add(`no cargó: respuesta ${r?.status()}`);
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}' });
    await quieta();
  };
  return { page, errores, externos, cargar, quieta, cerrar: () => contexto.close() };
}

// ---- Estados abiertos ----------------------------------------------------

// Corre dentro de la página. Da los disparadores visibles con un camino CSS que sirve tras recargar.
function buscarDisparadores() {
  const camino = el => {
    const partes = [];
    for (; el && el !== document.documentElement; el = el.parentElement) {
      if (el.id) { partes.unshift('#' + CSS.escape(el.id)); return partes.join(' > '); }
      let n = 1;
      for (let h = el; (h = h.previousElementSibling);) if (h.localName === el.localName) n++;
      partes.unshift(`${el.localName}:nth-of-type(${n})`);
    }
    return 'html > ' + partes.join(' > ');
  };
  const nombre = el => `${el.localName}${el.id ? '#' + el.id : el.classList[0] ? '.' + el.classList[0] : ''} "${(el.getAttribute('aria-label') || el.textContent).trim().replace(/\s+/g, ' ').slice(0, 30)}"`;
  const visible = el => el.checkVisibility({ visibilityProperty: true }) && !el.disabled;
  const lista = [], vistos = new Set();
  const sumar = (tipo, el) => { if (!vistos.has(el) && visible(el)) { vistos.add(el); lista.push({ tipo, camino: camino(el), nombre: nombre(el) }); } };

  // Los <details> sueltos se abren todos juntos (una sola pasada); los de un grupo exclusivo, de a uno.
  const cerrados = [...document.querySelectorAll('details:not([open])')];
  const sueltos = cerrados.filter(d => !d.name);
  if (sueltos.length) lista.push({ tipo: 'details', nombre: `${sueltos.length} details`, cuantos: sueltos.length });
  for (const d of cerrados.filter(d => d.name)) lista.push({ tipo: 'detail', camino: camino(d), nombre: nombre(d.querySelector('summary') ?? d) });

  for (const el of document.querySelectorAll('[aria-haspopup]:not([aria-haspopup="false"]), [popovertarget], [aria-expanded="false"], .boton-ayuda, [role="combobox"]')) sumar('despliega', el);
  for (const el of document.querySelectorAll('[role="tab"][aria-selected="false"]')) sumar('pestaña', el);
  // Botones de elegir (aulas, cámaras…): son decenas iguales, se prueba uno de cada clase.
  const clases = new Set();
  for (const el of document.querySelectorAll('[aria-pressed="false"]')) if (!clases.has(el.className) && visible(el)) { clases.add(el.className); sumar('elegido', el); }
  return { lista, vistos: [...vistos].map(camino), dialogos: [...document.querySelectorAll('dialog')].map(d => d.id || camino(d)) };
}

// Aprieta cada botón restante y se queda con los que abren un <dialog>.
function probarBotones(yaVistos) {
  const saltear = new Set(yaVistos.map(c => document.querySelector(c)));
  const camino = el => {
    const partes = [];
    for (; el && !el.id && el !== document.documentElement; el = el.parentElement) {
      let n = 1;
      for (let h = el; (h = h.previousElementSibling);) if (h.localName === el.localName) n++;
      partes.unshift(`${el.localName}:nth-of-type(${n})`);
    }
    return [el?.id ? '#' + CSS.escape(el.id) : 'html', ...partes].join(' > ');
  };
  const hallados = [];
  for (const b of [...document.querySelectorAll('button, input[type="button"], [role="button"]')]) {
    if (saltear.has(b) || b.closest('dialog') || !b.checkVisibility() || b.disabled) continue;
    const donde = camino(b);
    b.click();
    const abiertos = document.querySelectorAll('dialog[open]');
    if (abiertos.length) hallados.push({ tipo: 'despliega', camino: donde, nombre: `botón "${b.textContent.trim().slice(0, 30) || b.getAttribute('aria-label')}"` });
    abiertos.forEach(d => d.close());
  }
  return hallados;
}

// Abre un estado y dice si de verdad quedó abierto y qué parte mirar.
function abrirEstado({ tipo, camino }) {
  if (tipo === 'details') {
    const todos = [...document.querySelectorAll('details:not([open]):not([name])')];
    todos.forEach(d => { d.open = true; d.dataset.chq = ''; });
    return { abierto: todos.length > 0 && todos.every(d => d.open), incluir: ['details[data-chq]'] };
  }
  const el = document.querySelector(camino);
  if (!el) return { abierto: false };
  if (tipo === 'detail') { el.open = true; return { abierto: el.open, incluir: [camino] }; }
  el.scrollIntoView({ block: 'center' });
  el.click();
  const ahora = document.querySelector(camino) ?? el;     // hay piezas que se vuelven a dibujar al elegirlas
  const emergentes = [...document.querySelectorAll('dialog[open], :popover-open')];
  const controlado = document.getElementById(el.getAttribute('aria-controls') || el.getAttribute('popovertarget') || '');
  const abierto = tipo === 'pestaña' ? ahora.getAttribute('aria-selected') === 'true'
    : tipo === 'elegido' ? ahora.getAttribute('aria-pressed') === 'true'
    : emergentes.length > 0 || ahora.getAttribute('aria-expanded') === 'true';
  const partes = [...emergentes, controlado].filter(Boolean);
  partes.forEach(p => { p.dataset.chq = ''; });
  // Sin una parte clara (elegir un aula cambia el panel de al lado), se mira la página entera.
  const incluir = emergentes.length ? ['[data-chq]'] : partes.length ? ['[data-chq]', camino] : null;
  return { abierto, incluir };
}

/** Recorre los estados de la página ya cargada; recarga antes de cada uno. */
export async function recorrerEstados(p, hacer) {
  const { lista, vistos, dialogos } = await p.page.evaluate(buscarDisparadores);
  if (dialogos.length) {
    lista.push(...await p.page.evaluate(probarBotones, vistos));
  }
  const abiertos = [], sinAbrir = [], dialogosAbiertos = [];
  for (const d of lista) {
    await p.cargar();
    const r = await p.page.evaluate(abrirEstado, d);
    if (!r.abierto) { sinAbrir.push(d.nombre); continue; }
    await p.quieta();
    abiertos.push(d);
    dialogosAbiertos.push(...await p.page.evaluate(() => [...document.querySelectorAll('dialog')].flatMap((x, i) => x.open ? [i] : [])));
    await hacer(d, r.incluir);
  }
  return { abiertos, sinAbrir, dialogos, dialogosAbiertos };
}

/** Las muestras, más las variantes que ellas mismas enlazan con "?algo" (el editor de planos). */
export async function rutasDe(navegador, base, raiz) {
  const rutas = [];
  for (const nombre of paginasDe(raiz)) {
    rutas.push(`muestras/${nombre}`);
    const html = await readFile(join(raiz, 'muestras', nombre), 'utf8');
    const sinCodigo = html.replace(/<!--[\s\S]*?-->/g, '');
    for (const [, q] of sinCodigo.matchAll(/<a\b[^>]*\shref="(\?[^"#]+)"/g)) rutas.push(`muestras/${nombre}${q}`);
  }
  return [...new Set(rutas)];
}
