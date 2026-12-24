---
name: design-md-unpsjb
description: "Sistema de diseño web de la UNPSJB (Delegación Trelew), versión 0.4.11. Usar siempre que se diseñe, programe, corrija o revise una página, herramienta, formulario, tablero, cartelera, documento o maqueta de la universidad (UNPSJB, UNP, Delegación Trelew, Soporte Informático), aunque no se nombre el sistema de diseño. No usar para las apps personales. El núcleo trae los tokens y las secciones 1 a 13; las secciones 14 a 21 (gobernanza, gráficos, agenda y cámaras, páginas públicas, documentos, mesa de ayuda, cartelera y planos) están en diseno/ y se leen solo cuando la pantalla las usa."
---

---
name: UNPSJB · Señalética
version: 0.4.11
colors:
  # Institucionales (no se modifican)
  primario: "#004992"
  primario-hover: "#003a75"
  acento: "#ff9900"
  # Neutros teñidos con el azul institucional (modo claro)
  fondo: "#f3f6fa"
  panel: "#ffffff"
  capa: "#e8eef5"
  tinte: "#e6eef8"
  tinta: "#0f2438"
  tinta-2: "#4a5d74"
  linea: "#d6dfea"
  linea-control: "#7b8ca1"
  texto-sobre-banda: "#ffffff"
  texto-sobre-banda-2: "#c7d7ea"
  # Semáforo
  exito: "#047857"
  advertencia: "#b45309"
  advertencia-texto: "#a64c08"
  error: "#e11d48"
  error-hover: "#be123c"
  error-texto: "#be123c"
  # Categorías (tipos de evento, áreas): nunca estados
  cat-1: "#7c3aed"
  cat-2: "#0e7490"
  cat-3: "#a21caf"
  cat-4: "#4d7c0f"
  cat-5: "#475569"
  # Modo oscuro
  oscuro-fondo: "#0b1826"
  oscuro-panel: "#122234"
  oscuro-capa: "#1a2d43"
  oscuro-linea: "#2a4058"
  oscuro-linea-control: "#6f86a1"
  oscuro-tinta: "#e9eff6"
  oscuro-tinta-2: "#a3b4c8"
  oscuro-primario-texto: "#7ab3f0"
  oscuro-primario-relleno: "#3874cb"
  oscuro-primario-relleno-hover: "#316bbf"
  oscuro-exito-texto: "#34d399"
  oscuro-advertencia-texto: "#fbbf24"
  oscuro-error-texto: "#fb7185"
  oscuro-cat-1: "#a78bfa"
  oscuro-cat-2: "#22d3ee"
  oscuro-cat-3: "#e879f9"
  oscuro-cat-4: "#a3e635"
  oscuro-cat-5: "#94a3b8"
  # Series de gráficos (el orden es parte de la paleta)
  serie-1: "#0b55a8"
  serie-2: "#4d7c0f"
  serie-3: "#7c3aed"
  serie-4: "#0891b2"
  serie-5: "#a21caf"
  serie-otros: "#475569"
  oscuro-serie-1: "#3874cb"
  oscuro-serie-2: "#65a30d"
  oscuro-serie-3: "#8b5cf6"
  oscuro-serie-4: "#0ea5b7"
  oscuro-serie-5: "#c026d3"
  oscuro-serie-otros: "#94a3b8"
  # Páginas públicas (17.E)
  oscuro: "#0f2438"
  oscuro-oscuro: "#050c15"
  velo-foto: "rgb(0 0 0 / 0.55)"
  # Papel: lo que se imprime y la hoja de los documentos (no siguen al tema)
  papel: "#ffffff"
  papel-tinta: "#000000"
  papel-tinta-2: "#333d49"
  papel-linea: "#b9c6d6"
typography:
  apertura:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.02em
  titulo-1:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.015em
  cifra:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
  titulo-2:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.01em
  titulo-3:
    fontFamily: Montserrat
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.3
  texto-grande:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  texto-base:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.35
  detalle:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  nota:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  control: 4px
  contenedor: 8px
  completo: 9999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "12": 48px
  "16": 64px
size:
  control: 44px
  control-compacto: 36px
  fila: 48px
  fila-compacta: 40px
  banda: 64px
  banda-movil: 56px
  subbarra: 48px
  tabla-fija-max: 140px
  logo-banda: 48px
  logo-banda-movil: 36px
  medida-lectura: 70ch
motion:
  rapido: 120ms
  normal: 180ms
  curva: cubic-bezier(0.2, 0, 0, 1)
layers:
  foto: -2
  detras: -1
  contenido: 1
  resalte: 2
  controles: 3
  fija: 20
  menu: 30
  globo: 40
  aviso: 50
  modal: 60
  saltar: 100
---

# Sistema de Diseño Digital UNPSJB

**Delegación Trelew · 2026 · versión 0.4.11 "Señalética"**

Qué cambió en cada versión: `CHANGELOG.md`.

Este documento es la única fuente de verdad para el diseño de interfaz (UI), la experiencia de usuario (UX) y la arquitectura base del software web de la UNPSJB. Traslada la "fuerza y carácter propio" del manual de marca de 2008 (pensado para impresos) a la web, con estándares actuales de usabilidad, accesibilidad, seguridad y rendimiento.


**Dónde está cada parte.** Este archivo tiene los tokens y las secciones 1 a 13, lo que hace falta para cualquier pantalla. Las secciones 14 a 21 están en `diseno/` y se leen cuando se arma eso:

| Sección | Archivo | Se lee cuando… |
|---|---|---|
| 14. Gobernanza | `diseno/14-gobernanza.md` | se cambia el sistema: versiones, quién decide, estilos propios de una herramienta, revisión de una pantalla |
| 15. Gráficos e indicadores | `diseno/15-graficos.md` | hay un gráfico o un indicador |
| 16. Agenda de aulas y visor de cámaras | `diseno/16-agenda-y-camaras.md` | se usa el módulo de agenda o el de video |
| 17. Páginas de entrada y públicas | `diseno/17-paginas-publicas.md` | es el portal del wifi, el portal de la Delegación, la página de inicio de una cuenta, una página de consulta abierta (planes, agenda) o una de difusión (una carrera, el ingreso) |
| 18. Documentos e impresión | `diseno/18-documentos.md` | se arma un documento, un certificado o una planilla para imprimir |
| 19. Mesa de ayuda | `diseno/19-mesa-de-ayuda.md` | hay solicitudes con historial y respuestas |
| 20. Cartelera | `diseno/20-cartelera.md` | es una pantalla para una tele |
| 21. Planos | `diseno/21-planos.md` | se usa el módulo de planos |

Los números de sección no cambian: "17.E" es la sección 17, parte E, esté en el archivo que esté.

## 1. La idea: la universidad como un lugar que se recorre

Las herramientas de la UNPSJB se usan para **hacer trámites y tareas**: inscribir, cargar, consultar, aprobar. La persona que las usa necesita saber siempre **dónde está, qué puede hacer y qué requiere su atención**. Eso es exactamente lo que resuelve la señalética de un edificio público, y de ahí sale el lenguaje visual del sistema:

- **El azul es la placa.** Como un cartel institucional, el azul aparece como una banda sólida y firme que identifica: el header de cada herramienta. Es el único gesto fuerte de la pantalla; todo lo demás es tranquilo. La placa dice **quién es** (la UNPSJB y la herramienta); **por dónde se va** lo dice la sub-barra clara de abajo.
- **El naranja es "estás acá".** El naranja institucional tiene un único significado: marca **la ubicación actual y el foco del teclado**. Si algo es naranja, es porque te dice dónde estás parado. Nunca decora y nunca avisa de un problema: las advertencias tienen su propio color (ámbar).
- **Los grises vienen del azul.** Los neutros (fondos, bordes, textos secundarios) están teñidos con el mismo tono del azul institucional. Por eso la interfaz se siente de la UNPSJB aunque no haya ningún logo a la vista.
- **Letras de cartel, letras de lectura.** Montserrat, una tipografía argentina que nació de la cartelería de Buenos Aires, para títulos. Atkinson Hyperlegible Next, diseñada para que cada letra se distinga sin esfuerzo, para todo lo demás.

### Principios

1. **Plano y firme.** Sin sombras para crear jerarquía, sin degradados, sin vidrio ni brillos. La jerarquía se arma con tamaño, peso, espacio y la banda azul.
2. **Accesible por defecto.** El objetivo es WCAG 2.2 AA, incluidos los bordes de los controles (3:1) y no solo el texto.
3. **Liviano.** Cada kilobyte cuenta. Nada de librerías que no aporten algo concreto.
4. **Familiar antes que original.** Un botón se ve como un botón y un formulario como un formulario. El carácter está en los detalles (la banda, el marcador naranja, las letras, los grises teñidos), no en inventar controles raros.
5. **Consistente.** El mismo header, el mismo botón y el mismo aviso en todas las herramientas, sin importar la tecnología.

## 2. Arquitectura y tecnología

### A. La base común: `unpsjb.css`

El sistema se distribuye como **una hoja de estilos central** (`unpsjb.css`) alojada en el servidor de recursos de la Delegación, junto al logo, los íconos y las fuentes. Contiene:

- Los **tokens** (colores, tipografías, espaciados, radios, tiempos) como variables CSS (`--color-primario`, `--espacio-4`, etc.).
- Las **clases de componentes** (`.boton`, `.boton--primario`, `.panel`, `.input`, `.aviso`, etc.).

Toda herramienta, sea HTML o React, usa esta hoja. Así se ven iguales y un cambio de diseño se hace en un solo lugar.

Las piezas grandes que usan pocas herramientas van en **módulos**: hojas aparte que se cargan después de la central y usan sus tokens (sección 16). Hoy hay nueve: agenda de aulas, visor de cámaras, documentos e impresión, gráficos de líneas, mesa de ayuda, cartelera, planos, plan en red y páginas de difusión.

**Cómo se nombran las clases y las variables.** Todo el código va en español, para poder adivinar un nombre sin ir a buscarlo:

1. **Cada cosa se llama como la nombra este documento.** Si acá dice "Menú inferior", la clase es `.menu-inferior`; si dice "botón destructivo", es `.boton--destructivo`.
2. **Sin tildes ni eñes:** `.paginacion`, `.pestanas`.
3. **Una sola forma:** `componente`, `componente--variante`, `componente__parte`. Ejemplo: `.aviso`, `.aviso--error`, `.aviso__titulo`.
4. **Quedan en inglés** solo los nombres de etiquetas HTML (`.input`, `.select`, `.textarea`, `.label`) y los préstamos que este documento usa tal cual: `toast`, `chip`, `modal` y `hover`.

La lista de nombres anteriores y nuevos está en `RENOMBRES.md`.

### B. Qué tecnología usar en cada proyecto

| Tipo de proyecto | Tecnología | Ejemplos |
|---|---|---|
| **Herramienta simple:** una sola pantalla, poco estado, sin login | **HTML plano** en un archivo único (estructura, lógica y estilos propios en un solo `.html`, más `unpsjb.css`) | Conversores, calculadoras, formularios, páginas informativas |
| **Aplicación compleja:** muchas piezas repetidas, datos que se actualizan solos, varias pantallas, formularios con validación | **React + Vite**, con componentes que usan las clases de `unpsjb.css` | Visor de cámaras, sistema de gestión de eventos |

Regla práctica: si la herramienta empieza a necesitar más de una pantalla, o hay que actualizar a mano muchas partes de la página con JavaScript, es momento de pasar a React.

### C. Rendimiento

- **Objetivo de los 14KB:** el HTML inicial de una herramienta simple debería pesar menos de 14KB (comprimido), para que se muestre en un solo viaje de red.
- **DOM poco profundo:** prohibido anidar contenedores (`div`) sin necesidad. Preferir etiquetas semánticas (`header`, `main`, `nav`, `section`, `footer`).
- **Sin Tailwind por CDN:** el script de Tailwind por CDN pesa cientos de KB y no está pensado para producción. En React se permite Tailwind **compilado**, configurado con los mismos tokens de `unpsjb.css`.
- **Fuentes:** solo en formato `woff2` variable, un archivo por familia, con `font-display: swap`.
- **Fotos y video.** Las páginas con fotos son las que más pesan: en el estudio de referencia (`REFERENCIAS-UNC-UBA.md`), la portada de una universidad bajaba 22 MB, casi todo imágenes sin reducir, y la de otra, 11,7 MB de un video. Topes:
  - **Una página no pasa de 1 MB** en total la primera vez que se abre.
  - **Cada foto, 200 KB como máximo,** en `webp` o `avif`, y con el tamaño en que se muestra, no el de la cámara. Con `width` y `height` escritos, para que la página no salte al cargar.
  - **`loading="lazy"`** en toda foto que no se ve al entrar.
  - **La foto de apertura (17.E) va al revés:** sin `loading="lazy"`, con `fetchpriority="high"` y en dos anchos (`srcset` de 960 y 1600px), así el celular no baja la grande. Cada ancho respeta los 200 KB.
  - **La foto de la ventana de una página de difusión (17.F)** va en un solo ancho, de 900px: nunca se muestra a más de 680.
  - **Las muestras usan dibujos de ejemplo,** no fotos (menos `muestra-difusion.html`, que lleva una con licencia libre y su crédito): los genera `herramientas/fotos-ejemplo/generar.py` y pesan entre 1 y 6 KB. En una página real van fotos propias.
  - **Ningún video arranca solo** ni se descarga antes de que la persona lo pida: va una imagen con el botón de reproducir.

### D. PWA (aplicación instalable)

Toda herramienta oficial debe incluir un `manifest.json` y un `sw.js` (Service Worker) para poder instalarse en escritorio o móvil y seguir funcionando ante caídas de red. Requisito: la herramienta debe servirse por **HTTPS**. El `theme_color` del manifiesto es `#004992`, para que la barra del sistema continúe la banda azul.

### E. Convivencia con SIU y Moodle

