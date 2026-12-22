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
