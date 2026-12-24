// Compara capturas de las muestras entre una referencia de git y el árbol de trabajo.
//   node herramientas/chequeos/capturas.mjs [ref] [carpeta del "después"] [--solo=texto]
// --solo compara únicamente las páginas cuyo nombre contiene ese texto, y lo dice al final.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANCHOS, TEMAS, conNavegador, explorar, rutasDe } from './navegador.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const solo = process.argv.find(a => a.startsWith('--solo='))?.slice(7) ?? '';
const [ref = 'origin/main', carpeta = repo] = process.argv.slice(2).filter(a => !a.startsWith('--solo='));
const despues = resolve(carpeta);
// En disco: /tmp puede ser memoria, y son cientos de imágenes.
const salida = mkdtempSync('/var/tmp/capturas-');
const antes = join(salida, 'arbol-antes');
mkdirSync(antes);
execFileSync('git', ['-C', repo, 'archive', '-o', join(salida, 'antes.tar'), ref, '--', 'muestras', 'sistema']);
execFileSync('tar', ['-xf', join(salida, 'antes.tar'), '-C', antes]);

const capturas = [new Map(), new Map()];      // nombre → archivo
const problemas = new Set();
const inicio = Date.now();
const diferencias = [];

// Corre en la página. Con `crecer`, cuánto le falta de alto a la ventana para que entre lo abierto.
// Si no, desplaza cada caja con desborde a su tramo `paso` y devuelve cuántos tramos hay.
function desplazar({ crecer, paso }) {
  const abiertos = [...document.querySelectorAll('dialog[open], :popover-open')];
  const raices = abiertos.length ? abiertos : [document.body];
  const cajas = raices.flatMap(r => [r, ...r.querySelectorAll('*')]).filter(el => el !== document.body && el.checkVisibility());
  const desborda = (el, eje) => {
    const sobra = eje === 'y' ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
    const estilo = getComputedStyle(el)[eje === 'y' ? 'overflowY' : 'overflowX'];
    return sobra > 1 && el.clientWidth > 1 && el.clientHeight > 1 && /auto|scroll/.test(estilo) ? sobra : 0;
  };
  if (crecer) return abiertos.length ? Math.max(0, ...cajas.map(el => desborda(el, 'y'))) : 0;
  let tramos = 0;
  for (const el of cajas) {
    const x = desborda(el, 'x'), y = desborda(el, 'y');
    if (x) { el.scrollLeft = Math.min(paso * el.clientWidth, x); tramos = Math.max(tramos, Math.ceil(x / el.clientWidth)); }
    if (y) { el.scrollTop = Math.min(paso * el.clientHeight, y); tramos = Math.max(tramos, Math.ceil(y / el.clientHeight)); }
  }
  return tramos;
}