La UNPSJB usa también sistemas que no hacemos nosotros: SIU-Guaraní, Mapuche, Pilagá, Diaguita, SUDOCU, el portal SIU-Huarpe, el ingreso único SIU-Araí: Usuarios y Moodle. Para el personal, la dificultad no es que se vean distintos, sino que **funcionen distinto**: si una tabla, un formulario o un botón se comportan de una manera en SIU y de otra en nuestras herramientas, hay que aprender dos lógicas.

- **Regla 1: copiar patrones antes que inventar.** Si SIU ya resuelve algo de una forma razonable (orden de columnas, filtros, cómo se confirma un trámite), nuestras herramientas hacen lo mismo con el aspecto de este sistema. Nos diferenciamos solo cuando el patrón de SIU es inaccesible o confuso.
- **Regla 2: dos niveles de tema.** Se definen con quien administre cada sistema (en general, el Rectorado):

| Nivel | Sistemas | Qué se aplica |
|---|---|---|
| **Tema completo** | SIU-Huarpe, pantalla de ingreso de SIU-Araí, Moodle | Tokens de color, tipografía, foco, botones y avisos. Son la puerta de entrada: deben sentirse de la UNPSJB. |
| **Solo marca** | SIU-Guaraní, Mapuche, Pilagá, Diaguita, SUDOCU | Logo, favicon, color primario y anillo de foco. No se tocan tablas ni formularios internos: son pantallas densas y un estilo externo puede romperlas. |

- **Cómo se aplica:** con una hoja aparte (por ejemplo `unpsjb-siu.css`) que toma los tokens de `unpsjb.css` y los aplica a las clases de ese sistema. La gráfica de SIU usa Bootstrap 3/4, que en su mayoría **no** lee variables CSS: hay que sobreescribir sus clases (`.btn-primary`, `.navbar`, `.alert-warning`…) una por una. Moodle, en cambio, permite cargar SCSS propio desde su tema (Boost).
- **Antes de hacerlo:** confirmar quién administra cada sistema y si permite inyectar CSS. Hasta entonces, esta sección es una guía, no una tarea.

## 3. Color

### A. Reparto

La pantalla típica se reparte así: **neutros teñidos ~85%, azul ~12%, naranja y semáforo ~3%.** Si una pantalla tiene más naranja que eso, algo está mal usado.

**Las páginas de difusión no siguen este reparto** (17.F): la banda y el pie son azules, y en el medio manda una paleta elegida de una lista cerrada. Es la única clase de página que cambia los colores.

### B. Institucionales

| Token | Valor | Uso |
|---|---|---|
| `primario` | `#004992` | La placa: banda del header, botones primarios, links, ítem seleccionado. |
| `primario-hover` | `#003a75` | Hover y estado presionado de lo que es azul. |
| `acento` | `#ff9900` | **"Estás acá":** marcador de la sección actual y anillo de foco. **Nada más.** Solo en marcas de 3 a 4px y bordes de foco. **Nunca** como texto sobre fondo claro (2.1:1), nunca como relleno de botones o áreas, nunca para advertencias. **Una excepción:** en una página de difusión, la etapa del ingreso que está abierta (17.F). |

### C. Neutros teñidos (modo claro)

Los grises dejan de ser la paleta genérica `slate` y pasan a derivarse del azul institucional (tono 212°).

| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `fondo` | `#f3f6fa` | Fondo general de la aplicación. | — |
| `panel` | `#ffffff` | Paneles, tablas, formularios, modales. | — |
| `capa` | `#e8eef5` | Segunda capa: encabezado de tablas, barras de herramientas, esqueletos de carga. | — |
| `tinte` | `#e6eef8` | Hover de botones secundarios, filas seleccionadas y fondo de respuestas de IA. | — |
| `tinta` | `#0f2438` | Texto principal. | 14.6:1 sobre `fondo` |
| `tinta-2` | `#4a5d74` | Texto secundario, metadatos, footer. Es el gris más claro permitido para texto. | 5.8:1 sobre `capa` |
| `linea` | `#d6dfea` | Divisores y bordes de paneles (decorativos: no necesitan 3:1). | — |
| `linea-control` | `#7b8ca1` | **Borde de inputs, selects y casillas.** Tiene que verse para saber dónde escribir. | 3.4:1 sobre `panel` |

> WCAG 1.4.11 pide 3:1 para que un control se identifique, y el borde de las tarjetas (`#e2e8f0`) da 1.2:1. Por eso hay dos bordes: `linea` para separar y `linea-control` para controles.

### D. Sobre la banda azul

| Token | Valor | Uso | Contraste sobre `#004992` |
|---|---|---|---|
| `texto-sobre-banda` | `#ffffff` | Nombre de la herramienta, ítem activo. | 8.9:1 |
| `texto-sobre-banda-2` | `#c7d7ea` | Ítems de navegación inactivos. | 6.1:1 |
| `acento` | `#ff9900` | Anillo de foco de los botones de la banda. (El marcador "estás acá" va en la sub-barra, no sobre la banda.) | 4.1:1 |

### E. Semáforo

| Estado | Marca (ícono, borde, relleno) | Texto sobre claro | Texto sobre oscuro |
|---|---|---|---|
| Éxito | `#047857` | `#047857` (5.5:1) | `#34d399` |
| Advertencia | `#b45309` (ámbar) | `#a64c08` (5.7:1 sobre blanco, 4.9:1 sobre `--color-capa`) | `#fbbf24` |
| Error | `#e11d48` | `#be123c` (6.3:1) | `#fb7185` |
| Información | `#004992` | `#004992` (8.9:1) | `#7ab3f0` |

Los estados **nunca** se comunican solo con color: siempre llevan ícono y texto.

> **La advertencia es ámbar y no naranja.** Si `#ff9900` significara también "hay un problema" (además de ubicación y foco), quien recorre la pantalla no sabría si lo naranja es "estás acá" o una advertencia. La marca de advertencia es ámbar `#b45309`, el mismo tono que su texto: el ícono blanco da 5.0:1 y la placa se distingue del fondo tanto en claro (5.0:1) como en oscuro (3.2:1 sobre `oscuro-panel`). Además, una placa naranja de 44px contradiría la regla "el naranja nunca como relleno".

> El rojo `#e11d48` como texto da 4.7:1 sobre blanco, pero baja a 4.3:1 sobre `fondo` y a 3.9:1 sobre el tinte de las insignias. Por eso el texto de error usa `#be123c` (5.2:1 o más en todos los fondos) y `#e11d48` queda para rellenos, bordes e íconos.

### F. Modo oscuro

Se activa si el sistema operativo lo pide; la herramienta puede forzarlo con `<html data-tema="oscuro">` o `data-tema="claro"`. La **banda azul no cambia**: sigue siendo `#004992` con texto blanco, porque es la identidad.

**Selector de tema.** Toda herramienta ofrece elegir **Automático · Claro · Oscuro**, porque hay personal en computadoras donde no puede cambiar la preferencia del sistema, y personas con fotofobia o baja visión que alternan según la luz de la oficina.

- Va en el **pie** (o en el menú de cuenta, si la herramienta lo tiene), como un segmentado compacto (`.segmentado.selector-tema`) con la leyenda "Tema".
- La primera vez vale **Automático** (sigue al sistema). La elección se guarda en el navegador (`localStorage`, clave `unpsjb-tema`), con el mismo valor para todas las herramientas del mismo dominio.
- Para que la página no parpadee en el tema equivocado, un script mínimo en el `<head>`, **antes** de la hoja de estilos, aplica la elección guardada:

```html
<script>try{var t=localStorage.getItem("unpsjb-tema");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}</script>
```

| Token | Valor | Contraste |
|---|---|---|
| `oscuro-fondo` | `#0b1826` | — |
| `oscuro-panel` | `#122234` | — |
| `oscuro-capa` | `#1a2d43` | — |
| `oscuro-linea` | `#2a4058` | — |
| `oscuro-linea-control` | `#6f86a1` | 4.3:1 sobre `oscuro-panel` |
| `oscuro-tinta` | `#e9eff6` | 13.9:1 sobre `oscuro-panel` |
| `oscuro-tinta-2` | `#a3b4c8` | 6.6:1 sobre `oscuro-capa` |
| `oscuro-primario-texto` | `#7ab3f0` | Links y texto azul: 7.3:1 sobre `oscuro-panel`. |
| `oscuro-primario-relleno` | `#3874cb` | **Relleno del botón primario en oscuro.** 3.5:1 sobre `oscuro-panel`, 3.0:1 sobre `oscuro-capa`, 3.9:1 sobre `oscuro-fondo`; el texto blanco encima da 4.6:1. Hover: `#316bbf`. |

> **El botón primario se aclara en oscuro.** Con `#004992` daría 1.8:1 contra el panel oscuro y casi no se distinguiría dónde está. En CSS, el relleno tiene su propio token (`--color-primario-relleno`), que en claro sigue siendo `#004992`. La banda no cambia: no es un control y es la identidad.

En oscuro, el texto claro sobre fondo oscuro se ve más fino: los párrafos largos suben el interlineado un paso (1.55 → 1.65).

### G. Fondos limpios

Las herramientas usan solo fondos sólidos de esta paleta: sin imágenes de fondo, patrones, degradados ni marcas de agua.

**Dos excepciones en las páginas públicas.** Se midieron en el sitio de la SIDE (`notas/REFERENCIAS-SIDE.md`) y quedan permitidas, con condiciones, solo en páginas públicas (17.E):

- **La foto de apertura,** con una capa negra del 55% debajo del texto. Con esa capa el texto blanco da 4,7:1 aun sobre una foto toda blanca.
- **La marca de agua:** el escudo de un solo color, al 8% de opacidad como máximo, solo en una franja con poco texto o en el pie oscuro. Al 8%, `tinta-2` sigue dando 4,9:1 o más en cualquier fondo de la paleta (el peor caso es `capa`, en claro).

Siguen prohibidos los degradados y los patrones, y la marca de agua detrás de formularios, tablas, herramientas o documentos (sección 18).

### H. Categorías

Sirven para distinguir **clases de cosas** (tipo de evento, área, sede), nunca **estados**. Ningún tono se parece al semáforo ni al azul institucional, para que un examen no parezca un error ni una charla parezca un link.

| Token | Claro | Oscuro |
|---|---|---|
| `cat-1` | `#7c3aed` violeta (5.7:1) | `#a78bfa` (5.9:1) |
| `cat-2` | `#0e7490` cian (5.4:1) | `#22d3ee` (8.9:1) |
| `cat-3` | `#a21caf` fucsia (6.3:1) | `#e879f9` (6.5:1) |
| `cat-4` | `#4d7c0f` oliva (5.0:1) | `#a3e635` (10.7:1) |
| `cat-5` | `#475569` pizarra (7.6:1), siempre "Otros" | `#94a3b8` (6.3:1) |

Contraste medido sobre `panel`; todos pasan 4.5:1, así que sirven también como texto.

- **Máximo 5.** Si hay más tipos, los menos frecuentes se agrupan en "Otros" (`cat-5`).
- **Siempre con el nombre al lado.** El color ayuda a encontrar, el nombre dice qué es.
- **El mismo tipo, el mismo color** en toda la herramienta (tabla, agenda, lista). Se fija en un solo lugar del código. En los **gráficos** no van estos colores, sino los de serie (3.I).
- En CSS: la clase `.cat-N` define la variable `--cat`; cualquier componente toma el color con `var(--cat)`.
- **Las facultades son la excepción:** en Trelew hay cinco, todas con nombre, y ninguna es "Otros". Usan los colores de serie (3.I), que son cinco y están medidos para daltonismo. Van solo en una franja o un cuadradito, siempre al lado del nombre, y cada facultad lleva **el mismo color en todas las herramientas:**

| Facultad | Color |
|---|---|
| Ingeniería | `serie-1` azul |
| Humanidades y Ciencias Sociales | `serie-2` oliva |
| Ciencias Naturales y Ciencias de la Salud | `serie-3` violeta |
| Ciencias Jurídicas | `serie-4` cian |
| Ciencias Económicas | `serie-5` fucsia |

### I. Series de gráficos

Las categorías se eligieron para leerse como texto junto a un nombre. En un gráfico el trabajo es otro: dos series vecinas no se tienen que confundir, **tampoco para una persona con daltonismo**. Medidas con ese criterio, las categorías no pasan (el fucsia y el cian se confunden, y dos tonos se leen como gris). Por eso los gráficos tienen su propia paleta:

| Token | Tono | Claro | Oscuro |
|---|---|---|---|
| `serie-1` | azul | `#0b55a8` | `#3874cb` |
| `serie-2` | oliva | `#4d7c0f` | `#65a30d` |
| `serie-3` | violeta | `#7c3aed` | `#8b5cf6` |
| `serie-4` | cian | `#0891b2` | `#0ea5b7` |
| `serie-5` | fucsia | `#a21caf` | `#c026d3` |
| `serie-otros` | pizarra | `#475569` | `#94a3b8` |

- **El orden es parte de la paleta.** Se asignan de la 1 a la 5, sin saltear ni reordenar: lo que se midió es que cada una se distinga de sus vecinas.
- **Una serie sola usa `serie-1`**, en todas sus barras o en su línea.
- **Máximo 5 series**, más "Otros". Con más, es una tabla.
- **El color sigue a la cosa, no a su puesto:** si se filtra una serie, las que quedan no cambian de color.
- **El texto nunca lleva el color de la serie.** Valores, nombres y leyendas van en `tinta` o `tinta-2`; el color va en un cuadradito al lado.
- **Nunca el semáforo** para algo que no es un estado, ni el naranja.
- Si las series son las categorías de la herramienta (tipos de evento), cada una usa la serie de su mismo tono: `cat-1` violeta → `serie-3`, `cat-2` cian → `serie-4`, `cat-3` fucsia → `serie-5`, `cat-4` oliva → `serie-2`.
- En CSS: la clase `.serie-N` define la variable `--serie`.

