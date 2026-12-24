# 17. Páginas de entrada y públicas

## A. Portal del wifi

Es la pantalla que aparece al conectarse a la red. Antes de aceptar, la red suele bloquear todo lo demás, y se abre en un navegador mínimo del celular. Hay una plantilla lista: `portal-wifi.html`.

- **Un solo archivo.** Los estilos y el escudo van adentro del HTML. No carga `unpsjb.css`, ni fuentes, ni imágenes de afuera. La plantilla pesa 9 KB (4 KB comprimida).
- **Fuentes del sistema** (`system-ui`…). Es el único caso donde no van Montserrat ni Atkinson.
- **Sin JavaScript.** Algunos de esos navegadores lo limitan.
- **Una sola cosa:** qué es, para quién y el botón. Sin menús ni links que saquen de la página.
- **Las condiciones, en dos niveles:** un resumen de 3 o 4 puntos en lenguaje claro ("Antes de conectarte") y el texto completo en un desplegable (`<details>`). Nunca un cuadro con scroll adentro.
- **Aceptación:** una frase y el botón: "Al tocar 'Conectar al wifi' aceptás las condiciones de uso". **Pendiente de confirmar con quien corresponda en lo legal:** si piden una aceptación expresa, se agrega una casilla obligatoria antes del botón (la plantilla marca dónde).
- **Botón de 48px, a todo el ancho.** Dice lo que hace: "Conectar al wifi".
- **Español e inglés,** con un link arriba a la derecha. Funciona sin JavaScript.
- **Modo oscuro** según el sistema. No hay selector: no hay dónde guardar la elección.
- Los valores (colores, radios, tamaños) son los de `unpsjb.css`, copiados a mano: si cambian allá, se actualizan en la plantilla.
- Falta completar, según el equipo que maneje la red: la dirección a la que envía el formulario y sus campos ocultos.

## B. Páginas públicas

Las que ve gente de afuera de la universidad: la agenda de eventos, una inscripción abierta, la página de una carrera.

**Primero se elige la clase de página, según lo que la persona viene a hacer** y no según quién la mira:

| Clase | A qué viene la persona | Ejemplos | Qué reglas sigue |
|---|---|---|---|
| **Trabajo** | A hacer una tarea o un trámite | Toda herramienta, y también un formulario que completa gente de afuera | Las secciones 1 a 13, sin cambios |
| **Consulta** | A buscar un dato | Los planes de estudio, la agenda, el portal de la Delegación (17.C) | Las de trabajo, con una apertura propia (17.G) |
| **Difusión** | A enterarse de algo y decidir si le interesa | Una carrera, el ingreso, una jornada | 17.F |

Cada página es de una sola clase. "Inscribite", en la página de una carrera, lleva a un formulario, y ese formulario es de trabajo.

En las de consulta y de difusión:

- **La misma banda** que las herramientas: es la identidad. No hay un header distinto para lo público.
- **Sin sub-barra** si es una sola página; sin "Mi cuenta" si no hay ingreso.
- **Contenido de lectura:** `.contenedor` con los textos a 70 caracteres por línea, sin densidad compacta.
- **Pueden ir en franjas** a todo el ancho, con pie oscuro (17.E y 17.F).
- **Pie de páginas públicas** (6.C), con dirección, contacto y enlaces legales.
- **El logo completo** (nivel L, 10.A) solo donde hay lugar para mostrarlo a 96px o más: una portada, no la banda.
- **Sin siglas internas** sin explicar (sección 12): quien llega de afuera no sabe qué es SIU ni SUDOCU.

## C. Portal de la Delegación

El portal institucional de la universidad lo maneja Comodoro. El de la Delegación es otra cosa: **chico, informativo y de consulta rápida**. Sirve para encontrar en un minuto dónde queda algo, a quién escribirle y por dónde se hace un trámite. No es un diario ni repite lo que ya está en el portal de la universidad: lo enlaza.

Hay un prototipo: `muestra-portal.html`. Las reglas salen del estudio de los sitios de la UNC y la UBA (`REFERENCIAS-UNC-UBA.md`).

