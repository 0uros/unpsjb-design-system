# Registro de cambios · Sistema de Diseño UNPSJB

`DESIGN.md` y `unpsjb.css` llevan el mismo número de versión (`MAYOR.MENOR.ARREGLO`). Cada versión se ordena en: **Nuevo**, **Cambiado**, **Obsoleto** (sigue funcionando, se quita en la próxima versión mayor), **Eliminado** y **Corregido**. Ver `diseno/14-gobernanza.md`, sección 14.C.

**Sobre los números.** El primer número es **0** porque el sistema todavía no se publicó en el servidor ni lo usa ninguna herramienta: hasta ahora hubo borradores de diseño, no versiones publicadas. La **1.0.0** va a ser la primera que se publique. El 1 de octubre de 2026 se renumeró todo el registro para que diga eso:

| Borrador | Se llamó | Ahora es |
|---|---|---|
| v1 | 1.0.0 (en su hoja de estilos ya decía 0.1.0) | **0.1.0** |
| v2 "Señalética" | 2.1.0 | **0.2.1** |
| v3, propuesta | 3.0.0 | **0.3.0** |
| v3 con las correcciones | 3.1.0 | **0.3.1** |
| El mismo, con el código en español | 0.4.0 (unas horas) | **0.3.2** |
| Agregados de la ronda 3 | — | **0.4.0** |
| Módulos de agenda y de video | — | **0.4.1** |
| Ajustes a los dos módulos después de la primera revisión | — | **0.4.2** |
| Módulos de documentos, gráficos de líneas, mesa de ayuda y cartelera | — | **0.4.3** |
| Módulo de planos | — | **0.4.4** |
| Visor de cámaras rehecho, piezas del estudio de referencia y carpetas reordenadas | — | **0.4.5** |
| Rediseño del módulo de planos y modo edición en el módulo | — | **0.4.6** |
| Revisión de diseño por niveles, errores en tres partes y nombre accesible | — | **0.4.7** |
| Interfaz nueva del módulo de planos: panel para buscar y elegir, controles sobre el plano | — | **0.4.8** |
| Piezas de páginas públicas (SIDE) y página de difusión de una carrera | — | **0.4.9** |
| Piezas de la carga masiva de transferencias | — | **0.4.10** |
| Botón de copiar y etiqueta de los botones de ícono | — | **0.4.11** |

Las entradas anteriores a la 0.3.2 nombran las clases y variables como se llamaban entonces (en inglés y español mezclados). La equivalencia está en `RENOMBRES.md`.

Los nombres de archivo con `-v1`, `-v2` y `-v3.0` no cambiaron: nombran borradores. En `BITACORA.md` y `FEEDBACK-NOTEBOOK.md`, lo escrito antes de esa fecha conserva los números viejos.

## En curso · páginas de difusión y de consulta, y plan en red · 2026-12-24 · sin número todavía

Reglas propias para las páginas públicas, que con las de una herramienta quedaban aburridas. Salen de una maqueta con tres carreras de Trelew. Son agregados: ninguna herramienta tiene que tocar nada.

### Nuevo

- **Tres clases de página** (17.B): trabajo, consulta y difusión, según lo que la persona viene a hacer.
- **Páginas de difusión** (17.F, `unpsjb-difusion.css`): una base fija y una sola sección propia por carrera, títulos de hasta 92px, y una paleta de una lista cerrada (`data-paleta`: `meseta`, `mar`, `cables` o la azul).
- **Apertura con el escudo como ventana** (`.dif-apertura`, `gaviota-unpsjb.svg`). **Es una propuesta:** no va en páginas reales hasta que la apruebe quien maneje la marca.
- **Plan en red** (17.H, `unpsjb-plan-red.css` y `unpsjb-plan-red.js`): el plan de una carrera por año, con el camino de correlativas de cada materia. Muestra: `muestra-plan-red.html`.
- **Páginas de consulta** (17.G): entrada con buscador grande y, adentro, las reglas de trabajo.
- **Un color fijo por facultad** (3.H), con `serie-1` a `serie-5`.

### Cambiado

- **`muestra-difusion.html`** pasa a ser la Licenciatura en Sistemas, con su plan real.
- **Orden de una página de difusión:** se van "En números" y la franja oscura que repetía el botón. Pasa de 17.E a 17.F.
- **El naranja puede ir de fondo en un caso** (3.B): la etapa del ingreso que está abierta, en una página de difusión.
- **Movimiento** (5.E): en difusión se anima la apertura, una vez, y las franjas ya no aparecen al bajar. `.aparece` queda para la portada del portal.

## En curso · control de audio en el visor de cámaras · 2026-11-30 · sin número todavía

Control de audio en el módulo del visor de cámaras (`unpsjb-video.css`, `muestra-video.html`, `diseno/16-agenda-y-camaras.md` 16.B). Es un agregado sobre un módulo: lo demás no cambia. Las herramientas sin cámaras con audio no tienen que tocar nada.

### Nuevo

- **Control de audio por cámara** (`.camara__audio`), solo en las que tienen micrófono: botón (`.camara__silenciar`) y deslizador de volumen (`.camara__volumen`). Todo arranca en silencio. En recuadros de 240px o menos el botón sale de la barra y mide 44×44px.
- **Cámara sonando** (`.camara--sonando`): pastilla blanca con "Sonando", filete en la barra y parlante en la lista (`.camaras-lista__sonando`), sin depender del color ni parpadear.
- **Ajuste general del muro** (`.visor__audio`): "Una a la vez | Mezclar" (`.visor__audio-modo`) y "Silenciar todo" (`.visor__silenciar`).

### Cambiado

- El recuadro elegido se reconoce por el `aria-pressed` de `.camara__nombre` o `.camara__vacia`, no por el de cualquier botón de la cámara.

## 0.4.11 · 2026-11-30 · oficial

El botón de copiar, elegido entre tres variantes en el sitio de vistas. Ninguna herramienta tiene que cambiar su HTML.

### Nuevo

- **Botón de copiar** (`.boton--copiar`, `.copiable`, 7.S): solo ícono, 44×44px, con el ícono en tilde y un toast al copiar.
- **Campo con copiar** (`.campo-copiar`, 7.S): campo de solo lectura con el mismo botón pegado, para CBU, legajos y números de trámite.
- **Etiqueta de los botones de ícono** (`.globo--etiqueta`, `data-etiqueta`, 7.A): el nombre de la acción al dejar el mouse quieto o llegar con el teclado. En celular no aparece.
- **`unpsjb-copiar.js`:** hace andar las tres cosas. Alcanza con cargarlo con `defer`. Con él, todo `.boton--icono` muestra su `aria-label`; se apaga con `data-etiqueta=""`.

### Cambiado

- **La tabla de "lo que no se agrega"** (7.P) suma la segunda excepción al tooltip: la etiqueta de los botones de ícono. También 7.R y la tabla de la sección 13.

## 0.4.10 · 2026-11-18 · anterior

Las piezas que nacieron en la herramienta de **carga masiva de transferencias** y pasan al sistema. Es una versión que agrega y ordena: ninguna herramienta tiene que cambiar su HTML, salvo la de transferencias, que puede borrar sus `.ext-` y usar estas clases (al final, cómo migrar).

### Nuevo

