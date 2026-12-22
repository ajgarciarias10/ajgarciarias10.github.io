'use strict';
/* Contenido de Memorizar. Sale de las respuestas modelo de preguntas-cortas.js (con su
   página de IPO2627.pdf) y de los esquemas de datos-evaluacion.js (página 0).
   conceptos: [término, definición breve, página, otras formas válidas de escribirlo].
   El término identifica el progreso guardado: cambiarlo reinicia esa tarjeta. */
const ACTIVIDADES = {
  1: {
    conceptos: [
      ['Interfaz', 'Punto de contacto, físico y cognitivo, entre la persona y el sistema.', 19],
      ['Interacción', 'Intercambio de información entre la persona y el ordenador.', 19],
      ['Eficacia', 'Grado en que el usuario alcanza sus metas.', 0],
      ['Eficiencia', 'Recursos empleados para alcanzar las metas: tiempo y esfuerzo.', 0],
      ['Satisfacción', 'Confort y actitud positiva del usuario hacia el sistema.', 0],
      ['Accesibilidad', 'Que puedan usarlo personas con cualquier capacidad.', 0],
      ['Ergonomía', 'Disciplina que cuida las condiciones físicas: postura, controles y reflejos.', 30],
      ['Recuperabilidad', 'Poder corregir una acción errónea, por ejemplo con deshacer.', 41]
    ],
    clasificar: [{ titulo: '¿Qué factor de usabilidad se está midiendo?', grupos: ['Eficacia', 'Eficiencia', 'Satisfacción'], items: [
      ['9 de cada 10 personas completan la matrícula', 0], ['La matrícula se completa en 2 minutos', 1],
      ['«Me ha resultado agradable de usar»', 2], ['Hacen falta 12 clics para enviar el formulario', 1],
      ['La mitad no consigue adjuntar el archivo', 0], ['Los usuarios puntúan su comodidad con un 4 sobre 5', 2]] }]
  },
  2: {
    conceptos: [
      ['Memoria icónica', 'Memoria sensorial del canal visual.', 90, ['iconica']],
      ['Memoria ecoica', 'Memoria sensorial del canal auditivo.', 90, ['ecoica']],
      ['Memoria de trabajo', 'Capacidad limitada y pérdida rápida; es la que se usa activamente.', 109, ['memoria a corto plazo', 'mcp']],
      ['Memoria procedimental', 'Guarda cómo se hacen las cosas: las habilidades.', 110, ['procedimental']],
      ['Memoria episódica', 'Guarda experiencias vividas.', 110, ['episodica']],
      ['Memoria semántica', 'Guarda conocimiento general.', 110, ['semantica']],
      ['Conos', 'Células de la retina que permiten percibir el color.', 67],
      ['Bastones', 'Células de la retina para las formas y la visión con poca luz.', 67],
      ['Ley de Fitts', 'El tiempo para alcanzar un objetivo depende de su distancia y su anchura.', 0, ['fitts']],
      ['Ley de Hick-Hyman', 'El tiempo de decisión crece con el número de alternativas.', 0, ['ley de hick', 'hick', 'hick hyman']],
      ['Tiempo distribuido', 'Se aprende mejor repartiendo el estudio que concentrándolo en una sesión.', 112, ['efecto de tiempo distribuido']]
    ],
    clasificar: [
      { titulo: '¿Qué ley explica cada caso?', grupos: ['Ley de Fitts', 'Ley de Hick-Hyman'], items: [
        ['Un botón más grande se pulsa antes', 0], ['Un menú con muchas opciones cuesta más de decidir', 1],
        ['Los bordes de la pantalla se alcanzan muy rápido', 0], ['Agrupar opciones en categorías acelera la elección', 1],
        ['Acercar el botón al puntero ahorra tiempo', 0]] },
      { titulo: '¿Qué memoria a largo plazo interviene?', grupos: ['Procedimental', 'Episódica', 'Semántica'], items: [
        ['Saber montar en bici', 0], ['Recordar tu primer día en la UJA', 1], ['Saber que París es la capital de Francia', 2],
        ['Escribir a máquina sin mirar', 0], ['Acordarte de la última vez que falló la app', 1], ['Saber qué significa «usabilidad»', 2]] }]
  },
  3: {
    conceptos: [
      ['Metáfora', 'Comunica un concepto nuevo de forma familiar mediante una semejanza.', 121],
      ['Metáfora global', 'Marco para las demás metáforas de la interfaz, como el escritorio.', 136, ['global']],
      ['Metáfora verbal', 'Usa palabras de acciones reales, como cortar, pegar o navegar.', 0, ['verbal']],
      ['Metáfora visual', 'Usa una representación gráfica, como la lupa para buscar.', 0, ['visual']],
      ['Propiedades mágicas', 'Lo que añade la versión virtual y el objeto real no tiene.', 137, ['magicas', 'propiedad magica']],
      ['Base cultural', 'Lo que deben compartir diseñador y usuario para que la metáfora no falle.', 130, ['cultura']],
      ['Papelera', 'Metáfora que permite borrar con posibilidad de recuperar.', 158]
    ],
    clasificar: [{ titulo: '¿Qué tipo de metáfora es?', grupos: ['Verbal', 'Visual', 'Global'], items: [
      ['La orden «pegar»', 0], ['Un disquete para guardar', 1], ['El escritorio con carpetas y papelera', 2],
      ['«Navegar» por la web', 0], ['Una lupa para buscar', 1]] }],
    ordenar: [
      { titulo: 'Pasos para elegir las metáforas visuales de una interfaz (p. 152)', pasos: ['Escoger los objetos', 'Representar visualmente los objetos', 'Elegir los verbos de acción', 'Representar visualmente las acciones'] },
      { titulo: 'Proceso de diseño de una metáfora', pasos: ['Identificar el propósito del sistema', 'Generar metáforas candidatas', 'Evaluar ventajas, límites y cultura', 'Mapear las representaciones digitales'] }]
  },
  4: {
    conceptos: [
      ['Tarea', 'Unidad significativa de trabajo de una persona sobre una aplicación.', 175],
      ['HTA', 'Análisis que descompone un objetivo en subtareas y planes.', 183, ['analisis jerarquico de tareas']],
      ['Plan', 'En HTA, orden y condiciones en que se ejecutan las subtareas.', 183],
      ['GOMS', 'Modelo de objetivos, operadores, métodos y reglas de selección.', 184],
      ['Wireframe', 'Esquema de qué hace la pantalla, sin colores ni imágenes.', 194],
      ['Móvil primero', 'Diseñar desde los anchos estrechos y ampliar según crece la pantalla.', 202, ['mobile first']],
      ['Prototipo de alta fidelidad', 'Suele ser estático e incluye colores y tipografía.', 206, ['alta fidelidad']],
      ['Modelo en estrella', 'Ciclo de vida con la evaluación en el centro, conectada a cada fase.', 0, ['estrella']]
    ],
    clasificar: [{ titulo: 'Análisis de tareas: ¿qué clase de plan es?', grupos: ['Secuencia', 'Selección', 'Iteración'], items: [
      ['Hacer 1, luego 2 y luego 3', 0], ['Si paga con tarjeta hacer 1; si no, hacer 2', 1], ['Repetir 1 hasta que no queden productos', 2],
      ['Primero identificarse y después elegir la operación', 0], ['Volver a pedir el PIN mientras sea incorrecto', 2]] }],
    ordenar: [
      { titulo: 'Fases del diseño de interfaces centrado en el usuario (p. 173)', pasos: ['Captura de requisitos de interacción', 'Análisis de tareas', 'Realización de prototipos', 'Evaluación'] },
      { titulo: 'Actividades del diseño centrado en el usuario (ISO 9241-210)', pasos: ['Especificar el contexto de uso', 'Especificar los requisitos', 'Producir soluciones de diseño', 'Evaluar frente a los requisitos'] },
      { titulo: 'Móvil primero: orden de diseño (p. 202)', pasos: ['Móvil', 'Tableta', 'Escritorio'] }]
  },
  5: {
    conceptos: [
      ['Internacionalización', 'Preparar la aplicación para varias lenguas y regiones sin cambiar el código.', 229, ['i18n']],
      ['Localización', 'Adaptar el software a una región o lengua concreta.', 229, ['l10n']],
      ['Recursos localizados', 'Datos, no código: cadenas y gráficos propios de cada región.', 264, ['recursos']],
      ['Unicode', 'Conjunto de caracteres universal, uniforme y no ambiguo.', 259],
      ['Expansión del texto', 'Al traducir, el texto ocupa alrededor de un 30 % más.', 273, ['expansion']],
      ['RTL', 'Escritura de derecha a izquierda: obliga a invertir la interfaz.', 275, ['derecha a izquierda', 'right to left']],
      ['Locale', 'Formato regional de fechas, números y monedas.', 0]
    ],
    clasificar: [{ titulo: '¿Internacionalización o localización?', grupos: ['Internacionalización', 'Localización'], items: [
      ['Sacar los textos del código a ficheros de recursos', 0], ['Traducir los textos al francés', 1], ['Usar Unicode en toda la aplicación', 0],
      ['Cambiar una imagen que no se entiende en Japón', 1], ['Reservar espacio para textos más largos', 0], ['Añadir los formatos de fecha propios de Alemania', 1]] }]
  },
  6: {
    conceptos: [
      ['Ley de proximidad', 'Los objetos cercanos se perciben como un grupo.', 0, ['proximidad']],
      ['Ley de semejanza', 'Lo que comparte forma, color o tamaño parece tener la misma función.', 0, ['semejanza']],
      ['Ley de cierre', 'El cerebro completa las formas incompletas.', 0, ['cierre']],
      ['Ley de continuidad', 'El ojo sigue líneas o patrones continuos.', 0, ['continuidad']],
      ['Región común', 'Lo encerrado en un mismo marco se percibe como un conjunto.', 0, ['ley de region comun']],
      ['Interfaz transparente', 'Casi no se detecta: el usuario se concentra en su tarea.', 288, ['transparente']],
      ['RGB', 'Sistema de color aditivo, de luz, propio de las pantallas.', 296],
      ['Punto focal', 'Centro de atención de una composición; suele verse antes.', 325],
      ['Vibración visual', 'Efecto de contrastar mucho dos colores complementarios; dificulta leer.', 298]
    ],
    clasificar: [{ titulo: '¿Qué ley de la Gestalt se aplica?', grupos: ['Proximidad', 'Semejanza', 'Región común', 'Cierre'], items: [
      ['La etiqueta va pegada a su campo', 0], ['Todos los enlaces tienen el mismo color', 1], ['Los datos de envío van dentro de un recuadro', 2],
      ['Un logotipo con trazos incompletos se reconoce entero', 3], ['Los botones de la misma función tienen igual forma', 1], ['Más espacio entre bloques que dentro de cada bloque', 0]] }]
  },
  7: {
    conceptos: [
      ['Lenguaje de órdenes', 'Flexible y permite macros, pero hay que recordar cada orden.', 358, ['cli', 'linea de comandos', 'linea de ordenes']],
      ['Manipulación directa', 'Objetos siempre visibles y acciones rápidas y reversibles.', 370],
      ['WIMP', 'Ventanas, iconos, menús y punteros.', 370],
      ['Agente', 'El usuario le delega tareas y trabaja en segundo plano.', 374],
      ['Computación ubicua', 'Integrar la computación en objetos cotidianos: ordenador invisible.', 388, ['ubicua']],
      ['Realidad aumentada', 'Lleva información sintética al mundo real.', 395, ['ra']],
      ['Realidad virtual', 'Introduce al usuario en un mundo simulado.', 395, ['rv']],
      ['Interfaz tangible', 'Manipula información digital a través de objetos físicos.', 402, ['tangible', 'interfaces tangibles']],
      ['Mark Weiser', 'Propuso la computación ubicua en Xerox PARC en 1991.', 388, ['weiser']]
    ],
    clasificar: [{ titulo: '¿Qué estilo o paradigma es?', grupos: ['Órdenes', 'Manipulación directa', 'Realidad aumentada', 'Realidad virtual'], items: [
      ['Arrastrar un archivo a la papelera', 1], ['Escribir «rm informe.txt»', 0], ['Ver flechas de ruta sobre la calle real con el móvil', 2],
      ['Recorrer un museo simulado con unas gafas', 3], ['Crear una macro que renombra cien ficheros', 0], ['Girar una foto en pantalla con los dedos', 1]] }],
    ordenar: [{ titulo: 'Evolución de los paradigmas', pasos: ['Mainframe y terminal', 'Ordenador personal WIMP', 'Web', 'Móvil y táctil', 'Computación ubicua'] }]
  },
  8: {
    conceptos: [
      ['Perceptible', 'Principio WCAG: la información llega por algún sentido.', 0],
      ['Operable', 'Principio WCAG: todo se maneja, también con el teclado.', 0],
      ['Comprensible', 'Principio WCAG: textos legibles y navegación predecible.', 0],
      ['Robusto', 'Principio WCAG: compatible con las tecnologías de apoyo.', 0],
      ['Diseño universal', 'Diseñar desde el inicio para el mayor rango de personas.', 418, ['diseno para todos']],
      ['WCAG', 'Pautas de accesibilidad para el contenido web.', 449],
      ['ATAG', 'Pautas de accesibilidad para las herramientas de autoría.', 449],
      ['4,5:1', 'Contraste mínimo AA para el texto normal.', 0, ['4.5:1', '4,5', '4.5']],
      ['3:1', 'Contraste mínimo AA para el texto grande.', 0, ['3']]
    ],
    clasificar: [{ titulo: '¿Qué principio de WCAG se incumple?', grupos: ['Perceptible', 'Operable', 'Comprensible', 'Robusto'], items: [
      ['Una imagen informativa sin texto alternativo', 0], ['El foco del teclado queda atrapado en un menú', 1], ['El menú cambia de orden en cada página', 2],
      ['El HTML mal formado impide usar un lector de pantalla', 3], ['Un vídeo hablado sin subtítulos', 0], ['Un botón que solo responde al ratón', 1]] }]
  },
  9: {
    conceptos: [
      ['Evaluación heurística', 'Expertos comparan la interfaz con principios de usabilidad.', 475, ['heuristica']],
      ['Recorrido cognitivo', 'Se analiza paso a paso cómo aprendería un usuario a hacer la tarea.', 479],
      ['Pensar en voz alta', 'El usuario verbaliza lo que piensa mientras hace las tareas.', 508, ['pensamiento en voz alta', 'think aloud']],
      ['Test retrospectivo', 'Se graba la sesión y se revisa después con el usuario.', 508, ['retrospectivo']],
      ['Observación de campo', 'Se observa a las personas en su entorno real de uso.', 486],
      ['Medidas de rendimiento', 'Datos objetivos: éxito, tiempo y errores.', 504, ['rendimiento']],
      ['Medidas subjetivas', 'Opinión y satisfacción de la persona.', 504, ['subjetivas']],
      ['SUS', 'Cuestionario de 10 ítems que puntúa la usabilidad de 0 a 100.', 0, ['system usability scale']]
    ],
    clasificar: [
      { titulo: '¿A qué grupo de métodos pertenece? (p. 472)', grupos: ['Inspección', 'Indagación', 'Test con usuarios'], items: [
        ['Evaluación heurística', 0], ['Recorrido cognitivo', 0], ['Observación de campo', 1], ['Grupos de discusión', 1], ['Pensar en voz alta', 2], ['Medidas de rendimiento', 2]] },
      { titulo: '¿Medida objetiva o subjetiva?', grupos: ['Objetiva', 'Subjetiva'], items: [
        ['Tiempo por tarea', 0], ['Valoración de 1 a 5', 1], ['Número de errores', 0], ['Tasa de éxito', 0], ['Opinión recogida en un cuestionario', 1]] }],
    ordenar: [{ titulo: 'Escala de severidad de Nielsen, de menos a más grave', pasos: ['No es un problema', 'Cosmético', 'Menor', 'Mayor', 'Catástrofe de usabilidad'] }]
  },
  10: {
    conceptos: [
      ['Estándar de iure', 'Formal: lo emite un organismo oficial de normalización.', 549, ['de iure', 'iure']],
      ['Estándar de facto', 'Surge del uso y de su implantación en el mercado.', 549, ['de facto', 'facto']],
      ['Guía de estilo', 'Reglas que dan aspecto y comportamiento comunes.', 556],
      ['Look and feel', 'Aspecto y comportamiento comunes de una interfaz.', 567],
      ['Diálogo modal', 'Obliga a completarlo antes de continuar.', 578, ['modal']],
      ['Diálogo no modal', 'Permite seguir trabajando sin completarlo.', 578, ['no modal']],
      ['Principio de diseño', 'Regla general y abstracta.', 522, ['principio']],
      ['Directriz', 'Recomendación concreta que se deriva de un principio.', 522, ['guia']],
      ['ISO 9241-11', 'Norma que define la usabilidad.', 0, ['9241-11']],
      ['ISO 9241-210', 'Norma del proceso de diseño centrado en el usuario.', 0, ['9241-210']]
    ],
    clasificar: [{ titulo: '¿Principio general o directriz concreta?', grupos: ['Principio', 'Directriz'], items: [
      ['Reducir la carga cognitiva', 0], ['El botón «Aceptar» va siempre a la derecha', 1], ['Mantener la consistencia', 0], ['Usar el icono de la papelera para borrar', 1]] }],
    ordenar: [{ titulo: 'Modelo «seleccionar y actuar» (p. 580)', pasos: ['Apuntar al objeto', 'Seleccionarlo de forma visible', 'Elegir la acción en el menú', 'Completarla con un diálogo si hace falta'] }]
  }
};