- **Vale todo lo de las páginas públicas** (17.B): la misma banda, textos a 70 caracteres, pie de páginas públicas.
- **Abre con las entradas** (`ul.entradas`): de **dos a cuatro** bloques grandes, nombrados por lo que la persona viene a hacer ("Estudiar en Trelew", "Trámites", "Herramientas"), no por el organigrama. Es la idea de las tres entradas del portal de la UNC.
  - Son planos, sin ícono y sin sombra. Pueden llevar foto (`.entradas--foto`, 17.E): todos o ninguno. El **principal** (`.entradas__principal`) va en azul con texto blanco; los demás, en `capa` (o en `panel`, con foto) con texto `tinta`. Junto con la franja oscura (17.E), es la excepción a "la banda es el único bloque grande de color" (13), y solo en páginas públicas.
  - Cada uno lleva el título y una línea que dice qué hay adentro.
  - **El naranja no se usa de relleno** (3.B). Texto blanco sobre celeste o naranja, como en los mosaicos de otros sitios, da 2:1.
  - Con más de cuatro destinos no se suman bloques: va una lista de accesos (7.Q).
- **Avisos antes que noticias.** Lo que cambia el día de alguien ("El lunes no hay clases") va como aviso (8.A), arriba. Las novedades, como una lista corta de título y fecha o, en la portada, hasta tres con foto (`.novedades`, 17.E), con un enlace a "todas". Sin carrusel (7.P).
- **Foto de apertura, si se quiere** (17.E): una sola, con la capa oscura, y sin tapar toda la ventana, así las entradas se ven sin bajar. El peso de las fotos y el carrusel ya lo resuelven los topes de 2.C.
- **El acceso a la cuenta va en la banda,** en todas las páginas (el botón "Mi cuenta"). Es el puente entre informarse y hacer un trámite.
- **Navegación de un solo nivel:** la sub-barra (6.A), con hasta 6 secciones. En el estudio había páginas con tres filas de menú antes del título.
- **Contacto a la vista:** oficina, dirección, horario, teléfono y correo, como lista de resumen (7.L) dentro de un panel. Los teléfonos y correos son enlaces (`tel:`, `mailto:`).
- **Pesa poco:** una página del portal no pasa de 1 MB (2.C).

## D. Página de inicio de una cuenta

Lo primero que ve alguien al ingresar a un portal de cuenta o a una herramienta con varias partes. Responde tres preguntas, en este orden. Es el orden de la página de inicio de MiUNC, con nuestras piezas:

1. **Quién sos.** El título de la pantalla (6.D) saluda con el nombre de pila: "Hola, Rocío". En `titulo-1`, como cualquier otro título: no es más grande ni más fino.
2. **Qué tenés pendiente.** Si falta algo que le puede traer un problema (un correo de recuperación sin confirmar, un turno por vencer), va **un** aviso (8.A) que diga qué falta, para qué sirve y el botón para resolverlo. Si no hay nada pendiente, no va nada: no se inventa un aviso.
3. **A dónde ir.** Una lista de accesos (7.Q) con lo más usado, de 3 a 6 renglones.

- **Los datos de la cuenta** van en otra pantalla: menú lateral (6.A) con las secciones y, a la derecha, una lista de resumen (7.L). Solo llevan "Cambiar" los datos que la persona puede cambiar; de los demás se dice quién los corrige.
- **Avisos de seguridad** ("Nunca te vamos a pedir la contraseña") van como aviso, al lado del dato que protegen. No en letra chica ni en cursiva.
- **No va:** una grilla de tarjetas con ícono (7.C), contadores o gráficos de relleno, ni un saludo con la hora del día.

## E. Piezas de las páginas públicas

Salen del estudio del sitio de la SIDE (`notas/REFERENCIAS-SIDE.md`): una portada que se recorre en franjas, con una foto arriba, un solo llamado fuerte y un pie oscuro. Se toma el orden y las piezas; los colores, las letras y las reglas de texto siguen siendo los del sistema. Hay un ejemplo armado en la portada de `muestra-portal.html`.

Son las piezas de la **portada** del portal (17.C). Las **páginas de difusión** tienen las suyas (17.F) y de acá toman el pie oscuro. La SIDE es el punto de partida; se pueden sumar piezas de los sitios de otras universidades, siempre que respeten lo de abajo.

**Solo en páginas públicas.** Ninguna de estas piezas va en una herramienta de trabajo.

**La página va a todo el ancho.** No usa `<main class="contenedor">`: cada franja lleva su `.contenedor` adentro, y el pie oscuro cierra `<main>`.

