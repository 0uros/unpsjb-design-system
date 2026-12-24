// Los colores del encabezado de DESIGN.md contra las variables de sistema/unpsjb.css,
// y los dos bloques de modo oscuro de cada hoja entre sí.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { leerColor, coloresDelEncabezado } from './color.mjs';

// Qué vale cada variable --color-* en claro y en oscuro. Un valor es una clave del
// encabezado, [clave, opacidad], o un literal que el encabezado no lista (con "=").
// Una variable que no esté acá, o declarada en un lugar no previsto, es falla.
const igualEnLosDos = clave => [clave, clave];
const conOscuro = clave => [clave, `oscuro-${clave}`];
const VARIABLES = {
  '--color-primario': igualEnLosDos('primario'),
  '--color-primario-hover': igualEnLosDos('primario-hover'),
  '--color-acento': igualEnLosDos('acento'),
  '--color-banda': igualEnLosDos('primario'),
  '--color-sobre-banda': igualEnLosDos('texto-sobre-banda'),
  '--color-sobre-banda-2': igualEnLosDos('texto-sobre-banda-2'),
  '--color-fondo': conOscuro('fondo'),
  '--color-panel': conOscuro('panel'),
  '--color-capa': conOscuro('capa'),
  '--color-tinte': ['tinte', ['oscuro-primario-texto', 0.12]],
  '--color-tinta': conOscuro('tinta'),
  '--color-tinta-2': conOscuro('tinta-2'),
  '--color-linea': conOscuro('linea'),
  '--color-linea-control': conOscuro('linea-control'),
  '--color-primario-texto': ['primario', 'oscuro-primario-texto'],
  '--color-primario-relleno': ['primario', 'oscuro-primario-relleno'],
  '--color-primario-relleno-hover': ['primario-hover', 'oscuro-primario-relleno-hover'],
  '--color-exito': igualEnLosDos('exito'),
  '--color-exito-texto': ['exito', 'oscuro-exito-texto'],
  '--color-advertencia': igualEnLosDos('advertencia'),
  '--color-advertencia-texto': conOscuro('advertencia-texto'),
  '--color-error': igualEnLosDos('error'),
  '--color-error-hover': igualEnLosDos('error-hover'),
  '--color-error-texto': conOscuro('error-texto'),
  '--color-info': ['primario', 'oscuro-primario-texto'],
  ...Object.fromEntries(['cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'serie-1', 'serie-2', 'serie-3', 'serie-4', 'serie-5', 'serie-otros']
    .map(n => [`--color-${n}`, conOscuro(n)])),
  // El toast va invertido respecto de la página.
  '--color-toast-fondo': ['tinta', 'oscuro-tinta'],
  '--color-toast-texto': ['panel', 'tinta'],
  '--color-toast-exito': ['oscuro-exito-texto', 'exito'],
  '--color-toast-advertencia': ['oscuro-advertencia-texto', 'advertencia'],
  '--color-toast-error': ['oscuro-error-texto', 'error-hover'],
  '--color-velo': [['tinta', 0.6], '=rgb(2 8 16 / 0.7)'],
  '--color-oscuro': ['oscuro', 'oscuro-oscuro'],
  '--color-borde-oscuro': ['=transparent', 'oscuro-linea'],
  '--color-velo-foto': igualEnLosDos('velo-foto'),
  '--color-foto-fondo': igualEnLosDos('papel-tinta'),
  '--color-sobre-relleno': igualEnLosDos('texto-sobre-relleno'),
  '--color-sobre-info': ['texto-sobre-info', 'oscuro-texto-sobre-info'],
  '--color-seleccion': igualEnLosDos('seleccion'),
  '--color-sobre-seleccion': igualEnLosDos('texto-sobre-seleccion'),
};

// En papel valen los claros, salvo estos.
const PAPEL = {
  '--color-fondo': 'papel', '--color-panel': 'papel', '--color-tinta': 'papel-tinta',
  '--color-tinta-2': 'papel-tinta-2', '--color-linea': 'papel-linea',
};
const UNA_TINTA = {
  '--color-capa': 'papel',
  ...Object.fromEntries(['tinta-2', 'linea', 'linea-control', 'primario-texto', 'exito-texto', 'advertencia-texto', 'error-texto']
    .map(n => [`--color-${n}`, 'papel-tinta'])),
};
const VIDEO = {
  '--color-video-fondo': 'papel-tinta', '--color-video-texto': 'papel', '--color-video-texto-hover': 'tinte',
  '--color-video-tinta-invertida': 'tinta', '--color-video-barra': ['papel-tinta', 0.75],
  '--color-video-exito': 'oscuro-exito-texto', '--color-video-info': 'oscuro-primario-texto', '--color-video-error': 'oscuro-error-texto',
};

const claros = p => VARIABLES[p]?.[0];
const oscuros = p => VARIABLES[p]?.[1];
const papel = p => PAPEL[p] ?? claros(p);

// Los únicos lugares donde se puede declarar un --color-*: "hoja | reglas @ | selector".
const DARK = '@media (prefers-color-scheme: dark)';
const LUGARES = {
  'unpsjb.css |  | :root': claros,
  [`unpsjb.css | ${DARK} | :root:not([data-tema="claro"])`]: oscuros,
  'unpsjb.css |  | :root[data-tema="oscuro"]': oscuros,
  'unpsjb.css |  | .franja--oscura, .pie--oscuro': oscuros,
  'unpsjb.css | @media print | .franja--oscura.franja--oscura, .pie--oscuro.pie--oscuro': papel,
  'unpsjb.css | @media print | :root:root:root': papel,
  'unpsjb-documentos.css |  | .hoja': papel,
  'unpsjb-documentos.css |  | .hoja--una-tinta': p => UNA_TINTA[p],
  'unpsjb-video.css |  | :root': p => VIDEO[p],
  'unpsjb-cartelera.css |  | .cartelera-qr': p => ({ '--color-qr-fondo': 'papel' })[p],
};

const SEGUN_SISTEMA = ':root:not([data-tema="claro"])';
const FORZADO = ':root[data-tema="oscuro"]';

// CSS → [{ selector, dentro: [reglas @ que la envuelven], decls: [{ prop, valor, linea }] }]
function reglas(css) {
  const limpio = css.replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '));
  const salida = [], pila = [];
  let texto = '', linea = 1, desde = 1;
  const declarar = () => {
    const i = texto.indexOf(':');
    const regla = pila.at(-1);
    if (regla && i > 0) regla.decls.push({ prop: texto.slice(0, i).trim(), valor: texto.slice(i + 1).trim().replace(/\s+/g, ' '), linea: desde });
    texto = '';
  };
  let comillas = '', parentesis = 0;
  for (const c of limpio) {
    if (c === '\n') linea++;
    if (!texto.trim()) desde = linea;
    if (comillas) { if (c === comillas) comillas = ''; }
    else if (c === '"' || c === "'") comillas = c;
    else if (c === '(') parentesis++;
    else if (c === ')') parentesis--;
    else if (!parentesis && c === '{') {
      const selector = texto.trim().replace(/\s+/g, ' ');
      pila.push({ selector, dentro: pila.map(r => r.selector), decls: [] });
      texto = '';
      continue;
    } else if (!parentesis && c === ';') { declarar(); continue; }
    else if (!parentesis && c === '}') {
      declarar();
      const regla = pila.pop();
      if (regla) salida.push(regla);
      continue;
    }
    texto += c;
  }
  return salida;
}

// Junta las declaraciones de los dos caminos al modo oscuro, por lo que sigue a :root.
function bloquesOscuros(todas) {
  const sistema = new Map(), forzado = new Map();
  for (const r of todas) {
    const enOscuro = r.dentro.some(s => /prefers-color-scheme:\s*dark/.test(s));
    const prefijo = enOscuro ? SEGUN_SISTEMA : FORZADO;
    if (!enOscuro && !r.selector.includes(FORZADO)) continue;
    const mapa = enOscuro ? sistema : forzado;
    const clave = r.selector.includes(prefijo) ? r.selector.replaceAll(prefijo, ':root') : `${r.selector} (sin ${prefijo})`;
    if (!mapa.has(clave)) mapa.set(clave, new Map());
    for (const d of r.decls) mapa.get(clave).set(d.prop, d);
  }
  return { sistema, forzado };
}

export async function revisar({ raiz, excepciones }) {
  const usadas = new Set();
  const colores = coloresDelEncabezado(readFileSync(join(raiz, 'DESIGN.md'), 'utf8'));
  const errores = [...colores.errores];
  const fallar = (clave, mensaje) => {
    if (excepciones.some(e => e.clave === clave)) usadas.add(clave);
    else errores.push(mensaje);
  };

  // Claves del encabezado y tablas, en las dos direcciones.
  const nombradas = new Set([...Object.values(VARIABLES).flat(), ...Object.values(PAPEL), ...Object.values(UNA_TINTA), ...Object.values(VIDEO)]
    .flat().filter(v => typeof v === 'string' && !v.startsWith('=')));
  for (const clave of nombradas) if (!colores.has(clave)) errores.push(`DESIGN.md: falta el color "${clave}" en el encabezado`);
  for (const [clave, { valor, linea }] of colores)
    if (!nombradas.has(clave)) fallar(clave, `DESIGN.md:${linea}: ${clave} (${valor}) no corresponde a ninguna variable (tablas de tokens.mjs)`);

  const color = v => v.toLowerCase() === 'transparent' ? 'transparent' : String(leerColor(v) ?? v);
  function esperado(ref) {
    if (typeof ref === 'string' && ref.startsWith('=')) return { texto: ref.slice(1), v: color(ref.slice(1)) };
    const [clave, alfa] = [ref].flat();
    const c = colores.get(clave);
    if (!c) return null;   // ya se avisó que falta
    const rgba = leerColor(c.valor);
    if (alfa !== undefined) rgba[3] = alfa;
    return { texto: `${clave}${alfa === undefined ? '' : ` al ${alfa * 100}%`} (${c.valor})`, v: String(rgba) };
  }
  // Sigue las variables que apuntan a otra con var().
  function resolver(valor, decls, vistos = new Set()) {
    const nombre = valor.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1];
    if (!nombre || vistos.has(nombre) || !decls.has(nombre)) return valor;
    return resolver(decls.get(nombre).valor, decls, vistos.add(nombre));
  }

  let pares = 0, revisadas = 0;
  const vistas = { claro: new Map(), sistema: new Map(), forzado: new Map() };
  const hojas = readdirSync(join(raiz, 'sistema')).filter(f => f.endsWith('.css')).sort();
  for (const hoja of hojas) {
    const todas = reglas(readFileSync(join(raiz, 'sistema', hoja), 'utf8'));
    const { sistema, forzado } = bloquesOscuros(todas);
    for (const clave of new Set([...sistema.keys(), ...forzado.keys()])) {
      const a = sistema.get(clave) ?? new Map(), b = forzado.get(clave) ?? new Map();
      pares++;
      for (const prop of new Set([...a.keys(), ...b.keys()])) {
        const x = a.get(prop), y = b.get(prop);
        if (x?.valor === y?.valor) continue;
        errores.push(`sistema/${hoja}:${(x ?? y).linea}: los bloques oscuros de "${clave}" difieren en ${prop}: `
          + `según el sistema ${x?.valor ?? '(falta)'}, forzado ${y ? `${y.valor} (línea ${y.linea})` : '(falta)'}`);
      }
    }

    const raizClara = todas.filter(r => r.selector === ':root' && !r.dentro.length).flatMap(r => r.decls);
    if (hoja === 'unpsjb.css') {
      vistas.claro = new Map(raizClara.map(d => [d.prop, d]));
      vistas.forzado = forzado.get(':root') ?? new Map();
      vistas.sistema = sistema.get(':root') ?? new Map();
    }
    // Cada declaración, una por una: así una segunda que pise a la primera también se ve.
    for (const regla of todas) {
      const lugar = `${hoja} | ${regla.dentro.join(' > ')} | ${regla.selector}`;
      const propias = new Map([...raizClara, ...regla.decls].map(d => [d.prop, d]));
      for (const d of regla.decls) {
        if (!d.prop.startsWith('--color-')) continue;
        revisadas++;
        const clave = `${hoja} | ${regla.selector} | ${d.prop}`;
        const donde = `sistema/${hoja}:${d.linea}: ${d.prop}`;
        const ref = LUGARES[lugar]?.(d.prop);
        if (ref === undefined) {
          fallar(clave, `${donde} no está prevista en "${[...regla.dentro, regla.selector].join(' ')}" (tablas de tokens.mjs)`);
          continue;
        }
        const e = esperado(ref), valor = resolver(d.valor, propias);
        if (e && color(valor) !== e.v) fallar(clave, `${donde} vale ${valor} en "${regla.selector}" y tiene que ser ${e.texto}`);
      }
    }
  }

  // Que no falte ninguna: en claro todas; en oscuro, las que cambian, en los dos bloques.
  for (const [prop, [c, o]] of Object.entries(VARIABLES)) {
    if (!vistas.claro.has(prop)) errores.push(`sistema/unpsjb.css: falta ${prop} en :root`);
    if (String(c) === String(o)) continue;
    for (const [bloque, nombre] of [['sistema', 'según el sistema'], ['forzado', 'forzado']])
      if (!vistas[bloque].has(prop)) errores.push(`sistema/unpsjb.css: falta ${prop} en el bloque oscuro ${nombre}`);
  }

  return { errores, avisos: [], usadas: [...usadas], resumen: `${colores.size} colores del encabezado, ${revisadas} declaraciones, ${pares} pares de bloques oscuros` };
}