/* vf: [afirmación, es verdadera, explicación, página].
   huecos: [frase con ___, [correcta, distractor, distractor], página]. */
const PREGUNTAS_RAPIDAS = {
  1: { vf: [
    ['La interfaz y la interacción son lo mismo.', false, 'La interfaz es el punto de contacto; la interacción, el intercambio de información a través de ella.', 19],
    ['El contacto con la interfaz es físico y también cognitivo.', true, 'Incluye los dispositivos y cómo se comprende lo que se presenta.', 23],
    ['La IPO solo se ocupa de interfaces gráficas.', false, 'También estudia interfaces de voz, gestuales y tangibles, y los fenómenos humanos.', 0],
    ['Una aplicación usable permite centrarse en la tarea y no en la aplicación.', true, 'La herramienta no debe exigir atención por sí misma.', 37],
    ['Medir cuánto se tarda en completar una tarea es medir la eficacia.', false, 'El tiempo es un recurso: mide la eficiencia. La eficacia es si se alcanza la meta.', 0],
    ['Poder deshacer favorece la recuperabilidad.', true, 'Da control y permite corregir una acción errónea.', 41]],
    huecos: [
    ['La ___ aporta a la IPO el bienestar y las condiciones físicas de la interacción.', ['ergonomía', 'sociología', 'programación'], 30],
    ['La usabilidad se compone de eficacia, eficiencia y ___.', ['satisfacción', 'accesibilidad', 'seguridad'], 0]] },
  2: { vf: [
    ['Los bastones permiten percibir el color.', false, 'El color lo perciben los conos; los bastones, las formas y la visión con poca luz.', 67],
    ['Los modelos mentales son una copia exacta del sistema.', false, 'Suelen ser parciales, inestables y a veces inconsistentes.', 53],
    ['Reconocer una opción cuesta menos que recordarla.', true, 'El reconocimiento cuenta con pistas; por eso ayudan los menús visibles.', 114],
    ['La memoria a largo plazo pierde información más despacio que la de trabajo.', true, 'Tiene gran capacidad y pérdida lenta, aunque su acceso es más lento.', 109],
    ['Estudiar todo en una sola sesión es más efectivo que repartirlo.', false, 'El efecto de tiempo distribuido dice lo contrario.', 112],
    ['La ley de Fitts predice el tiempo para decidir entre varias opciones.', false, 'Eso es la ley de Hick-Hyman; Fitts trata del movimiento hacia un objetivo.', 0],
    ['La memoria declarativa se divide en episódica y semántica.', true, 'Episódica: experiencias. Semántica: conocimiento general.', 110]],
    huecos: [
    ['La memoria ___ guarda cómo hacer las cosas.', ['procedimental', 'semántica', 'icónica'], 110],
    ['La memoria sensorial del canal auditivo se llama ___.', ['ecoica', 'icónica', 'episódica'], 90],
    ['Según la ley de Fitts, un objetivo más ancho se alcanza en ___ tiempo.', ['menos', 'más', 'el mismo'], 0]] },
  3: { vf: [
    ['Una metáfora debe copiar el objeto real por completo.', false, 'Puede tener propiedades mágicas que el objeto real no tiene.', 137],
    ['El escritorio fue la primera metáfora global.', true, 'Reproduce una oficina con sus objetos.', 136],
    ['Una metáfora puede fallar si diseñador y usuario no comparten base cultural.', true, 'También falla si no perciben la asociación de forma similar.', 130],
    ['Un icono de impresora es una metáfora global.', false, 'Es una metáfora visual aislada; la global da el marco a las demás.', 0],
    ['Anidar carpetas es una propiedad mágica del escritorio.', true, 'La versión virtual la añade; una carpeta real no funciona así.', 137],
    ['Las metáforas aprovechan el conocimiento previo del usuario.', true, 'Así el conocimiento del dominio nuevo se desarrolla más rápido.', 124]],
    huecos: [
    ['La metáfora ___ proporciona el marco para las demás metáforas de la interfaz.', ['global', 'verbal', 'visual'], 136],
    ['Las propiedades que el objeto real no tiene se llaman propiedades ___.', ['mágicas', 'globales', 'verbales'], 137]] },
  4: { vf: [
    ['Un wireframe debe mostrar los colores definitivos.', false, 'Solo usa grises, sin imágenes: importa qué hace la pantalla.', 194],
    ['En HTA, un plan indica el orden y las condiciones de las subtareas.', true, 'Las tareas que ya no se descomponen son unitarias.', 183],
    ['«Móvil primero» consiste en reducir el diseño de escritorio.', false, 'Se empieza por los anchos estrechos y se amplía.', 202],
    ['El modelo GOMS incluye reglas de selección.', true, 'Objetivos, operadores, métodos y reglas de selección.', 184],
    ['Al usuario le interesa sobre todo la estructura interna de la aplicación.', false, 'Le interesa cómo usarla; por eso importa tanto la interfaz.', 170],
    ['Un prototipo de alta fidelidad puede tener textos que no son definitivos.', true, 'Detalla lo visual, pero textos e imágenes pueden ser provisionales.', 206]],
    huecos: [
    ['Se usa una rejilla de ___ píxeles porque se divide en muchas columnas.', ['960', '1000', '1024'], 198],
    ['El modelo ___ se compone de objetivos, operadores, métodos y reglas de selección.', ['GOMS', 'HTA', 'WIMP'], 184]] },
  5: { vf: [
    ['Localizar es preparar el código para admitir cualquier idioma.', false, 'Eso es internacionalizar; localizar es adaptar a una región concreta.', 229],
    ['Los textos deben estar fuera del código.', true, 'Se guardan como recursos y se toman dinámicamente.', 229],
    ['Es mejor internacionalizar cuando el programa ya está acabado.', false, 'Hacerlo durante el desarrollo es más estable.', 231],
    ['Los colores y los iconos también pueden necesitar localización.', true, 'Dependen de la cultura, igual que fechas, monedas y medidas.', 232],
    ['Unicode es compatible con ASCII.', true, 'Es universal, uniforme y no ambiguo.', 259],
    ['Cada país necesita un código de aplicación distinto.', false, 'El código es el mismo; cambian los recursos localizados.', 264],
    ['Con un idioma de derecha a izquierda basta con traducir el texto.', false, 'También hay que invertir la disposición y la navegación.', 275]],
    huecos: [
    ['Al traducir, el texto puede crecer alrededor de un ___ %.', ['30', '5', '90'], 273],
    ['Recursos localizados + código de la aplicación = producto ___.', ['localizado', 'internacionalizado', 'compilado'], 264]] },
  6: { vf: [
    ['Las pantallas usan un sistema de color sustractivo.', false, 'Usan uno aditivo, de luz (RGB); el sustractivo es el del papel.', 296],
    ['Dos colores complementarios muy contrastados pueden dificultar la lectura.', true, 'Producen vibración visual.', 298],
    ['Conviene usar tantos colores como funciones haya.', false, 'Mejor pocos: 5±2.', 309],
    ['El color no debe ser la única forma de transmitir información.', true, 'Hay que acompañarlo de texto o símbolos.', 309],
    ['Los colores muy saturados en grandes cantidades cansan la vista.', true, 'Obligan al ojo a reenfocar constantemente.', 315],
    ['Una interfaz transparente es la que tiene paneles translúcidos.', false, 'Es la que casi no se detecta y deja concentrarse en la tarea.', 288]],
    huecos: [
    ['El ___ es el centro de atención de una composición.', ['punto focal', 'espacio en blanco', 'interlineado'], 325],
    ['Percibir como un grupo los objetos cercanos es la ley de ___.', ['proximidad', 'cierre', 'continuidad'], 0]] },
  7: { vf: [
    ['La realidad aumentada sustituye el mundo real por uno simulado.', false, 'Eso es la realidad virtual; la aumentada añade información al mundo real.', 395],
    ['El lenguaje de órdenes permite crear macros.', true, 'También aplicar una orden a muchos objetos a la vez.', 358],
    ['En la manipulación directa las acciones son reversibles.', true, 'Y rápidas, incrementales y con efecto visible inmediato.', 370],
    ['Con un agente, el usuario ordena cada acción.', false, 'Le delega tareas y el agente actúa por iniciativa propia.', 374],
    ['La computación ubicua busca que el ordenador pase a segundo plano.', true, 'Weiser hablaba del ordenador invisible.', 388],
    ['El lenguaje de órdenes indica visualmente qué orden hace falta.', false, 'Hay que recordarla; es una de sus desventajas.', 358]],
    huecos: [
    ['La computación ubicua fue propuesta por ___.', ['Mark Weiser', 'Ben Shneiderman', 'Jakob Nielsen'], 388],
    ['WIMP significa ventanas, iconos, menús y ___.', ['punteros', 'páginas', 'programas'], 370]] },
  8: { vf: [
    ['ATAG son las pautas para el contenido web.', false, 'Esas son las WCAG; ATAG es para las herramientas de autoría.', 449],
    ['Una herramienta automática basta para evaluar la accesibilidad.', false, 'Detecta solo parte de los problemas: hace falta revisión manual.', 455],
    ['El diseño universal prevé capacidades diversas desde el inicio.', true, 'Sin necesidad de adaptaciones posteriores.', 418],
    ['La tolerancia al error es un principio del diseño universal.', true, 'Es uno de los siete principios.', 419],
    ['En el nivel AA, el texto normal necesita un contraste de 3:1.', false, 'Necesita 4,5:1; 3:1 es para el texto grande.', 0],
    ['Un elemento que atrapa el foco bloquea a quien no usa ratón.', true, 'No puede seguir navegando con el teclado.', 437]],
    huecos: [
    ['Los cuatro principios de WCAG son perceptible, operable, comprensible y ___.', ['robusto', 'rápido', 'reversible'], 0],
    ['El diseño universal tiene ___ principios.', ['siete', 'cuatro', 'diez'], 419]] },
  9: { vf: [
    ['La evaluación heurística la realizan usuarios finales.', false, 'La hacen personas expertas que comparan la interfaz con heurísticas.', 475],
    ['El recorrido cognitivo se centra en cómo se aprende a hacer la tarea.', true, 'En cada paso se pregunta si el usuario sabrá qué hacer.', 479],
    ['La usabilidad se evalúa solo al final del proyecto.', false, 'Durante todo el ciclo de vida, desde el comienzo.', 515],
    ['El número de errores es una medida de rendimiento.', true, 'Es objetiva, como el tiempo o el éxito en la tarea.', 504],
    ['La observación de campo se hace en un laboratorio.', false, 'Se hace en el entorno real de uso.', 486],
    ['En el test retrospectivo se revisa la grabación con el usuario.', true, 'Así se obtienen más comentarios.', 508]],
    huecos: [
    ['Los cuestionarios y los grupos de discusión son métodos de ___.', ['indagación', 'inspección', 'rendimiento'], 472],
    ['Una pregunta que se puntúa en una escala es de tipo ___.', ['escalar', 'abierto', 'ordenado'], 493]] },
  10: { vf: [
    ['Un estándar de facto lo aprueba un organismo oficial.', false, 'Ese es el de iure; el de facto surge del uso.', 549],
    ['Una guía de estilo corporativa pertenece a una empresa.', true, 'Las comerciales las producen fabricantes de software y hardware.', 556],
    ['Un diálogo no modal impide seguir trabajando.', false, 'Eso lo hace el modal, que hay que completar antes de continuar.', 578],
    ['Un principio es más general que una directriz.', true, 'La directriz concreta cómo aplicarlo.', 522],
    ['En «seleccionar y actuar» primero se elige la acción.', false, 'Primero se selecciona el objeto y después la acción.', 580],
    ['La consistencia ayuda a transferir lo aprendido a otra aplicación.', true, 'También facilita el aprendizaje y reduce errores.', 587]],
    huecos: [
    ['En «look and feel», «feel» se refiere al ___.', ['comportamiento', 'aspecto', 'contenido'], 567],
    ['La norma ISO 9241-___ define la usabilidad.', ['11', '210', '25010'], 0]] }
};
