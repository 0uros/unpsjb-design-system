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
const USOS = 12;      // trabajos por pestaña

export const paginasDe = raiz => readdirSync(join(raiz, 'muestras')).filter(n => n.endsWith('.html')).sort();

// `extras` son archivos que no están en raiz (dirección → contenido JS).
async function servir(raiz, extras) {
  const base = await realpath(raiz);
  const servidor = createServer(async (req, res) => {
    try {
      if (extras[req.url]) return res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'max-age=3600' }).end(extras[req.url]);
      // realpath: un enlace dentro de raiz tampoco puede sacar nada de afuera.
      const archivo = await realpath(resolve(base, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname)));
      if (!archivo.startsWith(base + sep)) throw new Error('afuera');
      const cuerpo = await readFile(archivo);
      res.writeHead(200, { 'content-type': TIPOS[extname(archivo)] ?? 'application/octet-stream', 'cache-control': 'max-age=3600' }).end(cuerpo);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((listo, mal) => servidor.once('error', mal).listen(0, '127.0.0.1', listo));
  return servidor;
}

/** Levanta un servidor por raíz y un Chrome, y cierra todo aunque algo falle. */
export async function conNavegador(raices, hacer, extras = {}) {
  if (!existsSync('/usr/bin/google-chrome')) throw new Error('Falta Google Chrome en /usr/bin/google-chrome: instalalo para correr este chequeo.');
  const servidores = [];
  let navegador;
  try {
    for (const raiz of raices) servidores.push(await servir(raiz, extras));
    navegador = await chromium.launch({ channel: 'chrome', args: ['--proxy-server=http://127.0.0.1:9',    // sin internet: lo de afuera va a un proxy que no existe
      '--disable-partial-raster', '--disable-skia-runtime-opts', '--force-color-profile=srgb'] });
    return await hacer(navegador, servidores.map(s => `http://127.0.0.1:${s.address().port}`));
  } finally {
    await navegador?.close();
    for (const s of servidores) { s.closeAllConnections(); s.close(); }
  }
}

// Cola de a 4; `hacer` puede agregar trabajos nuevos con `sumar`.
async function enParalelo(tareas, hacer, limite = 4) {
  const cola = [...tareas];
  let activos = 0;
  await new Promise((listo, mal) => {
    const seguir = () => {
      if (!cola.length && !activos) return listo();
      while (activos < limite && cola.length) {
        activos++;
        hacer(cola.shift(), t => cola.push(t)).then(() => { activos--; seguir(); }, mal);
      }
    };
    seguir();
  });
}

