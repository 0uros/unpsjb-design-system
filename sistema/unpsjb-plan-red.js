/* ==========================================================================
   unpsjb-plan-red.js — Módulo de plan en red (sin número todavía)
   Sistema de Diseño Digital UNPSJB.

   Convierte un plan de estudios escrito como listas por año en una red
   interactiva: al elegir una materia se enciende el camino de materias que
   hacen falta antes. Sin JavaScript queda la lista por año.

     <div class="plan-red" data-detalle="https://…/planes.html#carrera/{id}" data-elegida="IF050">
       <section class="plan-red__anio"><h3><span class="solo-lector">Año </span>1</h3>
         <ul>
           <li data-id="IF001" data-pide="">Elementos de informática</li>
           <li data-id="IF003" data-pide="IF002">Algorítmica y Programación I</li>
         </ul>
       </section>
       <section class="plan-red__anio plan-red__anio--sin"><h3>Sin año fijo</h3><ul>…</ul></section>
     </div>

   data-id es el "id" de la materia en el archivo del plan, no su código: hay
   planes con códigos vacíos o repetidos. data-pide lleva los id, con espacios.

   Atributos opcionales:
   - data-detalle (en .plan-red): dirección del detalle; {id} se reemplaza
     por el de la materia elegida, pasado por encodeURIComponent.
   - data-elegida (en .plan-red): id de la materia con la que arranca.
   - data-pide-texto (en cada <li>): condición que no es una lista de materias.

   Color por año (opcional): cada línea del camino lleva además la clase
   plan-red__linea--N según el año de la materia de la que sale, para que
   unpsjb-plan-red.css la pinte si la página define --plan-red-anio-1..5.
   Las materias de "Sin año fijo" no tienen líneas ni color de año.

   Para iniciar una red agregada después de cargar la página:
     window.unpsjbPlanRed.iniciar(elemento)
   ========================================================================== */