Cómo se midió: diferencia entre vecinas con visión normal y con deuteranopía y protanopía simuladas, luminosidad y saturación dentro de un rango, y 3:1 contra el fondo. En claro, la peor pareja da 9,8 con daltonismo (el mínimo es 8) y 24,5 con visión normal (el mínimo es 15); en oscuro, 10,9 y 24,2. Si se cambia un color o el orden, hay que medir de nuevo.

## 4. Tipografía

### A. Dos familias, dos trabajos

| Familia | Trabajo | Por qué |
|---|---|---|
| **Montserrat** (variable, 600–800) | **Solo títulos:** `titulo-1`, `titulo-2`, `titulo-3` y el nombre de la herramienta en la banda. | Se mantiene. La diseñó Julieta Ulanovsky inspirada en los carteles del barrio porteño de Montserrat: es una letra argentina y de señalética. Da voz institucional a los títulos. |
| **Atkinson Hyperlegible Next** (variable, 400–700) | **Todo lo demás:** texto, labels, botones, tablas, datos. | La creó el Braille Institute para lectores con baja visión: distingue a simple vista `I l 1`, `O 0` y `rn m`, algo clave en legajos, DNI, códigos de materia y aulas. Tiene más personalidad que Inter, que hoy es la letra de casi todo el software y hace que cualquier interfaz parezca una plantilla. Es libre (licencia OFL). |

Ambas se sirven desde el servidor de recursos, no desde Google Fonts.

Si por algún motivo no se puede adoptar Atkinson, la alternativa es seguir con Inter: el resto del sistema funciona igual. (Se evaluaron también Public Sans, la de USWDS, y Encode Sans, la de Poncho/argentina.gob.ar: ninguna distingue `I l 1` y `O 0` tan bien como Atkinson.)

**Carga:**

- **Un archivo variable por familia**, en `woff2`. Los pesos no suman descarga, pero se usan pocos: 400 y 700 en texto; 700 y 800 en títulos.
- **Ya recortados al español:** los archivos actuales traen unos 220 caracteres (latín, tildes, ñ, ü, ¿ ¡, €, comillas y rayas) y pesan 34 KB (Atkinson) y 38 KB (Montserrat). Si se regeneran, se mantiene ese recorte. **Ambas traen cifras tabulares (`tnum`)**.
- **`font-display: swap`:** el texto se ve enseguida con la fuente de respaldo y cambia cuando llega la fuente.
- **Precarga:** cada página pide las dos fuentes al principio del `<head>`, antes de que el navegador descubra que las necesita:

```html
<link rel="preload" href="https://recursos.tw.unp.edu.ar/fonts/AtkinsonHyperlegibleNext-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="https://recursos.tw.unp.edu.ar/fonts/Montserrat-Variable.woff2" as="font" type="font/woff2" crossorigin>
```

- **Respaldo ajustado:** mientras carga, se usa Arial (o Liberation Sans en Linux, que mide igual) **agrandada o achicada para que ocupe lo mismo** que la fuente real (`size-adjust`, `ascent-override`, `descent-override`). Así, cuando llega la fuente, el texto no salta de lugar. Los valores se midieron sobre los archivos actuales y están en `unpsjb.css` (familias "Atkinson respaldo" y "Montserrat respaldo").

**Serif para documentos formales.** La interfaz no usa serif. La excepción son las vistas que reproducen un documento oficial (resolución, certificado, constancia) y sus PDF: el manual de 2008 pide Times New Roman para el texto corrido de esos documentos. Para eso está la clase `.fuente-academica` (`"Times New Roman", "Liberation Serif", Georgia, serif`), que se aplica al contenedor del documento, nunca a la interfaz que lo rodea. La hoja, el membrete, las firmas y el resto de un documento están en el módulo de documentos (sección 18).

### B. Escala

La escala es fija (no cambia con el ancho de pantalla) y con saltos claros, para que cada rol se reconozca sin leer el texto.

| Rol | Familia | Tamaño / peso / interlineado | Uso |
|---|---|---|---|
| `apertura` | Montserrat | 40px / 800 / 1.25, tracking −0.02em; 32px en celular | Solo el título de la foto de apertura (17.E), que hace de `titulo-1` en esa página. Con los títulos de difusión, los únicos que cambian con el ancho. |
| títulos de difusión | Montserrat | Apertura: de 42 a 92px / 800 / 1.05. Sección: de 32 a 56px / 800 / 1.15 | Solo en páginas de difusión, con las clases de su módulo (17.F). |
| `titulo-1` | Montserrat | 32px / 800 / 1.25, tracking −0.015em | Título de la pantalla (uno por pantalla). Con `apertura` y los de difusión, los únicos roles en peso 800. |
| `cifra` | Atkinson | 28px / 700 / 1.25, cifras tabulares | Cifra destacada: el total de una tabla o el monto que se mira primero. Nunca párrafos ni varios por pantalla. |
| `titulo-2` | Montserrat | 24px / 700 / 1.25, tracking −0.01em | Secciones principales. |
| `titulo-3` | Montserrat | 19px / 700 / 1.3 | Títulos de paneles, modales y avisos destacados. |
| `texto-grande` | Atkinson | 18px / 400 / 1.6 | Textos de lectura larga (instructivos, reglamentos). |
| `texto-base` | Atkinson | 16px / 400 / 1.55 | Texto general. **Mínimo para cuerpo.** |
| `label` | Atkinson | 15px / 700 / 1.35 | Labels de formularios, botones, encabezados de tabla. |
| `detalle` | Atkinson | 14px / 400 / 1.4 | Metadatos, ayudas bajo un input. |
| `nota` | Atkinson | 13px / 400 / 1.4 | Footer, notas al pie. **Nunca menos de 13px.** |

### C. Reglas de uso

- **Mayúscula solo inicial** en todo: títulos, botones, labels, pestañas. Nada de TEXTO EN MAYÚSCULAS ni etiquetas chiquitas en mayúsculas arriba de los títulos: el título se sostiene solo.
- **Ancho de lectura:** los párrafos no pasan de 70 caracteres por línea (`max-width: 70ch`).
- **Números en tablas:** cifras de ancho fijo (`font-variant-numeric: tabular-nums`) y alineadas a la derecha, para que se comparen en columna. (Verificado: los archivos actuales de las dos fuentes las traen.)
- **Números identificadores largos:** un CBU, un CUIT, un legajo o un número de trámite se lee de a grupos y se compara con otro. Van con cifras tabulares y la letra del sistema, nunca monoespaciada, y los grupos que conviene retener van en 700 (`.numero-enfasis`, 7.D). Dentro de un dato o un texto corrido, el 700 no se usa para destacar cualquier número; esta es la excepción acotada para retener grupos de dígitos.
- **Títulos equilibrados:** `text-wrap: balance` en títulos, para que no quede una palabra sola en la última línea.
- **Más aire arriba que abajo:** un título tiene el doble de espacio arriba (con lo anterior) que abajo (con lo suyo).
- **Interlineado de títulos: 1.25 como mínimo.** Montserrat es ancha y alta; en 700–800, las tildes de las mayúsculas (Á, É, Ó) tocaban la línea de arriba con 1.15. Si un título largo no entra en una línea, se acorta el texto antes que achicar la letra. Los títulos de difusión van más juntos, porque son mucho más grandes, y con su propia regla para las tildes (17.F).

## 5. Espacio, forma y movimiento

### A. Espaciado

Escala de 4px: 4, 8, 12, 16, 24, 32, 48, 64px (`espacio-1` a `espacio-16`). Dentro de un grupo, poco espacio (8–12px); entre grupos, mucho (32–48px). Esa diferencia es la que arma la jerarquía, no los recuadros.

### B. Radios: de placa, no de app

| Token | Valor | Uso |
|---|---|---|
| `control` | 4px | Botones, inputs, insignias, pestañas. |
| `contenedor` | 8px | Paneles, tablas, avisos, modales, toasts. |
| `completo` | 9999px | Solo avatares. |

Los radios grandes hacen que todo parezca una app de consumo. Radios chicos y parejos se leen institucionales y firmes, como una placa.

### C. Tamaños

- **Controles:** 44px de alto (botones, inputs, ítems de navegación). Es el mínimo cómodo para el dedo.
- **Densidad compacta:** las pantallas de trabajo con muchos datos (inventario, visor de cámaras, planillas) llevan `data-densidad="compacta"` en su contenedor, y todo lo que está adentro se compacta junto: controles de 36px, filas de tabla de 40px, menos aire entre campos. **La letra no se achica.** Solo tiene efecto desde 768px: en celular todo sigue en 44px. No va en páginas públicas ni en herramientas que se usan de vez en cuando.
- Las clases sueltas (`.boton--compacto`, `.tabla--compacta`, `.segmentado--compacto`) quedan para compactar **una** pieza dentro de una pantalla cómoda: el botón de un aviso, el selector de tema del pie. Para una pantalla entera va el atributo, así no queda un control sin compactar.
- **Banda del header:** 64px en escritorio (logo de 48px + 8px arriba y abajo); 56px en celular (escudo de 36px).
- **Sub-barra de secciones:** 48px (solo en escritorio y tablet; en celular las secciones van en el menú inferior).

### D. Profundidad

No hay sombras para crear jerarquía. **La única excepción es lo que flota sobre la página** (toasts, menús desplegables, modales): llevan una sombra suave con desplazamiento hacia abajo (`0 8px 24px rgb(15 36 56 / 0.16)`), porque ahí la sombra comunica "esto está encima".

**Capas de apilado.** Lo que flota no compite de a uno: hay una escala fija de `z-index` en tokens (`--capa-*`), de abajo hacia arriba. Los valores conservan el orden que ya tenían los componentes, así que una pieza nueva elige su capa y no reordena el resto.

| Token | `z-index` | Qué va ahí |
|---|---|---|
| `--capa-foto` | −2 | La foto de la apertura, dentro de su sección (17.E). |
| `--capa-detras` | −1 | El velo de la apertura y la marca de agua. |
| `--capa-contenido` | 1 | Lo que se pega o se resalta dentro de su marco: la primera columna de una tabla, las marcas del plano y de la agenda. |
| `--capa-resalte` | 2 | Lo elegido o enfocado por encima de sus vecinos: un rótulo del plano. |
| `--capa-controles` | 3 | Los controles que flotan sobre un plano o un lienzo. |
| `--capa-fija` | 20 | La cabecera, la banda y el menú inferior. |
| `--capa-menu` | 30 | Lo que se despliega sobre el contenido: la lista del combo y los paneles de una herramienta. |
| `--capa-globo` | 40 | El globo de ayuda (7.R). |
| `--capa-aviso` | 50 | Los toasts. |
| `--capa-modal` | 60 | El velo de un modal dibujado por una herramienta; un `<dialog>` abierto va en la capa superior del navegador. |
| `--capa-saltar` | 100 | "Ir al contenido", para que se vea al llegar con `Tab`. |

- **El globo de ayuda va sobre los menús y debajo de avisos y modales.** Un toast puede taparlo: es breve y no se puede perder; el globo se vuelve a abrir.
- **Ni una herramienta ni un módulo escriben un `z-index` numérico.** Usan el token de la capa que les toca; si no hay una, se propone una nueva antes que un número suelto (14.B).

### E. Movimiento

- El movimiento solo **responde a algo que hizo la persona**: abrir, cerrar, confirmar. No hay animaciones de entrada de secciones ni efectos al pasar el mouse por tarjetas. **Dos excepciones**, nunca en una herramienta de trabajo: en la portada de un portal, una franja puede aparecer una vez al entrar en pantalla, en 240ms (`.aparece`, 17.E); en una página de difusión se anima la apertura, una vez al cargar y en menos de 1,3 segundos (17.F).
- Duraciones: 120ms para cambios de color (hover), 180ms para aparecer o desaparecer (toasts, menús, modales). Curva: `cubic-bezier(0.2, 0, 0, 1)` (arranca rápido y frena suave).
- Con `prefers-reduced-motion` se elimina todo desplazamiento; quedan solo los cambios de opacidad.

### F. Breakpoints

`sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px. Se diseña primero para móvil. El contenido se alinea **a la izquierda**; solo los modales y el login se centran.

La grilla con columnas fijas (sección 6.E) usa estos cortes: 1 columna en celular, 2 desde `sm`, la cantidad pedida desde `lg`.

## 6. Estructura de página

### A. Header: la banda institucional y la sub-barra

El header tiene **dos niveles**. La banda azul dice **quién es**; la sub-barra clara dice **por dónde se va**. Con las pestañas sobre la banda, 5 o más secciones, o una laptop de 1024 a 1280px, no entran junto al logo, el nombre y las acciones, y un marcador naranja sobre el azul lleva la mirada al header en lugar de a los datos. Es lo que hacen GOV.UK, USWDS y Poncho: marca arriba, navegación aparte.

```
┌──────────────────────────────────────────────────────────────────────┐
│ [Logo Sede Trelew] │ [ícono] Gestión de Eventos       [ayuda] [cuenta]│  ← banda #004992, 64px
├──────────────────────────────────────────────────────────────────────┤
│   Agenda    Inscripciones    Aulas                                    │  ← sub-barra panel, 48px
│   ▀▀▀▀▀▀                                                              │  ← marcador naranja "estás acá"
└──────────────────────────────────────────────────────────────────────┘
  fondo #f3f6fa
