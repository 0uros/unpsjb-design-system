// Recalcula cada cifra "N:1" de DESIGN.md y diseno/*.md con los colores del encabezado.
//
// Cada cifra se asocia a sus colores por el texto que la rodea (no por el número de
// línea): la frase lleva {} donde va la cifra y tiene que aparecer una sola vez.
// Un par es [texto, fondo, mínimo]. Mínimo: 4.5 texto, 3 texto grande y controles,
// null si el documento la da como contraejemplo o como dato.
// Un color es un token del encabezado, "#rrggbb" ajeno (tiene que estar en la frase)
// o una mezcla [color, opacidad, fondo]. Una lista en { todos } son varios fondos:
// la cifra es la del peor.
// La cifra escrita es la medida redondeada a sus decimales. Si le sigue "o más" es una
// garantía: va truncada hacia abajo.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { leerColor, componer, contraste, coloresDelEncabezado } from './color.mjs';

const CLAROS = ['fondo', 'panel', 'capa', 'tinte'];
const PALETA = [...CLAROS, 'oscuro-fondo', 'oscuro-panel', 'oscuro-capa'];
// Marca de agua al 8%: toma el color del texto de la franja (tinta; en oscuro, oscuro-tinta).
const conMarca = PALETA.map(f => [f.startsWith('oscuro-') ? 'oscuro-tinta' : 'tinta', 0.08, f]);

// Barra de la cámara sobre imagen blanca: el color y su opacidad salen de unpsjb-video.css.
const BARRA = ['--color-video-barra', 1, 'papel'];
const BORDE = ['linea-control', 0.7, 'tinta-2'];              // --plano-borde
const BORDE_OSCURO = ['oscuro-linea-control', 0.7, 'oscuro-tinta-2'];