| Pieza | Clase | Reglas |
|---|---|---|
| **Foto de apertura** | `.apertura`, `.apertura__foto`, `.apertura__texto` | Una sola foto, sin carrusel ni video. El título va encima, en `apertura` (40px; 32px en celular), con una línea de texto, como mucho un botón (`.boton--secundario`) y, si hay, el plazo. La capa negra al 55% (`--color-velo-foto`) es fija detrás del texto: con 40%, como en la SIDE, el texto blanco baja a 2,9:1 sobre una zona clara. **Desde 1024px, después del texto la capa se aclara hasta el 15%**: la foto respira donde no hay nada que leer. Si hay fecha límite, va al lado del botón (`.apertura__accion`, `.apertura__plazo`, con el ícono `calendar`): "Inscripción hasta el 18 de diciembre", sin el año si se sobreentiende. Mide la mitad del alto de la ventana, entre 280 y 480px (más, solo si el texto lo pide en un celular angosto), así lo que sigue se ve sin bajar. **Si lo que sigue también lleva foto, la apertura ocupa la primera pantalla** (`.apertura--pantalla`, con el texto al medio): nunca se ven dos fotos a la vez, ni una cortada debajo de la otra. Es la apertura de una página de difusión real mientras la del escudo sea una propuesta (17.F). La foto lleva `alt=""` (el texto ya dice lo importante), `fetchpriority="high"` y dos anchos (2.C). Al imprimir se oculta la foto y el texto pasa a `tinta`. |
| **Franjas** | `.franja`, `--panel`, `--capa`, `--oscura` | Secciones a todo el ancho que separan con el cambio de fondo, sin bordes ni tarjetas. Alternan `fondo`, `panel` y `capa`; dos seguidas no llevan el mismo. La **oscura** (`--color-oscuro`), **una por página**, para el llamado más importante ("Inscripciones 2027"): un título, una o dos líneas y un botón. Adentro valen los tokens del modo oscuro. |
| **Título con filete** | `.titulo-filete` | Una línea de 2px del ancho del título, en `primario-texto`, nunca en naranja. Para los títulos de las franjas. Alineado a la izquierda, como todo (5.F), y con mayúscula solo inicial (4.C). |
| **Marca de agua** | `.marca-agua` | El escudo de un solo color (`marca-agua-unpsjb.svg`, 10.A) detrás del contenido, del lado derecho en escritorio. Toma el color del texto y la opacidad de `--marca-agua-opacidad`: 6%, con un tope de 8%. Solo en una franja con poco texto (la oscura) o en el pie oscuro. Medido en la muestra: el texto encima da 6,7:1 en claro y 5:1 en oscuro. No se imprime ni aparece en alto contraste. |
| **Presentación** | `.presentacion`, `.presentacion__destacado` | Quién es la Sede, con el escudo grande al lado (160px; 200px desde 768px). Va el óvalo solo (`escudo-unpsjb-blanco.svg`), que se ve igual en claro y en oscuro: el logo completo tiene el texto en gris oscuro y desaparece sobre fondo oscuro. La primera línea en negrita y dos o tres oraciones más. |
| **Mitad foto, mitad texto** | `.mitades`, `--invertida` | La foto hasta el borde de la ventana y, al lado, un texto corto: el contacto (7.L) o cómo llegar. En celular, la foto arriba, de 240px. Foto en 3:2, con `loading="lazy"`. |
| **Entradas con foto** | `.entradas--foto` | Las entradas de 17.C con una foto arriba (3:2, `alt=""`), el título en `titulo-3` y una línea. Todas llevan foto, o ninguna. La principal sigue en azul. |
| **Novedades con foto** | `.novedades`, `.novedades__titulo` | De una a tres, cada una con foto (16:9, `alt=""`), título y fecha. Toda la tarjeta es **un solo enlace**: en la UNC la foto y el título eran dos. Debajo, un botón a "Todas las novedades". |
| **Etapas con fecha** | `.etapas`, `.etapas__fecha` | "Cómo se entra": de dos a seis pasos numerados (`<ol>`), cada uno con su fecha (`<time>`), un título y una línea. El número en Montserrat y en `tinta-2`, sin círculos de color; arriba de cada etapa, una línea de 2px. Una columna en celular, dos desde 768px y hasta cuatro desde 1024px. No es el indicador de un formulario (`.pasos`, 8.F). |
| **Aparecer al entrar** | `.aparece` y `unpsjb-aparece.js` | La única animación de entrada de la portada (excepción de 5.E). En difusión no va: ahí se mueve la apertura (17.F). Una franja entera aparece **una vez** al llegar a la pantalla: de transparente a visible, subiendo 8px, en 240ms con la curva del sistema. Sin escalonar sus partes ni repetir al volver a subir. **La apertura nunca,** ni lo que ya se ve al cargar. El contenido no depende de la animación: lo esconde el script y solo si va a poder mostrarlo. Sin script, sin `IntersectionObserver` o con `prefers-reduced-motion`, la página se ve completa y quieta. Al imprimir, todo visible. |
| **Pie oscuro** | `.pie--oscuro`, `.pie__interior`, `.pie__frase` | El pie público a todo el ancho (6.C), con una frase, el menú repetido, las redes con su nombre y "Subir". |