```

**La banda** (`.banda`):

1. **Logo de la Sede Trelew en su versión para banda** (`logo-unpsjb-trelew-blanco.svg`, 48px de alto): el óvalo a color, sin el texto curvo, con la barra y "Sede Trelew" en blanco. Ver sección 10.A.
2. **Separador:** línea vertical de 1px, blanco al 40%, con 24px de aire a cada lado. El logo ya trae su propia barra entre el óvalo y "Sede Trelew"; el aire extra evita que las dos barras se lean amontonadas y deja claro dónde termina la marca y empieza la herramienta.
3. **Identidad de la herramienta:** ícono Lucide en blanco + nombre en Montserrat 700, 18px, blanco.
4. **Acciones** a la derecha (ayuda, cuenta), como botones de ícono con nombre accesible. **Nada más**: ni pestañas, ni buscadores, ni botones de acción de la pantalla.

**La sub-barra** (`.secciones`, solo si la herramienta tiene secciones):

- Fondo `panel`, borde inferior `linea`, 48px de alto, alineada con el contenido (`.contenedor`).
- Cada sección es un link en `label`: inactivas en `tinta-2`; la actual en `tinta`, con un **marcador naranja de 4px** abajo y `aria-current="page"`. Sobre blanco, el naranja no llega a 3:1 (2.1:1): por eso **no es la única señal**; también cambian el color y la presencia del texto. Hover: `tinta`.
- Hasta **6 secciones**. Si una herramienta necesita más, o es un tablero donde conviene liberar el alto (visor de cámaras, inventario), las secciones pasan a un **menú lateral** (`.menu-lateral`, dentro de `.grilla--lateral`): lista vertical, la actual con fondo `tinte`, texto `tinta` 700 y el mismo marcador naranja de 4px a la izquierda.

La banda y la sub-barra quedan fijas arriba al hacer scroll (`.cabecera`), **sin transparencias ni desenfoque**. En modo oscuro la banda no cambia; la sub-barra toma los neutros oscuros.

**La cabecera fija no tapa el foco.** Son 113px fijos en escritorio (56px en celular, más el menú inferior de 61px abajo). Dos reglas de `unpsjb.css` evitan que escondan lo que la persona está usando (WCAG 2.2, criterio 2.4.11):

- **Margen de salto:** al moverse con `Tab` o ir a un ancla, el navegador deja libre el alto de la cabecera más 16px (`scroll-padding-top`), y en celular también el del menú inferior (`scroll-padding-bottom`). Los valores salen de los tokens `--alto-banda`, `--alto-cabecera` y `--alto-menu-inferior`: si una herramienta cambia el alto de su cabecera, cambia esos tokens.
- **Con poco alto, la cabecera se suelta:** si la ventana mide 600px de alto o menos (zoom al 200%, celular acostado), la cabecera deja de ser fija y se va con el scroll. Ahí cada renglón de pantalla vale más que tener las secciones a mano.

En móvil, la banda muestra solo el escudo (`escudo-unpsjb-blanco.svg`, 36px) y el nombre de la herramienta en un renglón (se recorta con "…" si no entra); la sub-barra desaparece y las secciones pasan al menú inferior.

### B. Menú inferior (móvil)

Por debajo de 768px, las secciones van en una barra inferior de hasta 5 ítems (ícono + texto), fondo `panel`, borde superior `linea`. **Con 6 secciones o más:** van las 4 más usadas y un quinto ítem, **"Más"** (ícono `ellipsis`), que abre el resto en un panel que sale desde abajo (`.modal.modal--inferior`, con la lista como `.menu-lateral`). Si la sección actual está dentro de "Más", el botón lleva el marcador (`aria-current="true"`). Más de 5 ítems se amontonan en el celular. El ítem activo: texto e ícono en `primario`, peso 700 y una marca naranja de 4px arriba. Respeta la zona segura inferior de los celulares (`env(safe-area-inset-bottom)`).

### C. Footer

Una línea de texto `nota` en `tinta-2`, alineada a la izquierda con el contenido, separada por un borde superior `linea`:

`© 2026 UNPSJB - Soporte Informático, Delegación Trelew` a la izquierda y `v1.0.0` a la derecha. En móvil, uno debajo del otro.

A la derecha, antes de la versión, va el **selector de tema** (sección 3.F). En herramientas con IA, el footer incluye también el acceso a la clave personal (ver sección 11).

**"Reportar un problema".** Todas las herramientas llevan en el pie un botón tranquilo "Reportar un problema" (ícono `message-square-warning`), siempre en el mismo lugar. Abre un formulario corto, de tres cosas:

1. **Qué querés contarnos:** "Algo no funciona", "Me cuesta usarlo o leerlo" o "Tengo una sugerencia".
2. **Qué pasó:** un cuadro de texto, con la ayuda "Contanos qué estabas haciendo y qué esperabas que pasara".
3. **Captura de pantalla**, opcional.

La herramienta suma sola lo que ya sabe (quién reporta, en qué pantalla, con qué navegador): no se le pide a la persona. Qué se hace con cada reporte está en la sección 14.F.

**El pie va al fondo.** En una pantalla con poco contenido, el pie baja hasta el borde de abajo de la ventana: no queda flotando a mitad de pantalla con un hueco debajo. Lo hace la hoja sola, sin clase ni script, para el `<footer class="pie">` que cierra `<main>`. En una página larga no cambia nada: el pie va después del contenido.

- **El pie no entra cortado.** Si al abrir la página el pie entra solo en parte, es mejor que no se vea: se le da alto al contenido para que el pie empiece justo debajo del borde de la ventana, y se llega bajando. Importa sobre todo con el pie de las páginas públicas, que es alto. Esto sí necesita un script chico (quince líneas, en `muestra-portal.html`): es una mejora y, si no está, la página funciona igual.
- En el celular, el borde de abajo es el del menú inferior.

**Pie de las páginas públicas.** Las páginas que ve gente de afuera de la universidad (sección 17) usan un pie más completo (`.pie.pie--publico`), con tres bloques arriba de la línea de derechos: quién es y dónde queda (la dirección, en `<address>`), cómo contactar, y los enlaces "Accesibilidad", "Privacidad y datos personales" y "Reportar un problema". No lleva número de versión ni clave de IA.

**Pie oscuro.** En la portada y las páginas públicas que van en franjas (17.E), el pie público puede ir a todo el ancho y sobre fondo oscuro: `.pie.pie--publico.pie--oscuro`, con el contenido dentro de `.contenedor.pie__interior`. Suma cuatro cosas al pie público:

- **Una frase** (`.pie__frase`) que dice qué es la Sede, en `titulo-2`. Con mayúscula solo inicial.
- **El menú repetido:** las mismas secciones de la sub-barra, como un bloque más.
- **Las redes, con su nombre escrito** ("Instagram", "YouTube"), no solo el ícono: en el estudio, los íconos de redes sin texto eran enlaces que el lector de pantalla no podía nombrar.
- **"Subir"**, un enlace a `#arriba` (el `id` de la cabecera), a la derecha, después del selector de tema.

Adentro valen los tokens del modo oscuro, así los enlaces, el foco y el selector de tema se leen igual que en oscuro. Los enlaces del pie van a 14px (`detalle`) como mínimo, nunca en mayúsculas.

### D. Encabezado de pantalla

Debajo de la banda, cada pantalla abre con su título `titulo-1` alineado a la izquierda y, si corresponde, la acción principal a la derecha en la misma línea (ej.: "Crear evento"). Sin textos de relleno entre el título y el contenido.

### E. Contenedores y grilla

| Clase | Ancho | Cuándo |
|---|---|---|
| `.contenedor` | hasta 1280px | Casi todo. |
| `.contenedor--ancho` | toda la pantalla | Muros de cámaras, grillas de aulas, tableros. |
| `.contenedor--angosto` | hasta 560px de contenido | Login, portal del wifi, formularios de una columna. |

**Grilla** (`.grilla`): separa con 24px (`--compacta`: 12px). Hay dos formas:

- **Automática** (sin modificador): arma tantas columnas como entren de al menos `--grilla-min` (280px por defecto) y en celular deja una. Todas las celdas miden lo mismo aunque sobre lugar: es lo que se quiere en un muro de cámaras o una lista de aulas. Se ajusta en el HTML: `style="--grilla-min: 200px"`.
- **Columnas fijas** (`--2`, `--3`, `--4`): para formularios y resúmenes con una cantidad conocida de piezas.
- **Lateral** (`--lateral`): columna de 280px (filtros, lista de cámaras) + contenido, desde 1024px.
- **Lateral fija** (`--lateral-fija`): columna de 300 a 380px que se queda quieta mientras el contenido de al lado se recorre (`position: sticky`). Sirve para un formulario largo junto a una tabla o un menú de secciones. Debajo de 1024px queda una sola columna, igual que `--lateral`. Se pega debajo de lo que esté fijo arriba: la cabecera completa si la página trae sub-barra de secciones, o solo la banda si no; con 600px de alto o menos (6.A) deja de pegarse y se recorre con la página.
- `.grilla__completa` hace que una pieza ocupe todo el ancho.

La grilla ordena contenido; no habilita a armar la página como una grilla de tarjetas iguales con ícono + título + texto (sigue prohibido, 7.C).

**Barra de desplazamiento estable:** `html` reserva siempre el lugar de la barra (`scrollbar-gutter: stable`) y lleva el fondo de la página, para que en una página corta no se vea una franja de otro color en el canal reservado. Al abrir un globo de ayuda o un acordeón la página se alarga; sin eso, todo el contenido salta a los costados cuando aparece la barra.

### F. Migas de pan

Solo en herramientas con más de dos niveles (Agenda → Evento → Inscriptos). Van arriba del título, en `detalle` y `tinta-2`, separadas por `/`; el último nivel no es link, va en `tinta` 700 y lleva `aria-current="page"`. Se ocultan al imprimir.

### G. Impresión

Toda herramienta se puede imprimir sin preparar nada: `unpsjb.css` trae las reglas.

- **Siempre en claro**, aunque la persona use modo oscuro.
- **La banda pasa a blanco**, con una línea `primario` de 2px debajo y el logo a color (`logo-unpsjb-trelew.svg`). No se gasta tinta en el bloque azul.
- **Se ocultan** la navegación, los botones, la paginación, las migas y los toasts. Lo que no tenga sentido en papel lleva `.no-imprimir`; lo que solo va en papel (por ejemplo, "Impreso el 30/09/2026"), `.solo-impresion`.
- **Tablas:** la cabecera se repite en cada hoja, las filas no se cortan y el texto puede ir en varios renglones.
- **Colores que informan** (categorías, placas de avisos, insignias) se imprimen aunque el navegador tenga desactivados los fondos.
- Los links a otros sitios muestran su dirección entre paréntesis.

### H. Banner de fase

Una herramienta que todavía está en prueba lo dice. Debajo de la cabecera va una franja (`.fase`) con la palabra **"Piloto"**, una frase y un link para opinar: "Esta herramienta es nueva. Contanos qué mejorarías."

- Fondo `capa`, texto `detalle`; "Piloto" en un bloque chico `primario-texto` con texto `panel`. Con mayúscula inicial, no en mayúsculas.
- Va en un `<aside>` con nombre (`aria-label="Estado de la herramienta"`), fuera de la cabecera: no queda fijo al hacer scroll.
- Una sola palabra para todas: "Piloto". Se quita cuando la herramienta pasa las pruebas con personas (sección 9).
- El link lleva al mismo formulario de "Reportar un problema" (6.C).

## 7. Componentes

Todos los componentes definen estos estados: normal, hover, foco, presionado, deshabilitado, cargando y error (cuando aplica).

### A. Botones

| Variante | Aspecto | Cuándo |
|---|---|---|
| **Primario** | Relleno `primario`, texto blanco. Hover `primario-hover`. | La acción principal de la pantalla. **Uno solo por zona.** |
| **Secundario** | Fondo `panel`, borde 1px `primario`, texto `primario`. Hover fondo `tinte`. | Acciones alternativas (cancelar, exportar). |
| **Tranquilo** | Sin fondo ni borde, texto `primario`. Hover fondo `tinte`. | Acciones de baja jerarquía, barras de herramientas. |
| **Destructivo** | Relleno `error`, texto blanco. Hover `error-hover`. | Borrar, anular, dar de baja. **Nunca** azul. |

- Forma: 44px de alto, radio 4px, texto `label` (15px/700), padding horizontal 16px. Ícono Lucide de 18px a la izquierda si ayuda a reconocer la acción.
- **El texto dice lo que pasa:** "Guardar cambios", "Eliminar evento", "Inscribir". Nunca "Aceptar", "Enviar" u "OK".
- **Deshabilitado:** opacidad 45% y cursor `not-allowed`. Si no es obvio por qué está deshabilitado, se explica al lado.
- **Cargando:** el botón mantiene su ancho, muestra un indicador giratorio en lugar del ícono y cambia el texto ("Guardando…"). Se bloquea para evitar doble envío.
- Sin flechas `→` agregadas al texto.
- **Botón de solo ícono** (`.boton--icono`): 44×44px, siempre con `aria-label`. Va cuando el ícono se reconoce solo (cerrar, copiar, cuenta) y no hay lugar para el texto.
- **Etiqueta de los botones de ícono:** al dejar el mouse quieto encima (unos 800ms) y al llegar con el teclado, aparece el nombre de la acción en un globo chico (`.globo--etiqueta`, lo pone `unpsjb-copiar.js`). Es la segunda excepción a "el tooltip no va" (7.P).
  - Dice **solo el nombre de la acción**, de una a tres palabras ("Copiar"): `data-etiqueta` o, si no está, el `aria-label`, que empieza con las mismas palabras. Nunca una explicación.
  - Va **arriba del botón** (abajo si no hay lugar) y se cierra con `Esc`, al salir y al usar el botón. No tapa el dato de al lado.
  - **En celular no aparece.** Por eso nada puede depender de ella: si el ícono no se entiende sin la etiqueta, el botón lleva texto.

### B. Campos de formulario