const D = 'DESIGN.md';
export const TABLA = [
  // 3.B y 3.C
  [D, 'como texto sobre fondo claro ({})', ['acento', 'panel', null]],
  [D, '| Texto principal. | {} sobre `fondo` |', ['tinta', 'fondo', 4.5]],
  [D, 'permitido para texto. | {} sobre `capa` |', ['tinta-2', 'capa', 4.5]],
  [D, 'saber dónde escribir. | {} sobre `panel` |', ['linea-control', 'panel', 3]],
  [D, 'de las tarjetas (`linea`, `#d6dfea`) da {}', ['linea', 'panel', null]],
  // 3.D
  [D, 'ítem activo. | {} |', ['texto-sobre-banda', 'primario', 4.5]],
  [D, 'navegación inactivos. | {} |', ['texto-sobre-banda-2', 'primario', 4.5]],
  [D, 'no sobre la banda.) | {} |', ['acento', 'primario', 3]],
  // 3.E
  [D, '| `#047857` ({}) |', ['exito', 'panel', 4.5]],
  [D, '({} sobre blanco, {} sobre `--color-capa`)', ['advertencia-texto', 'panel', 4.5], ['advertencia-texto', 'capa', 4.5]],
  [D, '| `#be123c` ({}) |', ['error-texto', 'panel', 4.5]],
  [D, '| `#004992` ({}) |', ['primario', 'panel', 4.5]],
  [D, 'el ícono blanco da {} y la placa', ['texto-sobre-relleno', 'advertencia', 3]],
  [D, 'tanto en claro ({}) como en oscuro ({} sobre `oscuro-panel`)', ['advertencia', 'panel', 3], ['advertencia', 'oscuro-panel', 3]],
  [D, 'como texto da {} sobre blanco, pero baja a {} sobre `fondo` y a {} sobre el tinte',
    ['error', 'panel', 4.5], ['error', 'fondo', null], ['error', ['error', 0.12, 'panel'], null]],
  [D, '({} o más en todos los fondos)', ['error-texto', { todos: [...CLAROS, ['error', 0.12, 'panel']] }, 4.5]],
  // 3.E, texto sobre rellenos y selección
  [D, '| Botón primario, destructivo y éxito | {}, {} y {} | {} sobre el primario |',
    ['texto-sobre-relleno', 'primario', 4.5], ['texto-sobre-relleno', 'error', 4.5], ['texto-sobre-relleno', 'exito', 4.5],
    ['texto-sobre-relleno', 'oscuro-primario-relleno', 4.5]],
  [D, '| Relleno de información | {} | {} |',
    ['texto-sobre-info', 'primario', 4.5], ['oscuro-texto-sobre-info', 'oscuro-primario-texto', 4.5]],
  [D, '| Texto seleccionado (`::selection`) | {} (`tinta` sobre `tinte`) | {} |',
    ['tinta', 'tinte', 4.5], ['texto-sobre-seleccion', 'seleccion', 4.5]],
  // 3.F
  [D, '| `#6f86a1` | {} sobre `oscuro-panel` |', ['oscuro-linea-control', 'oscuro-panel', 3]],
  [D, '| `#e9eff6` | {} sobre `oscuro-panel` |', ['oscuro-tinta', 'oscuro-panel', 4.5]],
  [D, '| `#a3b4c8` | {} sobre `oscuro-capa` |', ['oscuro-tinta-2', 'oscuro-capa', 4.5]],
  [D, 'Links y texto azul: {} sobre `oscuro-panel`', ['oscuro-primario-texto', 'oscuro-panel', 4.5]],
  [D, '{} sobre `oscuro-panel`, {} sobre `oscuro-capa`, {} sobre `oscuro-fondo`; el texto blanco encima da {}',
    ['oscuro-primario-relleno', 'oscuro-panel', 3], ['oscuro-primario-relleno', 'oscuro-capa', 3],
    ['oscuro-primario-relleno', 'oscuro-fondo', 3], ['texto-sobre-relleno', 'oscuro-primario-relleno', 4.5]],
  [D, 'Con `#004992` daría {} contra el panel oscuro', ['primario', 'oscuro-panel', null]],
  // 3.G
  [D, 'el texto blanco da {} aun sobre una foto toda blanca', ['papel', ['velo-foto', 1, 'papel'], 4.5]],
  [D, '`tinta-2` sigue dando {} o más en cualquier fondo', [{ claroUOscuro: 'tinta-2' }, { todos: conMarca }, 4.5]],
  // 3.H
  ...[1, 2, 3, 4, 5].map(n => [D, new RegExp(`^\\| \`cat-${n}\` \\| \`#\\w+\`[^(|]*\\(\\{\\}\\)[^|]*\\| \`#\\w+\` \\(\\{\\}\\)`),
    [`cat-${n}`, 'panel', 4.5], [`oscuro-cat-${n}`, 'oscuro-panel', 4.5]]),
  // 7 a 9
  [D, 'no llega a 3:1 ({}): por eso', ['acento', 'panel', null]],
  [D, 'para que el texto ámbar mantenga {}', ['advertencia-texto', ['advertencia', 0.06, 'panel'], 4.5]],
  [D, 'blanco sobre ámbar da {}', ['texto-sobre-relleno', 'advertencia', 3]],
  [D, 'El naranja solo da {} contra blanco', ['acento', 'panel', null]],
  [D, 'le da contraste ({}) y el naranja contrasta contra el azul ({})', ['primario', 'panel', 3], ['acento', 'primario', 3]],
  [D, '({} sobre la banda, {} sobre `oscuro-panel`)', ['acento', 'primario', 3], ['acento', 'oscuro-panel', 3]],
  // diseno/
  ['diseno/16-agenda-y-camaras.md', 'el texto, blanco, da {} o más', ['papel', BARRA, 4.5]],
  ['diseno/16-agenda-y-camaras.md', 'los íconos de estado, {} o más sobre una imagen blanca',
    [{ todos: ['oscuro-exito-texto', 'oscuro-primario-texto', 'oscuro-error-texto'] }, BARRA, 3]],
  ['diseno/16-agenda-y-camaras.md', '(`--color-video-tinta-invertida` sobre `--color-video-texto`, {})', ['tinta', 'papel', 4.5]],
  ['diseno/17-paginas-publicas.md', 'sobre celeste o naranja, como en los mosaicos de otros sitios, da {}', ['papel', 'acento', null]],
  ['diseno/17-paginas-publicas.md', 'el texto blanco baja a {} sobre una zona clara', ['papel', ['papel-tinta', 0.4, 'papel'], null]],
  ['diseno/17-paginas-publicas.md', 'el texto encima da {} en claro y {} en oscuro',
    ['oscuro-tinta-2', ['oscuro-tinta-2', 0.06, 'oscuro'], 4.5], ['oscuro-tinta-2', ['oscuro-tinta-2', 0.06, 'oscuro-oscuro'], 4.5]],
  ['diseno/21-planos.md', 'en `exito` con el texto en blanco ({})', ['texto-sobre-relleno', 'exito', 4.5]],
  ['diseno/21-planos.md', 'con `tinta-2`: {} sobre `capa` y {} sobre `panel`; en oscuro, {} y {}.',
    [BORDE, 'capa', 3], [BORDE, 'panel', 3], [BORDE_OSCURO, 'oscuro-fondo', 3], [BORDE_OSCURO, 'oscuro-capa', 3]],
  ['diseno/21-planos.md', '`linea-control` sola da {} sobre `capa`', ['linea-control', 'capa', null]],
];