/** Una pestaña con hora, zona, idioma fijos, sin animaciones y sin internet. */
export async function abrirPagina(navegador, base, ancho) {
  const contexto = await navegador.newContext({ viewport: { width: ancho, height: 800 }, locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires', reducedMotion: 'reduce', colorScheme: 'light' });
  const page = await contexto.newPage();
  const errores = new Set(), externos = new Set();
  let enVuelo = 0;
  await page.clock.setFixedTime(HORA);
  await page.addInitScript(() => {
    localStorage.clear(); sessionStorage.clear();   // un borrador del editor no puede pasar de un estado al siguiente
    window.setInterval = () => 0;          // carteleras que rotan solas y cuentas regresivas
    window.print = () => {};
    // Entrar a pantalla completa tarda lo que quiere: se guarda el pedido para esperarlo.
    const completa = Element.prototype.requestFullscreen;
    Element.prototype.requestFullscreen = function (o) { return (window.pedidoCompleta = completa.call(this, o).catch(() => {})); };
    addEventListener('submit', e => { if (e.target.method !== 'dialog') e.preventDefault(); }, true);
  });
  page.on('request', r => {
    enVuelo++;
    const url = r.url();
    if (url.startsWith(base + '/') || /^(data|blob|about):/.test(url)) return;
    externos.add(url);
    // Sin su hoja o su script, lo que se revisa no es la página.
    if (['stylesheet', 'script'].includes(r.resourceType())) errores.add(`CSS o JS externo bloqueado: ${url}`);
  });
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
  const cargar = async ruta => {
    const r = await page.goto(`${base}/${ruta}`, { waitUntil: 'load' });
    if (!r?.ok()) errores.add(`no cargó: respuesta ${r?.status()}`);
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}' });
    await quieta();
  };
  // La misma pestaña sirve para otra raíz y otro ancho.
  const limpiar = async (otraBase, otroAncho) => {
    base = otraBase; ancho = otroAncho;
    errores.clear(); externos.clear(); enVuelo = 0;
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.emulateMedia({ colorScheme: 'light' });
  };
  const siPide = () => enVuelo > 0 && quieta();
  return { page, errores, externos, cargar, quieta, siPide, limpiar, cerrar: () => contexto.close() };
}

// ---- Estados abiertos ----------------------------------------------------
// Un estado es lo que aparece al apretar algo. Se busca hasta dos niveles: lo de la página y
// lo que recién se ve adentro de lo abierto (un details dentro de un modal, un submenú).

// Corre en la página antes que todo: caminos CSS, visibilidad y "¿apareció algo?".
function ayudas() {
  const camino = el => {
    const partes = [];
    for (; el && el !== document.documentElement; el = el.parentElement) {
      if (el.id) return ['#' + CSS.escape(el.id), ...partes].join(' > ');
      let n = 1;
      for (let h = el; (h = h.previousElementSibling);) if (h.localName === el.localName) n++;
      partes.unshift(`${el.localName}:nth-of-type(${n})`);
    }
    return ['html', ...partes].join(' > ');
  };
  const nombre = el => `${el.localName}${el.id ? '#' + el.id : el.classList[0] ? '.' + el.classList[0] : ''} "${(el.getAttribute('aria-label') || el.textContent).trim().replace(/\s+/g, ' ').slice(0, 30)}"`;
  const visible = el => el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  // Firma de un elemento visible: etiqueta, texto propio e ícono. Volver a dibujar lo mismo no cambia nada.
  const firma = el => `${el.localName}|${[...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data.trim()).join(' ')}|${el.getAttribute('href') ?? ''}|${el.getAttribute('src') ?? ''}`;
  const foto = () => {
    const elementos = new Map(), cuenta = new Map();
    for (const el of document.body.querySelectorAll('*')) {
      if (!visible(el)) continue;
      // Lo que solo oye el lector de pantalla (avisos demorados) no es algo que aparezca.
      const r = el.getBoundingClientRect();
      if (r.width <= 1 && r.height <= 1 && r.width + r.height) continue;
      const f = firma(el);
      elementos.set(el, f);
      cuenta.set(f, (cuenta.get(f) ?? 0) + 1);
    }
    return { elementos, cuenta };
  };
  // Lo que se ve ahora y antes no. Vacío si solo se fue o cambió de lugar.
  const aparecido = antes => {
    const ahora = foto();
    const mas = new Set([...ahora.cuenta].filter(([f, n]) => n > (antes.cuenta.get(f) ?? 0)).map(([f]) => f));
    return [...ahora.elementos].filter(([el, f]) => mas.has(f) && antes.elementos.get(el) !== f).map(([el]) => el);
  };
  window.chq = { camino, nombre, visible, foto, aparecido };
}

// Los disparadores visibles. Los que no lo declaran (botones comunes) van aparte: hay que probarlos.
function buscarDisparadores() {
  const { camino, nombre, visible } = window.chq;
  const lista = [], vistos = new Set();
  const sumar = (tipo, el) => { if (!vistos.has(el) && !el.disabled && visible(el)) { vistos.add(el); lista.push({ tipo, camino: camino(el), nombre: nombre(el) }); } };

  // Los <details> sueltos se abren todos juntos (una sola pasada); los de un grupo exclusivo, de a uno.
  const cerrados = [...document.querySelectorAll('details:not([open])')].filter(d => visible(d.querySelector(':scope > summary') ?? d));
  const sueltos = cerrados.filter(d => !d.name);
  if (sueltos.length) lista.push({ tipo: 'details', caminos: sueltos.map(camino), camino: sueltos.map(camino).join(), nombre: `${sueltos.length} details`, cuantos: sueltos.length });
  for (const d of cerrados.filter(d => d.name)) lista.push({ tipo: 'detail', camino: camino(d), nombre: nombre(d.querySelector('summary') ?? d) });

  for (const el of document.querySelectorAll('[aria-haspopup]:not([aria-haspopup="false"]), [popovertarget], [aria-expanded="false"], .boton-ayuda, [role="combobox"]')) sumar('despliega', el);
  for (const el of document.querySelectorAll('[role="tab"][aria-selected="false"]')) sumar('pestaña', el);
  // Botones de elegir (aulas, cámaras…): son decenas iguales, se prueba uno por clase y por lo que controla.
  const clases = new Set();
  for (const el of document.querySelectorAll('[aria-pressed="false"]')) {
    const clase = `${el.className}|${el.getAttribute('aria-controls')}`;
    if (!clases.has(clase) && visible(el)) { clases.add(clase); sumar('elegido', el); }
  }
  const botones = [...document.querySelectorAll('button, input[type="button"], [role="button"]')]
    .filter(b => !vistos.has(b) && !b.disabled && visible(b) && !b.matches('summary, [aria-pressed], [aria-expanded], [role="tab"]'))
    .map(b => ({ tipo: 'boton', camino: camino(b), nombre: nombre(b) }));
  return { lista, botones, dialogos: [...document.querySelectorAll('dialog')].map(d => camino(d)) };
}

// Aprieta un disparador, marca lo que apareció y dice si de verdad se abrió algo.
async function apretar({ tipo, camino, caminos }) {
  const antes = window.chq.foto();
  const elegidosAntes = () => [...document.querySelectorAll('[aria-pressed="true"]')].map(window.chq.camino).join();
  const marcados = elegidosAntes();
  if (tipo === 'details') {
    const todos = caminos.map(c => document.querySelector(c)).filter(Boolean);
    todos.forEach(d => { d.open = true; });
  } else {
    const el = document.querySelector(camino);
    if (!el) return { abierto: false };
    if (tipo === 'detail') el.open = true;
    else { el.scrollIntoView({ block: 'center' }); el.click(); }
  }
  await new Promise(r => setTimeout(r, 30));      // checkVisibility ya obliga a recalcular: no hace falta esperar cuadros
  if (window.pedidoCompleta) await Promise.race([window.pedidoCompleta.then(() => new Promise(r => setTimeout(r, 100))), new Promise(r => setTimeout(r, 1000))]);
  const nuevos = window.chq.aparecido(antes);
  const el = caminos ? null : document.querySelector(camino);     // hay piezas que se vuelven a dibujar al elegirlas
  // Cambiar un atributo no alcanza: tiene que verse algo que antes no estaba.
  // Elegir puede intercambiar dos cosas de lugar sin dejar la apretada marcada: alcanza con que cambie cuál está elegida.
  const abierto = tipo === 'elegido' ? el?.getAttribute('aria-pressed') === 'true' || elegidosAntes() !== marcados || nuevos.length > 0 : nuevos.length > 0;
  document.querySelectorAll('[data-chq]').forEach(x => x.removeAttribute('data-chq'));
  const emergentes = [...document.querySelectorAll('dialog[open], :popover-open')];
  const elegidos = emergentes.length ? emergentes : nuevos.filter(n => !nuevos.includes(n.parentElement));
  elegidos.forEach(x => { x.dataset.chq = ''; });
  if (tipo === 'details') caminos.forEach(c => { const d = document.querySelector(c); if (d) d.dataset.chq = ''; });
  return { abierto, incluir: document.querySelector('[data-chq]') ? ['[data-chq]'] : null };
}

const sinAncla = url => url.split('#')[0];

/**
 * Recorre cada trabajo ({ base, ruta, ancho }) y sus estados. Llama a:
 *   alEstado(p, trabajo, { pasos, incluir })   pasos vacío = recién cargada
 *   alFallo(trabajo, 'no-abre' | 'url' | 'roto', texto)
 *   alCerrar(trabajo, pestaña)
 */
export async function explorar(navegador, trabajos, { alEstado, alFallo, alCerrar, dialogos, noEnsucia }) {
  const libres = [];      // pestañas para reusar: nunca hay más abiertas que trabajos a la vez (4)
  await enParalelo(trabajos.map(t => ({ t, pasos: [] })), async ({ t, pasos, antes }, sumar) => {
    let p = libres.pop();
    if (p) await p.limpiar(t.base, t.ancho);
    else {
      p = await abrirPagina(navegador, t.base, t.ancho);
      await p.page.context().addInitScript(ayudas);
    }
    const rotulo = () => pasos.map(d => d.nombre).join(' → ') || 'al cargar';
    const enSuLugar = cuando => {
      const esperada = `${t.base}/${t.ruta}`;
      if (sinAncla(p.page.url()) === esperada) return true;
      alFallo(t, 'url', `${cuando} la dirección pasó a ${p.page.url().replace(t.base, '')}`);
      return false;
    };
    // Carga y repite los pasos. false = alguno no abrió nada.
    const llegar = async () => {
      await p.cargar(t.ruta);
      if (!enSuLugar('al cargar')) return null;
      let r = { abierto: true, incluir: null };
      for (const paso of pasos) {
        r = await p.page.evaluate(apretar, paso);
        await p.siPide();
        if (!enSuLugar(`al apretar ${paso.nombre}`)) return null;
        if (!r.abierto) break;
      }
      return r;
    };
    try {
      const r = await llegar();
      if (!r) return;
      const ultimo = pasos.at(-1);
      if (!r.abierto) {
        // Un botón común que al repetirlo no muestra nada no prometía nada.
        if (ultimo.tipo !== 'boton') alFallo(t, 'no-abre', ultimo.nombre);
        return;
      }
      const hallados = await p.page.evaluate(buscarDisparadores);
      dialogos?.(t, hallados.dialogos, await p.page.evaluate(() => [...document.querySelectorAll('dialog[open]')].map(d => window.chq.camino(d))));
      await alEstado(p, t, { pasos, incluir: r.incluir });
      if (pasos.length >= 2) return;

      // En el segundo nivel, solo lo que antes de abrir no se veía.
      const nuevo = d => !antes || !antes.has(d.camino);
      const vistos = new Set([...hallados.lista, ...hallados.botones].map(d => d.camino));
      if (antes) antes.forEach(c => vistos.add(c));
      const hijo = d => sumar({ t, pasos: [...pasos, d], antes: vistos });
      hallados.lista.filter(nuevo).forEach(hijo);

      // Si mirar el estado no lo cambió, se prueba el primer botón sin recargar.
      let limpia = !!noEnsucia;
      for (const boton of hallados.botones.filter(nuevo)) {
        if (!limpia) { if (!await llegar()) return; limpia = true; }
        const efecto = await p.page.evaluate(apretar, boton).catch(() => ({ abierto: false, navego: true }));
        await p.siPide();
        if (!enSuLugar(`al apretar ${boton.nombre}`) || efecto.navego) limpia = false;
        else if (efecto.abierto) { hijo(boton); limpia = false; }
      }
    } catch (e) {
      alFallo(t, 'roto', `${rotulo()}: ${e.message}`);
    } finally {
      alCerrar?.(t, p);
      // Una pestaña reusada sin límite junta cientos de MB: cada tanto se cambia por una nueva.
      p.usos = (p.usos ?? 0) + 1;
      if (p.usos >= USOS) await p.cerrar(); else libres.push(p);
    }
  });
  await Promise.all(libres.map(p => p.cerrar()));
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