- **Label siempre visible arriba**, en `label` (15px/700, `tinta`). El placeholder solo muestra un ejemplo, nunca reemplaza al label.
- **Input:** 44px de alto, fondo `panel`, borde 1px `linea-control`, radio 4px, texto `texto-base`.
- **Ayuda** debajo en `detalle` (`tinta-2`), conectada con `aria-describedby`. En un formulario denso, la ayuda puede ir en un globo de ayuda (7.R).
- **Obligatorios:** se marca lo opcional ("(opcional)" junto al label), no lo obligatorio. En trámites, casi todo es obligatorio.
- **Error:** borde `error` engrosado a 2px con una sombra interna (`inset`), para que el campo no cambie de tamaño, `aria-invalid="true"` y mensaje debajo con ícono `circle-alert`, en `error-texto`, que diga **qué pasó y cómo se arregla** ("Falta el dominio. Ejemplo: nombre@unp.edu.ar"). Se valida al salir del campo, no mientras se escribe.
- **Error vacío:** el lugar del error se reserva solo cuando hay algo que decir (`.campo-error:empty` se oculta); el campo no deja un hueco debajo mientras no hay error.
- **Formularios largos:** si al enviar hay errores, se muestra arriba un aviso de error con la lista de campos (cada uno es un link al campo) y se mueve el foco a ese aviso.
- **Casillas y radios:** 20px, `accent-color` en `primario-texto` (`#004992` en claro, `#7ab3f0` en oscuro, para que la marca se vea sobre el fondo oscuro), label clickeable a la derecha. Varias opciones de una misma pregunta van en un `fieldset.grupo-campos` con su `legend` (ver 7.H).
- **Fecha y hora:** `.input` con `type="date"` o `type="time"`: el calendario y el reloj los pone el navegador (y en celular, el teclado del sistema). Cifras de ancho fijo. Para rangos, "Desde" y "Hasta" van uno al lado del otro en una grilla.

### C. Paneles (antes "tarjetas bento")

El contenedor por defecto **no es la tarjeta**. Primero se usan listas, tablas y secciones separadas por espacio. Un panel se usa cuando agrupa algo que se puede mirar o accionar como unidad.

- Fondo `panel`, borde 1px `linea`, radio 8px, padding 24px (16px en móvil).
- **Encabezado opcional:** título `titulo-3` y, a la derecha, una acción tranquila. Separado del cuerpo por un borde `linea`.
- **Prohibido:** paneles dentro de paneles; grillas de paneles iguales con ícono + título + texto como estructura de la página; bordes laterales de color.
- **No son paneles:** las entradas y las novedades con foto de la portada (17.E). Son de una a cuatro, cada una es un solo enlace y llevan foto, no ícono.

### D. Tablas

Son la pieza más usada en gestión, así que se cuidan especialmente.

- Contenedor con borde `linea` y radio 8px.
- **Encabezado:** fondo `capa`, texto `label` en `tinta`, y una **línea inferior de 2px en `primario`** que lo separa de los datos. (Así la banda del header es el único bloque azul de la pantalla y la tabla no compite con ella.)
- Filas de 48px (compacta: 40px), separadas por borde `linea`. Hover: fondo `fondo`. Seleccionada: fondo `tinte` y su casilla marcada.
- Números alineados a la derecha, con cifras de ancho fijo. Fechas en formato `dd/mm/aaaa`.
- **Números identificadores largos** (CBU, CUIT, legajo): con `.numero-enfasis`, cifras tabulares, la letra del sistema —nunca monoespaciada— y los grupos que conviene retener en 700 (4.C). Es lo que permite leerlos y compararlos sin equivocarse.
- **Total en la cabecera:** si la tabla es una lista de importes o de cantidades, el total va arriba y no al pie. Una barra (`.tabla-cabecera`) con el título, el total en `cifra` (`.cifra-destacada`, 28px) y los subtotales (`.subtotales`, en `detalle`) a la izquierda, y las acciones (`.tabla-cabecera__acciones`) a la derecha. Así se ve antes de leer las filas. En pantallas angostas la barra se apila y los subtotales pasan a una columna.
- Columnas ordenables: la flecha de orden aparece siempre en la columna activa, con `aria-sort`.
- **En celular, cada tabla elige una de dos formas:**

| Si la tarea es… | Forma | Clase | Ejemplos |
|---|---|---|---|
| **Comparar celdas** entre filas y columnas | Scroll horizontal con la **primera columna fija** | `.tabla--fija` | Notas por alumno, asistencia por día, puertos de un switch, planillas de presupuesto |
| **Mirar cada fila como una cosa** | **Tarjetas apiladas**: cada fila pasa a ser un bloque, y los encabezados se vuelven etiquetas dentro de él | `.tabla--tarjetas` | Eventos, solicitudes de soporte, equipos del inventario |

  - En `.tabla--tarjetas`, cada celda lleva `data-columna` con el nombre de su columna (`<td data-columna="Fecha">`). La primera celda es el título de la tarjeta. Por encima de 640px se ve como una tabla común.
  - Las tarjetas usan el mismo borde `linea` y radio 8px de los paneles; no llevan franjas de color.
  - **Ancho de la columna fija:** en celular no pasa de **140px** ni del 40% de la pantalla (`--tabla-fija-max`); un texto más largo sigue en otro renglón. Sin tope, un nombre largo se llevaría toda la pantalla. La columna queda del ancho de su palabra más larga; con nombres largos se le pide un mínimo (`style="--tabla-fija-min: 140px"`).
  - Si lo que identifica a la fila es **siempre un texto largo** (título de un evento, asunto de una solicitud), no va columna fija: van tarjetas.
  - **Una tabla con scroll se tiene que poder recorrer con teclado.** En una pantalla angosta cualquier tabla puede tener scroll horizontal, así que el marco de **toda** tabla lleva `tabindex="0"`, `role="region"` y un nombre: `<div class="tabla-marco" tabindex="0" role="region" aria-label="Notas por estudiante">`. Así se llega con `Tab` y se mueve con las flechas. La única excepción son las tablas en tarjetas, que en celular no tienen scroll.
- Tabla sin resultados: una fila que ocupa todo el ancho con el estado vacío (ver sección 8).
- **Si es un solo registro, no es una tabla:** va una lista de resumen (7.L).

### E. Insignias de estado

Texto `detalle` en peso 700, ícono de 14px, fondo con el color del estado al 12% (6% en advertencia, para que el texto ámbar mantenga 4.6:1) y texto en el color de texto del estado. Radio 4px. Siempre ícono + palabra: Confirmado (`circle-check`), Sin aula (`triangle-alert`), Suspendido (`circle-x`).

### F. Pestañas dentro de la página

Para subdividir un panel o una pantalla (no la navegación principal, que va en la sub-barra): texto `label` en `tinta-2`; la activa en `primario` con marcador de 3px `primario` debajo. El naranja queda reservado para la navegación principal y el foco.

### G. Carga

- **Contenido que tarda:** esqueletos (bloques grises `capa` con la forma del contenido), no un indicador giratorio en el medio de la pantalla.
- **Acciones:** el indicador va en el botón que las disparó (ver 7.A).

### H. Opciones e interruptor

- **Grupo de opciones** (`fieldset.grupo-campos` + `legend`): radios o casillas que responden una misma pregunta. En columna por defecto; `--fila` los pone en renglón si son 2 a 4 y cortos.
- **Interruptor** (`label.interruptor` + `input type="checkbox" role="switch"`): para algo que **se aplica en el momento**, sin botón "Guardar" (activar la grabación de una cámara, avisar por correo). Si el cambio se guarda después con un botón, va una casilla. Mide 44×24px, con radio de 4px como el resto de los controles (nada de píldoras). Apagado: `linea-control`; encendido: `primario-texto`.

### I. Segmentado y buscador

- **Segmentado** (`fieldset.segmentado`): elegir una vista entre 2 a 4 (Día | Semana | Mes; 1 | 4 | 9 cámaras). Son radios, así que se maneja con las flechas del teclado y funciona sin JavaScript. La opción elegida: relleno `primario-texto` y texto `panel`. No reemplaza a las pestañas: el segmentado cambia **cómo se ve** lo mismo; las pestañas cambian **qué** se ve.
- **Buscador** (`.buscador`): `.input type="search"` con la lupa adentro, a la izquierda. Lleva `aria-label` si no tiene label visible. Filtra mientras se escribe si los datos ya están cargados; si hay que ir al servidor, al apretar Enter.

### J. Paginación

Debajo de las tablas largas: "Anterior", números de página, "Siguiente" y a la derecha un resumen ("Eventos 21 a 40 de 230"). La página actual va en `tinta` con marcador `primario-texto` de 3px debajo, como las pestañas (el naranja queda para la navegación principal), y lleva `aria-current="page"`. En celular quedan solo "Anterior" y "Siguiente", con el resumen abajo. Si la tabla tiene menos de 50 filas, conviene no paginar.

### K. Combobox con autocompletado

Para elegir entre **muchas** opciones escribiendo: un aula entre cien, un equipo del inventario, una persona.

- **Cuándo:** reemplaza al `select` cuando hay más de 15 o 20 opciones. Con menos, va un `select` o radios.
- **Primero, el del navegador.** `<input class="input" list="…">` con un `<datalist>` filtra mientras se escribe, no necesita JavaScript y es accesible. Alcanza para la mayoría de los casos.
- **El propio** (`.combo`), cuando hace falta controlar cómo se ve la lista o cargar opciones desde el servidor:
  - La lista aparece debajo del campo, con sombra de elemento flotante. Cada opción mide 40px. La parte que coincide con lo escrito va en negrita.
  - La opción marcada con el teclado lleva fondo `tinte` y una marca `primario-texto` a la izquierda (no naranja: no es "estás acá").
  - Si nada coincide, lo dice: "Ninguna opción coincide". Lo escrito no se borra.
- **Accesibilidad:** `role="combobox"` en el campo, con `aria-expanded`, `aria-controls` y `aria-activedescendant`; `role="listbox"` y `role="option"` en la lista. Flechas para moverse, `Enter` para elegir, `Esc` para cerrar. La cantidad de resultados ("3 opciones") se anuncia cuando la persona deja de escribir. Hay un script de referencia en `muestra.html`.

### L. Lista de resumen

La ficha de **una** cosa: un aula, un equipo, una solicitud. Pares de nombre y dato (`dl.resumen`), en dos columnas en escritorio y apilados en celular, separados por una línea `linea`.

- Reemplaza a la tabla de una sola fila y a los campos deshabilitados usados para mostrar datos.
- Puede llevar una tercera columna con una acción ("Cambiar"). El link dice qué cambia, aunque sea con texto solo para el lector de pantalla: `Cambiar<span class="solo-lector"> responsable</span>`.
- Es una lista de descripción real: `<dl>`, `<dt>`, `<dd>`.
- "Revisá tus respuestas" (8.F) es este mismo patrón, agrupado por paso.

### M. Acordeón

Esconde lo **secundario**: preguntas frecuentes, historiales, opciones avanzadas.

- Es la etiqueta nativa `<details class="acordeon">` con su `<summary>`: se abre con `Enter` o `Espacio`, sin JavaScript, y el buscador del navegador encuentra lo que hay adentro.
- El título va en `label` y `primario-texto`, con una flecha que gira al abrir. Cada uno se abre por separado: abrir uno no cierra los demás.
- **Nunca** esconde campos obligatorios ni información que todos necesitan. Si la persona tiene que leer todo, va a la vista, con títulos.
- Con una o dos secciones cortas no hace falta.

### N. Contador de caracteres

Para un cuadro de texto con un límite real (una descripción que se publica).

- Va debajo del campo, en `detalle`: "Quedan 120 caracteres".
- **Si se pasa, deja seguir escribiendo** y avisa: el contador pasa a `error-texto` en negrita ("Te pasaste por 10 caracteres") y el campo se marca con error. Cortar el texto al llegar al límite hace perder lo que se pegó.
- Accesibilidad: el contador está unido al campo con `aria-describedby`. El lector de pantalla recibe el aviso un segundo después de la última tecla, no en cada una.

### O. Etiquetas

Clasifican un registro con palabras fijas: tipo de aula, equipamiento, tipo de cámara. **No se tocan.**

- Texto `detalle` en `tinta`, borde 1px `linea-control`, sin fondo y sin ícono (`.etiqueta`). Varias van en una lista (`ul.etiquetas`).
- Tres piezas que se parecen y no son lo mismo:

| Pieza | Qué dice | Cómo se reconoce |
|---|---|---|
| **Insignia** | Cómo está algo (un estado) | Ícono + palabra en negrita, fondo de color |
| **Etiqueta** | Qué es o qué tiene | Palabra sola, con borde |
| **Chip** | Un filtro aplicado, que se puede quitar | Palabra + ✕ |

- Si la clasificación necesita color, va una categoría (3.H).

### P. Lo que no se agrega

Para no volver a discutirlo cada vez:

| No va | Por qué | Qué va en su lugar |
|---|---|---|
| Banner de cookies | Las herramientas internas solo usan cookies de sesión. Si alguna vez se suma analítica de terceros, se revisa. | Nada |
| Selector de fecha propio | El del navegador es más accesible, más liviano y no hay que mantenerlo. | `input type="date"` |
| Línea de tiempo de un trámite | Ya lo cubren otras piezas. | Indicador de pasos y lista de resumen. (El historial de mensajes de una solicitud es otra cosa: sección 19) |
| Centro de notificaciones | Necesita servidor y base de datos: no es un tema de la hoja de estilos. | Avisos y toasts |
| Tooltip | En celular no existe "pasar el mouse", y tapa contenido. Hay dos excepciones: el globo de ayuda (7.R), solo en formularios densos, y la etiqueta de los botones de ícono (7.A). | Texto de ayuda fijo debajo del campo; en un formulario denso, globo de ayuda (7.R). En los gráficos, la lectura fija de arriba (15.E) |
| Torta con más de 3 partes, gráficos 3D, dos ejes | Se leen mal (sección 15). | Barras, o una tabla |
| Carrusel de fotos o de noticias | Pesa mucho y lo que importa queda en una de varias vueltas que casi nadie espera. | Una sola noticia destacada y, debajo, una lista |
| Ventana que se abre sola al entrar | Tapa todo en el celular y atrapa el foco antes de que la persona haya visto la página. | Un aviso (8.A) arriba del contenido |
| Asistente de chat flotante | Es otro elemento fijo que tapa contenido en el celular. | Un enlace a la mesa de ayuda (sección 19) |

Las últimas tres filas salen del estudio de referencia.

### Q. Lista de accesos

