import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { revisar } from '../accesibilidad.mjs';

const pagina = cuerpo => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Prueba</title><link rel="icon" href="data:,"><style>button, summary, input { min-width: 48px; min-height: 32px; margin: 8px }</style></head>
<body style="background:#fff;color:#000;color-scheme:light"><main><h1>Prueba</h1>${cuerpo}</main></body></html>`;

async function correr(cuerpo, excepciones, esperados = {}) {
  const raiz = mkdtempSync(join(tmpdir(), 'a11y-'));
  try {
    mkdirSync(join(raiz, 'muestras'));
    writeFileSync(join(raiz, 'muestras', 'x.html'), pagina(cuerpo));
    mkdirSync(join(raiz, 'herramientas', 'chequeos'), { recursive: true });
    writeFileSync(join(raiz, 'herramientas', 'chequeos', 'estados.json'), JSON.stringify(esperados));
    return await revisar({ raiz, excepciones });
  } finally {
    rmSync(raiz, { recursive: true, force: true });
  }
}
const hay = (r, ...partes) => assert.ok(r.errores.some(e => partes.every(p => e.includes(p))), `no apareció ${partes.join(' + ')} en:\n${r.errores.join('\n')}`);
const SIN_NOMBRE = '<button type="button" id="mudo"></button>';

test('sano: sin errores, y abre los estados', async () => {
  const r = await correr(`<details><summary>Más</summary><p>Texto</p></details>
    <button type="button" id="abrir">Abrir</button><dialog id="d" aria-label="Aviso"><p>Hola</p><button>Cerrar</button></dialog>
    <script>abrir.onclick = () => d.showModal();</script>`);
  assert.deepEqual(r.errores, []);
  assert.match(r.resumen, /x\.html 1280px 2/);
});

test('botón sin nombre al cargar', async () => {
  const r = await correr(SIN_NOMBRE);
  hay(r, 'button-name', '#mudo', 'al cargar', 'claro 390px');
});

test('falla que solo se ve dentro de un acordeón o de un modal', async () => {
  const r = await correr(`<details><summary>Más</summary>${SIN_NOMBRE}</details>
    <button type="button" id="abrir">Abrir</button><dialog id="d" aria-label="Aviso"><input id="suelto"><button>Cerrar</button></dialog>
    <script>abrir.onclick = () => d.showModal();</script>`);
  hay(r, 'button-name', '#mudo', 'con 1 details abierto');
  hay(r, 'label', '#suelto', 'button#abrir "Abrir" abierto');
  assert.ok(!r.errores.some(e => e.includes('al cargar')), r.errores.join('\n'));
});

test('diálogo que nada abre, y página que no abre ningún estado', async () => {
  const r = await correr('<dialog id="perdido" aria-label="Aviso"><p>Hola</p></dialog>');
  hay(r, 'no se abrió ningún estado');
  hay(r, 'perdido', 'no se abrió nunca');
});

test('error de JavaScript y página en blanco', async () => {
  hay(await correr('<script>noExiste();</script>'), 'error de JavaScript', 'noExiste');
  hay(await correr('<script>document.body.innerHTML = "";</script>'), 'en blanco');
});

test('una excepción tapa solo su falla y queda como usada', async () => {
  const clave = 'button-name|x.html|#mudo';
  const r = await correr(SIN_NOMBRE, [{ clave, tipo: 'exclusión', motivo: 'prueba' }]);
  assert.deepEqual(r.errores, []);
  assert.deepEqual(r.usadas, [clave]);
});

test('A1: falla a dos niveles (details dentro de un modal, submenú)', async () => {
  const r = await correr(`<button type="button" id="abrir">Abrir</button>
    <dialog id="d" aria-label="Aviso"><details><summary>Más</summary>${SIN_NOMBRE}</details><button>Cerrar</button></dialog>
    <button type="button" id="menu" aria-expanded="false">Menú</button><div id="m" hidden>
      <button type="button" id="sub" aria-expanded="false">Submenú</button><div id="s" hidden><input id="suelto"></div></div>
    <script>abrir.onclick = () => d.showModal();
      for (const [b, c] of [[menu, m], [sub, s]]) b.onclick = () => { c.hidden = false; b.ariaExpanded = 'true'; };</script>`);
  hay(r, 'button-name', '#mudo', '→');
  hay(r, 'label', '#suelto', '→');
});

test('A2: botón sin ARIA que muestra un panel o agrega contenido, y aria-pressed por lo que controla', async () => {
  const r = await correr(`<button type="button" id="mostrar">Mostrar</button><div id="panel" hidden>${SIN_NOMBRE}</div>
    <button type="button" id="agregar">Agregar</button><div id="donde"></div>
    <button type="button" class="c" aria-pressed="false" aria-controls="donde">Uno</button>
    <button type="button" class="c" id="dos" aria-pressed="false" aria-controls="otro">Dos</button><div id="otro"></div>
    <script>mostrar.onclick = () => { panel.hidden = false; };
      agregar.onclick = () => { donde.innerHTML = '<input id="suelto">'; };
      for (const b of document.querySelectorAll('.c')) b.onclick = () => { b.ariaPressed = 'true'; if (b.id === 'dos') otro.innerHTML = '<img src="data:," id="sinalt">'; };</script>`);
  hay(r, 'button-name', '#mudo', 'Mostrar');
  hay(r, 'label', '#suelto', 'Agregar');
  hay(r, 'image-alt', '#sinalt', 'Dos');
});

test('A3 y A5: aria-expanded sin nada a la vista no abre; con excepción se acepta', async () => {
  const cuerpo = `<button type="button" id="nada" aria-expanded="false">Nada</button>
    <script>nada.onclick = () => { nada.ariaExpanded = 'true'; };</script>`;
  hay(await correr(cuerpo), 'no abre nada', '#nada');
  const clave = 'no-abre|x.html|button#nada "Nada"';
  assert.deepEqual((await correr(cuerpo, [{ clave, tipo: 'exclusión', motivo: 'prueba' }])).errores, []);
});

test('A4: un botón que cambia la dirección es falla', async () => {
  hay(await correr(`<button type="button" id="ir">Ir</button><script>ir.onclick = () => history.pushState({}, '', 'otra.html');</script>`), 'la dirección pasó a', 'otra.html');
});

test('A5: menos estados que los esperados es falla; más, aviso', async () => {
  const cuerpo = '<details><summary>Más</summary><p>Texto</p></details>';
  hay(await correr(cuerpo, [], { 'x.html': { 1280: 2, 390: 1 } }), 'se abrieron 1 estados y se esperaban 2');
  const r = await correr(cuerpo, [], { 'x.html': { 1280: 0, 390: 1 } });
  assert.deepEqual(r.errores, []);
  assert.ok(r.avisos.some(a => a.includes('está viejo')), r.avisos.join());
});

test('CSS o JS externo bloqueado es falla', async () => {
  const r = await correr('<link rel="stylesheet" href="https://example.com/a.css"><script src="http://192.0.2.1/b.js"></script>');
  hay(r, 'externo bloqueado', 'a.css');
  hay(r, 'externo bloqueado', 'b.js');
});

test('contraste que falla solo en oscuro, dentro de un modal', async () => {
  const r = await correr(`<style>@media (prefers-color-scheme: dark) { #gris { color: #ccc } }</style>
    <button type="button" id="abrir">Abrir</button><dialog id="d" aria-label="Aviso" style="background:#fff;color:#000"><p id="gris">Texto</p><button>Cerrar</button></dialog>
    <script>abrir.onclick = () => d.showModal();</script>`);
  assert.equal(r.errores.length, 1, r.errores.join('\n'));
  hay(r, 'color-contrast', '#gris', 'oscuro 1280px', 'oscuro 390px');
  assert.ok(!r.errores[0].includes('claro'), r.errores[0]);
});

test('un popover abierto no se saltea, aunque el HTML no cambie', async () => {
  const r = await correr(`<button type="button" popovertarget="pop">Ver</button><div id="pop" popover>${SIN_NOMBRE}</div>`);
  hay(r, 'button-name', '#mudo');
});
