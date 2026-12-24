// Compara capturas de las muestras entre una referencia de git y el árbol de trabajo.
//   node herramientas/chequeos/capturas.mjs [ref] [carpeta del "después"]
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANCHOS, TEMAS, abrirPagina, conNavegador, enParalelo, recorrerEstados, rutasDe } from './navegador.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const ref = process.argv[2] ?? 'origin/main';
const despues = resolve(process.argv[3] ?? repo);
const salida = mkdtempSync(join(tmpdir(), 'capturas-'));
const antes = join(salida, 'arbol-antes');
mkdirSync(antes);
execFileSync('git', ['-C', repo, 'archive', '-o', join(salida, 'antes.tar'), ref, '--', 'muestras', 'sistema']);
execFileSync('tar', ['-xf', join(salida, 'antes.tar'), '-C', antes]);

const capturas = [new Map(), new Map()];      // nombre → archivo
const problemas = new Set();
const inicio = Date.now();
const diferencias = [];

await conNavegador([antes, despues], async (navegador, bases) => {
  const capturar = async (lado, ruta, ancho) => {
    const p = await abrirPagina(navegador, bases[lado], ruta, ancho);
    const sacar = async (estado, pagina_entera) => {
      for (const tema of TEMAS) {
        await p.page.emulateMedia({ colorScheme: tema });
        await p.page.evaluate(async () => {
          for (const i of document.images) i.loading = 'eager';
          await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
        });
        await p.quieta();
        if (pagina_entera) await p.page.evaluate(() => scrollTo(0, 0));     // los encabezados pegados siguen al desplazamiento
        const nombre = `${ruta.replace('muestras/', '')} | ${tema === 'light' ? 'claro' : 'oscuro'} | ${ancho}px | ${estado}`;
        const archivo = join(salida, lado ? 'despues' : 'antes', nombre.replace(/[^\w.-]+/g, '_') + '.png');
        // Con varias pestañas, Chrome a veces saca la foto a medio pintar: se repite hasta que dos salgan iguales.
        const foto = () => p.page.screenshot({ fullPage: pagina_entera, animations: 'disabled', caret: 'hide' });
        let png = await foto(), igual = false;
        for (let i = 0; i < 4 && !igual; i++) { const otra = await foto(); igual = otra.equals(png); png = otra; }
        if (!igual) problemas.add(`captura inestable: ${nombre}`);
        writeFileSync(archivo, png);
        capturas[lado].set(nombre, archivo);
      }
    };
    try {
      await p.cargar();
      await sacar('al cargar', true);
      // Con los acordeones, la página entera; lo flotante (modal, globo, menú), lo que se ve.
      await recorrerEstados(p, d => sacar(d.nombre, d.tipo !== 'despliega'));
    } catch (e) {
      problemas.add(`${lado ? 'después' : 'antes'}: ${ruta} ${ancho}px: ${e.message}`);
    } finally {
      for (const e of p.errores) problemas.add(`${lado ? 'después' : 'antes'}: ${ruta}: ${e}`);
      await p.cerrar();
    }
  };

  const trabajos = [];
  for (const [lado, raiz] of [antes, despues].entries()) {
    mkdirSync(join(salida, lado ? 'despues' : 'antes'));
    for (const ruta of await rutasDe(navegador, bases[lado], raiz)) for (const ancho of ANCHOS) trabajos.push({ lado, ruta, ancho });
  }
  await enParalelo(trabajos, t => capturar(t.lado, t.ruta, t.ancho));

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
  // Chrome, con varias pestañas, a veces pinta mal una captura: lo distinto se vuelve a sacar de a una.
  const dudosas = new Set(diferencias.map(d => d.split(' | ')).map(([pagina, , ancho]) => `${pagina} ${parseInt(ancho)}`));
  for (const t of trabajos) if (dudosas.has(`${t.ruta.replace('muestras/', '')} ${t.ancho}`)) await capturar(t.lado, t.ruta, t.ancho);
  if (dudosas.size) await comparar();
});

for (const p of problemas) console.log(`  ! ${p}`);
for (const d of diferencias) console.log(`  ≠ ${d}`);
console.log(`${capturas[0].size} capturas antes (${ref}), ${capturas[1].size} después: ${diferencias.length} con diferencias, ${((Date.now() - inicio) / 1000).toFixed(1)} s.\nImágenes en ${salida}`);
process.exitCode = diferencias.length || problemas.size ? 1 : 0;