**A dónde se puede ir desde acá** (`ul.accesos`). Cada renglón es un destino: el nombre, una línea que dice para qué sirve y, a la derecha, una flecha o un botón. Es lo que va donde otros sitios ponen una grilla de tarjetas con ícono, título y texto (prohibida en 7.C): la misma información, en menos lugar y fácil de recorrer con la vista.

Sirve para tres cosas:

| Uso | Cómo va |
|---|---|
| **Accesos** de una página de inicio (17.D) | El nombre es el enlace (`a.accesos__nombre`) y a la derecha va una flecha (`chevron-right`). Se puede tocar todo el renglón. |
| **Lista de trámites** | El nombre es texto (`h3.accesos__nombre`) y a la derecha va **un solo botón**, `.boton--secundario`: "Iniciar trámite". En dos grupos con su título: los más pedidos primero y "Otros trámites" después. |
| **Listado de herramientas** | Con `.accesos--columnas` (dos o tres columnas si entran). Arriba, un buscador (7.I) que **filtra mientras se escribe** y un texto que dice cuántas hay ("12 herramientas"; al filtrar, "3 de 12"). |

- **Una línea de descripción,** que diga para qué sirve con palabras de quien lo usa ("Reservá y pagá el menú del día"), no el nombre de la oficina.
- **Si el enlace sale del sitio,** en lugar de la flecha va el ícono `external-link`, y el nombre lo dice para el lector de pantalla: `Guaraní<span class="solo-lector"> (abre otro sitio)</span>`.
- **El botón dice qué inicia:** `Iniciar trámite<span class="solo-lector">: comedor</span>`. Si no, un lector de pantalla lee cinco veces "Iniciar trámite".
- **Sin logo ni color por renglón.** Cuando cada trámite trae su logo, la página parece un collage. Si hace falta decir de qué área es, va una categoría (3.H) al lado del nombre.
- **Sin resultados** al filtrar: el estado vacío (8.D), con el botón "Borrar búsqueda".
- **No reemplaza** al menú de la herramienta (6.A) ni a una tabla: si de cada cosa hay que comparar varios datos, es una tabla (7.D).

### R. Globo de ayuda

Una de las dos excepciones a "el tooltip no va" (7.P); la otra es la etiqueta de los botones de ícono (7.A). Sirve para **formularios densos**: muchos campos y poco lugar para un texto fijo debajo de cada uno (una carga masiva, una planilla de datos). Fuera de ese caso, la ayuda va fija debajo del campo (7.B).

- **Cómo se abre:** desde un botón `(?)` al lado del label (`.boton-ayuda`), escrito en `primario-texto` como texto: nunca el acento naranja, que no llega a 3:1 sobre el panel, y sin borde ni círculo. El botón visible mide 24px —no agranda la fila del label— y su área táctil llega a 44px con un pseudo-elemento (`.boton-ayuda::after`; sección 9). Lleva nombre accesible ("Ayuda: CBU") y `aria-controls` con el `id` del globo.
- **Cuándo aparece:** con mouse, después de una demora corta (unos 800ms) quieto sobre el botón; con teclado, apenas se enfoca. Un toque o un clic lo deja fijo y otro clic lo cierra; `Esc` y un clic afuera también lo cierran. Se coloca arriba del botón y, si no hay lugar, abajo: nunca tapa el campo que explica.
- **Cómo se ve** (`.globo`): texto `nota` en los colores del toast, que se invierten solos en oscuro; ancho máximo de 32 caracteres, radio 4px y la sombra de lo que flota. Va en el `<body>` con `position: fixed`, así ningún contenedor con scroll lo recorta.
- **Accesibilidad:** `role="tooltip"`, `aria-expanded` en el botón y el campo unido al globo con `aria-describedby` (`aria-describedby="globo-cbu cbu-error"`). Se puede leer con el mouse encima y se cierra con `Esc` (WCAG 1.4.13).
- **Nunca es el único lugar de una información crítica.** Los errores van en `.campo-error`; lo que hace falta para completar el campo, en el label o en una ayuda fija. Si la explicación es larga o hay que consultarla mientras se completa, va un texto visible o un acordeón (7.M), no un globo.
- **No va:** en una pantalla con lugar para el texto fijo, en la ayuda general de la herramienta (va un acordeón o un panel) ni para explicar una acción que el botón ya dice.

### S. Botón de copiar

Copia un dato al portapapeles con un toque. Necesita `unpsjb-copiar.js`, que copia, muestra el toast y pone la etiqueta.

| Variante | Cómo es | Cuándo |
|---|---|---|
| **Botón de copiar** (`.boton--copiar`, dentro de `.copiable`) | Solo ícono (`copy`, 44×44px) en `primario-texto`, arriba a la derecha del bloque. **Es la de siempre.** | Comandos, bloques de código, textos de varias líneas. |
| **Campo con copiar** (`.campo-copiar`) | Campo de solo lectura en `capa`, cifras tabulares, con el mismo botón de ícono pegado a la derecha. | Un dato corto que la persona lee, dicta o pega en otro lado: CBU, legajo, número de trámite. No para varias líneas. |

- **Al copiar:** el ícono pasa a `check` en `exito-texto` por 2 segundos y sale el toast "Copiado al portapapeles" (8.B). Si no se pudo copiar, se selecciona el dato y un toast de advertencia lo dice: nunca "Copiado" sin haber copiado.
- **Etiqueta "Copiar"** al pasar el mouse o llegar con el teclado (7.A). En celular alcanzan el ícono y el toast.
- **Nombre accesible con lo que se copia:** `aria-label="Copiar número de trámite"` y `data-etiqueta="Copiar"`.
- El campo lleva su label visible (7.B) y `readonly`, no `disabled`: se puede enfocar y seleccionar.
- **Con texto** ("Copiar", botón tranquilo) solo cuando va en una fila con otras acciones de texto, como en las respuestas de IA (11.B).

## 8. Estados del sistema

Prohibido usar las ventanas nativas del navegador (`alert()`, `confirm()`, `prompt()`).

### A. Avisos (antes "banners")

Un aviso es una **placa de estado**: un bloque sólido del color del estado a la izquierda, que contiene el ícono, y el mensaje a la derecha.

```
┌────┬─────────────────────────────────────────────────────┐
│    │ No se pudo guardar el evento                        │
│ ✕  │ El servidor no respondió. Tus datos siguen cargados:│
│    │ probá de nuevo en unos minutos.     [Reintentar]    │
└────┴─────────────────────────────────────────────────────┘
 44px de color sólido · fondo panel · borde 1px del color del estado · radio 8px
```

- **Bloque del ícono:** 44px de ancho, alto completo, relleno del color del estado. Ícono Lucide de 20px en **blanco** en los cuatro estados (la advertencia es ámbar `#b45309`: blanco sobre ámbar da 5.0:1).
- **Mensaje:** título en `texto-base` peso 700 y `tinta` (no en color: el color ya está en la placa), descripción en `texto-base`. Una acción opcional, como botón tranquilo.
- Íconos: `info`, `circle-check`, `triangle-alert`, `circle-x`.
- Los avisos de error son **persistentes**: no desaparecen solos. Los de éxito pueden tener botón de cerrar.
- `role="alert"` para errores; `role="status"` para el resto.

Por qué cambia: la franja de color de 4px a la izquierda es hoy el recurso más repetido de las interfaces genéricas. La placa sólida usa el mismo color con más decisión, le da una función (sostener el ícono) y remite a la señalética.

### B. Toasts

Confirmaciones breves de algo que la persona acaba de hacer ("Evento guardado").

- **Fondo `tinta`** (azul casi negro institucional), texto blanco, ícono del estado en su versión clara (ej.: `#34d399` para éxito). Radio 8px, sombra de elemento flotante.
- Abajo a la derecha en escritorio; abajo al centro, encima del menú inferior, en móvil.
- Desaparecen a los **5 segundos** (3 no alcanzan para leer una frase con calma), se pausan al pasar el mouse o con el foco, y tienen botón de cerrar.
- **El mismo verbo que el botón:** si el botón dice "Publicar", el toast dice "Publicado".
- **Nunca** para errores importantes: esos van en avisos (8.A), porque el toast desaparece antes de que se lea.
- El contenedor tiene `role="status"` para que el lector de pantalla lo anuncie.

### C. Modales

Solo cuando la tarea necesita interrumpir: confirmar algo irreversible o completar algo breve sin perder el contexto. Si se puede resolver en la misma pantalla, no es un modal.

- Etiqueta nativa `<dialog>` abierta con `showModal()`: el navegador cierra con `Esc` y atrapa el foco.
- Fondo de la página: `tinta` al 60%, **sin desenfoque**.
- Panel de 480px como máximo, radio 8px, padding 24px, sombra de elemento flotante.
- Título en `titulo-3` que es una **pregunta concreta** ("¿Eliminar el evento Jornada de Informática?"). El texto explica la consecuencia ("Se borran también las 84 inscripciones. No se puede deshacer.").
- Botones abajo a la derecha: secundario "Cancelar" y la acción con su nombre real ("Eliminar evento"), destructiva si corresponde. El foco inicial va al botón **Cancelar** en acciones destructivas.

**Panel lateral.** Para filtros avanzados que no entran arriba de la tabla, o para ver el detalle de una fila sin perder la lista. Es el mismo `<dialog>`, con la variante `.modal--lateral`: ocupa todo el alto, pegado al borde derecho, de 420px como máximo (todo el ancho en celular). Arriba, el título y un botón de cerrar con `aria-label`. Como todo modal, atrapa el foco, se cierra con `Esc` y devuelve el foco al botón que lo abrió. No es para la navegación principal ni para algo que merece su propia página.

### D. Estados vacíos

Un estado vacío **enseña qué va a haber ahí y cómo empezar**.

- Alineado a la izquierda dentro del área de contenido, con un ícono Lucide de 32px en `tinta-2`, un título `titulo-3`, una frase y la acción primaria.
- Ejemplo: **"Todavía no hay eventos"** / "Los eventos que crees aparecen acá y en la agenda pública." / [Crear evento].
- Si está vacío por un filtro: "Ningún evento coincide con 'Madryn'" y un botón tranquilo "Quitar filtros".

### E. Sesión por vencer

El ingreso se hace con el **ingreso único de la universidad** (SIU-Araí: Usuarios) siempre que se pueda; las herramientas no piden usuario y contraseña propios.

Cuando la sesión está por vencer, un aviso **dos minutos antes** evita que se pierda un formulario a medio cargar:

- Modal (`<dialog>`) con título "Tu sesión está por cerrarse", la cuenta regresiva ("Se cierra en 1:45") y dos botones: **"Seguir conectado"** (primario, con el foco inicial) y "Cerrar sesión".
- La cuenta regresiva se muestra, pero el lector de pantalla **no** la lee cada segundo: se anuncia una sola vez al abrir y otra al quedar 30 segundos.
- Si la sesión se cierra igual, al volver se muestra el ingreso y, después, **la misma pantalla con los datos que se habían cargado** si la herramienta puede guardarlos.

### F. Formularios de varios pasos

Para trámites largos (solicitudes, reservas con muchos datos). Si entra en una pantalla, no se parte.

- **Indicador de pasos** (`.pasos`) arriba del formulario: el texto "Paso 2 de 4: Aula y horario" siempre visible, y debajo una barra de segmentos (hechos en `primario-texto`, el actual con el marcador naranja y su nombre en 700, los que faltan en `linea`). En celular queda solo el texto.
- Un botón "Continuar" por paso, y "Volver" como secundario. Lo cargado se conserva al ir y volver.
- **No se pide dos veces el mismo dato (WCAG 2.2, criterio 3.3.7):**
  - Lo que ya trae el ingreso único (nombre, legajo, correo) **se muestra, no se pide**: una lista de datos con la aclaración "Son los datos de tu cuenta de la universidad" y cómo avisar si hay un error.
  - Si un dato de la cuenta puede cambiar para este trámite (por ejemplo, el correo para los avisos), el campo viene **cargado** y la ayuda lo dice.
  - Lo que se cargó en un paso se ofrece en los siguientes: una casilla ("Quien retira es la misma persona que solicita") o el valor ya puesto. Nunca un campo vacío para repetirlo.
  - Los campos llevan `autocomplete` (`name`, `email`, `tel`), para que el navegador complete lo que ya sabe.
- **Antes de enviar, "Revisá tus respuestas"** (`.revision`): la lista de todo lo cargado, agrupado por paso, con un link **"Cambiar"** en cada grupo que lleva a ese paso y vuelve a la revisión. El botón final dice lo que hace ("Enviar solicitud").

### G. Confirmación final

Después de un trámite que genera algo (una solicitud, una inscripción, una reserva):

- **Comprobante** (`.comprobante`): panel con el ícono `circle-check` en `exito`, título que dice qué pasó ("Solicitud enviada"), y el **número de trámite** grande, en cifras tabulares, fácil de copiar (un clic lo selecciona entero; si hay que pegarlo en otro lado, campo con copiar, 7.S).
- Qué pasa ahora ("Soporte Informático la revisa en 48 horas hábiles; te avisamos por correo").
- Acciones: "Descargar comprobante (PDF)" e "Imprimir". El comprobante sale bien en papel sin preparar nada (sección 6.G).

### H. Páginas de error

Nunca una página en blanco ni el mensaje técnico del servidor.

- Mantienen la banda y el pie: la persona sigue sabiendo dónde está.
- Estructura (`.pagina-error`): código en `detalle` (`Error 404`), título `titulo-1` en lenguaje claro, una frase que explica y **una salida**.

| Caso | Título | Salida |
|---|---|---|
| 404 | "No encontramos esta página" | "Ir al inicio" y el buscador si la herramienta lo tiene |
| 403 | "No tenés permiso para ver esta página" | "Volver" y "Pedir acceso a Soporte Informático" |
| 500 | "La herramienta tuvo un problema" | "Probar de nuevo" y el contacto de Soporte, con la hora del error para informar |

### I. Filtros de tablas

