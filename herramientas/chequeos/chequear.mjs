#!/usr/bin/env node
// Chequeos del sistema de diseño. Todo:  node herramientas/chequeos/chequear.mjs
// Una parte o varias:                    node herramientas/chequeos/chequear.mjs contrastes tokens
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, '../..');
const PARTES = ['contrastes', 'tokens', 'valores', 'skill', 'accesibilidad'];

const pedidas = process.argv.slice(2);
const malas = pedidas.filter(p => !PARTES.includes(p));
if (malas.length) {
  console.error(`No existe la parte: ${malas.join(', ')}. Partes: ${PARTES.join(', ')}.`);
  process.exit(2);
}

const excepciones = JSON.parse(readFileSync(resolve(aqui, 'excepciones.json'), 'utf8'));
const inicio = Date.now();
let fallas = 0;

for (const parte of PARTES.filter(p => !pedidas.length || pedidas.includes(p))) {
  const desde = Date.now();
  const lista = excepciones[parte] ?? [];
  let r;
  try {
    const { revisar } = await import(`./${parte}.mjs`);
    r = await revisar({ raiz, excepciones: lista });
  } catch (e) {
    r = { errores: [`No se pudo correr: ${e.stack}`], avisos: [], usadas: [], resumen: 'interrumpida' };
  }
  // Una excepción sin motivo, o que ya no hace falta, también es una falla.
  for (const e of lista) {
    if (!e.motivo?.trim()) r.errores.push(`Excepción sin motivo: ${e.clave}`);
    if (!r.usadas.includes(e.clave)) r.errores.push(`Excepción que ya no corresponde a nada: ${e.clave}`);
  }
  fallas += r.errores.length;
  console.log(`\n${r.errores.length ? 'FALLA' : 'BIEN '} ${parte}: ${r.resumen} (${((Date.now() - desde) / 1000).toFixed(1)} s)`);
  for (const e of r.errores) console.log(`  ✗ ${e}`);
  for (const a of r.avisos) console.log(`  · ${a}`);
  // "decisión de Agustín" quiere decir que le toca decidirlo, no que ya lo aprobó.
  for (const e of lista) console.log(`  excepción [${e.tipo === 'decisión de Agustín' ? 'PENDIENTE: decisión de Agustín' : e.tipo}] ${e.clave}${e.medido ? ` (medido: ${e.medido})` : ''}: ${e.motivo}`);
}

console.log(`\n${fallas ? `${fallas} falla(s)` : 'Todo bien'} en ${((Date.now() - inicio) / 1000).toFixed(1)} s.`);
process.exitCode = fallas ? 1 : 0;