- **Globo de ayuda** (`.globo`, `.boton-ayuda`, 7.R): la excepción al tooltip, solo para **formularios densos** (muchos campos y poco lugar para un texto fijo). Se abre desde un "(?)" junto al label, escrito en `primario-texto` como texto: nunca el naranja de acento. Con mouse aparece tras una demora corta (~800ms); con teclado, al enfocar el botón; un toque o un clic lo deja fijo y `Esc` o un clic afuera lo cierran. El campo lo referencia con `aria-describedby` y nunca es el único lugar de un dato crítico: los errores van en `.campo-error`.
- **Cifra destacada** (rol `cifra`, token `--texto-cifra`, 4.B): 28px / 700 / 1.25 en Atkinson, con cifras tabulares. Es el total de una tabla o el monto que se mira primero; no reemplaza a los títulos. `comprobante__numero` pasa a usar el mismo token.
- **Total en la cabecera de la tabla** (`.tabla-cabecera`, `.tabla-cabecera__acciones`, `.cifra-destacada`, `.subtotales`, 7.D): barra sobre la tabla con el título, el total en `cifra` (28px) y los subtotales por concepto a la izquierda, y las acciones a la derecha. Reemplaza al total al pie, para verlo antes de leer las filas. En pantallas angostas la barra se apila y los subtotales pasan a una columna.
- **Número identificador con énfasis** (`.numero-enfasis`, `.numero-enfasis--dos-lineas`, `.numero-enfasis__grupo`, 4.C y 7.D): para CBU, CUIT, legajos y números de trámite. Cifras tabulares y la letra del sistema, **nunca monoespaciada**, con los grupos que conviene retener en 700. Dentro de un dato o un texto corrido, el 700 no se usa para destacar cualquier número; esta es la excepción acotada para retener grupos de dígitos.
- **Grilla lateral fija** (`.grilla--lateral-fija`, 6.E): como `.grilla--lateral`, con una columna de 300 a 380px que se queda quieta (`position: sticky`) mientras se recorre el contenido de al lado. Debajo de 1024px, una sola columna.
- **Escala de capas** (`--capa-foto`, `--capa-detras`, `--capa-contenido`, `--capa-resalte`, `--capa-controles`, `--capa-fija`, `--capa-menu`, `--capa-globo`, `--capa-aviso`, `--capa-modal`, `--capa-saltar`, 5.D): los `z-index` del sistema en tokens, documentados de abajo hacia arriba. El globo va sobre los menús y debajo de avisos y modales; el "Ir al contenido" queda arriba de todo, como estaba.

### Cambiado

- **Los `z-index` numéricos pasan a tokens** en `unpsjb.css`, `unpsjb-agenda.css` y `unpsjb-planos.css`, **sin cambiar el orden de apilado**: se anotaron los valores actuales (−2, −1, 1, 2, 3, 20, 30, 50 y 100) y cada componente conserva el suyo. Dos componentes que compartían valor comparten token.
- **La tabla de "lo que no se agrega"** (7.P) ya no dice que el tooltip no va sin excepción: remite al globo de ayuda (7.R), que sigue prohibido fuera de un formulario denso.
- **Base:** `html` reserva siempre el lugar de la barra de desplazamiento (`scrollbar-gutter: stable`), para que el contenido no salte cuando un globo o un acordeón alargan la página (6.E).
- **La ayuda de un campo** (7.B) puede ir en un globo cuando el formulario es denso; el resto de los casos sigue con el texto fijo debajo.

### Corregido

- **El canal de la barra de desplazamiento tiene el fondo de la página** (`html`, 6.E): con `scrollbar-gutter: stable`, una página corta dejaba una franja de otro color en el lugar reservado. `html` lleva `background: var(--color-fondo)`, el mismo token que el `body` (y su versión oscura).
- **La columna de la grilla lateral fija se mide según la cabecera que hay** (`.grilla--lateral-fija`, 6.E): el `top` y el `max-height` usaban `--alto-cabecera`, que suma la sub-barra `.secciones`; en una página sin ella la columna quedaba 48px más abajo. Ahora usan una variable local que toma solo la banda cuando no hay `.secciones` (`--alto-cabecera` no cambia porque también lo usa el visor de video). Con 600px de alto o menos, cuando la cabecera y la banda dejan de ser fijas, la columna ya no se pega ni se recorta.
- **Tamaño de toque del "(?)" del globo de ayuda** (`.boton-ayuda`, 7.R y 9): el botón visible sigue en 24px para no agrandar la fila del label, pero el área táctil llega a 44px con un pseudo-elemento.
- **Al imprimir** (6.G): se ocultan `.boton-ayuda` y `.globo`, y la columna de `.grilla--lateral-fija` se imprime entera (`position: static`, sin `max-height` ni scroll).
- **Un globo de ayuda fijado con un clic ya no se cierra al salir del botón** (7.R): el `blur` solo oculta cuando el globo no está fijo. Se sigue cerrando con otro clic, con `Esc` o con un clic afuera (otro "(?)" incluido).
- **Una hoja apaisada y numerada a la vez** (`.hoja--apaisada.hoja--numerada`, 18): la numeración no salía porque la regla `@page` apaisada no la traía y una regla `@page` no hereda de otra. Ahora tiene su propia regla, apaisada, con márgenes de 15 mm y "Página x de y".
- **Un `.campo-error` vacío ya no ocupa lugar** (`.campo-error:empty`, 7.B): el campo no deja un hueco debajo mientras no hay error.
- **Redacción del total en la cabecera** (7.D) y del 700 en los identificadores (4.C): el total y los subtotales van a la izquierda y las acciones a la derecha; y el 700 no es "solo para labels y títulos", sino que dentro de un dato o un texto corrido no se usa para destacar cualquier número.

### Cómo migra la carga masiva de transferencias

- `.ext-globo` → `.globo`; `.ext-ayuda-boton` → `.boton-ayuda` (el resto del comportamiento queda igual).
- `.ext-barra-tabla` → `.tabla-cabecera` (la columna izquierda, sin clase; la derecha, `.tabla-cabecera__acciones`), `.ext-total-principal` → `.cifra-destacada` y `.ext-subtotales` → `.subtotales` (la misma estructura de `dl` con `div`).
- `.ext-cbu-visual` + `.ext-cbu-enfasis` → `.numero-enfasis` (con `<b>` o `.numero-enfasis__grupo` para los grupos) y `.numero-enfasis--dos-lineas` si va en dos líneas. Se puede borrar su fuente monoespaciada: el sistema no la usa.
- `.ext-layout-principal` → `.grilla grilla--lateral-fija`.
- Se borran de su hoja `.campo-error:empty`, `html { scrollbar-gutter: stable; }` y los `z-index` de `.ext-globo` y `.ext-variantes__panel`: ya están en el sistema.

## 0.4.9 · 2026-11-06 · anterior