(function () {
  'use strict';

  const SVG = 'http://www.w3.org/2000/svg';
  const TOPE_INICIAL = 15;
  const TOPE_DENSO = 40;

  const crearSvg = (tag, attrs) => {
    const el = document.createElementNS(SVG, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };

  function iniciar(raiz) {
    if (!raiz || raiz._planRed) return;

    const secciones = [...raiz.querySelectorAll(':scope > .plan-red__anio')];
    const anios = secciones.filter(s => !s.classList.contains('plan-red__anio--sin'));
    const sinAnio = secciones.filter(s => s.classList.contains('plan-red__anio--sin'));
    if (!anios.length && !sinAnio.length) return;

    raiz._planRed = true;

    const lienzo = document.createElement('div');
    lienzo.className = 'plan-red__lienzo';
    const svg = crearSvg('svg', { class: 'plan-red__lineas', 'aria-hidden': 'true' });
    const cols = document.createElement('div');
    cols.className = 'plan-red__cols';
    for (const sec of anios) cols.append(sec);
    lienzo.append(svg, cols);
    raiz.prepend(lienzo);

    const barra = document.createElement('div');
    barra.className = 'plan-red__estado';
    const frase = document.createElement('p');
    frase.setAttribute('aria-live', 'polite');
    barra.append(frase);

    const plantillaDetalle = (raiz.dataset.detalle || '').trim();
    let enlace = null;
    if (plantillaDetalle) {
      enlace = document.createElement('a');
      barra.append(enlace);
    }
    // Arriba en pantalla ancha y abajo en angosta, también para el teclado: por eso se mueve y no se usa order
    const ancha = window.matchMedia('(min-width: 1024px)');
    const ubicarBarra = () => { if (ancha.matches) raiz.prepend(barra); else raiz.append(barra); };
    ancha.addEventListener('change', ubicarBarra);
    ubicarBarra();

    const nodos = [];
    const porId = new Map();

    const registrarSeccion = (sec, col) => {
      for (const li of sec.querySelectorAll('ul > li')) {
        const id = (li.dataset.id || '').trim();
        const nombre = li.textContent.trim();
        const pide = (li.dataset.pide || '').trim().split(/\s+/).filter(Boolean);
        const pideTexto = (li.dataset.pideTexto || '').trim();

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'plan-red__mat';
        btn.dataset.id = id;
        btn.setAttribute('aria-pressed', 'false');
        const marca = document.createElement('span'); // el camino no se dice solo con color
        marca.className = 'solo-lector';
        btn.append(nombre, marca);
        li.replaceChildren(btn);

        const nodo = { id, nombre, pide, pideTexto, col, btn, marca, anteriores: null };
        nodos.push(nodo);
        if (id) {
          if (!porId.has(id)) porId.set(id, []);
          porId.get(id).push(nodo);
        }
      }
    };

    anios.forEach((sec, i) => registrarSeccion(sec, i));
    sinAnio.forEach(sec => registrarSeccion(sec, -1));
    if (!nodos.length) return;

    // Cada materia guarda todas sus previas (directas e indirectas), evitando bucles y autorreferencias
    for (const n of nodos) {
      const vistos = new Set([n]);
      const ant = new Set();
      const pila = [];
      for (const c of n.pide) {
        const lista = porId.get(c);
        if (lista) pila.push(...lista);
      }
      while (pila.length) {
        const prev = pila.pop();
        if (vistos.has(prev)) continue;
        vistos.add(prev);
        ant.add(prev);
        for (const c of prev.pide) {
          const lista = porId.get(c);
          if (lista) pila.push(...lista);
        }
      }
      n.anteriores = ant;
    }

    // Solo se dibujan líneas entre columnas con año fijo
    const aristas = [];
    for (const n of nodos) {
      if (n.col < 0) continue;
      const ya = new Set();
      for (const c of n.pide) {
        const lista = porId.get(c);
        if (!lista) continue;
        for (const prev of lista) {
          if (prev === n || prev.col < 0 || ya.has(prev)) continue;
          ya.add(prev);
          aristas.push({ de: prev, a: n });
        }
      }
    }

    let elegida = null;

    const textoEstado = n => {
      if (n.pideTexto) return n.pideTexto;
      const cant = n.anteriores.size;
      if (cant === 0 && n.pide.length) return `${n.nombre} pide materias que no figuran en este plan.`;
      if (cant === 0) return `${n.nombre} no pide ninguna materia antes.`;
      const falta = n.pide.some(c => !porId.has(c)) ? ' También pide alguna que no figura en este plan.' : '';
      if (cant === 1) return `${n.nombre} se apoya en otra materia.${falta}`;
      return `${n.nombre} se apoya en otras ${cant} materias.${falta}`;
    };

    const dibujarLineas = () => {
      svg.replaceChildren();
      if (!elegida) return;

      const camino = elegida.anteriores;
      const esActiva = ar => (ar.a === elegida || camino.has(ar.a)) && camino.has(ar.de);
      let activas = 0;
      for (const ar of aristas) if (esActiva(ar)) activas++;
      raiz.classList.toggle('plan-red--denso', activas > TOPE_DENSO);

      if (getComputedStyle(svg).display === 'none') return;
      const base = lienzo.getBoundingClientRect();
      if (!base.width || !base.height) return;
      svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);

      const cajas = new Map();
      for (const n of nodos) {
        if (n.col < 0) continue;
        const r = n.btn.getBoundingClientRect();
        cajas.set(n, {
          izq: r.left - base.left,
          der: r.right - base.left,
          cy: (r.top + r.bottom) / 2 - base.top
        });
      }

      const fondo = document.createDocumentFragment();
      const indirectas = document.createDocumentFragment();
      const directas = document.createDocumentFragment();
      const totalCols = anios.length;

      for (const ar of aristas) {
        const p = cajas.get(ar.de);
        const q = cajas.get(ar.a);
        if (!p || !q) continue;
        let d;
        if (ar.de.col === ar.a.col) {
          const lado = ar.de.col < totalCols - 1 ? 1 : -1;
          const x = lado > 0 ? p.der : p.izq;
          const curva = lado * Math.min(24, 10 + Math.abs(q.cy - p.cy) * 0.08);
          d = `M${x.toFixed(1)} ${p.cy.toFixed(1)} C${(x + curva).toFixed(1)} ${p.cy.toFixed(1)} ${(x + curva).toFixed(1)} ${q.cy.toFixed(1)} ${x.toFixed(1)} ${q.cy.toFixed(1)}`;
        } else {
          const adelante = ar.de.col < ar.a.col;
          const x1 = adelante ? p.der : p.izq;
          const x2 = adelante ? q.izq : q.der;
          const dx = (x2 - x1) * 0.45;
          d = `M${x1.toFixed(1)} ${p.cy.toFixed(1)} C${(x1 + dx).toFixed(1)} ${p.cy.toFixed(1)} ${(x2 - dx).toFixed(1)} ${q.cy.toFixed(1)} ${x2.toFixed(1)} ${q.cy.toFixed(1)}`;
        }
        if (esActiva(ar)) {
          const esDirecta = ar.a === elegida;
          const clase = `plan-red__linea--camino plan-red__linea--${ar.de.col + 1}`
            + (esDirecta ? ' plan-red__linea--directa' : '');
          const trazo = crearSvg('path', { d, class: clase });
          (esDirecta ? directas : indirectas).append(trazo);
        } else {
          fondo.append(crearSvg('path', { d }));
        }
      }
      svg.append(fondo, indirectas, directas);
    };

    const elegir = nodo => {
      elegida = nodo;
      const camino = nodo.anteriores;
      for (const n of nodos) {
        const esSel = n === nodo;
        n.btn.setAttribute('aria-pressed', esSel ? 'true' : 'false');
        const va = !esSel && camino.has(n);
        if (va) n.btn.dataset.estado = 'camino';
        else delete n.btn.dataset.estado;
        n.marca.textContent = va ? ', va antes' : '';
      }
      frase.textContent = textoEstado(nodo);
      if (enlace) {
        enlace.hidden = !nodo.id; // sin id no hay ficha a la que ir
        enlace.textContent = `Ver ${nodo.nombre} en detalle`;
        enlace.href = plantillaDetalle.replace(/\{id\}/g, encodeURIComponent(nodo.id));
      }
      dibujarLineas();
    };

    for (const n of nodos) {
      n.btn.addEventListener('click', () => elegir(n));
    }

    const elegirInicial = () => {
      const pedida = (raiz.dataset.elegida || '').trim();
      if (pedida && porId.has(pedida)) return porId.get(pedida)[0];
      const conPrevias = nodos.filter(n => n.col >= 0 && n.anteriores.size > 0);
      if (!conPrevias.length) return nodos[0];
      const enRango = conPrevias.filter(n => n.anteriores.size <= TOPE_INICIAL);
      if (enRango.length) return enRango.reduce((a, b) => (b.anteriores.size > a.anteriores.size ? b : a));
      return conPrevias.reduce((a, b) => (b.anteriores.size < a.anteriores.size ? b : a));
    };

    elegir(elegirInicial());

    let pendiente = 0;
    const redibujar = () => {
      cancelAnimationFrame(pendiente);
      pendiente = requestAnimationFrame(dibujarLineas);
    };
    new ResizeObserver(redibujar).observe(lienzo);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibujarLineas);
  }

  const iniciarTodos = () => document.querySelectorAll('.plan-red').forEach(iniciar);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarTodos);
  else iniciarTodos();

  window.unpsjbPlanRed = { iniciar };
})();
