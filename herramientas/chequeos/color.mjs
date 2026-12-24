// Colores para contrastes.mjs y tokens.mjs: leer, mezclar y medir (WCAG 2.x).

// "#rgb", "#rrggbb" o "rgb(r g b / a)" → [r, g, b, a]. Devuelve null si no es un color.
export function leerColor(texto) {
  const t = texto.trim().toLowerCase();
  let m = t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const h = m[1].length === 3 ? [...m[1]].map(c => c + c).join('') : m[1];
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  m = t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[/,]\s*([\d.]+)(%?)\s*)?\)$/);
  if (!m) return null;
  const a = m[4] === undefined ? 1 : Number(m[4]) / (m[5] ? 100 : 1);
  return [Number(m[1]), Number(m[2]), Number(m[3]), a];
}

// Encima con su transparencia (por `alfa`) sobre un fondo opaco, en sRGB, como el navegador.
export function componer(encima, fondo, alfa = 1) {
  const a = encima[3] * alfa;
  return [0, 1, 2].map(i => encima[i] * a + fondo[i] * (1 - a)).concat(1);
}

function luminancia([r, g, b]) {
  const [R, G, B] = [r, g, b].map(v => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

export function contraste(a, b) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// El bloque `colors:` del encabezado YAML de DESIGN.md → Map(nombre → { valor, linea }).
// Lo que no se puede leer no se saltea: queda en `.errores`.
export function coloresDelEncabezado(md) {
  const lineas = md.split('\n');
  const colores = new Map();
  colores.errores = [];
  let adentro = false;
  for (let i = 1; i < lineas.length && lineas[i] !== '---'; i++) {
    const l = lineas[i];
    if (!l.trim() || l.trim().startsWith('#')) continue;
    if (/^\S/.test(l)) {
      adentro = l.startsWith('colors:');
      if (adentro && !/^colors:\s*(#.*)?$/.test(l)) colores.errores.push(`DESIGN.md:${i + 1}: no se puede leer "${l.trim()}"`);
    } else if (adentro) {
      const m = l.match(/^\s+([\w-]+):\s*"([^"]+)"\s*(#.*)?$/);
      if (!m || !leerColor(m[2])) colores.errores.push(`DESIGN.md:${i + 1}: no se puede leer el color "${l.trim()}" (va clave: "#rrggbb" o "rgb(r g b / a)")`);
      else if (colores.has(m[1])) colores.errores.push(`DESIGN.md:${i + 1}: la clave ${m[1]} está repetida (la primera, en la línea ${colores.get(m[1]).linea})`);
      else colores.set(m[1], { valor: m[2], linea: i + 1 });
    }
  }
  return colores;
}