**Orden de la portada,** como en la muestra: foto de apertura → aviso, si hay (8.A) → entradas → presentación → novedades → franja oscura → mitad foto y mitad texto con el contacto → pie oscuro. Las entradas van antes que la presentación, porque la persona viene a hacer algo.

**Lo único que se mueve en la portada es `.aparece`.** Siguen sin ir, acá y en difusión: video que arranca solo, nada que se repita en bucle, parallax, texto que se escribe o que rota, efectos de cursor, números que suben solos, fondos animados (shaders, WebGL), librerías de animación, carrusel y ventana al entrar (7.P).

**Lo que no se toma de la SIDE:**

- **Títulos en mayúsculas y en serif.** Van con mayúscula solo inicial (4.C) y en Montserrat.
- **Texto justificado.** Deja huecos entre las palabras y cuesta más con dislexia o baja visión: siempre alineado a la izquierda.
- **Títulos centrados.** Van alineados a la izquierda, como el resto del contenido (5.F).
- **Enlaces del pie a 11px, en mayúsculas, con letras separadas y blanco a medio tono.** Van a 14px como mínimo, con mayúscula solo inicial.
- **Una foto que tapa toda la ventana al entrar** y una capa al 40%.
- **Un logo de 260 KB.** Es casi todo lo que pesa esa portada (1,7 MB). El escudo nuestro pesa 2 KB.

## F. Páginas de difusión

La página de una carrera, el ingreso o una jornada. Su trabajo es que alguien de afuera entienda en un minuto qué se ofrece, se imagine acá y dé un paso. Con las reglas de una herramienta quedaban correctas y aburridas; por eso tienen más libertad en el color, el tamaño de los títulos y las fotos. A cambio, la estructura es fija.

Usan el módulo `unpsjb-difusion.css`, que se carga después de `unpsjb.css`. Hay un ejemplo con una carrera real en `muestra-difusion.html`.

**No cambia nada de esto:** la banda y el logo, las dos letras, el pie, el contraste AA, los topes de peso (2.C), el texto alineado a la izquierda y con mayúscula solo inicial. Tampoco van el carrusel, el video que arranca solo ni la ventana al entrar (7.P).

### Una base fija y una sola sección propia

Todas las carreras tienen las mismas partes, en este orden. Así se reconocen como de la misma universidad, y cada una tiene algo que las demás no.

| Parte | Clase | Reglas |
|---|---|---|
| **1. Apertura** | `.dif-apertura`, `.dif-ventana` | El nombre de la carrera, para qué sirve en una frase, **un** botón y el plazo al lado. Ver abajo. |
| **2. Lo esencial** | `.dif-esencial` | Una o dos oraciones, en letra grande: cuánto dura, dónde se cursa, que es gratuita y con qué termina. Reemplaza a la fila de números. |
| **3. La sección propia** | `.dif-franja`, `.dif-franja--noche` | **Una sola.** Muestra algo que solo esa carrera puede mostrar: el valle del Chubut visto desde el espacio, con las materias ubicadas (Ambiental); de la célula a la ballena, en tamaño (Biológicas); el plan como una red (Sistemas). Sus estilos son de la página (`.ext-`, 14.E) y usan los colores de la paleta. |
| **4. El plan** | `.plan-red` o `.dif-escalera` | La red (17.H), con un enlace al plan completo. Si la carrera no tiene correlativas publicadas, la escalera: un escalón por año, con un título y una línea. No van las dos. Si la red ya es la sección propia, no se repite. |
| **5. Qué vas a poder hacer** | `.dif-hacer`, `.dif-hacer--letra` | De tres a cinco cosas concretas, que salen de los alcances del título. Con una foto ancha y una placa encima o, sin una buena foto, solo con letra grande. |
| **6. Cómo se entra** | `.dif-ingreso`, `.dif-etapas` | Las etapas con su fecha (`<time>`), en una lista ordenada. La que está abierta va en naranja. |
| **7. Preguntas** | `.dif-preguntas`, `.dif-contacto` | Acordeón (7.M) con cuatro o cinco dudas reales y, al lado, a dónde ir o llamar. |
| **8. Pie oscuro** | `.pie--oscuro` | El de 6.C. Suma el crédito de las fotos (`.dif-creditos`). |