Las piezas de las páginas públicas, a partir del sitio de la SIDE, y la página de difusión de una carrera (PR #6). La muestra de difusión es un concepto: la carrera, las fechas y las fotos son de ejemplo, y falta juzgarla con fotos reales.

Piezas para las páginas públicas que salen del estudio del sitio de la SIDE (`notas/REFERENCIAS-SIDE.md`), y la propuesta de páginas de difusión del 14/10 (rama `difusion`) armada con esas piezas. No cambia nada de las herramientas.

### Nuevo

- **Foto de apertura** (`.apertura`, `.apertura__foto`, `.apertura__texto`, 17.E): una sola foto con el título encima y una capa negra al 55% (`--color-velo-foto`).
- **Rol de texto `apertura`** (`--texto-apertura`, 4.B): 40px / 800 / 1.25; 32px en celular. Solo para el título de la foto de apertura.
- **Franjas** (`.franja`, `--panel`, `--capa`, `--oscura`): secciones a todo el ancho que alternan el fondo. La oscura usa `--color-oscuro` y, adentro, los tokens del modo oscuro.
- **Título con filete** (`.titulo-filete`): una línea azul de 2px debajo del título.
- **Marca de agua** (`.marca-agua`, `--marca-agua-opacidad`): el escudo de un solo color detrás de una franja, al 6% (tope: 8%). Asset nuevo `marca-agua-unpsjb.svg`, que genera `herramientas/logo/generar.sh`.
- **Presentación** (`.presentacion`, `.presentacion__destacado`): quién es la Sede, con el escudo grande al lado.
- **Mitad foto, mitad texto** (`.mitades`, `.mitades--invertida`, `.mitades__foto`, `.mitades__texto`).
- **Entradas con foto** (`.entradas--foto`) y **novedades con foto** (`ul.novedades`, `.novedades__titulo`). Cada tarjeta es un solo enlace.
- **Pie oscuro** (`.pie--oscuro`, `.pie__interior`, `.pie__frase`, 6.C): el pie público a todo el ancho, con una frase, el menú repetido, las redes con su nombre y "Subir".
- Tokens `--color-oscuro`, `--color-borde-oscuro`, `--color-velo-foto` y `--marca-agua-opacidad`.
- **Etapas con fecha** (`.etapas`, `.etapas__fecha`, 17.E): "cómo se entra", de dos a seis pasos numerados con su fecha. No es `.pasos` (8.F).
- **Aparecer al entrar** (`.aparece`, `unpsjb-aparece.js`, 17.E): una franja aparece una vez al llegar a la pantalla, en 240ms. Solo en páginas públicas; la apertura nunca. Sin script, sin `IntersectionObserver` o con "reducir movimiento", todo se ve quieto.
- **Orden de una página de difusión** (17.E): apertura, qué vas a hacer, en números, cómo se entra, franja oscura y preguntas frecuentes. Muestra nueva: `muestra-difusion.html` (una carrera), enlazada desde `muestra.html`.
- **Apertura a pantalla completa** (`.apertura--pantalla`, 17.E): ocupa la primera pantalla, con el texto al medio, cuando la franja que sigue también lleva foto. La usa la página de difusión.
- **Plazo junto al botón de la apertura** (`.apertura__accion`, `.apertura__plazo`, 17.E): "Inscripción hasta el 18 de diciembre", con el ícono `calendar`, en la misma fila que el botón.
- **Fotos de ejemplo** para las muestras (`muestras/fotos-ejemplo/`), dibujadas por `herramientas/fotos-ejemplo/generar.py`.

### Cambiado

- **Movimiento** (5.E): la única animación de entrada permitida es `.aparece`, y solo en páginas públicas.
- **La capa de la foto de apertura se aclara a la derecha** desde 1024px (17.E): al 55% hasta donde llega el texto y al 15% en el otro extremo. El texto sigue en 4,7:1 sobre una foto toda blanca. En pantallas más angostas, pareja como antes.
- **Fondos limpios** (3.G): en las páginas públicas se permiten la foto de apertura con capa y la marca de agua, con condiciones. En las herramientas sigue todo igual.
- **Portal de la Delegación** (17.C): la foto de apertura pasa de prohibida a opcional, y las entradas y las novedades pueden llevar foto.
- **Portada de `muestra-portal.html`:** rehecha en franjas, con todas las piezas nuevas. Las demás pantallas no cambian. `<main>` ya no lleva `.contenedor`: lo lleva cada pantalla.

## 0.4.8 · 2026-11-06 · anterior

La interfaz nueva del módulo de planos (PR #3). El usuario la comparó con la de antes, con los datos reales de la sede, y la aprobó el 6/11. Una herramienta que use el módulo no tiene que cambiar nada: el módulo arma la pantalla solo.

### Cambiado

- **La pantalla de planos** (21.B): un panel a la izquierda (buscador, filtros "Aulas y espacios" y "Antenas", resumen de la planta y lista) y el plano a la derecha con sus controles encima: las plantas arriba a la izquierda, acercar y "Ver todo" abajo a la derecha, y la ayuda ("?") arriba a la derecha. Se va la barra de arriba (`.plano__barra`) y la nota fija de debajo del plano.
- **La ficha de lo elegido reemplaza a la lista en el panel,** con "Volver a la lista" (o `Esc`). Ya no es un panel fijo a la derecha.
- **La lista son grupos de botones,** no tablas: aulas y espacios, antenas, puntos de referencia y antenas sin ubicar, cada grupo con cuántos son.
- **El buscador busca en todo el edificio** y dice en qué planta está cada resultado.
- **Con el plano entero, los controles no tapan el edificio:** en un lienzo de 600px o más se deja lugar a los costados.

### Corregido

- **En papel, el plano salía recortado y sin los rótulos de las aulas** (guardaba el recorte de la pantalla), y con una hoja angosta la lista no salía. Ahora va el plano entero, primero, y después la lista.
- Con los datos reales, el resumen decía "0 antenas · 17 sin ubicar": ahora dice "17 antenas sin ubicar".

## 0.4.7 · 2026-11-03 · anterior

Sale de mirar las skills de diseño para agentes de IA que circulaban en un top de diez repositorios: se tomaron tres ideas de una de ellas (design-taste), solo como texto. No cambia el CSS ni ninguna pieza.

### Nuevo

- **Revisión de diseño de una pantalla** (14.G): capturas a 390, 768 y 1280px en claro y oscuro, con datos como los reales; una lectura de cinco segundos; el recorrido contra la sección 13, y cada hallazgo con su nivel (bloquea, importante, detalle, gusto) y cuándo se arregla. Una fila nueva en la sección 13.
- **Un punto más en "Antes de publicar"** (sección 9, lector de pantalla): lo que se lee incluye lo que se ve (WCAG 2.5.3) y ningún botón ni enlace queda sin nombre.

### Cambiado

- **Errores en tres partes** (sección 12): qué pasó, por qué (si ayuda a arreglarlo) y qué hacer. Antes la regla pedía dos; el porqué ya estaba en los ejemplos de 8.A y 8.J.

## 0.4.6 · 2026-11-03 · anterior

El módulo de planos rediseñado con los datos reales de la sede y el modo edición dentro del módulo (PR #1, rama `planos`). Tiene dos partes, cada una con su registro. Al cambiar a esta versión, una herramienta que use el modo edición tiene que renombrar las clases `.ext-planos-*` (ver "El modo edición pasa al módulo").

### Rediseño del plano y del modo edición (desde el 8/10)

Sale de una revisión de diseño hecha con los datos reales de la sede: en una planta con 31 espacios, 12 rótulos quedaban reducidos a un ícono sin nombre, y lo que más resaltaba era lo que no tenía dato. Cambia cómo se ve el módulo; el HTML de la página no cambia.

#### Cambiado

- **Las aulas pesan según lo que tienen para decir.** "Sin dato" y lo que no se reserva pasan a un borde fino en neutro, sin relleno (antes, borde y relleno azules). Libre y ocupada conservan su color, con algo más de relleno. `DESIGN.md`, 21.D.
- **El azul queda solo para lo elegido.** Ningún estado lo usa.
- **Los rótulos:** libre es una caja hueca con borde verde; ocupada, una caja llena; sin dato, el nombre solo, sin caja ni ícono y sin repetir "Sin dato" en cada aula.
- **El nombre es lo último que se pierde.** `--corto` muestra el ícono y el nombre breve ("17"); `--chico`, el nombre breve solo. Antes `--chico` dejaba el ícono solo.
- **Las referencias** de las aulas muestran un recorte de la zona (`.plano__muestra`) en lugar del ícono suelto.
- **La barra del modo edición es una tira pegada al plano** (de 420 a 94px de alto en escritorio), y en edición el panel muestra el formulario sin repetir la ficha (de 1.460 a 780px con una antena elegida).
- El tipo de equipo se elige en una fila de tres opciones.

#### Nuevo

- `"corto"` en los datos de un aula: el nombre que se muestra cuando se ve chica. Se carga también desde el modo edición.
- `.plano-rotulo--de-pie`: en un local angosto y alto, el nombre va de pie.
- `.plano-rotulo__breve`, `.plano__muestra`, `.plano--editando`.

#### Eliminado

- `.plano-editor__cabecera`, `__titulo`, `__grupos`, `__subtitulo`, `__linea` y `.plano-form__equipo-ayuda`.
- En el rótulo, el ícono `square` de "sin dato" y `door-closed` de lo que no se reserva.

#### Corregido

- **El panel "Datos de lo elegido" pasa de `<aside>` a `<section>`**, con el mismo `aria-label`. Como `<aside>` quedaba adentro del `<main>` de la página, y un complementario no puede ir adentro de otra región (axe, `landmark-complementary-is-top-level`). Se ve igual: el estilo va por `.plano__detalle`.
- **Los títulos de la lista pasan de `<h3>` a `<h2>`**, el mismo nivel que el título del panel. En el celular la lista se abre primero y quedaba un `<h3>` después del `<h1>` (axe, `heading-order`). Se ven igual: el tamaño lo da `.plano__subtitulo`.

### El modo edición pasa al módulo (8/10)

El modo edición que tenía la herramienta de planos de la sede pasa al módulo, para que el diseño se trabaje en un solo lugar. La herramienta lo trae del sistema como el resto del módulo.

#### Nuevo

- **`unpsjb-planos-editor.js`** (23 KB; 7 KB comprimido), opcional: con `?editar` arma la barra de edición arriba del plano (`.plano-editor`) y el formulario de lo elegido en el panel de detalle (`.plano-form`). Agregar antenas, ubicar las que no tienen lugar, marcar aulas (rectángulo o forma irregular), reubicar, borrar, borrador en el navegador y descarga de `planos.json`. `DESIGN.md`, 21.G.
- `unpsjb-planos.css` suma la pieza 7, "Modo edición" (pasa de 11 a 17 KB).
- `plano.listo`: vale `true` cuando el plano ya cargó, para el código que llega después del evento `plano:listo`.
- `muestra-planos.html`: botón "Editar antenas y aulas", el modo edición, y datos de ejemplo que cubren los casos que tiene una herramienta real: antenas sin ubicar, espacios que no se reservan, uno sin ubicación, uno por revisar y uno de forma irregular. Usa el contenedor ancho, como la herramienta.

#### Cambiado

- Las clases del modo edición dejan el prefijo de la herramienta: `.ext-planos-editor` → `.plano-editor`, `.ext-planos-form` → `.plano-form`, `.ext-planos-equipo` → `.plano-form__equipo`, `.ext-planos-borrador` → `.plano-borrador`, `.ext-planos--marcando` → `.plano--marcando`.

#### Corregido

- El modo edición no arrancaba cuando los datos venían dentro de la página (`data-plano="#…"`): el plano terminaba de cargar antes de que el editor escuchara `plano:listo`.

## 0.4.5 · 2026-10-15 · anterior

Junta lo hecho después de la 0.4.4: el visor de cámaras rehecho, las piezas que salen del estudio de los sitios de la UNC y la UBA, los ajustes a la vista pública de la cartelera, los documentos y los gráficos, y el reordenamiento de las carpetas. Sube el último número porque el primero todavía es 0 (sección 14), aunque el visor obliga a rehacer el HTML de la pantalla "En vivo".

### Nuevo

**Visor de cámaras.** Se rehízo tomando ideas de un visor comercial de referencia. La línea de tiempo de grabaciones no cambia.

- **Vistas de 5 y de 6 cámaras,** además de 1, 4 y 9. La de 6 es una grande y cinco chicas alrededor; la de 5, dos grandes arriba y tres chicas abajo.
- **Panel lateral** (`.visor`, `.visor__lateral`) con el título, las vistas, la pantalla completa, el buscador y la lista. Se pliega a un riel de 46px que conserva los controles (`data-lista="plegada"`), y el muro gana ese ancho.
- **Nombre y estado encima de la imagen,** en una barra oscura (`.camara__barra`).
- **"Llenar el cuadro"** (`.muro--llenar`): la imagen tapa su celda y se recorta lo que sobra. Apagado al entrar.
- **Elegir qué cámara va en cada lugar,** sin arrastrar: se toca un recuadro y después otro (se intercambian) o una cámara de la lista (pasa a ese lugar). El nombre de cada cámara pasó a ser un botón (`button.camara__nombre`). La lista marca con un ojo las que se están viendo, y la vista y el orden se recuerdan.
- **"Ampliar" y "Pantalla completa" son dos botones distintos en cada cámara.** "Ampliar" (`.camara__ampliar`) agranda la cámara dentro del muro: en 6 la pasa al lugar grande, en 4 y en 9 la deja sola, y en 5 son dos botones, uno por cada lugar grande (`.camara__ampliar--izquierda`, `.camara__ampliar--derecha`). "Pantalla completa" (`.camara__completa`) deja esa cámara como lo único que se ve en el monitor; la barra aparece unos segundos al entrar y cuando la persona hace algo (`.camara--controles`).
- **Lugares vacíos** (`.camara--vacia`): "Quitar" (`.camara__quitar`, en la barra del recuadro elegido, o `Supr`) saca la cámara del muro y deja su lugar vacío. El lugar vacío se toca y se llena desde la lista.
- **El ojo de la lista quita la cámara del muro** (`.camaras-lista__ojo`). Con el mouse encima o con el foco pasa a ojo tachado en rojo. Cada renglón de la lista tiene ahora dos botones: el de la cámara (`.camaras-lista__camara`) y el ojo.
- Tokens `--color-video-texto`, `--color-video-barra`, `--color-video-exito`, `--color-video-info` y `--color-video-error`.

**Piezas del estudio de referencia** (`notas/REFERENCIAS-UNC-UBA.md`). Se tomó estructura, no aspecto. No cambia nada de lo que ya existía.

- **Lista de accesos** (`ul.accesos`, `.accesos__nombre`, `.accesos__marca`, `.accesos--columnas`): a dónde se puede ir desde acá. Cada renglón lleva el nombre, una línea que dice para qué sirve y una flecha o un botón. Sirve para los accesos de una página de inicio, una lista de trámites y un listado de herramientas. Va en lugar de la grilla de tarjetas con ícono. `DESIGN.md`, 7.Q.
- **Entradas** (`ul.entradas`, `.entradas__titulo`, `.entradas__principal`): de dos a cuatro bloques grandes y planos para la portada de un portal, nombrados por lo que la persona viene a hacer. `DESIGN.md`, 17.C.
- **Portal de la Delegación** (17.C): chico, informativo y de consulta rápida. Avisos antes que noticias, sin foto de apertura, navegación de un nivel y contacto a la vista.
- **Página de inicio de una cuenta** (17.D): quién sos, qué tenés pendiente y a dónde ir, en ese orden.
- **Topes de peso para fotos y video** (2.C): 1 MB por página, 200 KB por foto, carga diferida y ningún video que arranque solo.
- **Un punto más en "Antes de publicar"** (sección 9): `lang="es"`, el `viewport` sin bloquear el zoom y ninguna ventana al entrar.
- **Tres filas en "Lo que no se agrega"** (7.P): carrusel, ventana que se abre sola y asistente de chat flotante.
- **El pie va al fondo** (6.C): en una pantalla con poco contenido, el `<footer class="pie">` que cierra `<main>` baja hasta el borde de abajo de la ventana. Lo hace la hoja sola y vale para todas las herramientas; en una página larga no cambia nada.
- **Prototipo:** `muestra-portal.html`, con cinco pantallas (portada, trámites, herramientas, inicio de cuenta y datos de la cuenta). Al final de cada una, una tabla dice qué se tomó del estudio y de dónde. Trae el script que evita que el pie entre cortado (6.C).

**Vista pública y módulos de la 0.4.3.**

- **Cartelera en el celular** (`muestra-cartelera-celular.html`, `unpsjb-cartelera.css`): lista en el celular; desde 768px, la grilla del día y la semana vigente. La búsqueda recorre toda la semana.
- **Gráficos de barras, columnas y torta** en `unpsjb-graficos.js`, además de las líneas. Las clases que arma el script pasan de `.lineas__…` a `.dibujo__…`. `DESIGN.md`, 15.F y 15.G.
- **En la torta, el mouse o el dedo sobre una porción resalta su renglón de la lista** (`.leyenda--resaltada`) y apaga las demás porciones (`.dibujo--resaltando`); sobre un renglón, resalta su porción. Cada renglón de `.leyenda--columna` pasa de `display: contents` a `subgrid`, para poder llevar fondo.
- `muestras/prueba-graficos.html`: casos límite de los gráficos, con datos inventados. No es una muestra para copiar.

### Cambiado

**Visor de cámaras.** Quien ya armó la pantalla "En vivo" con la 0.4.2 tiene que rehacerla con `muestra-video.html`.

- **El muro ocupa todo el ancho y todo el alto libres.** Antes se achicaba hasta que sus celdas en 16:9 entraran, y quedaba centrado con lugar vacío a los costados. Ahora las celdas pueden ser más anchas que 16:9 y la imagen deja negro a los costados.
- **No hay encabezado de pantalla arriba del muro:** el `h1` va dentro del panel. Ese alto pasó a las cámaras.
- **La regla "el estado no va encima del video" se reemplaza** por la barra oscura. Con el nombre debajo, en un muro de 9 se iba un tercio del alto.
- Las grabaciones van debajo del visor, a todo el ancho de la pantalla (antes, en la columna de la derecha).
- `--color-video-texto` pasa a blanco (`#ffffff`): ahora es el color de lo que se escribe sobre la barra.
- En una notebook (1366×641, con el banner "Piloto"), el ancho de la imagen de cada cámara pasó de 636 a 827px con 1, de 266 a 406px con 4 y de 142 a 266px con 9.

**Documentos.** El membrete usa el logo original (la gaviota con su detalle y el texto curvo). El pie de verificación queda en espera: está diseñado, pero sale apagado en los ejemplos.

**Nombre.** El sistema se llama "Sistema de Diseño Digital UNPSJB", sin "(MII 2.0)". `DESIGN.md` cuenta de dónde venía esa sigla (el primer borrador, `notas/FRAMEWORK.md`). En el `name` de `DESIGN.md` y de la skill: "UNPSJB · Señalética".

**Gráficos.**

- **La torta llega a 6 porciones,** 5 de color y una gris (antes `DESIGN.md` 15.A ponía el tope en 3). La gris junta las filas "Otros" y las que no entran de color.
- **Si los datos son enteros, las marcas del eje también:** 0, 5, 10, 15 en vez de 0; 2,5; 5,0; 7,5.

**Advertencia.** `--color-advertencia-texto` en claro pasa de `#b45309` a `#a64c08`: sobre `--color-capa` daba 4,3:1 y no llegaba a 4,5:1 (lo encontró `axe` en la cartelera del celular). Ahora da 4,9:1 sobre `capa` y 5,7:1 sobre blanco. El relleno de advertencia (`--color-advertencia`) no cambia.

**Carpetas.** El repositorio pasa a `sistema/` (lo que se publica: la hoja, los módulos, `fonts/` y `assets/`), `muestras/`, `notas/` y `herramientas/` (logo, emojis, QR y las pruebas de logo). Las copias de versiones anteriores van a `archivo/`, que no se versiona. Las entradas anteriores de este registro nombran los archivos donde estaban entonces.

### Eliminado

- `.camara__pie` (ahora `.camara__barra`), `.camaras-panel`, `.camaras-panel__cuerpo` y `.encabezado--visor`. El visor ya no usa `.grilla--lateral`.

### Corregido

Salen de probar los gráficos nuevos con `muestras/prueba-graficos.html`, una página de casos límite con datos inventados (no es una muestra para copiar).

- **Barras y columnas con todos los valores negativos** se dibujaban fuera del gráfico: el eje no llegaba al cero. Ahora el cero entra siempre en el eje.
- **El valor de una barra o columna negativa** va en su punta (a la izquierda o abajo), no del lado del cero, y la punta redondeada queda del lado del valor. En columnas, la línea fuerte del eje es la del cero.
- **Torta con todo en cero:** quedaba una caja vacía y la tabla oculta. Ahora queda la tabla, sin el selector "Gráfico | Tabla". Lo mismo si se vuelve a dibujar con datos que ya no se pueden graficar.
- **"Otros" en la torta** va una sola vez y al final: junta las filas que se llaman así en la tabla y, si hay más de cinco partes, las que sobran. Antes podía haber dos grises ("Otros" y "Otros (2)") y la fila "Otros" le sacaba un color a las demás.
- **Una porción que se ve en la torta nunca dice "0 %"**: dice "<1 %", y la parte grande, ">99 %" en vez de "100 %".
- En barras con todos los valores negativos, el último número del eje se cortaba en el borde derecho.
- **Barras o columnas con todo en cero:** el eje tenía una sola marca y el dibujo salía roto (una división por cero). Ahora el eje va de 0 a 1.
- **Torta de seis filas sin "Otros":** la sexta porción salía gris, como "Otros", sin serlo. Ahora la sexta es la gris a propósito y conserva su nombre.
- `DESIGN.md` 15.E nombraba `.lineas__lectura`; la clase es `.dibujo__lectura`.

### Probado

- Gráficos, en Chrome sin ventana a 1366 y 390 px, en claro y oscuro: 26 casos de `prueba-graficos.html` y los 11 de `muestra-graficos.html`, nada fuera del dibujo, sin scroll horizontal ni errores de consola. El resaltado de la torta, en las dos direcciones. Al imprimir, un gráfico por renglón al ancho de la hoja y sin el selector.
- `axe` (WCAG 2.2 AA y buenas prácticas) en las 12 páginas de `muestras/`, a 1366 y 390 px, claro y oscuro: sin fallas, salvo en `muestra-planos.html` (abajo).

### Pendiente

- **Lector de pantalla** (NVDA u Orca) en el visor, el portal, la cartelera en el celular y los gráficos: no se puede probar sin una persona.
- `muestra-planos.html` tiene dos avisos de `axe`: el panel de detalle es un `aside` dentro de `main`, y en celular un `h3` va sin `h2` antes. No se tocan acá porque el módulo de planos se está rehaciendo en la rama `planos-claro` (donde el `aside` ya no está); se revisan al unirla.
- Los ajustes de planos de las ramas `planos` y `planos-claro` no entran en esta versión.
- Subir `skill/design-md-unpsjb/SKILL.md` a claude.ai.

## 0.4.4 · 2026-10-05 · anterior (no se publicó sola: salió dentro de la 0.4.5)

Un módulo nuevo: planos. Sube el último número: es un agregado, y nada de lo anterior cambia. `unpsjb.css` no cambia (solo su número), y los demás módulos tampoco.

### Nuevo

- **Módulo de planos:** `unpsjb-planos.css` (11 KB), `unpsjb-planos.js` (31 KB; 10 KB comprimido) y `muestra-planos.html`. Las plantas de un edificio con antenas de wifi (`.plano-marca`) y aulas (`.plano-zona` y su rótulo `.plano-rotulo`) marcadas encima. El plano se dibuja en neutros a partir de un SVG de solo trazos (`.plano-trazo`), nunca con los colores de CAD. Selector de plantas, capas, acercar y mover con botones y teclado, panel de detalle fijo y selector "Plano | Lista". El estado de las aulas (libre, ocupada) llega como un dato aparte. Reglas: sección 21.
- En el módulo de planos, los espacios que no se reservan (`"reservable": false`, con su `"tipo"`) se marcan sin estado (`.plano-zona--fija`), y el dibujo conserva las coordenadas de la hoja original, para poder simplificar un plano sin mover lo marcado.
- Nace de la primera herramienta que lo usa: los planos de la sede Trelew (antenas de wifi y aulas), que guarda su conversor de PDF de AutoCAD a SVG y su modo de edición.

### Cambiado

- `DESIGN.md`: 2.A y la tabla de módulos (sección 16) listan los siete.

## 0.4.3 · 2026-10-02 · anterior

Cuatro módulos nuevos. Sube el último número: son agregados, y nada de lo anterior cambia. `unpsjb.css` no cambia (solo su número), y los módulos de agenda y de video tampoco: siguen como en la 0.4.2.

### Nuevo

- **Módulo de documentos e impresión:** `unpsjb-documentos.css` (16 KB) y `muestra-documentos.html`. La hoja A4 que se ve en pantalla igual que impresa (`.hoja`, `.hoja--apaisada`, `.hoja--numerada`, `.hoja--una-tinta`), membrete, partes del documento, firmas (a mano y digital), pie de verificación con QR, certificado y planilla para firmar. Al imprimir una página que tiene una hoja, sale solo la hoja. Utilidades `.salto-pagina` y `.sin-cortes`. Reglas: `DESIGN.md`, sección 18.
- **Módulo de gráficos de líneas:** `unpsjb-graficos.css` (5 KB), `unpsjb-graficos.js` (16 KB; 6 KB comprimido) y `muestra-graficos.html`. El gráfico se dibuja a partir de una tabla (`data-grafico="lineas"`), con la lectura fija arriba, recorrido con teclado y selector "Gráfico | Tabla". Cierra el pendiente de la 0.4.0. Reglas: 15.E.
- **Módulo de mesa de ayuda:** `unpsjb-mesa-ayuda.css` (8 KB) y `muestra-mesa-ayuda.html`. El historial de una solicitud (`.hilo`: mensajes, cambios de estado, notas internas, adjuntos), la pantalla de una solicitud (`.solicitud`) y la respuesta (`.respuesta`). Los cinco estados de una solicitud. Reglas: sección 19.
- **Módulo de cartelera:** `unpsjb-cartelera.css` (16 KB), `muestra-cartelera.html` (la tele) y `muestra-cartelera-celular.html` (la vista de solo lectura a la que lleva el QR). Todo medido en "u" (un píxel a 1920 × 1080), páginas que rotan solas, avisos, QR, estados sin actividades y sin conexión, tele en vertical. Reglas: sección 20.
- **Logo a una tinta:** `assets/logo-unpsjb-trelew-una-tinta.svg`, generado por `logo/generar.sh`. Cierra el pendiente del logo monocromo (10.A). Los otros cuatro logos salen idénticos, byte a byte.
- **Generador de QR:** `qr/generar.sh <dirección> <archivo.svg>`. Lo usan la cartelera y el pie de verificación de los documentos. Dos QR de ejemplo en `assets/` (`qr-ejemplo-cartelera.svg` y `qr-ejemplo-documento.svg`): sus direcciones no existen todavía.

### Cambiado

- `DESIGN.md`: la tabla de módulos (sección 16) lista los seis; 7.P aclara que el historial de mensajes no es la "línea de tiempo de un trámite" que no se agrega, y que en los gráficos la lectura fija reemplaza al tooltip; 13 suma cinco pares de hacer y no hacer.
- `DESIGN.md`, encabezado: se declaran los cuatro **colores de papel** (`papel`, `papel-tinta`, `papel-tinta-2`, `papel-linea`). No son nuevos: son los que `unpsjb.css` usa al imprimir desde la 0.2, y ahora también los de la hoja.
- `.impeccable/config.json`: se anotaron como excepción la serif de los documentos (ya permitida en 4.A) y los falsos positivos del detector en las cinco páginas nuevas (relleno, jerarquía de tamaños, interlineado y radios mal leídos de `calc()`).

### Pendiente

- **Módulo de correo:** falta confirmar qué es. Ayer se planteó como plantilla para los avisos automáticos de las herramientas; después se pidió como generador para escribir un correo con diseño institucional y pegarlo en Gmail. Son dos piezas distintas con la misma base.
- **Documentos:** confirmar los márgenes de la hoja (hoy 20, 20, 20 y 30 mm) con la norma de la universidad, si la hay; el servicio que verifica un documento por código; confirmar el logo a una tinta con quien maneja la marca.
- **Cartelera:** la dirección definitiva de la vista para el celular, para generar el QR real; probar en la tele que se vaya a usar (tamaño de letra a la distancia real, recorte de bordes) y cómo se deja el navegador a pantalla completa.
- **Gráficos:** la numeración de páginas y el retrazado al imprimir se probaron solo en Chrome.
- Las páginas de ejemplo tienen los datos escritos a mano. Falta armarlas en React con datos reales.

## 0.4.2 · 2026-10-02 · anterior

Ajustes a los dos módulos después de la primera revisión. `unpsjb.css` no cambia (solo su número). Quien ya usa las clases de la 0.4.1 tiene que revisar los tres puntos de **Cambiado** que tocan el HTML.

### Nuevo

- **Visor: el muro entra entero en la ventana,** con 1, 4 o 9 cámaras, sin scroll (desde 768px de ancho). Las celdas siguen en 16:9; el ancho del muro se calcula con el alto libre. La página le pasa a la hoja dónde empieza el muro, en `--visor-arriba`.
- **Visor: botón "Pantalla completa".** Pone la página en pantalla completa y esconde la cabecera, el banner de fase y el menú inferior.
- **Visor: `.encabezado--visor`** (encabezado más bajo), **`.camaras-panel`** (la lista de cámaras, que se pliega con menos de 1024px) y **`.camara__estado`** (el texto del estado, que en celdas de menos de 300px queda solo para el lector de pantalla).
- **Agenda: pasar de una vista a otra tocando lo que se quiere ver.** En Mes, una columna "Semana" a la izquierda abre cada semana (`.agenda-mes__semanas`, `.agenda-mes__semana`), y el número del día abre ese día. En Semana, el nombre del día abre ese día; en Día, el nombre del aula abre su semana (`.agenda-grilla__ir`).
- **Agenda: placa del aula** (`.agenda-aula`) en la vista Semana, con la etiqueta "Aula" a la vista, los datos del aula y la frase "La semana muestra un aula por vez".
- En `muestra-agenda.html`, las flechas y los saltos entre vistas funcionan (dentro de octubre de 2026). Los eventos de ejemplo son siempre los mismos.

### Cambiado

- **Agenda, barra:** "Día | Semana | Mes" va último, contra el borde derecho, y "Grilla | Lista" a su izquierda. Antes, al entrar o salir de Mes, el selector de período se corría. **Hay que cambiar el orden en el HTML.**
- **Agenda, flechas:** las dos van juntas, antes del título (en celular el título sigue entre las dos). **Hay que cambiar el orden en el HTML.**
- **Agenda, aula de la vista Semana:** sale de la barra y pasa a `.agenda-aula`. La regla `.agenda-barra .select` ya no existe.
- **Agenda, Mes:** la tabla tiene una columna más (la de semanas) y su ancho mínimo pasa de 720 a 800px.
- **Visor, estado de cada cámara:** el texto va en `<span class="camara__estado">`, y la explicación de "Sin señal" en un `<span>`. **Hay que agregarlos en el HTML** para que las celdas chicas se acomoden.
- **Visor, lista de cámaras:** va dentro de `details.acordeon.camaras-panel`. En pantallas de menos de 1024px arranca plegada, con el muro a la vista. Resuelve el pendiente de la 0.4.1.
- **Visor, ícono de "Ampliar" una cámara:** `maximize-2`. `maximize` queda para la pantalla completa.

### Pendiente

- **Tramos de grabación por cámara:** falta ver si el grabador entrega, por cada cámara, los tramos con grabación. La línea de tiempo no se tocó.
- **Muro de 9 en una notebook** (ventana de unos 640px de alto): entra, pero cada cámara mide unos 140px de ancho. En pantalla completa, unos 300px. Para agrandarlas sin pantalla completa habría que poner el nombre y el estado encima del video, que hoy la regla no permite.

## 0.4.1 · 2026-10-01 · anterior

Los dos módulos que en la 0.4.0 estaban solo como reglas. Sube el último número: son agregados, y nada de lo anterior cambia.

### Nuevo

- **Módulo de agenda de aulas:** `unpsjb-agenda.css` (14 KB) y su ejemplo `muestra-agenda.html`. Grilla por horas en vista Día y Semana, vista Mes, lista, fila de días para celular, marca "Hoy", línea de la hora actual y conflictos de aula.
- **Módulo de video:** `unpsjb-video.css` (8 KB) y su ejemplo `muestra-video.html`. Muro de 1, 4 o 9 cámaras, estados con ícono y texto, celda "Sin señal", lista de cámaras y línea de tiempo de grabaciones.
- Los módulos se cargan **después** de `unpsjb.css` y usan sus tokens. `DESIGN.md`, sección 16, pasó de reglas a documentación de lo hecho.

### Cambiado

- **`[hidden]` esconde siempre** (`display: none !important` en `unpsjb.css`). Antes, un componente con su propio `display` (por ejemplo un segmentado) seguía visible aunque llevara el atributo `hidden`.
- **Agenda, celdas libres:** la regla decía "la celda es un botón Reservar". Quedó como atajo para el mouse (`tabindex="-1"`); con teclado se reserva desde el botón "Reservar aula". Si no, había una parada de `Tab` por cada hora libre.
- **Agenda, línea de la hora actual:** pasa por detrás de los eventos. Por encima tachaba los nombres.

### Pendiente

- Los ejemplos tienen datos escritos a mano. Falta armarlos en React con datos reales, y conectar el video (los navegadores no reproducen RTSP: hace falta un conversor como MediaMTX o go2rtc).
- En celular, la lista de cámaras ocupa la primera pantalla antes del muro. Cuando haya una herramienta real conviene decidir si se pliega.

## 0.4.0 · 2026-10-01 · anterior

Los agregados 6 a 14 de la ronda 3 de `FEEDBACK-NOTEBOOK.md`. **Nada de lo anterior cambia de nombre ni de aspecto:** una herramienta hecha con la 0.3.2 sigue funcionando igual. La 0.3.2 quedó guardada en `DESIGN-0.3.2.md`, `unpsjb-0.3.2.css` y `muestra-0.3.2.html`.

### Nuevo

- **Componentes:** combobox con autocompletado (`.combo`), lista de resumen (`.resumen`), acordeón (`details.acordeon`), contador de caracteres (`.contador`), etiquetas (`.etiqueta`, `.etiquetas`), panel lateral (`.modal--lateral`, `.modal__cabecera`) y banner de fase (`.fase`). *(Agregado 6)*
- **Lo que no se agrega,** escrito en `DESIGN.md` 7.P: banner de cookies, selector de fecha propio, línea de tiempo, centro de notificaciones y tooltips. *(Agregado 6)*
- **Densidad compacta** como atributo del contenedor: `data-densidad="compacta"`. Token nuevo `--alto-fila`. *(Agregado 7)*
- **Gráficos e indicadores:** sección 15 de `DESIGN.md`, y en la hoja `.indicador`, `.grafico`, `.barras`, `.apilada`, `.leyenda` y las clases `.serie-N`. *(Agregado 10)*
- **Paleta de series** (`--color-serie-1` a `-5` y `-otros`), validada para que dos series vecinas no se confundan, tampoco con daltonismo, en claro y en oscuro. Reemplaza a la idea anterior de usar los colores de categoría en los gráficos: medidos así, no pasaban. *(Agregado 10)*
- **Pie de páginas públicas** (`.pie--publico`, `.pie__bloques`) y reglas para páginas públicas. *(Agregado 12)*
- **Portal del wifi:** plantilla `portal-wifi.html` (un solo archivo, 9 KB, sin JavaScript, en español e inglés) y sus reglas en la sección 17. *(Agregado 11)*
- **Reglas de los módulos de agenda y de video** (sección 16). Los módulos en sí todavía no están hechos. *(Agregados 8 y 9)*
- **Pruebas con personas** (sección 9) y **"Reportar un problema"** en el pie de todas las herramientas (6.C y 14.F). *(Agregado 13)*
- **Ficha de cada componente** en `muestra.html` (cuándo usarlo, cuándo no, accesibilidad, código): 27 fichas. Y la regla de los **estilos propios con prefijo `.ext-<herramienta>-`** (14.E). *(Agregado 14)*

### Cambiado

- **Marco de las tablas:** `tabindex="0"`, `role="region"` y `aria-label` pasan a ser para **toda** tabla (antes, solo `.tabla--fija`), porque en una pantalla angosta cualquiera puede tener scroll. La excepción son las tablas en tarjetas.
- **Encabezados de fila** (`<th scope="row">` dentro de `tbody`): ya no llevan el fondo gris de las cabeceras.
- **`.tabla--compacta`** ahora cambia el token `--alto-fila` (se ve igual que antes).

### Cómo migrar una herramienta de 0.3.2 a 0.4.0

1. Nada obligatorio: lo anterior sigue funcionando.
2. Agregar el botón "Reportar un problema" en el pie y, si está en prueba, el banner "Piloto".
3. En cada `.tabla-marco` que no sea de tarjetas, agregar `tabindex="0" role="region" aria-label="…"`.
4. Si la herramienta tiene gráficos, pasar sus colores a los de serie.
5. Si usa clases compactas en toda una pantalla, cambiarlas por `data-densidad="compacta"` en el contenedor.

### Pendiente

- ~~Hacer los módulos `unpsjb-agenda.css` y `unpsjb-video.css`~~ (hechos en la 0.4.1).
- Completar `portal-wifi.html` con los datos del equipo de red y las condiciones aprobadas; confirmar con lo legal si alcanza la frase de aceptación o hace falta una casilla.
- Gráficos de líneas: están las reglas, no hay componente (se dibujan en SVG).

## 0.3.2 · 2026-10-01 · anterior

**Todo el código en español.** Los nombres de clases, variables y atributos mezclaban inglés y español (`.btn-primary` junto a `.banda`); ahora siguen una sola regla (`DESIGN.md`, 2.A). **No cambia nada de lo que se ve.** Hay que tocar el HTML de todo lo que use el sistema; se hizo ahora porque todavía no hay nada publicado. (Durante unas horas se numeró 0.4.0; quedó como 0.3.2 porque no cambia el diseño.)

La lista completa de nombre anterior y nombre nuevo es `RENOMBRES.md`: esa tabla es la guía de migración.

### Cambiado

- **Clases:** de 133 cambian 31. Las principales: `.btn` → `.boton`, `.btn-primary` → `.boton--primario`, `.btn-danger` → `.boton--destructivo`, `.btn-quiet` → `.boton--tranquilo`, `.container` → `.contenedor`, `.nav-inferior` → `.menu-inferior`, `.nav-lateral` → `.menu-lateral`, `.check` → `.casilla`, `.tabla-wrap` → `.tabla-marco`, `.visually-hidden` → `.solo-lector`, `.ia-panel` → `.panel-ia`, `.text-display` → `.texto-titulo-1`.
- **Variantes con dos guiones en todos lados:** `.boton--primario`, `.icono--chico` (antes los botones y los íconos usaban uno).
- **`.insignia--aviso` → `.insignia--advertencia`**, igual que el aviso y el toast.
- **Variables:** de 76 cambian 46. Las principales: `--color-primary` → `--color-primario`, `--color-accent` → `--color-acento`, `--color-success` → `--color-exito`, `--color-warning` → `--color-advertencia`, `--space-N` → `--espacio-N`, `--radius-*` → `--radio-*`, `--size-control` → `--alto-control`, `--focus-ring` → `--anillo-foco`, `--font-*` → `--fuente-*`, `--text-*` → `--texto-*`.
- **Tema:** `data-theme="light|dark"` → `data-tema="claro|oscuro"`. Cambian también el script del `<head>` y el valor que se guarda en el navegador (clave `unpsjb-tema`). Quien tenía un tema guardado vuelve a "Automático" hasta elegirlo otra vez.
- **Tablas en tarjetas:** `data-label` → `data-columna`.
- **Tokens del encabezado de `DESIGN.md`:** `primary` → `primario`, `dark-*` → `oscuro-*`, `display` / `headline` / `title` → `titulo-1` / `titulo-2` / `titulo-3`, `body-md` → `texto-base`, `meta` → `detalle`, `caption` → `nota`.
- **Constante de JavaScript del proxy de IA:** `UNPSJB_AI_PROXY_URL` → `UNPSJB_URL_PROXY_IA`.

### Quedan en inglés, a propósito

- Los nombres de etiquetas HTML: `.input`, `.select`, `.textarea`, `.label`.
- Los préstamos que `DESIGN.md` usa tal cual: `toast`, `chip`, `modal`, `hover`.

### Eliminado

- `.banda__nav` (pestañas sobre la banda), obsoleta desde la 0.3.0. Tenía fecha de baja en la 1.0.0; se adelantó porque ninguna herramienta la usa.

### Cómo migrar una herramienta de 0.3.1 a 0.3.2

1. Reemplazar cada nombre de `RENOMBRES.md` en el HTML, el CSS propio y el JavaScript de la herramienta.
2. Cambiar el script del tema en el `<head>` por el de `DESIGN.md`, 3.F.
3. Si usaba `.banda__nav`, hacer antes la migración de la 0.3.0 (más abajo).

## 0.3.1 · 2026-10-01 · anterior

**Fue la primera versión oficial de la serie 0.3.** Reúne la 0.3.0 (que fue solo una propuesta) y las correcciones de la ronda 3 de `FEEDBACK-NOTEBOOK.md`. Desde hoy: `DESIGN.md`, `unpsjb.css` y `muestra.html` son la 0.3.1; la 0.2.1 quedó en `DESIGN-v2.md`, `unpsjb-v2.css` y `muestra-v2.html`.

Para comparar: `comparar-v3.html` (0.2.1 y 0.3.1) y `comparar-v3.1.html` (antes y después de las correcciones; el antes es `muestra-v3.0.html` con `unpsjb-v3.0.css`, la hoja 0.3.0 sin cambios y con el mismo contenido que la muestra nueva).

Quien venga de la 0.2.1 tiene que hacer la migración de la 0.3.0 (más abajo), que obliga a tocar el HTML del header. De la 0.3.0 a la 0.3.1 casi todo es automático.

### Corregido

- **El foco ya no queda tapado por la cabecera fija** (WCAG 2.2, 2.4.11). `html` lleva `scroll-padding-top` con el alto de la cabecera más 16px, y en celular `scroll-padding-bottom` por el menú inferior. Con 600px de alto o menos, la cabecera deja de ser fija. Tokens nuevos: `--alto-banda`, `--alto-cabecera`, `--alto-nav-inferior`.
- **Botón primario en modo oscuro:** el relleno pasa de `#004992` (1,82:1 contra el panel oscuro) a `#3874cb` (3,47:1; texto blanco 4,64:1), con hover `#316bbf`. Tokens nuevos: `--color-primary-fill` y `--color-primary-fill-hover`; en claro valen lo mismo que antes.
- **Columna fija de `.tabla--fija`:** en celular no pasa de 140px ni del 40% de la pantalla (`--tabla-fija-max`) y el texto sigue en otro renglón. Opcional: `--tabla-fija-min`.
- **Banda en celular:** medía 60px y el documento decía 56px. Ahora mide 56px (el relleno vertical baja de 8 a 6px; los botones siguen en 44px).
- **Tablas con scroll horizontal:** el contenedor de `.tabla--fija` lleva `tabindex="0"`, `role="region"` y `aria-label`, para poder recorrerla con teclado (lo marcó axe en celular; ya pasaba en la 0.2.1 y la 0.3.0).
- **Botones de texto largo en pantallas angostas** (menos de 480px): siguen en otro renglón en lugar de empujar la página hacia el costado. A 320px ya no había scroll horizontal; aparecía por debajo de ese ancho.

### Nuevo

- **"Más" en el menú inferior:** con 6 secciones o más, 4 ítems + un botón "Más" que abre el resto en `.modal.modal--inferior`. `.nav-inferior` ahora acepta un `<button>` además de los links.
- **Regla "no pedir dos veces el mismo dato"** (WCAG 2.2, 3.3.7) en la sección 8.F, con un ejemplo en la muestra ("Datos que ya tenemos"). No necesitó estilos nuevos.
- **Objetivo WCAG 2.2 AA:** tabla con los seis criterios nuevos en la sección 9, y la regla de la ayuda siempre en el mismo lugar.

### Cómo migrar una herramienta de 0.3.0 a 0.3.1

1. Nada que hacer para las correcciones: son automáticas al actualizar la hoja.
2. Si la herramienta tiene 6 secciones o más: dejar 4 links en `.nav-inferior`, agregar el botón "Más" y el `<dialog class="modal modal--inferior">` con el resto (copiar de `muestra.html`), y una línea de JavaScript para abrirlo.
3. Si la herramienta cambió el alto de su cabecera, ajustar `--alto-banda`.
4. Revisar los formularios de varios pasos: lo que ya trae la cuenta se muestra en lugar de pedirse.
5. En cada `.tabla--fija`, agregar al contenedor `tabindex="0" role="region" aria-label="…"`.

## 0.3.0 · 2026-09-30 · propuesta (no llegó a ser oficial)

Aplica las 12 acciones de `FEEDBACK-NOTEBOOK.md`. Pasó a ser oficial como parte de la 0.3.1; sus archivos de trabajo (`DESIGN-v3.md`, `unpsjb-v3.css`, `muestra-v3.html`) pasaron a ser `DESIGN.md`, `unpsjb.css` y `muestra.html`. La hoja tal como quedó en la 0.3.0 se conserva en `unpsjb-v3.0.css`.

Cambia el HTML del header (ver "Cómo migrar"): después de la 1.0.0, un cambio así sería **mayor**.

### Cambiado

- **Header en dos niveles.** La banda azul queda solo con logo, herramienta y acciones; las secciones pasan a una sub-barra clara debajo (`.secciones`), dentro de un contenedor fijo (`.cabecera`). *(Acción 1)*
- **La advertencia deja de ser naranja.** `--color-warning` pasa de `#ff9900` a ámbar `#b45309`; la placa de advertencia lleva ícono blanco (5.0:1). El naranja queda solo para "estás acá" y el foco. *(Acción 2)*
- **Interlineado de títulos:** `display` de 1.15 a 1.25 y `headline` de 1.2 a 1.25. *(Acción 4)*
- **Pilas de fuentes:** se agregan los respaldos ajustados "Atkinson respaldo" y "Montserrat respaldo". *(Acción 9)*
- **Íconos PWA:** reglas precisas de contenedor, zona segura y `maskable`. *(Acción 8)*
- **Redacción:** textos de la muestra con lenguaje inclusivo sin signos ("personas inscriptas", "184 inscripciones"). *(Acción 7)*

### Nuevo

- **Selector de tema** Automático · Claro · Oscuro (`.selector-tema`), guardado en `localStorage` (`unpsjb-tema`), con un script de una línea en el `<head>` para que no parpadee. *(Acción 3)*
- **Menú lateral** (`.nav-lateral`) para más de 6 secciones o tableros. *(Acción 1)*
- **Patrones:** sesión por vencer, pasos (`.pasos`), "Revisá tus respuestas" (`.revision`), comprobante (`.comprobante`), páginas de error (`.pagina-error`), filtros y chips (`.filtros`, `.chip`, `.chips`), carga de archivos (`.archivo`, `.archivos`, `progress`). *(Acción 5)*
- **Tablas en tarjetas** en celular (`.tabla--tarjetas` + `data-label`) y la regla para elegir entre tarjetas y columna fija. *(Acción 6)*
- **Guía de escritura:** voz activa, largo de oraciones, lenguaje inclusivo, siglas y tabla de formatos (fecha en texto, moneda, teléfono). *(Acción 7)*
- **Logo en tres niveles** (L, M, S), tamaño mínimo, área de resguardo y favicon `assets/favicon-unpsjb.svg`. *(Acción 8)*
- **Carga de fuentes:** precarga y reglas de recorte. Verificado: las dos fuentes ya están recortadas al español y **tienen cifras tabulares**. *(Acción 9)*
- **Serif para documentos formales:** `.font-academica` y el token `--font-academica`.
- **Sección 14, Gobernanza:** modelo, matriz RACI, versiones y métricas. Este archivo. *(Acción 10)*
- **Sección 2.E, Convivencia con SIU y Moodle.** *(Acción 11)*
- **Lista "Antes de publicar"** en la sección 9 (axe, teclado, zoom, contraste, Orca/NVDA, celular). *(Acción 12)*

### Corregido

- **Pestañas dentro de la página:** mostraban una barra de scroll vertical de 1px (el contenedor medía 43px y el contenido 44). Ahora la línea inferior es una sombra interna.
- **Insignia de advertencia:** con la marca en ámbar, el tinte de fondo baja de 12% a 6% para que el texto mantenga 4.6:1 (con 12% daba 4.25:1).

### Obsoleto

- `.banda__nav` (pestañas sobre la banda). Sigue funcionando en las 0.3; **se elimina en la 1.0.0**.

### Cómo migrar una herramienta de 0.2.1 a 0.3.0

1. Cambiar la hoja por la `unpsjb.css` nueva (en producción, la URL de la versión nueva).
2. Envolver el header en `<header class="cabecera">`, dejar la banda como `<div class="banda">` y mover los links de `.banda__nav` a:
   ```html
   <nav class="secciones" aria-label="Secciones">
     <div class="container secciones__lista">
       <a href="…" aria-current="page">Agenda</a> …
     </div>
   </nav>
   ```
3. Si la herramienta tenía un botón para cambiar de tema en la banda, quitarlo y poner el `.selector-tema` en el pie, con el script del `<head>` (`DESIGN.md`, 3.F).
4. Revisar los textos con "los/las", "inscriptos", etc. (sección 12).
5. En tablas que en celular se leen como lista de cosas, agregar `.tabla--tarjetas` y `data-label` en cada celda salvo la primera.
6. Nada que hacer en avisos y advertencias: el cambio de color es automático.

## 0.2.1 · 2026-09-29 · anterior

Dirección "Señalética": banda azul como único bloque de color, naranja "estás acá", neutros teñidos del azul, Montserrat + Atkinson Hyperlegible Next, radios de 4 y 8px, avisos como placa de estado, logo de la Sede Trelew con gaviota plana y emojis Twemoji como fuente de color. Detalle en `BITACORA.md`, sesiones 3 y siguientes.

### Cambiado

- **Tipografía del texto:** Atkinson Hyperlegible Next reemplaza a Inter para texto y datos. Montserrat queda para los títulos.
- **Borde de los controles:** los campos pasan a un borde de 3.4:1 (`linea-control`); antes usaban el de las tarjetas (1.2:1) y no cumplían WCAG 1.4.11. `linea` queda para separar.
- **Radios:** 4px en controles y 8px en contenedores; se elimina el de 16px.
- **Encabezado de las tablas:** fondo `capa` con una línea inferior azul de 2px, en lugar del relleno azul completo.

## 0.1.0 · 2026-09-29

Primera versión (`DESIGN-v1.md`, `unpsjb-v1.css`, `muestra-v1.html`).
