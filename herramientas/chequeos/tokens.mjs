// Los colores del encabezado de DESIGN.md contra las variables de sistema/unpsjb.css,
// y los dos bloques de modo oscuro de cada hoja entre sí.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { leerColor, coloresDelEncabezado } from './color.mjs';

// Claves del encabezado cuya variable no se llama --color-<clave>.
// El modo oscuro de la clave X es "oscuro-X" ("oscuro-oscuro" es el de --color-oscuro).
const NOMBRES = {
  'texto-sobre-banda': '--color-sobre-banda',
  'texto-sobre-banda-2': '--color-sobre-banda-2',
  'texto-sobre-relleno': '--color-sobre-relleno',
  'texto-sobre-info': '--color-sobre-info',
  'texto-sobre-seleccion': '--color-sobre-seleccion',
};
// Los colores de papel no tienen variable propia: la hoja de un documento los pone en los tokens.
const PAPEL = { papel: '--color-panel', 'papel-tinta': '--color-tinta', 'papel-tinta-2': '--color-tinta-2', 'papel-linea': '--color-linea' };
const variable = clave => NOMBRES[clave] ?? `--color-${clave}`;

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
  const errores = [], usadas = new Set();
  const colores = coloresDelEncabezado(readFileSync(join(raiz, 'DESIGN.md'), 'utf8'));
  const fallar = (clave, mensaje) => {
    if (excepciones.some(e => e.clave === clave)) usadas.add(clave);
    else errores.push(mensaje);
  };

  let pares = 0;
  const hojas = readdirSync(join(raiz, 'sistema')).filter(f => f.endsWith('.css')).sort();
  let claro, oscuro, papel = new Map();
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
    if (hoja === 'unpsjb-documentos.css') {
      const r = todas.find(r => !r.dentro.length && r.decls.some(d => d.prop === '--color-tinta'));
      papel = new Map(r?.decls.map(d => [d.prop, d]));
    }
    if (hoja === 'unpsjb.css') {
      claro = new Map(todas.filter(r => r.selector === ':root' && !r.dentro.length).flatMap(r => r.decls.map(d => [d.prop, d])));
      oscuro = new Map([...claro, ...(forzado.get(':root') ?? [])]);
    }
  }

  // Sigue las variables que apuntan a otra con var().
  function resolver(decls, prop, vistos = new Set()) {
    const d = decls.get(prop);
    const m = d?.valor.match(/^var\(\s*(--[\w-]+)\s*\)$/);
    if (!m || vistos.has(prop)) return d;
    const fin = resolver(decls, m[1], vistos.add(prop));
    return fin && { ...d, valor: fin.valor };
  }
  const igual = (a, b) => String(leerColor(a) ?? a) === String(leerColor(b) ?? b);

  const comparadas = new Set();   // "claro --color-x" / "oscuro --color-x"
  for (const [clave, { valor, linea }] of colores) {
    if (PAPEL[clave]) {
      const d = papel.get(PAPEL[clave]);
      if (!d || !igual(valor, d.valor))
        fallar(clave, `sistema/unpsjb-documentos.css${d ? `:${d.linea}` : ''}: ${PAPEL[clave]} de la hoja vale ${d?.valor ?? '(falta)'} y DESIGN.md:${linea} dice ${clave}: ${valor}`);
      continue;
    }
    const esOscuro = clave.startsWith('oscuro-');
    const prop = variable(esOscuro ? clave.slice('oscuro-'.length) : clave);
    const tema = esOscuro ? 'oscuro' : 'claro';
    const d = resolver(esOscuro ? oscuro : claro, prop);
    if (!d) {
      fallar(clave, `DESIGN.md:${linea}: ${clave} (${valor}) no tiene variable ${prop} en sistema/unpsjb.css`);
      continue;
    }
    comparadas.add(`${tema} ${prop}`);
    if (!igual(valor, d.valor))
      fallar(clave, `sistema/unpsjb.css:${d.linea}: ${prop} en ${tema} vale ${d.valor} y DESIGN.md:${linea} dice ${clave}: ${valor}`);
  }

  // Lo que la hoja define y el encabezado no nombra: tiene que ser un color del encabezado.
  const delEncabezado = [...colores.values()].map(c => c.valor);
  for (const [tema, decls] of [['claro', claro], ['oscuro', oscuro]]) {
    for (const [prop, d] of decls) {
      if (!prop.startsWith('--color-') || comparadas.has(`${tema} ${prop}`)) continue;
      if (tema === 'oscuro' && claro.get(prop) === d) continue;
      const { valor } = resolver(decls, prop);
      if (valor === 'transparent' || delEncabezado.some(v => igual(v, valor))) continue;
      fallar(`${tema} ${prop}`, `sistema/unpsjb.css:${d.linea}: ${prop} en ${tema} vale ${valor}, que no está en el encabezado de DESIGN.md`);
    }
  }

  return { errores, avisos: [], usadas: [...usadas], resumen: `${colores.size} colores del encabezado, ${pares} pares de bloques oscuros` };
}
