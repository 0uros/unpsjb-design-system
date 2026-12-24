// Valores sueltos en las hojas de sistema/ (y sus subcarpetas): colores hex fuera
// de una variable --color-*, z-index sin un token --capa-* de unpsjb.css, letra de
// pantalla de menos de 13px y hojas sin cerrar.
// De los colores solo se miran los hex: rgb(), hsl() y los nombres de color, no.
// Dentro de url(data:…) se miran los hex escritos (# o %23), no lo que va en base64.
// --u (cartelera) vale 1px por definición y no se redefine fuera de su hoja.
// La impresión (@media print y @page) y los comentarios no cuentan.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MINIMO = 13;
// Unidad de cartelera: vale 1px en la resolución de diseño (1920×1080 o 1080×1920).
const FIJAS = { '--u': '1px' };
const HOJA_CAPAS = 'sistema/unpsjb.css';
const HOJA_U = 'sistema/unpsjb-cartelera.css';
const TOPE = 256;   // combinaciones de variables; pasado esto es error, no se recorta
const PX = { px: 1, rem: 16, pt: 4 / 3, pc: 16, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, q: 96 / 101.6 };
const CLAVES = { 'xx-small': '9px', 'x-small': '10px', small: '13px', medium: '16px', large: '18px', 'x-large': '24px', 'xx-large': '32px', 'xxx-large': '48px', smaller: '0.83em', larger: '1.2em' };
const GLOBALES = /^(inherit|unset|revert|revert-layer|initial)$/i;

const blanco = t => t.replace(/[^\n]/g, ' ');

// Borra los comentarios sin mover nada de lugar. Cadenas y url() quedan enteras.
const sinComentarios = css => css.replace(
  /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'|url\(\s*[^"'\s)][^)]*\)/gi,
  t => (t.startsWith('/*') ? blanco(t) : t));

const esImpresion = cabecera => /^@page\b/i.test(cabecera) ||
  (/^@media\b/i.test(cabecera) && cabecera.slice(6).split(',').every(q => /^\s*(only\s+)?print\b/i.test(q)));

// Recorre por bloques: devuelve las declaraciones de pantalla con su selector y
// lo que haya quedado sin cerrar (o cerrado de más).
function declaraciones(css) {
  const limpio = sinComentarios(css);
  const salida = [];
  const pila = [];
  const roto = [];
  // Un comentario abierto se come todo lo que sigue.
  const abierto = /\/\*(?:(?!\*\/)[\s\S])*$/.exec(css.replace(/\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/g, blanco));
  let desde = 0, parentesis = 0, comilla = '';
  const linea = i => limpio.slice(0, i).split('\n').length;
  if (abierto) roto.push({ linea: linea(abierto.index), que: 'comentario' });
  const cerrar = hasta => {
    const m = /^(\s*)(-{2}[^\s:]+|[a-zA-Z-]+)(\s*:)([\s\S]*)$/.exec(limpio.slice(desde, hasta));
    if (!m || !pila.length || pila.some(esImpresion)) return;
    const inicio = desde + m[1].length + m[2].length + m[3].length;
    salida.push({
      propiedad: m[2].startsWith('--') ? m[2] : m[2].toLowerCase(),
      valor: m[4],
      selector: pila.join(' > '),
      linea: linea(desde + m[1].length),
      lineaEn: i => linea(inicio + i),
    });
  };
  for (let i = 0; i < limpio.length; i++) {
    const c = limpio[i];
    if (c === '\\') i++;
    else if (comilla) {
      if (c === '\n') roto.push({ linea: linea(i), que: 'comilla' });
      if (c === comilla || c === '\n') comilla = '';
    }
    else if (c === '"' || c === "'") comilla = c;
    else if (c === '(') parentesis++;
    else if (c === ')') parentesis--;
    else if (parentesis > 0) continue;
    else if (c === '{') { pila.push(limpio.slice(desde, i).trim().replace(/\s+/g, ' ')); desde = i + 1; }
    else if (c === ';' || c === '}') {
      cerrar(i);
      if (c === '}' && pila.pop() === undefined) roto.push({ linea: linea(i), que: 'llave de más' });
      desde = i + 1;
    }
  }
  cerrar(limpio.length);   // el navegador aplica la última declaración aunque falte el cierre
  const fin = linea(limpio.length);
  if (pila.length) roto.push({ linea: fin, que: 'bloque' });
  if (parentesis) roto.push({ linea: fin, que: 'paréntesis' });
  if (comilla) roto.push({ linea: fin, que: 'comilla' });
  return { lista: salida, roto };
}

// Parte un valor por espacios y "/" sin meterse dentro de los paréntesis.
function partes(valor, separador = /[\s/]/) {
  const lista = [''];
  let p = 0;
  for (const c of valor) {
    if (c === '(') p++;
    if (c === ')') p--;
    if (!p && separador.test(c)) lista.push('');
    else lista[lista.length - 1] += c;
  }
  return lista.map(t => t.trim()).filter(Boolean);
}