await conNavegador([antes, despues], async (navegador, bases) => {
  let archivos = 0;
  const guardar = async (p, t, nombre) => {
    // Con varias pestañas, Chrome a veces saca la foto a medio pintar: se repite hasta que dos salgan iguales.
    const foto = () => p.page.screenshot({ animations: 'disabled', caret: 'hide' });
    let png = await foto(), igual = false;
    for (let i = 0; i < 4 && !igual; i++) { const otra = await foto(); igual = otra.equals(png); png = otra; }
    if (!igual) problemas.add(`captura inestable: ${nombre}`);
    if (capturas[t.lado].has(nombre)) problemas.add(`dos capturas con la misma clave, una pisa a la otra: ${nombre}`);
    const archivo = join(salida, t.lado ? 'despues' : 'antes', `${++archivos}_${nombre.replace(/[^\w.-]+/g, '_').slice(0, 150)}.png`);
    writeFileSync(archivo, png);
    capturas[t.lado].set(nombre, archivo);
  };

  const sacar = async (p, t, { pasos }) => {
    // El camino CSS en la clave: dos botones con el mismo texto son dos capturas.
    const estado = pasos.map(d => d.tipo === 'details' ? d.nombre : `${d.nombre} [${d.camino}]`).join(' → ') || 'al cargar';
    for (const tema of TEMAS) {
      await p.page.setViewportSize({ width: t.ancho, height: 800 });
      await p.page.emulateMedia({ colorScheme: tema });
      await p.page.evaluate(async () => {
        for (const i of document.images) i.loading = 'eager';
        await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
      });
      // Lo flotante (modal, menú emergente) es lo que se ve: la ventana crece hasta que entre.
      for (let i = 0, alto = 800; i < 4; i++) {
        const falta = await p.page.evaluate(desplazar, { crecer: true });
        if (!falta || alto >= 8000) break;
        alto = Math.min(8000, alto + Math.ceil(falta * 1.2));
        await p.page.setViewportSize({ width: t.ancho, height: alto });
      }
      await p.quieta();
      const entera = !await p.page.evaluate(() => !!document.querySelector('dialog[open], :popover-open'));
      // Para que entre la página se agranda la ventana antes, y no con fullPage: eso la agranda durante la
      // foto, y lo que mide 100dvh (el visor, el panel de planos) se acomoda distinto cada vez.
      if (entera) {
        for (let i = 0, alto = 800; i < 4; i++) {
          const pide = await p.page.evaluate(() => document.documentElement.scrollHeight);
          if (pide <= alto) break;
          await p.page.setViewportSize({ width: t.ancho, height: alto = pide });
          await p.page.waitForTimeout(60);      // el plano se reacomoda después del cambio de tamaño
          await p.quieta();
        }
        await p.page.evaluate(() => scrollTo(0, 0));     // los encabezados pegados siguen al desplazamiento
      }
      const nombre = `${t.ruta.replace('muestras/', '')} | ${tema === 'light' ? 'claro' : 'oscuro'} | ${t.ancho}px | ${estado}`;
      await guardar(p, t, nombre);
      // Lo que queda fuera de una caja con desplazamiento, por tramos hasta el final.
      const tramos = await p.page.evaluate(desplazar, { paso: 0 });
      if (tramos > 10) problemas.add(`${nombre}: una caja tiene más de 10 tramos de desplazamiento, faltan fotos`);
      for (let paso = 1; paso <= Math.min(tramos, 10); paso++) {
        await p.page.evaluate(desplazar, { paso });
        await p.quieta();
        await guardar(p, t, `${nombre} | desplazado ${paso}`);
      }
      if (tramos) await p.page.evaluate(desplazar, { paso: 0 });
    }
  };

  const recorrer = lista => explorar(navegador, lista, {
    alEstado: sacar,
    alFallo: (t, tipo, texto) => { if (tipo !== 'no-abre') problemas.add(`${t.lado ? 'después' : 'antes'}: ${t.ruta} ${t.ancho}px: ${texto}`); },
    alCerrar: (t, p) => { for (const e of p.errores) problemas.add(`${t.lado ? 'después' : 'antes'}: ${t.ruta}: ${e}`); },
  });

  const trabajos = [];
  for (const [lado, raiz] of [antes, despues].entries()) {
    mkdirSync(join(salida, lado ? 'despues' : 'antes'));
    for (const ruta of (await rutasDe(navegador, bases[lado], raiz)).filter(r => r.includes(solo))) for (const ancho of ANCHOS) trabajos.push({ lado, base: bases[lado], ruta, ancho });
  }
  await recorrer(trabajos);

  const lienzo = await navegador.newPage();
  const comparar = async () => {
    diferencias.length = 0;
    for (const nombre of [...new Set([...capturas[0].keys(), ...capturas[1].keys()])].sort()) {
      const [a, b] = capturas.map(c => c.get(nombre));
      if (!a || !b) { diferencias.push(`${nombre}: solo está ${a ? 'antes' : 'después'}`); continue; }
      const [x, y] = [readFileSync(a), readFileSync(b)];
      if (x.equals(y)) continue;
      const d = await lienzo.evaluate(async urls => {
        const [i, j] = await Promise.all(urls.map(async u => createImageBitmap(await (await fetch(u)).blob())));
        const w = Math.max(i.width, j.width), h = Math.max(i.height, j.height);
        const [p, q] = [i, j].map(img => { const c = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true }); c.drawImage(img, 0, 0); return c.getImageData(0, 0, w, h).data; });
        let n = 0, x0 = w, y0 = h, x1 = 0, y1 = 0;
        for (let k = 0; k < p.length; k += 4) {
          if (p[k] === q[k] && p[k + 1] === q[k + 1] && p[k + 2] === q[k + 2] && p[k + 3] === q[k + 3]) continue;
          const px = (k / 4) % w, py = Math.floor(k / 4 / w);
          n++; x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py);
        }
        return { n, zona: n ? `x ${x0}–${x1}, y ${y0}–${y1}` : '', tam: i.width === j.width && i.height === j.height ? '' : `tamaño ${i.width}×${i.height} → ${j.width}×${j.height}` };
      }, [x, y].map(buf => 'data:image/png;base64,' + buf.toString('base64')));
      if (d.n || d.tam) diferencias.push(`${nombre}: ${d.n} píxeles, zona ${d.zona}${d.tam ? `, ${d.tam}` : ''}`);
    }
  };
  await comparar();
  // Chrome, con varias pestañas, a veces pinta mal una captura o redondea 1px distinto: lo distinto se
  // vuelve a sacar de a una, hasta 3 veces. Un cambio real sigue distinto en todas.
  for (let vuelta = 0; vuelta < 3 && diferencias.length; vuelta++) {
    const dudosas = new Set(diferencias.map(d => d.split(' | ')).map(([pagina, , ancho]) => `${pagina} ${parseInt(ancho)}`));
    const repetir = trabajos.filter(t => dudosas.has(`${t.ruta.replace('muestras/', '')} ${t.ancho}`));
    for (const t of repetir) for (const nombre of capturas[t.lado].keys()) {
      const [pagina, , ancho] = nombre.split(' | ');
      if (pagina === t.ruta.replace('muestras/', '') && parseInt(ancho) === t.ancho) capturas[t.lado].delete(nombre);
    }
    for (const t of repetir) await recorrer([t]);
    await comparar();
  }
});

for (const p of problemas) console.log(`  ! ${p}`);
for (const d of diferencias) console.log(`  ≠ ${d}`);
if (!capturas[0].size) problemas.add('no se sacó ninguna captura'), console.log('  ! no se sacó ninguna captura');
if (solo) console.log(`Comparación parcial: solo páginas con "${solo}"`);
console.log(`${capturas[0].size} capturas antes (${ref}), ${capturas[1].size} después: ${diferencias.length} con diferencias, ${((Date.now() - inicio) / 1000).toFixed(1)} s.\nImágenes en ${salida}`);
process.exitCode = diferencias.length || problemas.size ? 1 : 0;