- **Arriba de la tabla**, en una fila (`.filtros`): el buscador y los filtros más usados (selects). Los demás, detrás de un botón "Más filtros".
- **Filtros aplicados como chips** (`.chip`) debajo de la fila: "Sede: Trelew ✕". Cada chip se quita solo; al final, "Quitar filtros" (botón tranquilo) si hay más de uno.
- Un resumen con el total: "12 eventos" (`role="status"`, para que se anuncie al filtrar).
- En celular, los filtros van en un panel que se abre con "Filtros (2)".

### J. Carga de archivos

- `label` visible y, **antes de elegir**, la ayuda con formatos y peso máximo: "PDF o JPG, hasta 10 MB".
- Un **botón** "Elegir archivo" (`input type="file"` estilizado con `.archivo`). Arrastrar y soltar puede sumarse, nunca reemplazar al botón.
- La lista de archivos (`.archivos`) muestra nombre, peso y una acción "Quitar" por archivo. Mientras sube: barra de progreso (`<progress>`) con el porcentaje en texto.
- Los errores dicen qué pasó y qué hacer: "programa.docx no es PDF ni JPG. Exportalo como PDF y probá de nuevo."

## 9. Accesibilidad

- **Contraste de texto:** mínimo 4.5:1 (3:1 para texto de 24px o más). Todas las combinaciones de la sección 3 están verificadas.
- **Contraste de controles:** bordes de inputs, casillas y marcadores de estado, mínimo 3:1 (WCAG 1.4.11).
- **Foco visible siempre, con doble anillo** (solo al navegar con teclado, `:focus-visible`):
  - Sobre fondos claros: 2px naranja por dentro y 2px `primario` por fuera. El naranja solo da 2.1:1 contra blanco; el anillo azul le da contraste (8.9:1) y el naranja contrasta contra el azul (4.1:1).
  - Sobre la banda azul y en modo oscuro: alcanza con el anillo naranja (4.1:1 sobre la banda, 7.5:1 sobre `oscuro-panel`).
- **Enlace para saltar al contenido** ("Ir al contenido") como primer elemento de la página, visible al recibir foco.
- **Navegación con teclado:** todo lo que se hace con el mouse se hace con el teclado, en un orden lógico.
- **Objetivos táctiles:** 44×44px como mínimo, con al menos 8px entre uno y otro. Cuando una pieza tiene que verse chica (el "(?)" del globo de ayuda, que mide 24px, 7.R), el área táctil se extiende igual a 44px con un pseudo-elemento: lo que se ve mide 24px y lo que se toca, 44px.
- **El color no es el único mensaje:** los estados llevan ícono y texto.
- **Imágenes:** todas con `alt`; las decorativas, con `alt=""`. Los íconos que acompañan texto llevan `aria-hidden="true"`; los botones de solo ícono llevan `aria-label`.
- **Zoom:** la interfaz funciona al 200% de zoom sin perder contenido ni necesitar scroll horizontal (salvo tablas).
- **El foco nunca queda tapado** por la cabecera fija ni por el menú inferior (ver 6.A).
- **La ayuda, siempre en el mismo lugar:** el botón "Ayuda" va en la banda, a la derecha, en todas las herramientas.
- **No se pide dos veces el mismo dato** dentro de un trámite (ver 8.F).

**WCAG 2.2.** Los seis criterios que suma la 2.2 en los niveles A y AA, y cómo los cubre el sistema:

| Criterio | Cómo se cubre |
|---|---|
| 2.4.11 Foco no tapado | Margen de salto y cabecera que se suelta con poco alto (6.A). |
| 2.5.7 Movimientos de arrastre | Todo lo que se arrastra tiene alternativa con un clic: la carga de archivos tiene botón (8.J). |
| 2.5.8 Tamaño del objetivo | Pide 24×24px; los controles miden 44px (36px en la variante compacta) y el "(?)" del globo de ayuda, que se ve de 24px, tiene 44px de área táctil. |
| 3.2.6 Ayuda consistente | "Ayuda" siempre en la banda. |
| 3.3.7 Entrada redundante | Datos de la cuenta precargados y nada se pide dos veces (8.F). |
| 3.3.8 Autenticación accesible | Ingreso único de la universidad; los campos de ingreso permiten el gestor de contraseñas. |

El sistema da las piezas; que una herramienta cumpla se comprueba con la lista de abajo.
- **Detalles del navegador:** selección de texto en `tinte` con texto `tinta`, cursor de escritura (`caret-color`) en `primario`, casillas con `accent-color` en `primario-texto`, subrayado de links separado 2px del texto.

### Antes de publicar una herramienta

Una lista corta que se recorre en cada versión nueva. Se anota el resultado en la bitácora de la herramienta.

1. **Automática:** la extensión **axe DevTools** (o **WAVE**) no marca errores críticos ni serios, y Lighthouse da 90 o más en Accesibilidad. No alcanza por sí sola: encuentra alrededor de un tercio de los problemas.
2. **Solo teclado:** recorrer todo con `Tab` y `Shift+Tab`. Se llega a todo, en orden lógico, sin quedar atrapado; el foco se ve siempre y **nunca queda debajo de la cabecera ni del menú inferior** (probarlo también hacia atrás, que es cuando la cabecera tapa). `Enter` y `Espacio` activan; `Esc` cierra modales y menús; las flechas se mueven dentro de pestañas, segmentados y radios.
3. **Zoom y ancho:** al 200% y con la ventana en 320px de ancho no aparece scroll horizontal en la página (las tablas pueden tenerlo adentro).
4. **Contraste:** los colores nuevos que no estén en este documento se miden (4.5:1 texto, 3:1 controles), en claro **y** en oscuro.
5. **Lector de pantalla:** el recorrido principal con **Orca** (Linux), **NVDA** (Windows) o VoiceOver (macOS/iOS). Los botones dicen qué hacen, los errores y toasts se anuncian solos y los íconos decorativos no se leen.
   - **Lo que se lee incluye lo que se ve (WCAG 2.5.3):** si el botón dice "Guardar", su `aria-label` no puede ser "Enviar formulario", porque quien maneja la computadora con la voz dice lo que ve. Si el texto visible alcanza, no lleva `aria-label`; si hace falta más, se suma con `.solo-lector` después del texto, como en 7.Q.
   - Ningún botón ni enlace queda sin nombre (por ejemplo, un ícono solo sin `aria-label`).
6. **Celular real:** un recorrido en un teléfono, con los campos de 16px (sin zoom automático) y el menú inferior sin tapar contenido.
7. **Lo básico de la página:** tres cosas que se rompen sin que nadie lo note y que aparecieron en sitios grandes en el estudio de referencia.
   - `<html lang="es">`. Con otro idioma declarado, el lector de pantalla pronuncia todo mal.
   - El `viewport` es `width=device-width, initial-scale=1`, **sin** `maximum-scale` ni `user-scalable=no`: bloquean el zoom con los dedos.
   - Al entrar no se abre ninguna ventana encima del contenido (7.P).

### Pruebas con personas

Las herramientas automáticas y las listas no reemplazan ver a alguien usarlo. Con cinco personas aparece la mayoría de los problemas.

- **A quién:** 5 o 6 personas por ronda: 2 estudiantes, 2 nodocentes, 1 docente. Al menos una con baja visión, daltonismo o movilidad reducida, o que use lector de pantalla.
- **Cómo:** 30 minutos por persona, de a una. Se le da una tarea real ("Reservá el aula 102 para el viernes a las 14") y se le pide que piense en voz alta. Quien observa no ayuda ni explica.
- **Qué se anota,** por tarea:
  1. ¿La terminó sin ayuda? (sí o no)
  2. ¿Dónde dudó o se equivocó?
  3. "Del 1 al 7, ¿qué tan fácil te resultó?"
- **Cuándo:** una ronda por cuatrimestre, y antes de publicar una herramienta nueva o un cambio grande. Una herramienta deja de ser "Piloto" (6.H) cuando pasa su primera ronda.
- **Qué se hace con eso:** lo que traba a dos o más personas se corrige antes de publicar. El resto va a la bitácora de la herramienta.

## 10. Assets e íconos

### A. Logotipo institucional (fuente única)

El logo de la UNPSJB Sede Trelew se aloja en el servidor de recursos de la Delegación (en Proxmox), por ejemplo `https://recursos.tw.unp.edu.ar/assets/`. Todas las versiones se generan con `herramientas/logo/generar.sh` a partir del original de Illustrator (`logo unpsjb_SEDE TW.eps`).

**En pantalla, la gaviota es plana y vectorial:** óvalo azul, gaviota blanca, puntas de las alas `#4e4d49` y pico `#eab645`, sin el detalle de las plumas. Se ve nítida a cualquier tamaño (incluso como ícono de 16px, donde la foto era una mancha gris) y pesa diez veces menos.

**En pantalla va sin el texto curvo** ("Universidad Nacional de la Patagonia San Juan Bosco"): a 48px no se lee y queda como un borde borroso. Sin él, la barra y "Sede Trelew" se acercan al óvalo (el mismo aire a los dos lados de la barra) y la barra queda centrada con el óvalo. El nombre completo sigue en el `<title>` del SVG y en la versión completa para usos grandes.

| Archivo | Uso | Peso (comprimido) |
|---|---|---|
| `logo-unpsjb-trelew-blanco.svg` | **Banda azul** de todas las herramientas. Gaviota plana; barra y "Sede Trelew" en blanco. Proporción 2,11:1 (101×48px). | ~3KB |
| `escudo-unpsjb-blanco.svg` | Banda en **celular**: solo el óvalo con la gaviota plana (29×36px). | ~1KB |
| `logo-unpsjb-trelew.svg` | **Fondos claros**, documentos impresos o exportados; también el que usa `unpsjb.css` al imprimir. Gaviota plana; barra y "Sede Trelew" en gris `#3b3a36`. | ~3KB |
| `logo-unpsjb-trelew-completo.svg` | **Usos grandes** (carteles, portadas, pantallas de bienvenida): el original sin cambios, con la foto de la gaviota y el texto curvo. | ~56KB |
| `logo-unpsjb-trelew-una-tinta.svg` | **Impresión a una tinta**: óvalo, barra y "Sede Trelew" en negro; la gaviota entera en blanco, sin gris ni amarillo. Lo usa la hoja `.hoja--una-tinta` (sección 18). | ~3KB |
| `marca-agua-unpsjb.svg` | **Marca de agua**: el óvalo en negro con la gaviota calada. No se muestra como imagen: `unpsjb.css` lo usa de máscara y le pone el color y la opacidad (17.E). | ~1KB |
| `gaviota-unpsjb.svg` | **La gaviota sola**, para la apertura de las páginas de difusión (17.F). Es una propuesta: no va en páginas reales hasta que la apruebe quien maneja la marca. | ~1KB |

- **Los colores del óvalo no se modifican:** el azul (`#347EBB`), el gris de las puntas y el amarillo del pico se tomaron de la foto original. Son parte de la marca, no colores de interfaz: no se usan en botones ni textos.
- **De dónde sale la gaviota plana:** en el EPS la gaviota es una foto (JPEG en CMYK). `herramientas/logo/vectorizar.sh` la separa por color, borra el detalle y la vectoriza; el resultado queda guardado en `herramientas/logo/gaviota-plana.svg`. Solo hay que volver a correrlo si cambia el EPS (instala sus librerías de Python en `~/.cache/unpsjb-logo/`). `herramientas/logo/generar.sh` usa esa gaviota guardada y no necesita nada extra. **No se edita a mano:** si hay que afinar la forma, se ajusta `herramientas/logo/vectorizar.py` o se reemplaza por un dibujo hecho por un diseñador.
- Todos los SVG llevan `<title>` ("Universidad Nacional de la Patagonia San Juan Bosco, Sede Trelew"); en el HTML se usan con `alt="UNPSJB Sede Trelew"`.

**Tres tamaños, tres versiones.** Un mismo dibujo no funciona igual a 200px que a 16px:

| Nivel | Tamaño de uso | Archivo | Qué muestra |
|---|---|---|---|
| **L** · completo | 96px de alto o más | `logo-unpsjb-trelew-completo.svg` | El original: gaviota con detalle y texto curvo. Carteles, portadas, pantallas de bienvenida. |
| **M** · para pantalla | 32 a 95px | `logo-unpsjb-trelew-blanco.svg`, `logo-unpsjb-trelew.svg`, `escudo-unpsjb-blanco.svg` | Gaviota plana, sin el texto curvo. Banda, documentos, celular. |
| **S** · ícono | menos de 32px | `favicon-unpsjb.svg` | Solo la silueta blanca de la gaviota sobre un cuadrado `#004992`. Pestaña del navegador y marcadores. |

- **Tamaño mínimo:** el nivel M no se usa por debajo de 32px de alto (el óvalo se vuelve una mancha); por debajo va el S.
- **Área de resguardo:** alrededor del logo queda libre un margen igual a **la mitad del ancho del óvalo**. Ahí no entran textos, íconos ni bordes. En la banda, ese aire es el que ya dan los 8px de arriba y abajo y los 24px hasta el separador.
- **A una tinta:** para impresión en negro o sellos, el óvalo y los textos en un solo color y la gaviota entera en blanco, sin gris ni amarillo. Lo genera `herramientas/logo/generar.sh` (`logo-unpsjb-trelew-una-tinta.svg`, en negro). Como las demás versiones del logo, falta que lo confirme quien maneja la marca.
- **Favicon:** `<link rel="icon" href="https://recursos.tw.unp.edu.ar/assets/favicon-unpsjb.svg" type="image/svg+xml">`. Es el mismo para todas las herramientas: lo que distingue a cada herramienta es su ícono de instalación (10.B).
- **Qué ave es:** DESIGN.md la llama **gaviota**, como en el manual de marca. Algunas fuentes externas la describen como albatros; se mantiene "gaviota" hasta que lo confirme el responsable de la marca.

La URL debe ser **HTTPS**: si una página segura carga un recurso por HTTP, el navegador lo bloquea.

### B. Íconos de aplicación (PWA)