// Reemplaza var() por cada una de sus definiciones (todas cuentan).
// Devuelve null si son demasiadas combinaciones o las variables se muerden la cola.
function expandir(valor, variables, nivel = 0) {
  const i = valor.indexOf('var(');
  if (i < 0) return [valor];
  if (nivel > 20) return null;
  let j = i + 4;
  for (let p = 1; j < valor.length && p; j++) p += valor[j] === '(' ? 1 : valor[j] === ')' ? -1 : 0;
  const dentro = valor.slice(i + 4, j - 1);
  const coma = dentro.indexOf(',');
  const nombre = (coma < 0 ? dentro : dentro.slice(0, coma)).trim();
  let opciones = FIJAS[nombre] ? [FIJAS[nombre]] : [...(variables.get(nombre) ?? [])];
  if (!opciones.length && coma >= 0) opciones = [dentro.slice(coma + 1).trim()];
  if (!opciones.length) opciones = [`sin-definir(${nombre})`];
  const casos = [];
  for (const o of opciones) {
    const mas = expandir(valor.slice(0, i) + o + valor.slice(j), variables, nivel + 1);
    if (!mas || casos.push(...mas) > TOPE) return null;
  }
  return casos;
}

// Tamaño en px como { min, exacto }: el piso que se puede asegurar. null = no se sabe.
function medir(texto) {
  const fichas = texto.toLowerCase().match(/(\d*\.\d+|\d+)([a-z]+|%)?|[a-z-]+\(|[-+*/(),]|\S/g) ?? [];
  let i = 0;
  const suma = () => {
    let a = producto();
    while (fichas[i] === '+' || fichas[i] === '-') {
      const op = fichas[i++], b = producto();
      if (!a || !b || (op === '-' && !b.exacto)) a = null;
      else a = { min: op === '+' ? a.min + b.min : a.min - b.min, exacto: a.exacto && b.exacto };
    }
    return a;
  };
  const producto = () => {
    let a = termino();
    while (fichas[i] === '*' || fichas[i] === '/') {
      const op = fichas[i++], b = termino();
      if (!a || !b || (op === '/' && (!b.exacto || !b.min))) a = null;
      else if (!(a.exacto && b.exacto) && (a.min < 0 || b.min < 0)) a = null;   // negativo × no exacto: sin piso
      else a = { min: op === '*' ? a.min * b.min : a.min / b.min, exacto: a.exacto && b.exacto };
    }
    return a;
  };
  const termino = () => {
    const f = fichas[i++] ?? '';
    if (f === '-') { const a = termino(); return a?.exacto ? { min: -a.min, exacto: true } : null; }
    if (f.endsWith('(')) {
      const args = [suma()];
      while (fichas[i] === ',') { i++; args.push(suma()); }
      if (fichas[i++] !== ')') return null;
      const sabidos = args.filter(Boolean);
      const todos = sabidos.length === args.length && sabidos.every(a => a.exacto);
      if (f === '(' || f === 'calc(') return args[0];
      if (f === 'max(') return sabidos.length ? { min: Math.max(...sabidos.map(a => a.min)), exacto: todos } : null;
      if (f === 'min(') {
        if (!sabidos.length) return null;
        const min = Math.min(...sabidos.map(a => a.min));
        // Un término que ya es chico alcanza: el resultado no puede ser mayor.
        if (sabidos.some(a => a.exacto && a.min < MINIMO)) return { min, exacto: true };
        return sabidos.length === args.length ? { min, exacto: todos } : null;
      }
      if (f === 'clamp(') {
        const [piso, medio, techo] = args;
        if (todos) return { min: Math.max(piso.min, Math.min(medio.min, techo.min)), exacto: true };
        if (techo?.exacto && techo.min < MINIMO && piso?.min < MINIMO) return { min: Math.max(piso.min, techo.min), exacto: true };
        return piso && { min: piso.min, exacto: false };
      }
      return null;
    }
    const m = /^([\d.]+)([a-z]+|%)?$/.exec(f);
    if (!m) return null;
    const n = Number(m[1]), unidad = m[2] ?? '';
    if (!unidad) return { min: n, exacto: true };
    if (unidad in PX) return { min: n * PX[unidad], exacto: true };
    // Relativos al padre: el padre tiene como mínimo 13px (por esta misma regla).
    if (unidad === 'em' || unidad === '%') return { min: (unidad === '%' ? n / 100 : n) * MINIMO, exacto: false };
    // Relativos a la ventana o al contenedor: solo se sabe que no son negativos.
    if (/^(d|s|l)?v(w|h|i|b|min|max)$|^cq(w|h|i|b|min|max)$/.test(unidad)) return { min: 0, exacto: false };
    return null;
  };
  const r = suma();
  return i < fichas.length ? null : r;
}

const ES_TAMANO = /^(-?[\d.]+([a-z]+|%)|0|(calc|min|max|clamp)\(.*\))$/i;

// Devuelve el problema de un tamaño de letra, o null si está bien.
function problemaDeLetra(propiedad, valor, variables) {
  const limpio = valor.replace(/!\s*important/i, '').trim();
  if (GLOBALES.test(limpio)) return null;
  // El token --texto-* se revisa donde se define; no se repite en cada uso.
  const token = /^var\(\s*(--texto-[\w-]+)\s*\)$/.exec(limpio);
  if (token && variables.has(token[1])) return null;
  const casos = expandir(limpio, variables);
  if (!casos) return `demasiadas definiciones de variables para revisar la letra: ${limpio}`;
  for (const caso of casos) {
    if (GLOBALES.test(caso.trim())) continue;
    let tamano = caso.trim();
    if (propiedad !== 'font-size') {
      tamano = partes(caso).find(p => ES_TAMANO.test(p) || p.toLowerCase() in CLAVES || p.startsWith('sin-definir('));
      if (!tamano) {
        // --texto-* puede ser un color u otra cosa sin tamaño; el atajo font no.
        if (propiedad === 'font') return `no se encuentra el tamaño en "font: ${limpio}"`;
        continue;
      }
    }
    const r = medir(CLAVES[tamano.toLowerCase()] ?? tamano);
    if (r?.min >= MINIMO) continue;
    if (r?.exacto) return `letra de ${+r.min.toFixed(2)}px (mínimo ${MINIMO}px): ${limpio}`;
    return `no se puede saber si la letra llega a ${MINIMO}px: ${limpio}`;
  }
  return null;
}

export async function revisar({ raiz, excepciones }) {
  const carpeta = join(raiz, 'sistema');
  const archivos = readdirSync(carpeta, { recursive: true }).map(a => a.replaceAll('\\', '/'))
    .filter(a => /\.css$/i.test(a)).sort()
    .map(a => ({ nombre: `sistema/${a}`, ...declaraciones(readFileSync(join(carpeta, a), 'utf8')) }));

  const variables = new Map();
  const capas = new Set();   // los tokens --capa-* de verdad: el :root principal de unpsjb.css
  for (const { nombre, lista } of archivos) {
    for (const d of lista) {
      if (!d.propiedad.startsWith('--')) continue;
      if (!variables.has(d.propiedad)) variables.set(d.propiedad, new Set());
      variables.get(d.propiedad).add(d.valor.trim());
      if (d.propiedad.startsWith('--capa-') && nombre === HOJA_CAPAS && d.selector === ':root') capas.add(d.propiedad);
    }
  }

  const errores = [];
  const usadas = new Set();
  const claves = new Set(excepciones.map(e => e.clave));
  let total = 0;
  for (const { nombre, lista, roto } of archivos) {
    total += lista.length;
    for (const { linea, que } of roto) errores.push(`${nombre}:${linea} hoja sin cerrar o mal cerrada: ${que}`);
    for (const d of lista) {
      const clave = `${nombre} | ${d.selector} | ${d.propiedad}`;
      const anotar = (linea, que) => {
        if (claves.has(clave)) usadas.add(clave);
        else errores.push(`${nombre}:${linea} ${que}  [clave: ${clave}]`);
      };
      if (!d.propiedad.startsWith('--color-')) {
        const sinTexto = d.valor.replace(/url\(\s*(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|[^)]*)\s*\)|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/gi,
          t => (/^(url\(\s*)?["']?data:/i.test(t) ? t : blanco(t)));
        for (const m of sinTexto.matchAll(/(?:#|%23)(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi)) {
          anotar(d.lineaEn(m.index), `color suelto ${m[0]} en ${d.propiedad}`);
        }
      }
      if (d.propiedad.startsWith('--capa-') && !(nombre === HOJA_CAPAS && d.selector === ':root')) {
        anotar(d.linea, `${d.propiedad} se define fuera del :root principal de ${HOJA_CAPAS}`);
      }
      if (d.propiedad === '--u' && nombre !== HOJA_U) anotar(d.linea, `--u se redefine fuera de ${HOJA_U}`);
      if (d.propiedad === 'z-index') {
        const v = d.valor.replace(/!\s*important/i, '').trim();
        const capa = /^var\(\s*(--capa-[\w-]+)\s*\)$/.exec(v)?.[1];
        if (capa ? !capas.has(capa) : !/^auto$/i.test(v) && !GLOBALES.test(v)) {
          anotar(d.linea, capa ? `z-index con una capa que no existe: ${capa}` : `z-index sin token --capa-*: ${v}`);
        }
      }
      if (d.propiedad === 'font-size' || d.propiedad === 'font' || d.propiedad.startsWith('--texto-')) {
        const problema = problemaDeLetra(d.propiedad, d.valor, variables);
        if (problema) anotar(d.linea, problema);
      }
    }
  }
  return {
    errores,
    avisos: [],
    usadas: [...usadas],
    resumen: `${archivos.length} hojas, ${total} declaraciones de pantalla (colores, z-index, letra mínima)`,
  };
}