No van "En números" ni una franja que repita el botón: el botón está en la apertura y en la etapa abierta.

### La apertura

> **Propuesta.** Usa partes del logo, así que la tiene que aprobar quien maneje la marca, un rol que todavía no está definido (14.B). **Hasta entonces no va en páginas reales:** en su lugar va la foto a pantalla completa (`.apertura--pantalla`, 17.E), y el resto de la página sigue igual.

El título va sobre un color liso, y al lado el óvalo del escudo hace de ventana: adentro hay una foto, y la gaviota pasa por delante.

- **Siempre una foto real.** Se probó un dibujo hecho con datos de la carrera (puntos y líneas) y no se entendía.
- **La gaviota mide y se ubica igual en todas las páginas:** el 54% del ancho de la ventana. No se achica ni se corre para una carrera.
- **Se acomoda la foto, no la gaviota.** La gaviota tapa casi toda la mitad izquierda: lo importante va a la derecha.
- **Un solo recorte de 900 × 1125px** (4:5), con `fetchpriority="high"` y un `alt` que diga qué se ve. Si la foto trae muchos colores, se le baja la saturación: el color lo pone la paleta.
- **La gaviota no tapa texto.** Los controles automáticos no lo miran: se revisa con capturas a 900, 1024, 1280 y 1440px, y en celular.

### Títulos

- **El nombre de la carrera:** de 42 a 92px según la pantalla. No se puede acortar, así que uno largo ("Licenciatura en Protección y Saneamiento Ambiental") lleva `.dif-apertura--largo` y llega hasta 70px.
- **Cada renglón se corta a mano,** con un `<span>` por renglón, para no dejar un "en" suelto al final.
- **Interlineado de 1.05.** Si desde el segundo renglón hay una mayúscula con tilde ("Ámbito"), la tilde toca el renglón de arriba: va `style="--dif-interlineado: 1.15"` en la apertura.
- **Los títulos de sección:** de 32 a 56px. Dicen algo de la carrera ("Todo arranca con un problema"), no el nombre de la sección, salvo en "Qué vas a poder hacer", "Cómo se entra" y "Preguntas frecuentes", que se buscan.

### Color

**La banda y el pie son azules en todas: la universidad abre y cierra la página. En el medio manda la paleta de la carrera,** desde la apertura hasta las preguntas. Se elige con `data-paleta` en `<main class="difusion">`:

| Paleta | De dónde sale | Apertura | Franja oscura | Vivo | La usa |
|---|---|---|---|---|---|
| sin `data-paleta` | El azul institucional | `#004992` | `#0f2438` | blanco | Lo que es de toda la Sede: el ingreso, una jornada |
| `meseta` | La roca de Los Altares, el verde del valle | `#862d18` | `#0e2c2e` | `#f0b39a` | Protección y Saneamiento Ambiental |
| `mar` | El agua del golfo, el botón de oro | `#0a524e` | `#07292c` | `#f2d35c` | Ciencias Biológicas |
| `cables` | Gris neutro, con un color por año en el plan | `#26292e` | `#1b1d21` | `#f4d35e` | Sistemas |

- **Es una lista cerrada.** Una carrera nueva usa una de estas. Si ninguna le va, se propone otra (14.B), sacada de algo real de la carrera y con el contraste medido. Nunca un color suelto en la página.
- **Una sola paleta por página,** y el color fuerte, en pocos lugares: la apertura, una franja oscura y la placa. El resto es blanco o el tono más suave.
- **Un color por año, solo en `cables`:** el color dice de qué año viene cada materia. Es información, no decoración, y por eso no aparece en la apertura.
- **Medido:** el texto blanco sobre la apertura da 8,7:1 o más; el texto y el color vivo sobre la franja oscura, 8,2:1 o más, y los colores por año, 8,4:1 o más. En modo oscuro la apertura no cambia y los fondos claros pasan a una mezcla de la franja oscura.