El ícono de instalación (en `manifest.json`) **no** es el escudo solo: con varias herramientas instaladas, serían todas iguales en la barra de tareas. Cada herramienta tiene uno propio, armado siempre igual:

- **Contenedor común:** cuadrado `#004992` que ocupa todo el ícono. Cada sistema operativo le aplica su propia máscara (círculo, cuadrado redondeado), así que el ícono se entrega cuadrado y como `"purpose": "maskable"`.
- **El ícono Lucide de la herramienta en blanco**, centrado y dentro del 60% central (la zona segura de los íconos maskable).
- **Un marcador naranja** de 8% de alto en el borde inferior (el mismo "estás acá" de la banda).
- Sin escudo, sin marca de agua y sin texto: a 48px no se leen.
- Tamaños: 192 y 512px en PNG, más el SVG.

### C. Íconos de interfaz

- **Librería Lucide** en todas las herramientas: trazo de 2px, tamaños 16, 18, 20 y 32px. Se incluyen como SVG en línea o desde un archivo de íconos del servidor de recursos, solo los que se usan.
- **Nada de emojis como íconos.** Los emojis se ven distinto en cada sistema operativo y no tienen el mismo trazo que el resto de la interfaz. En el header, en los botones y en los estados va siempre un ícono Lucide.
- Los emojis solo aparecen si los escribe una persona (comentarios, descripciones de eventos, títulos que carga el usuario).

### D. Emojis: Twemoji en todas las herramientas

Los emojis que escriben las personas se ven igual en Windows, Linux, macOS, Android e iOS, con los dibujos de **Twemoji** (los de Twitter), **también mientras se escriben** en un campo de texto.

- **Paquete:** `jdecked/twemoji`, el fork que mantiene la comunidad y se actualiza con cada versión nueva de Emoji de Unicode. El original de Twitter está abandonado.
- **Cómo funciona:** los SVG de Twemoji se convierten en una **fuente de color** (`fonts/TwemojiUNPSJB.woff2`, formato COLRv0, que funciona en Chrome, Edge, Firefox y Safari). `unpsjb.css` la declara después de las fuentes de texto, así que cualquier emoji de la página, en textos, `input` o `textarea`, se dibuja con Twemoji sin una línea de JavaScript.
- **Liviano:** la fuente se declara con `unicode-range`, así que el navegador solo la descarga en páginas que tienen emojis.
- **Actualización:** cuando salga una versión nueva de `jdecked/twemoji`, se corre `herramientas/emoji/construir.sh <versión Twemoji> <versión Unicode>` y se reemplaza el archivo de la fuente en el servidor de recursos.
- **Desactivar en una herramienta:** si una herramienta necesita los emojis del sistema, redefine `--fuente-texto` y `--fuente-titulo` sin `"Twemoji UNPSJB"`.

## 11. Inteligencia artificial

El uso de modelos de lenguaje (LLMs, por ejemplo Gemini) debe ser transparente, seguro y visualmente predecible.

### A. Gestión de claves (API keys)

**Regla de oro: la clave institucional nunca va en el código del navegador.** Todo lo que está en el HTML o el JavaScript de una página puede verlo cualquier visitante con "Ver código fuente", y podría usar la clave a costa de la Universidad.

El sistema de prioridad queda así:

1. **Clave personal del usuario (opcional):** el usuario puede pegar su propia clave desde el footer (botón tranquilo con ícono `key-round` y el texto "Clave de IA"). Se guarda en el `localStorage` de su navegador y solo la usa él.
2. **Proxy institucional:** si no hay clave personal, la herramienta envía la consulta a un pequeño servicio en el servidor de la Delegación (en Proxmox). Ese servicio guarda la clave institucional y reenvía la consulta a Gemini. El navegador nunca ve la clave.
3. **Entorno de prototipado:** solo durante el desarrollo (por ejemplo, en Canvas), puede usarse la clave del propio entorno.

La URL del proxy se define en un bloque de configuración al inicio del script, claramente marcado para el administrador:

```javascript
// ==========================================
// CONFIGURACIÓN INSTITUCIONAL (UNPSJB)
// URL del proxy de IA de la Delegación.
// Dejar vacío si la herramienta no usa el proxy institucional.
// ==========================================
const UNPSJB_URL_PROXY_IA = "https://recursos.tw.unp.edu.ar/ia/";
```

### B. Cómo se ve la IA

La IA se distingue por **un ícono y un lugar propio**, no por efectos. Nada de brillos, degradados violetas ni animaciones "mágicas".

- **Ícono obligatorio:** todo botón, campo o pestaña que active IA lleva el ícono `sparkles` de Lucide.
- **Botones de IA:** variante secundaria (fondo `panel`, borde `primario`) con el ícono `sparkles`. El texto dice qué hace: "Resumir con IA", "Sugerir descripción". Así nunca compiten con la acción primaria de la pantalla.
- **Respuestas de IA:** siempre en su propio panel, nunca mezcladas con los datos del sistema.
  - Fondo `tinte` (en oscuro, `primario-texto` al 10%), borde 1px `primario` al 30%, radio 8px.
  - **Primera línea del panel:** ícono `sparkles` + "Generado por IA" en `detalle` peso 700, `primario`. Va arriba a la izquierda (no en una esquina flotante) para que sea lo primero que se lee, también con lector de pantalla.
  - Debajo de la respuesta: acciones tranquilas "Copiar", "Usar este texto" y "Descartar". El texto generado **nunca se guarda solo**: una persona decide usarlo.
  - Mientras genera: esqueleto con el texto "Generando…" (`role="status"`), y un botón "Detener".

## 12. Cómo se escribe

Las palabras son parte del diseño.

- **Tratamiento:** se usa **vos**, en todas las herramientas, igual ("Ingresá tu legajo", "Probá de nuevo"). El trato de usted o en tercera persona queda solo para los **documentos formales** que la herramienta genera (resoluciones, notas, certificados). Nunca se mezclan en la misma pantalla.
- **Nombrar por lo que entiende la persona**, no por cómo está hecho el sistema: "Inscripciones", no "Registros de la tabla alumnos_evento".
- **Botones con verbo y objeto:** "Guardar cambios", "Descargar planilla". La misma acción conserva el mismo nombre en todo el recorrido.
- **Errores:** dicen qué pasó y cómo se arregla. No piden disculpas ni son vagos ("Ocurrió un error" no sirve).
  - **En tres partes:** qué pasó, por qué (si ayuda a arreglarlo) y qué hacer. "No se pudo subir programa.docx · solo se aceptan PDF y JPG · exportalo como PDF y probá de nuevo." El título del aviso (8.A) lleva lo que pasó; la descripción, el porqué y la salida.
  - El porqué se omite cuando la persona no puede hacer nada con él: "el servidor devolvió 502" no ayuda; "el servidor no respondió, tus datos siguen cargados" sí.
- **Sin relleno:** nada de "Bienvenido/a al sistema de…" arriba de cada pantalla. El título de la pantalla alcanza.
- **Voz activa:** que se sepa quién hace qué. "Soporte Informático revisa tu solicitud", no "La solicitud será revisada por el área correspondiente".
- **Corto:** oraciones de 20 palabras como máximo y párrafos de 1 a 3 oraciones. Si hace falta más, es una lista.
- **Lenguaje inclusivo sin signos:** nada de "los/las", "lxs", "l@s" ni "les" en la interfaz: los lectores de pantalla los leen mal o los deletrean. Se usan colectivos o fórmulas que no marcan género: "el cuerpo docente", "la comunidad estudiantil", "las personas inscriptas", "quien solicita", "184 inscripciones" en lugar de "184 inscriptos".
- **Siglas:** la primera vez en cada pantalla, nombre completo y sigla entre paréntesis, sin puntos: "Universidad Nacional de la Patagonia San Juan Bosco (UNPSJB)". Después, solo la sigla. Las siglas de uso interno (SUDOCU, SIU) se explican con un texto de ayuda si la herramienta la usa gente de afuera.
- **Dependencias:** con mayúscula inicial en cada palabra con significado, nunca todo en mayúsculas: "Secretaría Académica", "Delegación Trelew".

**Formatos (Argentina):**

| Dato | Así | No así |
|---|---|---|
| Fecha en tablas y campos | `29/09/2026` | `09/29/2026`, `29-9-26` |
| Fecha en un texto | `29 de septiembre de 2026` (mes en minúscula) | `29 de Septiembre del 2026` |
| Hora | `14:30 h` (24 horas) | `2:30 PM`, `14:30 hs.` |
| Números | `1.250` · `98,5 %` | `1,250` · `98.5%` |
| Moneda | `$ 45.600,50` (con espacio) | `$45600.50` |
| Teléfono | `(0280) 442-1234` o `+54 280 442-1234` | `0280-15-4421234` |

## 13. Resumen: hacer y no hacer

| Hacer | No hacer |
|---|---|
| Usar la banda azul del header como el único bloque grande de color. | Rellenar otras áreas con azul (encabezados de tabla, tarjetas destacadas). |
| Poner las secciones en la sub-barra clara (o en el menú lateral). | Poner pestañas, buscadores o botones de pantalla sobre la banda azul. |
| Usar el naranja solo para "estás acá" y el foco (y, en difusión, de fondo en la etapa de ingreso abierta). | Usar el naranja como texto, relleno, decoración o advertencia. |
| Usar grises teñidos del azul (`tinta`, `linea`, `capa`). | Usar la paleta `slate` genérica o grises neutros. |
| Separar con espacio y bordes finos. | Crear jerarquía con sombras, degradados, vidrio o brillos. |
| Usar paneles solo cuando agrupan una unidad. | Armar la página como una grilla de tarjetas iguales o anidar tarjetas. |
| Avisos como placa de estado con ícono. | Franjas de color de 4px a la izquierda de avisos o tarjetas. |
| Íconos Lucide en toda la interfaz. | Emojis como íconos. |
| Mayúscula solo inicial. | TEXTO EN MAYÚSCULAS o etiquetas arriba de los títulos. |
| Borde `linea-control` (3:1) en los inputs. | Inputs con borde apenas visible. |
| Botones que dicen lo que hacen. | "Aceptar", "Enviar", "OK". |
| Mantener contraste WCAG 2.2 AA en textos y controles. | Usar texto de menos de 13px. |
| En celular, tabla con columna fija para comparar y tarjetas para listas de cosas. | Usar `alert()`, `confirm()` ni `prompt()`. |
| Ofrecer el selector de tema (Automático · Claro · Oscuro). | Depender solo de la preferencia del sistema operativo. |
| Escribir con colectivos ("el cuerpo docente", "las personas inscriptas"). | Usar "los/las", "x", "@" o "e" en la interfaz. |
| Recorrer la lista "Antes de publicar" (sección 9) en cada versión. | Publicar sin probar con teclado y lector de pantalla. |
| Revisar con capturas en celular y escritorio, claro y oscuro, y datos como los reales (14.G). | Dar una pantalla por buena porque se ve bien con los datos de ejemplo. |
| Tomar logo, fuentes (incluida la de emojis), íconos y `unpsjb.css` del servidor de recursos. | Poner claves de API en el código del navegador. |
| Usar los colores de categoría para tipos de cosas, siempre con su nombre. | Pintar categorías con el semáforo o estados con colores de categoría. |
| Usar el interruptor solo para lo que se aplica en el momento. | Poner un interruptor en un formulario con botón "Guardar". |
| Mostrar precargado lo que ya trae la cuenta de la universidad. | Pedir dos veces el mismo dato en un trámite. |
| Con 6 secciones o más, 4 + "Más" en el menú inferior. | Amontonar 6 ítems en el menú inferior. |
| Compactar una pantalla de trabajo con `data-densidad="compacta"`. | Achicar la letra para que entre más. |
| Mostrar un solo registro como lista de resumen. | Armar una tabla de una fila o campos deshabilitados. |
| Listar destinos como lista de accesos: nombre, una línea y una flecha o un botón. | Una grilla de tarjetas con ícono, o un logo y un color por trámite. |
| En la portada de un portal, de 2 a 4 entradas por tarea, planas o todas con foto. | Carrusel, ventana al entrar o bloques con texto blanco sobre un color claro. |
| Una sola foto de apertura, con la capa al 55%, sin tapar toda la ventana (17.E). | Texto blanco sobre una foto sin capa, o dos fotos a la vista a la vez (una cortada debajo de la otra). |
| En difusión, una paleta de la lista, la misma base para todas las carreras y una sola sección propia (17.F). | Inventar un color por carrera, o mezclar dos paletas en una página. |
| Marca de agua solo en una franja pública o en el pie oscuro, al 8% como máximo. | Marca de agua detrás de formularios, tablas, herramientas o documentos. |
| Fotos de hasta 200 KB y páginas de hasta 1 MB. | Subir la foto como sale de la cámara, o un video que arranca solo. |
| Globo de ayuda solo en formularios densos, desde un `(?)` junto al label, y etiqueta con el nombre en los botones de ícono. | Cualquier otro tooltip, o un globo como único lugar de un dato crítico. |
| Usar el acordeón para lo secundario. | Esconder campos obligatorios o avisos importantes. |
| En gráficos, los colores de serie, en orden, y el valor escrito. | Pintar series con el semáforo o con las categorías. |
| Dar siempre la tabla de un gráfico. | Tortas de muchas partes, 3D o dos ejes. |
| Estilos propios de una herramienta con prefijo `.ext-`. | Colores o medidas sueltas en el HTML. |
| Mostrar en pantalla la misma hoja que se imprime (`.hoja`). | Armar un documento como imagen o con marcas de agua. |
| Escribir la dirección al lado de todo código QR. | Dejar un QR como única forma de llegar a algo. |
| En el historial de una solicitud, decir quién habla con nombre y rol. | Globos de chat a izquierda y derecha, o un color por persona. |
| En la cartelera, letra de 26 u o más y nada que tocar. | Poner en la tele una pantalla pensada para escritorio. |
| Avisar en la cartelera cuando los datos están viejos. | Dejar una tele mostrando datos sin decir de cuándo son. |