const CIFRA = /(?<!\d)(?<!\d[.,])(\d+(?:[.,]\d+)?):1(?!\d)/g;
// Las mismas cifras escritas de otra manera ("2.0 : 1", "2,0∶1", "**2.0**:1", "de 2.0 a 1"):
// no se medirían, así que son falla. "2.0/1" queda afuera: chocaría con fechas y fracciones.
const OTRA_FORMA = /(?<!\d)(?<!\d[.,])\d+(?:[.,]\d+)?[*_`~]*(?:\s*[:∶：꞉]\s*[*_`~]*1(?![\d])|\s+a\s+[*_`~]*1(?![\p{L}\d]|[.,:]\d))/gu;
const escapar = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function aRegex(frase) {
  const hueco = '(\\d+(?:[.,]\\d+)?):1';
  if (frase instanceof RegExp) return new RegExp(frase.source.replaceAll('\\{\\}', hueco), 'gd');
  return new RegExp(frase.split('{}').map(escapar).join(hueco), 'gd');
}

export async function revisar({ raiz, excepciones }) {
  const errores = [], avisos = new Set(), usadas = new Set();
  const colores = coloresDelEncabezado(readFileSync(join(raiz, D), 'utf8'));
  errores.push(...colores.errores);
  const video = readFileSync(join(raiz, 'sistema/unpsjb-video.css'), 'utf8');
  const archivos = [D, ...readdirSync(join(raiz, 'diseno')).filter(f => f.endsWith('.md')).sort().map(f => `diseno/${f}`)];
  const lineas = new Map(archivos.map(a => [a, readFileSync(join(raiz, a), 'utf8').split('\n')]));

  const cifras = [];   // { archivo, linea, col, escrito, cubierta }
  for (const [archivo, ls] of lineas)
    ls.forEach((l, i) => {
      const bien = new Set([...l.matchAll(CIFRA)].map(m => m.index));
      for (const m of l.matchAll(OTRA_FORMA))
        if (!bien.has(m.index) || !/^[\d.,]+:1$/.test(m[0]))
          errores.push(`${archivo}:${i + 1}: cifra escrita como "${m[0]}": va como N:1, así se puede medir`);
      for (const m of l.matchAll(CIFRA)) cifras.push({ archivo, linea: i + 1, col: m.index, escrito: m[1], oMas: l.slice(m.index + m[0].length).startsWith(' o más'), cubierta: false });
    });

  // Las cifras que captura una frase, o un error si no aparece exactamente una vez.
  function buscar(archivo, frase) {
    const re = aRegex(frase);
    const halladas = (lineas.get(archivo) ?? []).flatMap((l, i) => [...l.matchAll(re)].map(m => ({ m, linea: i + 1, texto: l })));
    if (halladas.length !== 1) return { veces: halladas.length };
    const { m, linea, texto } = halladas[0];
    const capturadas = m.indices.slice(1).map(([col]) => cifras.find(c => c.archivo === archivo && c.linea === linea && c.col === col));
    const dentro = cifras.filter(c => c.archivo === archivo && c.linea === linea && c.col >= m.index && c.col < m.index + m[0].length);
    return { veces: 1, linea, texto, capturadas, dentro };
  }

  function color(spec, texto) {
    if (Array.isArray(spec)) return componer(color(spec[0], texto), color(spec[2], texto), spec[1]);
    if (spec.startsWith('#')) {
      if (!texto.toLowerCase().includes(spec)) throw new Error(`el color ajeno ${spec} ya no está escrito en la frase`);
      const token = [...colores].find(([, c]) => c.valor.toLowerCase() === spec)?.[0];
      if (token) throw new Error(`${spec} está en el encabezado como "${token}": la tabla tiene que usar el token`);
      return leerColor(spec);
    }
    if (spec.startsWith('--')) {
      const c = leerColor(video.match(new RegExp(`${spec}:\\s*([^;]+);`))?.[1] ?? '');
      if (!c) throw new Error(`no se puede leer ${spec} en sistema/unpsjb-video.css`);
      return c;
    }
    const c = colores.get(spec);
    if (!c) throw new Error(`el color "${spec}" no está en el encabezado de DESIGN.md`);
    return leerColor(c.valor);
  }
  const nombre = s => Array.isArray(s) ? `${nombre(s[0])} al ${Math.round(s[1] * 100)}% sobre ${nombre(s[2])}` : s;

  // Todas las combinaciones texto/fondo de un par.
  function combinaciones(t, f) {
    if (f.todos) return f.todos.map(fondo => {
      // tinta-2 sobre un fondo oscuro es oscuro-tinta-2
      const oscuro = Array.isArray(fondo) && fondo[2].startsWith('oscuro-');
      return [t.claroUOscuro ? (oscuro ? 'oscuro-' : '') + t.claroUOscuro : t, fondo];
    });
    if (t.todos) return t.todos.map(texto => [texto, f]);
    return [[t, f]];
  }

  let revisadas = 0;
  for (const [archivo, frase, ...pares] of TABLA) {
    const r = buscar(archivo, frase);
    const como = frase instanceof RegExp ? frase.source : frase;
    if (r.veces !== 1) {
      errores.push(`${archivo}: la tabla de contrastes.mjs espera "${como}" una vez y aparece ${r.veces}`);
      continue;
    }
    r.capturadas.forEach((cifra, i) => {
      const [t, f, minimo] = pares[i];
      if (!cifra || cifra.cubierta) return errores.push(`${archivo}:${r.linea}: la cifra ${i + 1} de "${como}" está asociada dos veces`);
      cifra.cubierta = true;
      revisadas++;
      const donde = `${archivo}:${cifra.linea}: escrito ${cifra.escrito}:1`;
      try {
        const medidas = combinaciones(t, f).map(([a, b]) => {
          for (const x of [a, b].flat()) if (typeof x === 'string' && x.startsWith('#')) avisos.add(`${archivo}:${cifra.linea}: ${x} no es un color del encabezado`);
          const fondo = color(b, r.texto);
          return { par: `${nombre(a)} / ${nombre(b)}`, v: contraste(componer(color(a, r.texto), fondo), fondo) };
        });
        const peor = medidas.reduce((p, q) => (q.v < p.v ? q : p));
        const decimales = cifra.escrito.split(/[.,]/)[1]?.length ?? 0;
        const escala = 10 ** decimales;
        const esperado = cifra.oMas ? Math.floor(peor.v * escala) / escala : peor.v;
        if (esperado.toFixed(decimales) !== Number(cifra.escrito.replace(',', '.')).toFixed(decimales))
          errores.push(`${donde}${cifra.oMas ? ' o más' : ''}, medido ${peor.v.toFixed(2)}:1 (${peor.par})`);
        // Redondear no puede hacer que parezca que llega a un umbral de WCAG.
        const umbral = [4.5, 3].find(u => Number(cifra.escrito.replace(',', '.')) >= u && peor.v < u);
        if (umbral) errores.push(`${donde}, que llega a ${umbral}:1, pero mide ${peor.v.toFixed(2)}:1 (${peor.par}) y no llega`);
        for (const { par, v } of medidas) {
          if (minimo === null || v >= minimo) continue;
          if (excepciones.some(e => e.clave === par)) usadas.add(par);
          else errores.push(`${donde}, pero ${par} da ${v.toFixed(2)}:1 y el mínimo es ${minimo}:1`);
        }
      } catch (e) {
        errores.push(`${donde}: ${e.message}`);
      }
    });
  }

  // Exclusiones: "archivo: frase", con las cifras escritas: si cambian, dejan de estar excluidas.
  for (const e of excepciones) {
    const m = e.clave.match(/^(DESIGN\.md|diseno\/[^:]+): (.+)$/);
    if (!m) continue;
    const r = buscar(m[1], m[2]);
    if (r.veces > 1) errores.push(`La exclusión "${e.clave}" aparece ${r.veces} veces: alargar la frase`);
    if (r.veces !== 1 || !r.dentro.length || r.dentro.some(c => c.cubierta)) continue;
    if (e.motivo.startsWith('Es el umbral de WCAG') && r.dentro.some(c => !['3', '4.5'].includes(c.escrito)))
      errores.push(`${m[1]}:${r.linea}: "${e.clave}" se excluye como umbral de WCAG, que es 3:1 o 4.5:1`);
    for (const c of r.dentro) c.cubierta = true;
    usadas.add(e.clave);
  }

  for (const c of cifras.filter(c => !c.cubierta))
    errores.push(`${c.archivo}:${c.linea}: cifra ${c.escrito}:1 sin asociar a sus colores (tabla de contrastes.mjs) ni excluida`);

  return { errores, avisos: [...avisos], usadas: [...usadas], resumen: `${revisadas} de ${cifras.length} cifras medidas, ${usadas.size} excepciones` };
}
