'use strict';
/* Contenido de Memorizar. Todo está comprobado contra IPO2627.pdf y lleva su página:
   lo que no aparece en el temario (Fitts, Hick, Gestalt, SUS…) no entra aquí.
   conceptos: [término, definición breve, página, otras formas válidas de escribirlo].
   El término identifica el progreso guardado: cambiarlo reinicia esa tarjeta. */
const ACTIVIDADES = {
  1: {
    conceptos: [
      ['Interfaz', 'Partes del sistema con las que el usuario entra en contacto física y cognitivamente.', 26],
      ['Interacción', 'Intercambio de información entre la persona y el ordenador.', 19],
      ['Efectividad', 'Precisión y plenitud con que los usuarios alcanzan los objetivos.', 465, ['eficacia']],
      ['Eficiencia', 'Precisión, plenitud y rapidez usando el mínimo de recursos.', 465],
      ['Satisfacción', 'Comodidad y actitud positiva en el uso del producto. Es subjetiva.', 465],
      ['Ergonomía', 'Disciplina que cuida el entorno físico: postura, colocación de los controles, reflejos y salud.', 30],
      ['Recuperabilidad', 'Poder corregir una acción errónea, una vez reconocida.', 44],
      ['Migración de tareas', 'Transferir el control de una tarea entre el usuario y el sistema, como en el corrector ortográfico.', 40],
      ['Capacidad de sustitución', 'Poder cambiar un valor por otro equivalente, como el margen de una carta.', 40, ['sustitucion']],
      ['Adaptabilidad', 'La interfaz se adecua automáticamente al usuario.', 40],
      ['Sintetizable', 'El usuario puede captar el cambio que produce una operación.', 39],
      ['Robustez', 'Lograr los objetivos sea cual sea la experiencia del usuario o las condiciones.', 43],
      ['Consistencia', 'Los mecanismos se usan siempre de la misma manera.', 42]
    ],
    clasificar: [{ titulo: '¿Qué factor de usabilidad se está midiendo?', grupos: ['Efectividad', 'Eficiencia', 'Satisfacción'], items: [
      ['9 de cada 10 personas completan la matrícula', 0], ['La matrícula se completa en 2 minutos', 1],
      ['«Me ha resultado agradable de usar»', 2], ['Hacen falta 12 clics para enviar el formulario', 1],
      ['La mitad no consigue adjuntar el archivo', 0], ['Los usuarios puntúan su comodidad con un 4 sobre 5', 2]] }]
  },
  2: {
    conceptos: [
      ['Memoria icónica', 'Memoria sensorial del canal visual.', 91, ['iconica']],
      ['Memoria ecoica', 'Memoria sensorial del canal auditivo.', 91, ['ecoica']],
      ['Memoria de trabajo', 'Símbolos activos a los que prestamos atención; se accede rápido y se pierden pronto.', 96, ['memoria a corto plazo', 'mcp']],
      ['Memoria procedimental', 'Guarda reglas y estrategias para hacer tareas, en la forma condición-acción.', 110, ['procedimental']],
      ['Memoria episódica', 'Guarda los eventos y experiencias de nuestra vida.', 110, ['episodica']],
      ['Memoria semántica', 'Guarda hechos y conceptos que obtenemos de las experiencias.', 110, ['semantica']],
      ['Conos', 'Células de la retina que permiten percibir el color.', 67],
      ['Bastones', 'Células de la retina para las formas y la visión con poca luz.', 67],
      ['Affordance', 'Función de un objeto que se percibe directamente a partir de su imagen.', 79, ['affordances', 'capacidad']],
      ['7±2', 'Unidades de información que caben en la memoria de trabajo.', 100, ['7 2', '7', '7 +/- 2', '7+-2']],
      ['Primacía y recencia', 'Se recuerdan mejor las primeras y las últimas palabras de una lista.', 103, ['primacia recencia']],
      ['Modelo mental', 'El modelo que las personas tienen de sí mismas, de los otros, del entorno y de las cosas con las que interaccionan.', 53],
      ['Tiempo distribuido', 'Se aprende mejor repartiendo el estudio que concentrándolo en una sesión.', 112, ['efecto de tiempo distribuido']]
    ],
    clasificar: [
      { titulo: '¿Qué rasgo del modelo mental se ve?', grupos: ['Parcial', 'Inestable', 'Inconsistente'], items: [
        ['Sabe encender el ventilador, pero no cómo funciona', 0], ['Tras actualizarse la app de mapas cambia su idea de cómo va', 1],
        ['Cree dos cosas incompatibles sobre dónde están sus archivos', 2], ['Usa el móvil sin saber qué hace por dentro', 0]] },
      { titulo: '¿Qué memoria a largo plazo interviene?', grupos: ['Procedimental', 'Episódica', 'Semántica'], items: [
        ['Saber montar en bici', 0], ['Recordar tu primer día en la UJA', 1], ['Saber que París es la capital de Francia', 2],
        ['Escribir a máquina sin mirar', 0], ['Acordarte de la última vez que falló la app', 1], ['Saber qué significa «usabilidad»', 2]] }]
  },
  3: {
    conceptos: [
      ['Metáfora', 'Comunica un concepto nuevo de forma familiar mediante una semejanza.', 121],
      ['Metáfora global', 'Marco para las demás metáforas de la interfaz, como el escritorio.', 131, ['global']],
      ['Metáfora verbal', 'Usa palabras de acciones reales, como ahorrar tiempo o navegar por la web.', 121, ['verbal']],
      ['Metáfora visual', 'Usa una representación gráfica, reconocible, como la lupa para buscar.', 126, ['visual']],
      ['Propiedades mágicas', 'Lo que añade la versión virtual y el objeto real no tiene.', 137, ['magicas', 'propiedad magica']],
      ['Base cultural', 'Lo que deben compartir diseñador y usuario para que la metáfora no falle.', 130, ['cultura']],
      ['Papelera', 'Metáfora que permite borrar con posibilidad de recuperar.', 158]
    ],
    clasificar: [{ titulo: '¿De objeto, de actividad o de lugar? (p. 150)', grupos: ['Objeto', 'Actividad', 'Lugar'], items: [
      ['Agenda', 0], ['Visita', 1], ['Museo', 2], ['Viaje', 1], ['Álbum', 0], ['Plaza', 2]] }, { titulo: '¿Qué tipo de metáfora es?', grupos: ['Verbal', 'Visual', 'Global'], items: [
      ['«Ahorrar» tiempo', 0], ['Un disquete para guardar', 1], ['El escritorio con carpetas y papelera', 2],
      ['«Navegar» por la web', 0], ['Una lupa para buscar', 1]] }],
    ordenar: [
      { titulo: 'Pasos para elegir las metáforas visuales de una interfaz (p. 152)', pasos: ['Escoger los objetos', 'Representar visualmente los objetos', 'Elegir los verbos de acción', 'Representar visualmente las acciones'] },
      { titulo: 'Fases del diseño de metáforas (p. 141)', pasos: ['Definición funcional', 'Identificación de problemas del usuario', 'Generación de la metáfora', 'Evaluación de la metáfora'] }]
  },
  4: {
    conceptos: [
      ['Tarea', 'Unidad significativa de trabajo de una persona sobre una aplicación.', 175],
      ['HTA', 'Árbol que descompone una tarea en subtareas, con planes.', 182, ['analisis jerarquico de tareas']],
      ['Plan', 'En un análisis jerárquico, orden y condiciones en que se hacen las subtareas.', 182],
      ['GOMS', 'Modelo de objetivos, operadores, métodos y reglas de selección.', 184],
      ['Wireframe', 'Esquema de qué hace la pantalla, sin colores ni imágenes.', 194],
      ['Móvil primero', 'Diseñar desde los anchos estrechos y ampliar según crece la pantalla.', 202, ['mobile first']],
      ['Mockup', 'Representa la apariencia del producto, con colores y tipografía; suele ser estático.', 206, ['maqueta']],
      ['Sketch', 'Primer boceto rápido sobre papel, con las ideas generales.', 191, ['boceto']],
      ['Prototipo', 'Es navegable y permite probar la interacción.', 216],
      ['Operadores', 'En GOMS, las acciones básicas para utilizar el sistema.', 185],
      ['Métodos', 'En GOMS, las alternativas para conseguir un mismo objetivo.', 185],
      ['Reglas de selección', 'En GOMS, la elección entre las alternativas para alcanzar un objetivo.', 185, ['regla de seleccion']]
    ],
    clasificar: [{ titulo: 'Análisis de tareas: ¿qué estructura es? (p. 182)', grupos: ['Secuencia', 'Selección', 'Iteración'], items: [
      ['Hacer 1, luego 2 y luego 3', 0], ['Si paga con tarjeta hacer 1; si no, hacer 2', 1], ['Repetir 1 hasta que no queden productos', 2],
      ['Primero identificarse y después elegir la operación', 0], ['Volver a pedir el PIN mientras sea incorrecto', 2]] }],
    ordenar: [
      { titulo: 'De la idea al prototipo, de menos a más detalle (p. 190)', pasos: ['Sketch', 'Wireframe', 'Mockup', 'Prototipo'] },
      { titulo: 'Aspectos del desarrollo de sistemas interactivos (p. 173)', pasos: ['Captura de requisitos de interacción', 'Análisis de tareas', 'Realización de prototipos', 'Evaluación'] },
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
      ['Locale', 'Clase de Java que identifica una región.', 282]
    ],
    clasificar: [{ titulo: '¿Internacionalización o localización?', grupos: ['Internacionalización', 'Localización'], items: [
      ['Sacar los textos del código a ficheros de recursos', 0], ['Traducir los textos al francés', 1], ['Usar Unicode en toda la aplicación', 0],
      ['Cambiar una imagen que no se entiende en Japón', 1], ['Reservar espacio para textos más largos', 0], ['Añadir los formatos de fecha propios de Alemania', 1]] }]
  },
  6: {
    conceptos: [
      ['Saturación', 'Cantidad de color; si es poca, tiende al blanco y negro.', 296, ['intensidad']],
      ['Tonalidad', 'Característica del color que corresponde a la longitud de onda.', 296, ['matiz']],
      ['Luminosidad', 'Cantidad de luz que refleja un color.', 296, ['claridad']],
      ['Icono similar', 'Presenta el concepto con una imagen análoga.', 329, ['similar']],
      ['Icono ejemplar', 'Sirve como ejemplo, como el cuchillo y el tenedor de un restaurante.', 329, ['ejemplar']],
      ['Icono simbólico', 'Da una referencia a un mayor nivel de abstracción.', 329, ['simbolico']],
      ['Icono arbitrario', 'No guarda relación con lo que representa: hay que aprenderlo.', 329, ['arbitrario']],
      ['Modelo CIE', 'Permite traducir colores de HSV a RGB.', 307, ['cie']],
      ['Interfaz transparente', 'Casi no se detecta: el usuario se concentra en su tarea.', 288, ['transparente']],
      ['RGB', 'Sistema de color aditivo, de luz, propio de las pantallas.', 296],
      ['Punto focal', 'Centro de atención de una composición; suele verse antes.', 325],
      ['Vibración visual', 'Efecto de contrastar mucho dos colores complementarios; dificulta leer.', 298]
    ],
    clasificar: [{ titulo: '¿Qué pauta de uso del color se incumple?', grupos: ['Simplicidad', 'Consistencia', 'Claridad'], items: [
      ['Hay doce colores en la misma pantalla', 0], ['El gris significa «bloqueado» aquí y «obligatorio» en la siguiente', 1],
      ['El mensaje de error sale en verde', 2], ['El rojo indica error, favorito y oferta a la vez', 0],
      ['Se usan varios azules para conceptos distintos', 1], ['Los datos relacionados no comparten color', 2]] },
    { titulo: '¿De qué color sería el mensaje? (p. 313)', grupos: ['Rojo', 'Amarillo', 'Verde'], items: [
      ['La tarjeta ha sido rechazada', 0], ['Te queda poco espacio en el disco', 1], ['Copia completada al 80 %', 2], ['No se pudo guardar', 0], ['Tu sesión caducará pronto', 1]] }]
  },
  7: {
    conceptos: [
      ['Lenguaje de órdenes', 'Flexible y permite macros, pero hay que recordar cada orden.', 358, ['cli', 'linea de comandos', 'linea de ordenes']],
      ['Manipulación directa', 'Objetos siempre visibles y acciones rápidas y reversibles.', 370],
      ['WIMP', 'Ventanas, iconos, menús y punteros.', 370],
      ['Agente', 'Programa al que se delegan tareas y que actúa por iniciativa propia en segundo plano.', 374],
      ['Computación ubicua', 'Integrar la computación en objetos cotidianos: ordenador invisible.', 388, ['ubicua']],
      ['Realidad aumentada', 'Lleva información sintética al mundo real.', 395, ['ra']],
      ['Realidad virtual', 'Introduce al usuario en un mundo simulado.', 395, ['rv']],
      ['Acoplamiento de bits y átomos', 'Unir los objetos que se pueden coger con su información digital.', 402, ['bits y atomos']],
      ['Asistente', 'Ayuda a usar la aplicación, pero lo activa el usuario.', 379],
      ['Aplicación programable', 'Ofrece una API para que un agente externo llame a sus órdenes.', 377, ['programable']],
      ['Aplicación examinable', 'Se pueden revisar sus estructuras de datos para inferir qué hace el usuario.', 377, ['examinable']],
      ['Mark Weiser', 'Propuso la computación ubicua en Xerox PARC en 1991.', 388, ['weiser']]
    ],
    clasificar: [{ titulo: '¿Qué estilo o paradigma es?', grupos: ['Órdenes', 'Manipulación directa', 'Realidad aumentada', 'Realidad virtual'], items: [
      ['Arrastrar un archivo a la papelera', 1], ['Escribir «rm informe.txt»', 0], ['Ver flechas de ruta sobre la calle real con el móvil', 2],
      ['Recorrer un museo simulado con unas gafas', 3], ['Crear una macro que renombra cien ficheros', 0], ['Girar una foto en pantalla con los dedos', 1]] }],
    ordenar: [{ titulo: 'Evolución de la interacción (p. 353)', pasos: ['Texto: teclado y pantalla', 'Menús y navegación', 'Manipulación directa', 'Nuevos paradigmas'] }]
  },
  8: {
    conceptos: [
      ['Diseño universal', 'Diseñar desde el inicio para el mayor rango de personas.', 418, ['diseno para todos']],
      ['WCAG', 'Pautas de accesibilidad para el contenido web.', 450],
      ['ATAG', 'Pautas de accesibilidad para las herramientas de autor.', 450],
      ['UAAG', 'Pautas de accesibilidad para navegadores y otros agentes de usuario.', 450],
      ['Uso equitativo', 'Usable y de precio razonable para personas con distintas habilidades.', 419],
      ['Tolerancia para el error', 'Minimiza los incidentes por azar y sus consecuencias.', 420, ['tolerancia al error']],
      ['Herramientas de evaluación', 'Analizan páginas y generan un informe de accesibilidad.', 453, ['evaluacion']],
      ['Herramientas de reparación', 'Ayudan al diseñador a mejorar la accesibilidad.', 453, ['reparacion']],
      ['Filtros y transformadores', 'Modifican las páginas para hacerlas más accesibles al usuario.', 453, ['filtros']],
    ],
    clasificar: [{ titulo: '¿Qué principio del diseño universal se aplica?', grupos: ['Uso flexible', 'Uso simple e intuitivo', 'Información perceptible', 'Esfuerzo físico mínimo'], items: [
      ['Se maneja con la mano derecha o con la izquierda', 0], ['La alarma avisa con luz y con sonido', 2], ['El cajero explica cada paso con palabras sencillas', 1],
      ['La puerta se abre sin empujar', 3], ['Se entiende sin haberlo usado nunca', 1], ['Los avisos se leen también a pleno sol', 2]] },
    { titulo: '¿Qué guía de la WAI corresponde?', grupos: ['WCAG', 'ATAG', 'UAAG'], items: [
      ['Una página de noticias', 0], ['Un editor para crear páginas web', 1], ['Un navegador', 2], ['Un reproductor multimedia', 2]] }]
  },
  9: {
    conceptos: [
      ['Evaluación heurística', 'Expertos comparan la interfaz con principios de usabilidad.', 475, ['heuristica']],
      ['Recorrido cognitivo', 'Se analiza paso a paso cómo aprendería un usuario a hacer la tarea.', 479],
      ['Pensar en voz alta', 'El usuario verbaliza lo que piensa mientras hace las tareas.', 508, ['pensamiento en voz alta', 'think aloud']],
      ['Test retrospectivo', 'Se graba la sesión y se revisa después con el usuario.', 509, ['retrospectivo']],
      ['Observación de campo', 'Se observa a las personas en su entorno real de uso.', 486],
      ['Medidas de rendimiento', 'Acciones y comportamientos que se pueden ver y contar, como el tiempo.', 503, ['rendimiento']],
      ['Medidas subjetivas', 'Percepciones, opiniones y juicios de las personas.', 503, ['subjetivas']],
      ['Inspección de estándares', 'Un experto comprueba que la interfaz cumple un estándar.', 482],
      ['Método del conductor', 'El evaluador guía a un usuario inexperto mientras usa el sistema.', 509, ['conductor']],
      ['Interacción constructiva', 'Pensar en voz alta con dos usuarios a la vez.', 508],
      ['Logging', 'El sistema recoge automáticamente estadísticas de uso.', 499, ['grabacion del uso']],
      ['Artefactos', 'En la observación de campo, los objetos físicos en uso en el sitio.', 488, ['artefacto']],
      ['Afloramientos', 'En la observación de campo, los rasgos físicos que caracterizan el sitio.', 488, ['afloramiento']]
    ],
    clasificar: [
      { titulo: '¿A qué grupo de métodos pertenece? (p. 510)', grupos: ['Inspección', 'Indagación', 'Test con usuarios'], items: [
        ['Evaluación heurística', 0], ['Recorrido cognitivo', 0], ['Observación de campo', 1], ['Grupos de discusión', 1], ['Pensar en voz alta', 2], ['Medida de prestaciones', 2]] },
      { titulo: '¿Coste bajo, medio o alto? (p. 514)', grupos: ['Bajo', 'Medio', 'Alto'], items: [
        ['Evaluación heurística', 0], ['Recorrido cognitivo', 1], ['Cuestionarios', 1], ['Pensar en voz alta', 2], ['Grupos de discusión dirigidos', 2], ['Entrevistas', 1]] },
      { titulo: '¿Medida de rendimiento o subjetiva? (p. 503)', grupos: ['Rendimiento', 'Subjetiva'], items: [
        ['Tiempo por tarea', 0], ['Valoración de 1 a 5', 1], ['Número de llamadas a la ayuda', 0], ['«Estoy totalmente perdido»', 1], ['Opinión recogida en un cuestionario', 1]] }]
  },
  10: {
    conceptos: [
      ['Estándar de iure', 'Lo genera un comité con estatus legal, como ISO.', 549, ['de iure', 'iure']],
      ['Estándar de facto', 'Nace de un producto de gran éxito y se acepta por su uso generalizado.', 551, ['de facto', 'facto']],
      ['Guía de estilo', 'Principios y directrices que siguen los desarrolladores para que sus sistemas sean consistentes.', 555],
      ['Look and feel', 'Nombre que la industria da a las guías de estilo.', 556],
      ['Diálogo modal', 'Obliga a completarlo antes de continuar.', 578, ['modal']],
      ['Diálogo no modal', 'Permite seguir trabajando sin completarlo.', 578, ['no modal']],
      ['Principio de diseño', 'Idea de alto nivel, muy general, que no dice cómo conseguirla.', 522, ['principio']],
      ['Directriz', 'Recomendación concreta que se deriva de un principio.', 542, ['guia']],
      ['CUA', 'Guía de estilo de IBM y Microsoft, de 1987.', 562, ['common user access']],
      ['ISO 13407', 'Norma de procesos de diseño centrados en la persona.', 552, ['13407']],
      ['ISO 9241', 'Norma de requisitos ergonómicos para trabajar con pantallas.', 552, ['9241']],
      ['Consistencia externa', 'Coherencia con el sistema operativo y otras aplicaciones.', 528, ['externa']]
    ],
    clasificar: [{ titulo: 'CUA: ¿a qué nivel del modelo gráfico pertenece? (p. 574)', grupos: ['Presentación', 'Acciones', 'Interacción'], items: [
      ['Objetos que el usuario puede manipular', 0], ['Menús en cascada de dos niveles', 1], ['Caja de diálogo modal', 1], ['Énfasis de opción no disponible', 2], ['Seleccionar un objeto con el ratón', 2], ['El aspecto visual de la interfaz', 0]] },
    { titulo: '¿De iure o de facto?', grupos: ['De iure', 'De facto'], items: [
      ['ISO 9241', 0], ['CUA', 1], ['ANSI C', 0], ['Sistema X-Windows', 1]] },
    { titulo: '¿Principio general o directriz concreta?', grupos: ['Principio', 'Directriz'], items: [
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
    ['Una aplicación usable permite centrarse en la tarea y no en la aplicación.', true, 'La herramienta no debe exigir atención por sí misma.', 37],
    ['Medir cuánto se tarda en completar una tarea es medir la efectividad.', false, 'El tiempo es un recurso: mide la eficiencia. La efectividad es si se alcanza el objetivo.', 465],
    ['Poder deshacer favorece la recuperabilidad.', true, 'Da control y permite corregir una acción errónea.', 41],
    ['Añadir funciones nuevas es preferible a cambiar las ya conocidas.', true, 'Es uno de los consejos para diseñar sistemas consistentes.', 42]],
    huecos: [
    ['La ___ aporta a la IPO el bienestar y las condiciones físicas de la interacción.', ['ergonomía', 'sociología', 'programación'], 30],
    ['La usabilidad se compone de efectividad, eficiencia y ___.', ['satisfacción', 'accesibilidad', 'seguridad'], 34]] },
  2: { vf: [
    ['Los bastones permiten percibir el color.', false, 'El color lo perciben los conos; los bastones, las formas y la visión con poca luz.', 67],
    ['Los modelos mentales son una copia exacta del sistema.', false, 'Suelen ser parciales, inestables y a veces inconsistentes.', 53],
    ['Reconocer una opción cuesta menos que recordarla.', true, 'El reconocimiento cuenta con pistas; por eso ayudan los menús visibles.', 114],
    ['La memoria a largo plazo pierde información más despacio que la de trabajo.', true, 'Tiene gran capacidad y pérdida lenta, aunque su acceso es más lento.', 109],
    ['Estudiar todo en una sola sesión es más efectivo que repartirlo.', false, 'El efecto de tiempo distribuido dice lo contrario.', 112],
    ['Refrescar la información ayuda a pasarla a la memoria a largo plazo.', true, 'Ese proceso de refresco es la memorización.', 111],
    ['Un icono debe aparecer en la misma posición en todas las pantallas.', true, 'También debe parecerse al objeto real y evitar varias interpretaciones.', 78],
    ['Según Norman, el modelo mental abarca a los demás, al entorno y a las cosas con las que se interacciona.', true, 'Y también a uno mismo.', 53],
    ['La memoria declarativa se divide en episódica y semántica.', true, 'Episódica: experiencias. Semántica: conocimiento general.', 110]],
    huecos: [
    ['La memoria ___ guarda cómo hacer las cosas.', ['procedimental', 'semántica', 'icónica'], 110],
    ['La memoria de trabajo retiene ___ unidades de información.', ['7±2', '5±2', '9±2'], 100],
    ['La memoria sensorial del canal auditivo se llama ___.', ['ecoica', 'icónica', 'episódica'], 91]] },
  3: { vf: [
    ['Una metáfora debe copiar el objeto real por completo.', false, 'Puede tener propiedades mágicas que el objeto real no tiene.', 137],
    ['El escritorio fue la primera metáfora global.', true, 'Reproduce una oficina con sus objetos.', 136],
    ['Una metáfora puede fallar si diseñador y usuario no comparten base cultural.', true, 'También falla si no perciben la asociación de forma similar.', 130],
    ['Un icono de impresora es una metáfora global.', false, 'Es una metáfora visual aislada; la global da el marco a las demás.', 131],
    ['Meter una carpeta dentro de otra es una propiedad mágica del escritorio.', false, 'También se hace con carpetas reales. Mágico es tener el mismo documento en dos carpetas a la vez.', 137],
    ['En una metáfora, lo que se sabe de un dominio familiar se traspasa a otro no familiar.', true, 'Por eso el teclado se entiende a partir de la máquina de escribir.', 123],
    ['Las metáforas aprovechan el conocimiento previo del usuario.', true, 'Así el conocimiento del dominio nuevo se desarrolla más rápido.', 124]],
    huecos: [
    ['La metáfora ___ proporciona el marco para las demás metáforas de la interfaz.', ['global', 'verbal', 'visual'], 131],
    ['Las propiedades que el objeto real no tiene se llaman propiedades ___.', ['mágicas', 'globales', 'verbales'], 137]] },
  4: { vf: [
    ['Un wireframe debe mostrar los colores definitivos.', false, 'Solo usa grises, sin imágenes: importa qué hace la pantalla.', 194],
    ['En HTA, un plan indica el orden y las condiciones de las subtareas.', true, 'Las tareas que ya no se descomponen son unitarias.', 183],
    ['«Móvil primero» consiste en reducir el diseño de escritorio.', false, 'Se empieza por los anchos estrechos y se amplía.', 202],
    ['El modelo GOMS incluye reglas de selección.', true, 'Objetivos, operadores, métodos y reglas de selección.', 184],
    ['Al usuario le interesa sobre todo la estructura interna de la aplicación.', false, 'Le interesa cómo usarla; por eso importa tanto la interfaz.', 170],
    ['Un mockup puede tener textos que no son definitivos.', true, 'Detalla lo visual, pero textos e imágenes pueden ser provisionales.', 206],
    ['En un análisis jerárquico, el asterisco indica que la tarea se repite.', true, 'Es la iteración; el círculo indica selección.', 182],
    ['El círculo en la esquina de una caja indica una tarea que ya no se descompone.', false, 'Indica selección. La tarea unitaria lleva una raya debajo.', 182],
    ['El análisis de tareas estudia lo que hacen las personas, sobre qué actúan y qué necesitan saber.', true, 'Es la definición del tema.', 176],
    ['Las anotaciones al margen de un sketch pueden servir para otras interfaces.', true, 'Por eso se recomienda documentar así el boceto.', 193],
    ['En GOMS, los métodos son las acciones básicas.', false, 'Esas son los operadores; los métodos son alternativas para un objetivo.', 185]],
    huecos: [
    ['Se usa una rejilla de ___ píxeles porque se divide en muchas columnas.', ['960', '1000', '1024'], 198],
    ['El modelo ___ se compone de objetivos, operadores, métodos y reglas de selección.', ['GOMS', 'HTA', 'WIMP'], 184]] },
  5: { vf: [
    ['Localizar es preparar el código para admitir cualquier idioma.', false, 'Eso es internacionalizar; localizar es adaptar a una región concreta.', 229],
    ['Los textos deben estar fuera del código.', true, 'Se guardan como recursos y se toman dinámicamente.', 229],
    ['Es mejor internacionalizar cuando el programa ya está acabado.', false, 'Hacerlo durante el desarrollo es más estable.', 231],
    ['Los colores y los iconos también pueden necesitar localización.', true, 'Dependen de la cultura, igual que fechas, monedas y medidas.', 232],
    ['Unicode es compatible con ASCII.', true, 'Es universal, uniforme y no ambiguo.', 258],
    ['Los iconos se entienden igual en todos los países.', false, 'Muchos dependen de la lengua y la cultura, como el buzón de correo.', 237],
    ['El blanco se asocia con el luto en la cultura oriental.', true, 'En la occidental el luto es negro.', 238],
    ['Los recursos localizados contienen datos pero no código.', true, 'Cadenas, gráficos de la interfaz y elementos propios de la localización.', 265],
    ['Cada país necesita un código de aplicación distinto.', false, 'El código es el mismo; cambian los recursos localizados.', 264],
    ['Con un idioma de derecha a izquierda basta con traducir el texto.', false, 'También hay que invertir la disposición y la navegación.', 275]],
    huecos: [
    ['Al traducir, el texto puede crecer alrededor de un ___ %.', ['30', '5', '90'], 273],
    ['La versión inglesa solo debe ocupar el ___ % de la barra de estado.', ['50', '30', '80'], 276],
    ['Recursos localizados + código de la aplicación = producto ___.', ['localizado', 'internacionalizado', 'compilado'], 264]] },
  6: { vf: [
    ['Las pantallas usan un sistema de color sustractivo.', false, 'Usan uno aditivo, de luz (RGB); el sustractivo es el del papel.', 296],
    ['Dos colores complementarios muy contrastados pueden dificultar la lectura.', true, 'Producen vibración visual.', 298],
    ['Conviene usar tantos colores como funciones haya.', false, 'Mejor pocos: 5±2.', 309],
    ['El color no debe ser la única forma de transmitir información.', true, 'Murch pide evitarlo por las personas daltónicas.', 319],
    ['Los colores muy saturados en grandes cantidades cansan la vista.', true, 'Obligan al ojo a reenfocar constantemente.', 315],
    ['Murch recomienda el azul puro para texto y líneas delgadas.', false, 'Lo descarta: cuesta enfocarlo.', 318],
    ['Según Murch, los operadores de edad avanzada necesitan más brillo.', true, 'Para distinguir los colores.', 318],
    ['Marcus sugiere diseñar la interfaz primero en blanco y negro.', true, 'Es una de sus sugerencias, junto con usar azul para el fondo.', 317],
    ['En una imagen fija se puede simular el paso del tiempo.', true, 'Variando la luz, el contraste, la textura o la escala.', 299],
    ['Conviene diseñar siguiendo una «imagen global».', true, 'Es una de las recomendaciones finales del tema.', 348],
    ['Una interfaz transparente es la que tiene paneles translúcidos.', false, 'Es la que casi no se detecta y deja concentrarse en la tarea.', 288]],
    huecos: [
    ['El rojo se enfoca en el frente y el ___ en el fondo.', ['azul', 'verde', 'amarillo'], 310],
    ['El ___ es el centro de atención de una composición.', ['punto focal', 'espacio en blanco', 'interlineado'], 325]] },
  7: { vf: [
    ['La realidad aumentada sustituye el mundo real por uno simulado.', false, 'Eso es la realidad virtual; la aumentada añade información al mundo real.', 395],
    ['El lenguaje de órdenes permite crear macros.', true, 'También aplicar una orden a muchos objetos a la vez.', 358],
    ['En la manipulación directa las acciones son reversibles.', true, 'Y rápidas, incrementales y con efecto visible inmediato.', 370],
    ['El reconocimiento independiente del que habla requiere entrenar al usuario.', false, 'Reconoce a cualquiera; el que requiere entrenamiento es el dependiente.', 361],
    ['La realidad aumentada reduce el número de interacciones con el ordenador.', true, 'Usa la información del entorno como entrada implícita.', 394],
    ['El agente lo activa el usuario; el asistente actúa por su cuenta.', false, 'Es al revés: el agente actúa por iniciativa propia.', 379],
    ['Con un agente, el usuario ordena cada acción.', false, 'Le delega tareas y el agente actúa por iniciativa propia.', 374],
    ['La computación ubicua busca que el ordenador pase a segundo plano.', true, 'Weiser hablaba del ordenador invisible.', 388],
    ['El lenguaje de órdenes indica visualmente qué orden hace falta.', false, 'Hay que recordarla; es una de sus desventajas.', 358]],
    huecos: [
    ['La computación ubicua fue propuesta por ___.', ['Mark Weiser', 'Ben Shneiderman', 'Jakob Nielsen'], 388],
    ['WIMP significa ventanas, iconos, menús y ___.', ['punteros', 'páginas', 'programas'], 370]] },
  8: { vf: [
    ['ATAG son las pautas para el contenido web.', false, 'Esas son las WCAG; ATAG es para las herramientas de autor.', 450],
    ['Conviene comprobar que la interfaz se maneja solo con el teclado.', true, 'Es una de las comprobaciones de accesibilidad.', 455],
    ['El diseño universal solo beneficia a personas con discapacidad.', false, 'También ayuda en situaciones difíciles: ruido, oscuridad o manos ocupadas.', 444],
    ['Los filtros y transformadores ayudan al diseñador a reparar la página.', false, 'Ayudan a los usuarios; al diseñador, las herramientas de reparación.', 453],
    ['El diseño universal prevé capacidades diversas desde el inicio.', true, 'Sin necesidad de adaptaciones posteriores.', 418],
    ['La tolerancia al error es un principio del diseño universal.', true, 'Es uno de los siete principios.', 420],
    ['Para una persona ciega, el teclado es el elemento de entrada más importante.', true, 'Los apuntadores le resultan de poca utilidad.', 437]],
    huecos: [
    ['La iniciativa de accesibilidad web del W3C se llama ___.', ['WAI', 'WIMP', 'CUA'], 449],
    ['El diseño universal tiene ___ principios.', ['siete', 'cuatro', 'diez'], 419]] },
  9: { vf: [
    ['La evaluación heurística la realizan usuarios finales.', false, 'La hacen personas expertas que comparan la interfaz con heurísticas.', 475],
    ['El recorrido cognitivo se centra en cómo se aprende a hacer la tarea.', true, 'En cada paso se pregunta si el usuario sabrá qué hacer.', 479],
    ['La información de las técnicas de interrogación es subjetiva y con ella es fácil encontrar alternativas de diseño.', false, 'Es subjetiva, pero puede ser difícil: el usuario no tiene experiencia en diseño.', 490],
    ['El personal, el tiempo y la necesidad de coordinación determinan el coste de un método de evaluación.', true, 'Son los tres criterios del tema.', 513],
    ['Para una evaluación heurística se recomiendan de tres a cinco evaluadores.', true, 'Cada uno emite su informe.', 475],
    ['La usabilidad se evalúa solo al final del proyecto.', false, 'Durante todo el ciclo de vida, desde el comienzo.', 515],
    ['El número de errores es una medida de rendimiento.', true, 'Es objetiva, como el tiempo por tarea.', 504],
    ['La observación de campo se hace en un laboratorio.', false, 'Se hace en el entorno real de uso.', 486],
    ['En el test retrospectivo se revisa la grabación con el usuario.', true, 'Así se obtienen más comentarios.', 509]],
    huecos: [
    ['Los cuestionarios y los grupos de discusión son métodos de ___.', ['indagación', 'inspección', 'rendimiento'], 485],
    ['Una pregunta que se puntúa en una escala es de tipo ___.', ['escalar', 'abierto', 'ordenado'], 495]] },
  10: { vf: [
    ['Un estándar de facto lo aprueba un organismo oficial.', false, 'Ese es el de iure; el de facto surge del uso.', 551],
    ['Una guía de estilo corporativa pertenece a una empresa.', true, 'Las comerciales las producen fabricantes de software y hardware.', 556],
    ['Según IBM, basarse en el conocimiento previo del usuario es el principio de satisfacción.', false, 'Es el de familiaridad; la satisfacción es la sensación de progreso y logro.', 533],
    ['En CUA, los puntos suspensivos indican que la opción abre una caja de diálogo.', true, 'Se ponen tras el nombre del botón o del elemento de menú.', 577],
    ['En CUA, los menús en cascada no deben pasar de dos niveles.', true, 'Es la recomendación del nivel de acciones.', 576],
    ['Un diálogo no modal impide seguir trabajando.', false, 'Eso lo hace el modal, que hay que completar antes de continuar.', 578],
    ['Un principio es más general que una directriz.', true, 'La directriz concreta cómo aplicarlo.', 522],
    ['En «seleccionar y actuar» primero se elige la acción.', false, 'Primero se selecciona el objeto y después la acción.', 580],
    ['La consistencia ayuda a transferir lo aprendido a otra aplicación.', true, 'También facilita el aprendizaje y reduce errores.', 587]],
    huecos: [
    ['CUA fue publicada por IBM y ___.', ['Microsoft', 'Apple', 'Sun'], 562],
    ['Dix resume los principios en facilidad de aprendizaje, flexibilidad y ___.', ['robustez', 'simplicidad', 'afinidad'], 529]] }
};
