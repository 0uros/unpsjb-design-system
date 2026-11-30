/* ==========================================================================
   unpsjb-copiar.js — Botón de copiar y etiqueta de los botones de ícono · v0.4.11
   Sistema de Diseño Digital UNPSJB. Reglas: DESIGN.md, 7.A y 7.S.

   Se carga con <script src="…/unpsjb-copiar.js" defer>. No hay que
   llamar a nada: escucha en todo el documento, también lo que se agrega después.

   Copiar:   <button class="boton boton--icono boton--copiar" type="button"
               data-copiar="#tramite" aria-label="Copiar número de trámite"
               data-etiqueta="Copiar"><svg class="icono">…copy…</svg></button>
             data-copiar es el selector de lo que se copia (un campo o un texto).
   Etiqueta: todo .boton--icono muestra data-etiqueta o, si no tiene, su
             aria-label. Con data-etiqueta="" no muestra nada.
   ========================================================================== */
(() => {
  'use strict';
  const svg = (trazos) => `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">${trazos}</svg>`;
  const TILDE = svg('<path d="M20 6 9 17l-5-5"/>');
  const EXITO = svg('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>');
  const ATENCION = svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>');
  const CERRAR = svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');

  /* Toast (8.B). Dentro de un modal abierto va en el modal: lo de afuera queda
     tapado y el lector de pantalla no lo lee. */
  const cajaDeToasts = (origen) => {
    const lugar = origen.closest('dialog[open]') || document.body;
    let caja = lugar.querySelector(lugar === document.body ? 'body > .toasts' : '.toasts')
      || (lugar === document.body && [...document.querySelectorAll('.toasts')].find(c => !c.closest('dialog')));
    if (!caja) {
      caja = document.createElement('div');
      caja.className = 'toasts';
      caja.setAttribute('role', 'status');
      lugar.append(caja);
    }
    return caja;
  };
  const avisar = (origen, texto, bien) => {
    const caja = cajaDeToasts(origen);
    const t = document.createElement('div');
    t.className = 'toast toast--' + (bien ? 'exito' : 'advertencia');
    t.dataset.toastCopiar = '';
    t.innerHTML = (bien ? EXITO : ATENCION) + '<span></span>' +
      '<button class="boton boton--icono" type="button" aria-label="Cerrar aviso" data-etiqueta="">' + CERRAR + '</button>';
    t.querySelector('span').textContent = texto;
    /* Un momento después, para que el lector de pantalla note el contenedor nuevo */
    setTimeout(() => {
      caja.querySelectorAll('[data-toast-copiar]').forEach(otro => otro.remove());
      caja.append(t);
    }, 50);
    let restante = 5000, inicio = 0, reloj;
    const correr = () => { clearTimeout(reloj); inicio = Date.now(); reloj = setTimeout(() => t.remove(), restante); };
    const pausar = () => { clearTimeout(reloj); restante = Math.max(400, restante - (Date.now() - inicio)); };
    t.addEventListener('mouseenter', pausar);
    t.addEventListener('mouseleave', correr);
    t.addEventListener('focusin', pausar);
    t.addEventListener('focusout', correr);
    t.querySelector('button').addEventListener('click', () => { clearTimeout(reloj); t.remove(); origen.focus(); });
    correr();
  };

  /* Copiar: si el navegador no da el portapapeles (sin https, o dentro de un
     marco), se prueba con el método viejo. Solo dice "Copiado" si copió. */
  const copiarViejo = (texto, origen) => {
    const area = document.createElement('textarea');
    area.value = texto;
    area.readOnly = true;
    area.className = 'solo-lector';
    (origen.closest('dialog[open]') || document.body).append(area);
    area.select();
    let bien = false;
    try { bien = document.execCommand('copy'); } catch (e) { /* queda en false */ }
    area.remove();
    origen.focus({ preventScroll: true });
    return bien;
  };
  const copiar = async (texto, origen) => {
    try { await navigator.clipboard.writeText(texto); return true; }
    catch (e) { return copiarViejo(texto, origen); }
  };
  const seleccionar = (el) => {
    if ('value' in el) { el.focus(); el.select(); return; }
    const rango = document.createRange();
    rango.selectNodeContents(el);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(rango);
  };
  const tildes = new WeakMap();
  const mostrarTilde = (boton) => {
    const actual = boton.querySelector('.icono');
    if (!actual) return;
    const previo = tildes.get(boton);
    if (previo) clearTimeout(previo.reloj);
    const original = previo ? previo.original : actual;
    if (!previo) {
      actual.insertAdjacentHTML('afterend', TILDE);
      actual.remove();
      boton.dataset.copiado = '';
    }
    tildes.set(boton, {
      original,
      reloj: setTimeout(() => {
        const t = boton.querySelector('.icono');
        if (t) t.replaceWith(original);
        delete boton.dataset.copiado;
        tildes.delete(boton);
      }, 2000),
    });
  };
  document.addEventListener('click', async (e) => {
    const boton = e.target.closest('[data-copiar]');
    if (!boton) return;
    const el = document.querySelector(boton.dataset.copiar);
    if (!el) { console.error('unpsjb-copiar: no existe', boton.dataset.copiar); return; }
    const bien = await copiar(('value' in el ? el.value : el.textContent).trim(), boton);
    if (bien) mostrarTilde(boton);
    else seleccionar(el);
    avisar(boton, bien ? 'Copiado al portapapeles' : 'No se pudo copiar. Ya está seleccionado: copialo con el teclado.', bien);
  });

  /* Etiqueta de los botones de ícono (7.A): un solo globo, en los colores de
     .globo. Con mouse, después de una demora corta; con teclado, al enfocar.
     Con el dedo no aparece. Se cierra con Esc y al usar el botón. */
  const globo = document.createElement('span');
  globo.className = 'globo globo--etiqueta';
  globo.setAttribute('aria-hidden', 'true');   // el nombre ya lo dice el aria-label
  globo.hidden = true;
  let dueno = null, demora, gracia;
  const textoDe = (b) => (b.dataset.etiqueta ?? b.getAttribute('aria-label') ?? '').trim();
  const ubicar = () => {
    const r = dueno.getBoundingClientRect(), g = globo.getBoundingClientRect();
    const arriba = r.top - g.height - 6;
    const izq = Math.min(Math.max(8, r.left + (r.width - g.width) / 2), Math.max(8, document.documentElement.clientWidth - g.width - 8));
    globo.style.left = Math.round(izq) + 'px';
    globo.style.top = Math.round(arriba < 8 ? r.bottom + 6 : arriba) + 'px';
  };
  const mostrar = (b) => {
    clearTimeout(gracia);
    const texto = textoDe(b);
    if (!texto || !b.isConnected) return;
    dueno = b;
    globo.textContent = texto;
    (b.closest('dialog[open]') || document.body).append(globo);
    globo.hidden = false;
    ubicar();
  };
  const ocultar = () => { clearTimeout(demora); clearTimeout(gracia); globo.hidden = true; dueno = null; };
  const icono = (e) => e.target instanceof Element ? e.target.closest('.boton--icono') : null;
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (e.target === globo) { clearTimeout(gracia); return; }
    const b = icono(e);
    if (!b || b.contains(e.relatedTarget)) return;
    if (b === dueno) { clearTimeout(gracia); return; }
    clearTimeout(demora);
    demora = setTimeout(() => mostrar(b), 800);
  });
  document.addEventListener('pointerout', (e) => {
    const b = icono(e);
    if (e.target !== globo && (!b || b.contains(e.relatedTarget))) return;
    clearTimeout(demora);
    clearTimeout(gracia);
    gracia = setTimeout(ocultar, 150);
  });
  document.addEventListener('focusin', (e) => {
    const b = icono(e);
    if (b && b.matches(':focus-visible')) mostrar(b);
  });
  document.addEventListener('focusout', (e) => { if (icono(e)) ocultar(); });
  document.addEventListener('click', ocultar);
  /* Esc cierra primero la etiqueta, sin cerrar el modal que la contiene */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !globo.hidden) { e.preventDefault(); ocultar(); }
  }, true);
  addEventListener('resize', () => { if (dueno) ubicar(); });
  addEventListener('scroll', () => { if (dueno) ubicar(); }, { capture: true, passive: true });
})();