**El naranja, de fondo en un solo bloque:** la etapa del ingreso que está abierta (`.dif-etapas__abierta`), con texto oscuro encima (7,4:1) y la frase "Estás en esta etapa". Sigue queriendo decir "estás acá". Si no hay ninguna etapa abierta, la página no lleva naranja de fondo.

### Movimiento

Se mueve la apertura, **una vez** al cargar y en menos de 1,3 segundos: la foto aparece y la gaviota llega a su lugar. Nada más se mueve solo, tampoco las franjas al bajar (`.aparece` no va). Con `prefers-reduced-motion`, queda todo quieto.

### Datos, fotos y textos

- **Los datos salen de la facultad y no se inventan:** duración, título, alcances, materias. Lo que sea de ejemplo, la página lo dice.
- **Las fotos, propias y con gente de la Sede** siempre que se pueda. Si son de un banco libre, con licencia que lo permita y el crédito en el pie, con enlace a la foto y a la licencia.
- **Las materias se nombran como en el plan.** Lo que se cuenta de cada una tiene que poder señalarse ahí.
- **Alguien de la carrera revisa los textos** antes de publicar.

## G. Páginas de consulta

Las que se abren para buscar un dato: qué materias tiene una carrera, dónde se dicta algo, cuándo es un evento. El ejemplo es la página de [planes de estudio](https://vistas.dztw.unp.edu.ar/planes-estudio/planes.html).

- **Solo la entrada es distinta.** Una franja oscura con la marca de agua (`.franja--oscura.marca-agua`, 17.E), el título en `apertura` como pregunta ("¿Qué se estudia en Trelew?"), una línea y **un buscador grande**, de 56px de alto. Sin foto.
- **El buscador encuentra lo que la gente escribe,** no solo el nombre oficial: también una materia, y sin importar las tildes. Mientras se escribe, dice cuántos resultados hay (`role="status"`).
- **Debajo, todo lo que hay, agrupado y a la vista.** Con el buscador vacío no se ve una pantalla vacía.
- **Un color fijo por facultad** (3.H), en una franja o un cuadradito al lado del nombre. Es lo único de color que se suma: no llevan paleta de difusión.
- **De ahí para adentro, las reglas de trabajo:** tablas, fichas, paneles y títulos de siempre.
- **Dice de dónde sale cada dato y de cuándo es.** Si falta algo, lo dice ("No publicado por la facultad"); no lo deja en blanco.
- **Cada resultado tiene su dirección,** así otra página puede enlazar a ese dato y no a la portada.

## H. Plan en red

El plan de estudios de una carrera en una columna por año. Al tocar una materia se enciende el camino de las que hacen falta antes y una frase lo dice ("Aplicaciones Web se apoya en otras 13 materias"). Es un módulo: `unpsjb-plan-red.css` y `unpsjb-plan-red.js`. Muestra: `muestra-plan-red.html`.

- **Para qué sirve:** ver de un vistazo de dónde viene cada materia. Para comparar horas, códigos o períodos va una tabla (7.D).
- **Dónde va:** en las páginas de difusión, como plan de la carrera. La página de planes de estudio tiene hoy un mapa propio y va a pasar a esta pieza en un cambio aparte.
- **Se escribe como una lista por año** y el script la convierte. Sin JavaScript y en papel, queda la lista.
- **Cada materia lleva su `id` del archivo del plan** (`data-id`), no el código: hay planes con códigos vacíos o repetidos. En `data-pide` van los `id` de las que pide, separados con espacios.
- **"Ver … en detalle" abre esa materia** en la página de planes, no la portada (`data-detalle`, con `{id}`).
- **Arranca con una materia elegida** que tenga un camino para mostrar (`data-elegida`). Si no se dice cuál, la elige el script.
- **De 2 a 5 años, sin cambiar nada.** Lo que no tiene año fijo va debajo (`.plan-red__anio--sin`). Con muchas correlativas, las líneas que no llegan directo a la materia elegida se afinan.
- **No depende del color:** las materias del camino van en negrita y el lector de pantalla dice "va antes".
- **Los colores salen de variables** (`--plan-red-*`). En una página de difusión los pone la paleta. Un color por año es opcional (`--plan-red-anio-1` a `--plan-red-anio-5`).
- **No se completa lo que falta.** Si una materia pide otra que no está en el plan publicado, la frase lo dice. Si la facultad no publicó las correlativas, va la escalera (17.F).
