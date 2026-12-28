'use strict';
/* Batería para repasar a fondo: frases para completar, parejas para unir, casos para
   clasificar, series para ordenar y «¿Cuál sobra?». Frases propias comprobadas en IPO2627.pdf.
   huecos: [frase, [correcta, otra, otra], página]
   intruso: [pregunta, [el que sobra, otro, otro, otro], motivo, página] */
(() => {
  const BATERIA = {
    1: {
      huecos: [
        ['Una interfaz es la superficie de ___ entre dos entidades.', ['contacto', 'control', 'cálculo'], 23],
        ['La disciplina que estudia costumbres y tradiciones es la ___.', ['sociología', 'psicología', 'ergonomía'], 31],
        ['Que el usuario pueda captar los cambios que produce una operación es ser ___.', ['sintetizable', 'familiar', 'adaptable'], 39],
        ['La adecuación automática de la interfaz al usuario se llama ___.', ['adaptabilidad', 'consistencia', 'robustez'], 40],
        ['Lo más importante debe situarse a la altura de los ___.', ['ojos', 'hombros', 'dedos'], 30],
        ['Permitir ___ es una forma de dar control al usuario.', ['deshacer', 'memorizar', 'esperar'], 41]
      ],
      intruso: [
        ['¿Cuál NO es un objetivo de la IPO?', ['Rentabilidad', 'Seguridad', 'Utilidad', 'Eficiencia'], 'Los objetivos son seguridad, utilidad, efectividad, eficiencia y usabilidad.', 20],
        ['¿Cuál NO mide la flexibilidad?', ['Tiempo de respuesta', 'Migración de tareas', 'Capacidad de sustitución', 'Adaptabilidad'], 'El tiempo de respuesta es otro principio. Falta en la lista el control del usuario.', 40],
        ['¿Cuál NO es tarea de la ergonomía?', ['Estudiar tradiciones', 'Evitar reflejos', 'Cuidar la postura', 'Espaciar los controles'], 'Las costumbres y tradiciones son de la sociología.', 30],
        ['¿Cuál NO ayuda a la consistencia?', ['Rediseñar cada pantalla', 'Seguir guías de estilo', 'Un «look & feel» común', 'No cambiar sin necesidad'], 'Un aspecto distinto en cada pantalla rompe la consistencia.', 42]
      ],
      relacionar: [
        { titulo: 'Principio de usabilidad y lo que pide', parejas: [['Robustez', 'Funcionar en cualquier condición'], ['Recuperabilidad', 'Corregir una acción errónea'], ['Consistencia', 'Mecanismos usados siempre igual'], ['Adecuación', 'Permitir las tareas que se quieren hacer'], ['Tiempo de respuesta', 'Mostrar pronto los cambios de estado']] },
        { titulo: 'Disciplina y su ejemplo en el temario', parejas: [['Psicología', 'Colores que guían la atención'], ['Ergonomía', 'Ajustar letra y contraste contra la fatiga'], ['Sociología', 'Comparar cómo usan las redes varios grupos'], ['Diseño', 'Iconos consistentes en una app']] },
        { titulo: 'Parámetro de flexibilidad y ejemplo', parejas: [['Migración de tareas', 'Corrector ortográfico'], ['Capacidad de sustitución', 'Margen de una carta'], ['Adaptabilidad', 'Detectar secuencias repetidas'], ['Control del usuario', 'Deshacer y suspender acciones']] },
        { titulo: 'Factor de la usabilidad y su clave', parejas: [['Efectividad', 'Lo consigue, y completo'], ['Eficiencia', 'Con el mínimo de recursos'], ['Satisfacción', 'Comodidad y actitud positiva']] }
      ],
      clasificar: [
        { titulo: '¿Contacto físico o cognitivo? (p. 26)', grupos: ['Físico', 'Cognitivo'], items: [['Teclado', 0], ['Entender un mensaje', 1], ['Pantalla', 0], ['Interpretar un icono', 1], ['Ratón', 0]] },
        { titulo: '¿Qué principio se incumple?', grupos: ['Consistencia', 'Recuperabilidad', 'Carga cognitiva'], items: [['«Aceptar» cambia de sitio en cada ventana', 0], ['No se puede deshacer un borrado', 1], ['Hay que saberse códigos de memoria', 2], ['Copiar tiene un atajo distinto en cada pantalla', 0], ['Un error obliga a empezar de cero', 1], ['Las órdenes son abreviaturas crípticas', 2]] }
      ],
      ordenar: [{ titulo: 'Los tres verbos de la definición de IPO (p. 19)', pasos: ['Diseño', 'Implementación', 'Evaluación'] },
        { titulo: 'Principios de usabilidad, en el orden del temario (p. 38)', pasos: ['Facilidad de aprendizaje', 'Flexibilidad', 'Consistencia', 'Robustez', 'Recuperabilidad', 'Tiempo de respuesta', 'Adecuación de las tareas', 'Disminución de la carga cognitiva'] }]
    },
    2: {
      huecos: [
        ['La memoria sensorial del canal visual se llama ___.', ['icónica', 'ecoica', 'episódica'], 91],
        ['«Ayer me crucé con un extraño» es un recuerdo de la memoria ___.', ['episódica', 'semántica', 'procedimental'], 110],
        ['Los receptores que detectan el calor son los ___.', ['termorreceptores', 'mecanorreceptores', 'fotorreceptores'], 83],
        ['Las formas y la visión nocturna dependen de los ___.', ['bastones', 'conos', 'iconos'], 67]
      ],
      intruso: [
        ['¿Cuál NO es una clave de profundidad de la propia imagen?', ['Disparidad binocular', 'Superposición', 'Tamaño relativo', 'Perspectiva lineal'], 'La disparidad binocular la da el sistema visual.', 74],
        ['¿Cuál NO caracteriza a los modelos mentales?', ['Completos', 'Inestables', 'Inconsistentes', 'Acientíficos'], 'Son parciales, no completos.', 54],
        ['¿Cuál NO es una memoria a largo plazo?', ['Icónica', 'Episódica', 'Semántica', 'Procedimental'], 'La icónica es una memoria sensorial.', 91],
        ['¿Cuál NO es una pareja de colores que deba evitarse?', ['Blanco y negro', 'Rojo y verde', 'Azul y amarillo', 'Rojo y azul'], 'Las demás son colores oponentes.', 70]
      ],
      relacionar: [
        { titulo: 'Tipo de visión y qué le ocurre', parejas: [['Protanopia', 'Faltan los conos del rojo'], ['Deuteranopia', 'Faltan los conos del verde'], ['Tritanopia', 'Faltan los conos del azul'], ['Monocromática', 'Un solo tipo de cono'], ['Tricromática anómala', 'Los tiene todos, pero fallan']] },
        { titulo: 'Número y a qué corresponde', parejas: [['7±2', 'Elementos en la memoria de trabajo'], ['5±2', 'Colores en una pantalla'], ['9–12', 'Puntos de una letra legible'], ['250', 'Palabras leídas por minuto'], ['6–13', 'Centímetros de una línea de texto']] },
        { titulo: 'Memoria y ejemplo', parejas: [['Procedimental', 'Regla: si pasa esto, haz aquello'], ['Episódica', 'Lo que te ocurrió ayer'], ['Semántica', 'No te fíes de los extraños'], ['Ecoica', 'El clic que acabas de oír'], ['Icónica', 'La imagen que persiste un instante']] },
        { titulo: 'Receptor o sentido y qué capta', parejas: [['Termorreceptores', 'Calor'], ['Mecanorreceptores', 'Presión'], ['Cenestésico', 'Posición del cuerpo'], ['Vestibular', 'Movimiento y aceleración'], ['Conos', 'Color']] }
      ],
      clasificar: [
        { titulo: '¿Sensorial, de trabajo o a largo plazo?', grupos: ['Sensorial', 'De trabajo', 'A largo plazo'], items: [['Dura milésimas de segundo', 0], ['Admite 7±2 elementos', 1], ['Capacidad casi ilimitada', 2], ['Acceso en 70 ms', 1], ['Hay una por cada sentido', 0], ['Acceso en 0,1 s', 2]] },
        { titulo: 'Color del texto: ¿para qué fondo? (p. 71)', grupos: ['Fondo oscuro', 'Fondo claro'], items: [['Blanco', 0], ['Negro', 1], ['Cian', 0], ['Magenta', 1], ['Verde', 0], ['Rojo', 1]] }
      ],
      ordenar: [{ titulo: 'Recorrido de la información por la memoria (p. 88)', pasos: ['Sentidos', 'Memoria sensorial', 'Memoria de trabajo', 'Memoria a largo plazo'] },
        { titulo: 'Luminosidad de los colores, de más a menos (p. 71)', pasos: ['Blanco', 'Amarillo', 'Cian', 'Verde', 'Magenta', 'Rojo', 'Azul'] }]
    },
    3: {
      huecos: [
        ['Las personas entienden las metáforas por ___.', ['intuición', 'repetición', 'deducción'], 129],
        ['La barra de desplazamiento es la metáfora de un ___.', ['rollo', 'ascensor', 'telón'], 138],
        ['La primera fase del diseño de una metáfora es la definición ___.', ['funcional', 'visual', 'cultural'], 141],
        ['Casa, plaza y museo son metáforas de ___.', ['lugares', 'objetos', 'actividades'], 150],
        ['El bote de ___ sirve para llenar de color el interior de un objeto.', ['pintura', 'tinta', 'barniz'], 160],
        ['La primera metáfora global fue el ___.', ['escritorio', 'correo', 'libro'], 136]
      ],
      intruso: [
        ['¿Cuál NO es una metáfora de objeto?', ['Viaje', 'Libro', 'Agenda', 'Álbum'], 'El viaje es una actividad.', 150],
        ['¿Cuál NO es una fase del diseño de metáforas?', ['Venta de la metáfora', 'Definición funcional', 'Generación', 'Evaluación'], 'Son cinco: definición funcional, problemas del usuario, generación, evaluación y diseño.', 141],
        ['¿Cuál NO se usa para evaluar una metáfora?', ['Precio', 'Representabilidad', 'Extensibilidad', 'Aplicabilidad de la estructura'], 'También se valoran el volumen de estructura y la adaptación a la audiencia.', 145],
        ['¿Cuál NO puede hacer una carpeta de papel?', ['Ordenarse sola por el alfabeto', 'Guardar documentos', 'Abrirse', 'Moverse por la mesa'], 'Es una de las propiedades mágicas.', 137]
      ],
      relacionar: [
        { titulo: 'Metáfora y qué aporta', parejas: [['Papelera', 'Tirar y poder recuperar'], ['Tijeras', 'Separar un trozo de documento'], ['Bote de pintura', 'Llenar un objeto de color'], ['Portapapeles', 'Pasar información entre aplicaciones'], ['Correo', 'Enviar algo a un destinatario lejano']] },
        { titulo: 'Fase y qué se hace en ella', parejas: [['Definición funcional', 'Entender qué se va a modelar'], ['Problemas del usuario', 'Ver qué le cuesta'], ['Generación', 'Buscar candidatas en el trabajo real'], ['Evaluación', 'Escoger la más adecuada'], ['Diseño', 'Asociar objetos familiares y verbos de acción']] },
        { titulo: 'Elemento de la interfaz y su origen', parejas: [['Barra de desplazamiento', 'Rollo de papiro'], ['Cortar y pegar', 'Diseño de páginas de imprenta'], ['Carpetas', 'Oficina'], ['Retorno', 'Máquina de escribir']] },
        { titulo: 'Criterio de evaluación y su pregunta', parejas: [['Representabilidad', '¿Es fácil de dibujar, oír y nombrar?'], ['Aplicabilidad', '¿Crea falsas expectativas?'], ['Adaptabilidad', '¿La entiende la audiencia?'], ['Volumen de estructura', '¿Cuánto aporta para comprender?']] }
      ],
      clasificar: [
        { titulo: '¿Como el objeto real o propiedad mágica? (p. 137)', grupos: ['Como el real', 'Mágica'], items: [['Abrir una carpeta', 0], ['Un documento en dos carpetas', 1], ['Meter una carpeta en otra', 0], ['Ordenarse alfabéticamente al instante', 1], ['Copiar un conjunto de carpetas automáticamente', 1]] },
        { titulo: '¿Qué error es? (pp. 147–148)', grupos: ['Asociación inadecuada', 'Extensión no intuitiva'], items: [['Controlar una impresora como un vídeo', 0], ['Expulsar un disquete con la papelera', 1]] }
      ],
      ordenar: [{ titulo: 'Elementos de la biblioteca de imágenes, del mayor al menor (p. 153)', pasos: ['Estantería', 'Álbum', 'Hoja', 'Foto'] }]
    },
    4: {
      huecos: [
        ['Un sketch se hace con lápiz y ___.', ['papel', 'ratón', 'código'], 193],
        ['«Móvil primero» sigue el orden móvil, ___ y escritorio.', ['tableta', 'reloj', 'televisor'], 202],
        ['Pulsar Alt-F4 es, en GOMS, un ___ para cerrar una ventana.', ['método', 'objetivo', 'plan'], 185],
        ['Un wireframe también se llama boceto de ___.', ['alambre', 'papel', 'color'], 194],
        ['Las acciones básicas de GOMS son los ___.', ['operadores', 'objetivos', 'métodos'], 185]
      ],
      intruso: [
        ['¿Cuál NO forma parte de GOMS?', ['Prototipos', 'Objetivos', 'Operadores', 'Métodos'], 'La cuarta parte son las reglas de selección.', 184],
        ['¿Cuál NO va en un wireframe?', ['Paleta de color', 'Logo', 'Campo de búsqueda', 'Pie de página'], 'Un wireframe usa tonos de gris.', 197],
        ['¿Cuál NO es un tipo de interacción en la implementación?', ['Evaluación', 'Selección', 'Arrastre', 'Posicionamiento'], 'Los otros son valor y texto.', 187],
        ['¿Cuál NO es un punto débil de los mockups?', ['Usar rejillas', 'Demasiados efectos', 'No alinear', 'No tener esquema de color'], 'Lo malo es no usarlas.', 210]
      ],
      relacionar: [
        { titulo: 'Representación y qué la distingue', parejas: [['Sketch', 'Primeros trazos en papel'], ['Wireframe', 'Estructura en grises'], ['Mockup', 'Aspecto visual, estático'], ['Prototipo', 'Se puede navegar y probar']] },
        { titulo: 'Parte de GOMS y ejemplo', parejas: [['Objetivo', 'Cerrar la ventana'], ['Operador', 'Pulsar una tecla'], ['Método', 'Usar el menú con el ratón'], ['Regla de selección', 'Si es experto, teclado']] },
        { titulo: 'Método de análisis y en qué se fija', parejas: [['Descomposición', 'Tareas más simples'], ['Basado en conocimiento', 'Lo que sabe el usuario'], ['Relaciones entre entidades', 'Actores y objetos']] },
        { titulo: 'Pregunta del análisis de tareas y su respuesta', parejas: [['Qué quiere', 'Grabar una película'], ['Qué necesita saber', 'Canal, hora y duración'], ['Qué debe hacer', 'Iniciar el proceso de grabación']] }
      ],
      clasificar: [
        { titulo: '¿Sketch, wireframe, mockup o prototipo?', grupos: ['Sketch', 'Wireframe', 'Mockup', 'Prototipo'], items: [['Anotaciones al margen en papel', 0], ['Reparto del espacio en grises', 1], ['Colores y tipografía, sin navegar', 2], ['Se prueban formularios y botones', 3], ['Tormenta de ideas rápida', 0], ['Puede ser casi el producto final, pero estático', 2]] },
        { titulo: '¿Qué parte de GOMS es?', grupos: ['Objetivo', 'Operador', 'Método', 'Regla de selección'], items: [['Cerrar la ventana', 0], ['Hacer clic', 1], ['Hacerlo con el teclado', 2], ['Si el sistema está bloqueado, usar Ctrl-Alt-Supr', 3], ['Mover el ratón', 1]] },
        { titulo: '¿Qué estudia el análisis de tareas? (p. 176)', grupos: ['Sí', 'No'], items: [['Qué información hace falta', 0], ['El rendimiento de la base de datos', 1], ['Cómo se hace hoy la tarea', 0], ['Los símbolos del dominio', 0], ['El lenguaje de programación', 1]] }
      ],
      ordenar: []
    },
    5: {
      huecos: [
        ['Localización se abrevia ___.', ['L10n', 'i18n', 'U16'], 230],
        ['En Oriente, el rojo se asocia al ___.', ['matrimonio', 'luto', 'peligro'], 238],
        ['Con 16 bits se representan ___ caracteres.', ['65.536', '256', '20.000'], 255],
        ['En hebreo y árabe se escribe de derecha a ___.', ['izquierda', 'abajo', 'arriba'], 273],
        ['En Java, un objeto ___ identifica una región.', ['Locale', 'String', 'Swing'], 282]
      ],
      intruso: [
        ['¿Cuál NO es una escritura occidental?', ['China', 'Latina', 'Griega', 'Cirílica'], 'La china es ideográfica, de Extremo Oriente.', 245],
        ['¿Cuál NO es una propiedad de Unicode?', ['Ambiguo', 'Universal', 'Uniforme', 'Compatible con ASCII'], 'Es no ambiguo.', 259],
        ['¿Cuál NO contienen los recursos localizados?', ['Código', 'Textos', 'Gráficos', 'Elementos de la región'], 'Contienen datos, no código.', 265],
        ['¿Cuál NO hace falta adaptar a cada región?', ['El código de la aplicación', 'La moneda', 'Las fechas', 'Los iconos'], 'El código es común a todos los países.', 266]
      ],
      relacionar: [
        { titulo: 'Esquema y número de caracteres', parejas: [['ASCII', '128'], ['SBCS', 'Hasta 256'], ['DBCS', '65.536'], ['Unicode', 'Más de 39.000 asignados']] },
        { titulo: 'Color, cultura y significado', parejas: [['Negro en Occidente', 'Luto'], ['Blanco en Occidente', 'Nacimiento'], ['Rojo en Oriente', 'Boda'], ['Rojo en un semáforo', 'Parar']] },
        { titulo: 'Porcentaje o límite de la guía técnica', parejas: [['30 %', 'Expansión de las etiquetas'], ['50 %', 'Barra de estado en inglés'], ['80', 'Caracteres de un menú'], ['2', 'Localizaciones en paralelo']] },
        { titulo: 'Norma ISO 8859 y su escritura', parejas: [['8859-1', 'Latín de Europa del oeste'], ['8859-2', 'Latín de Europa del este'], ['8859-5', 'Cirílico'], ['8859-7', 'Griego'], ['8859-6', 'Árabe']] }
      ],
      clasificar: [
        { titulo: '¿Escritura fonética o ideográfica?', grupos: ['Fonética', 'Ideográfica'], items: [['Latina', 0], ['China', 1], ['Griega', 0], ['Cada signo tiene un significado', 1], ['Cada letra representa un sonido', 0]] },
        { titulo: '¿De dónde es este formato?', grupos: ['Estados Unidos', 'Zona euro'], items: [['1,234.56', 0], ['1.234,56', 1], ['Millas y pulgadas', 0], ['Sistema métrico', 1]] },
        { titulo: '¿Recurso localizado o código? (pp. 265–266)', grupos: ['Recurso localizado', 'Código de la aplicación'], items: [['Cadenas de texto', 0], ['Se ejecuta en todos los países', 1], ['Gráficos de la interfaz', 0], ['Lógica del programa', 1]] }
      ],
      ordenar: [{ titulo: 'Claves para un producto localizado (p. 267)', pasos: ['Extraer textos y gráficos a un fichero', 'Organizar y documentar los ficheros', 'Crear el proceso que construye el producto'] },
        { titulo: 'Codificaciones, de menos a más caracteres', pasos: ['ASCII', 'SBCS', 'DBCS'] },
        { titulo: 'Caracteres chinos, de menos a más (p. 247)', pasos: ['Mínimo para conversar', 'Conjunto estándar', 'Conjunto extendido'] }]
    },
    6: {
      huecos: [
        ['Un mensaje de error se muestra en color ___.', ['rojo', 'amarillo', 'verde'], 313],
        ['La cantidad de luz que refleja un color es su ___.', ['luminosidad', 'saturación', 'tonalidad'], 296],
        ['El sistema de color de las pantallas es el ___.', ['aditivo', 'sustractivo', 'complementario'], 296],
        ['El primer ordenador con interfaz gráfica e iconos fue el Xerox ___.', ['Star', 'Metal', 'Motif'], 327]
      ],
      intruso: [
        ['¿Cuál NO es un elemento de la imagen?', ['El icono', 'El punto', 'La luz', 'El formato'], 'Son punto, línea, forma, luz, color, tiempo, tamaño, formato y composición.', 291],
        ['¿Cuál NO es un modelo basado en la percepción o en la presentación?', ['ISO', 'HSV', 'RGB', 'YIQ'], 'ISO es una organización de estándares.', 306],
        ['¿Cuál NO es una técnica de diseño gráfico?', ['Localización', 'Énfasis', 'Alineación', 'Foco'], 'Las técnicas son disposición, énfasis, foco y alineación.', 324],
        ['¿Cuál NO es una pareja de complementarios?', ['Rojo y amarillo', 'Rojo y verde', 'Amarillo y violeta', 'Azul y naranja'], 'Rojo y amarillo no lo son.', 298]
      ],
      relacionar: [
        { titulo: 'Modelo de color y su uso', parejas: [['RGB', 'Monitores'], ['YIQ/YUV', 'Televisión'], ['HSV', 'Artistas y diseñadores'], ['HLS', 'Desarrollado por Tektronix'], ['CIE', 'Traducir entre modelos']] },
        { titulo: 'Característica del color y qué mide', parejas: [['Tonalidad', 'Longitud de onda'], ['Saturación', 'Cantidad de color'], ['Luminosidad', 'Cantidad de luz reflejada']] },
        { titulo: 'Tipo de icono y cómo representa', parejas: [['Similar', 'Imagen análoga'], ['Ejemplar', 'Un ejemplo de lo que hace'], ['Simbólico', 'Mayor nivel de abstracción'], ['Arbitrario', 'Sin relación: se aprende']] },
        { titulo: 'Técnica y para qué sirve', parejas: [['Disposición', 'Colocar según la importancia'], ['Énfasis', 'Que algo se vea antes'], ['Foco', 'Punto que se mira primero'], ['Alineación', 'Equilibrio y armonía']] }
      ],
      clasificar: [
        { titulo: '¿Aditivo o sustractivo? (p. 296)', grupos: ['Aditivo', 'Sustractivo'], items: [['Pantallas', 0], ['Papel', 1], ['Combina luz', 0], ['Combina pigmentos', 1], ['Cian, magenta y amarillo', 1]] },
        { titulo: '¿Más estático o más dinámico? (pp. 301–303)', grupos: ['Estático', 'Dinámico'], items: [['Formato horizontal', 0], ['Formato vertical', 1], ['Zona inferior', 0], ['Zona superior', 1], ['Formato circular', 1]] },
        { titulo: '¿Lo recomienda Marcus o Murch? (pp. 317–319)', grupos: ['Marcus', 'Murch'], items: [['Usa el azul para el fondo', 0], ['Descarta el azul puro para texto', 1], ['Diseña primero en blanco y negro', 0], ['La edad exige más brillo', 1], ['Usa la secuencia espectral', 0]] }
      ],
      ordenar: [{ titulo: 'Orden espectral en la pantalla, del frente al fondo (p. 310)', pasos: ['Rojo', 'Verde', 'Azul'] },
        { titulo: 'Secuencia espectral de Marcus (p. 317)', pasos: ['Rojo', 'Anaranjado', 'Amarillo', 'Verde', 'Azul', 'Añil', 'Violeta'] }]
    },
    7: {
      huecos: [
        ['El estilo que consiste en escribir «ls -la» es la línea de ___.', ['órdenes', 'menús', 'agentes'], 357],
        ['La síntesis de voz por reglas utiliza ___.', ['fonemas', 'grabaciones', 'iconos'], 362],
        ['Con un agente, el usuario no ordena: ___ tareas.', ['delega', 'programa', 'memoriza'], 374],
        ['La realidad virtual exige sensación de ___ física.', ['presencia', 'distancia', 'velocidad'], 384],
        ['La computación ubicua busca un ordenador ___.', ['invisible', 'portátil', 'potente'], 388]
      ],
      intruso: [
        ['¿Cuál NO es un paradigma de interacción?', ['Menús', 'Realidad virtual', 'Computación ubicua', 'Sobremesa'], 'Los menús son un estilo.', 382],
        ['¿Cuál NO es ventaja de la línea de órdenes?', ['Fácil para principiantes', 'Flexible', 'Permite macros', 'Rápida en tareas complejas'], 'Es más útil para expertos.', 358],
        ['¿Cuál NO caracteriza a un agente?', ['Lo activa el usuario', 'Autonomía', 'Inteligencia', 'Uso personal'], 'Quien necesita que lo activen es el asistente.', 375],
        ['¿Cuál NO es una característica de la computación ubicua?', ['Gran tamaño', 'Precio reducido', 'Movilidad', 'Redes inalámbricas'], 'Su tamaño es reducido.', 389]
      ],
      relacionar: [
        { titulo: 'Paradigma y qué hace con el mundo real', parejas: [['Realidad virtual', 'Lo sustituye por uno artificial'], ['Realidad aumentada', 'Le añade información'], ['Computación ubicua', 'Lo llena de dispositivos'], ['Sobremesa', 'Lo deja aparte de la pantalla']] },
        { titulo: 'Estilo y su principal desventaja', parejas: [['Línea de órdenes', 'Mucha memorización'], ['Menús', 'Lentos para expertos'], ['Manipulación directa', 'Necesita más recursos'], ['Lenguaje natural', 'Acentos y argots distintos']] },
        { titulo: 'Propiedad de una aplicación con agentes', parejas: [['Programable', 'El agente puede llamar a sus órdenes'], ['Controlable', 'Informa de lo que pide el usuario'], ['Examinable', 'Se revisan sus estructuras de datos']] },
        { titulo: 'Persona y aportación', parejas: [['Weiser', 'Computación ubicua'], ['Shneiderman', 'Manipulación directa'], ['Maes', 'Delegar en agentes'], ['Rekimoto', 'Comparación de paradigmas']] }
      ],
      clasificar: [
        { titulo: '¿Agente o asistente?', grupos: ['Agente', 'Asistente'], items: [['Actúa por iniciativa propia', 0], ['Lo activa el usuario', 1], ['Trabaja en segundo plano', 0], ['Explica paso a paso lo que hay que hacer', 1], ['Es el más discreto', 0]] },
        { titulo: '¿Ventaja o desventaja de la computación ubicua? (p. 393)', grupos: ['Ventaja', 'Desventaja'], items: [['Se adapta a la ubicación', 0], ['Se pierde privacidad', 1], ['Se adapta a cada usuario', 0], ['La información se esconde', 1], ['Se pierde el entorno real', 1]] }
      ],
      ordenar: [{ titulo: 'Estilos de interacción, en el orden del temario', pasos: ['Línea de órdenes', 'Menús y navegación', 'Interacción mediante la voz', 'Manipulación directa', 'Interacción asistida'] }]
    },
    8: {
      huecos: [
        ['«El poder de la Web está en su ___».', ['universalidad', 'velocidad', 'belleza'], 447],
        ['La guía para el contenido web se llama ___.', ['WCAG', 'ATAG', 'UAAG'], 450],
        ['«Con un mínimo de fatiga» define el principio de esfuerzo ___ mínimo.', ['físico', 'mental', 'económico'], 420],
        ['Los elementos gráficos se describen con ___ de texto.', ['etiquetas', 'colores', 'sonidos'], 436],
        ['La protanopia es la falta de conos del ___.', ['rojo', 'verde', 'azul'], 423],
        ['Las recetas para lo cognoscitivo son evaluar con personas apropiadas y la ___.', ['sencillez', 'animación', 'velocidad'], 443]
      ],
      intruso: [
        ['¿Cuál NO es un principio del diseño universal?', ['Uso exclusivo', 'Uso equitativo', 'Uso flexible', 'Información perceptible'], 'Es lo contrario de lo universal.', 419],
        ['¿Cuál NO es una guía de la WAI?', ['CUA', 'WCAG', 'ATAG', 'UAAG'], 'CUA es de IBM y Microsoft.', 450],
        ['¿Cuál NO ayuda a una persona ciega?', ['Letra más grande', 'Voz sintetizada', 'Tableta Braille', 'Manejo por teclado'], 'La letra grande sirve para visión reducida.', 434],
        ['¿Cuál NO es un objetivo de la WAI?', ['Vender navegadores', 'Desarrollar guías', 'Difusión y educación', 'Desarrollar herramientas'], 'Ofrece navegadores alternativos, pero no los vende como objetivo.', 449]
      ],
      relacionar: [
        { titulo: 'Principio del diseño universal y su idea', parejas: [['Uso equitativo', 'Útil y asequible para todos'], ['Uso flexible', 'Se acomoda a gustos distintos'], ['Información perceptible', 'Se capta en cualquier ambiente'], ['Tolerancia para el error', 'Minimiza los incidentes'], ['Esfuerzo mínimo', 'Sin apenas fatiga']] },
        { titulo: 'Guía y a quién se dirige', parejas: [['WCAG', 'Contenido web'], ['ATAG', 'Herramientas de autor'], ['UAAG', 'Navegadores y agentes de usuario']] },
        { titulo: 'Situación y necesidad equivalente (p. 445)', parejas: [['Conducir', 'Usar sin mirar'], ['Biblioteca', 'Usar sin oír'], ['Vehículo que se balancea', 'Manualidad limitada'], ['Tener pánico', 'Cognitividad limitada'], ['No saber el idioma', 'Usar sin leer']] },
        { titulo: 'Herramienta y qué hace', parejas: [['De evaluación', 'Genera un informe'], ['De reparación', 'Ayuda a corregir al diseñar'], ['Filtro', 'Modifica la página para el usuario']] }
      ],
      clasificar: [
        { titulo: '¿A quién ayuda la herramienta? (p. 453)', grupos: ['A quien diseña', 'A quien usa la web'], items: [['Informe de accesibilidad', 0], ['Filtro que transforma la página', 1], ['Herramienta de reparación', 0]] }
      ],
      ordenar: [{ titulo: 'Principios del diseño universal, en orden (pp. 419–420)', pasos: ['Uso equitativo', 'Uso flexible', 'Uso simple e intuitivo', 'Información perceptible', 'Tolerancia para el error', 'Esfuerzo físico mínimo', 'Tamaño y espacio'] },
        { titulo: 'Contenido de WCAG 2.1, de lo general a lo concreto (p. 451)', pasos: ['Principios', 'Directrices', 'Criterios de éxito', 'Técnicas y ejemplos'] }]
    },
    9: {
      huecos: [
        ['Analizar la interfaz con principios reconocidos es la evaluación ___.', ['heurística', 'retrospectiva', 'constructiva'], 475],
        ['El cuestionario que recoge el perfil del participante es el ___.', ['pretest', 'postarea', 'postest'], 493],
        ['El tamaño de los cubículos es un ___.', ['afloramiento', 'artefacto', 'escenario'], 488],
        ['Las entrevistas y los cuestionarios son técnicas de ___.', ['interrogación', 'inspección', 'medición'], 490],
        ['Pensar en voz alta con dos usuarios es la interacción ___.', ['constructiva', 'asistida', 'modal'], 508],
        ['Contar errores es una medida de ___.', ['rendimiento', 'opinión', 'coste'], 504]
      ],
      intruso: [
        ['¿Cuál NO es un método de test?', ['Entrevista', 'Pensar en voz alta', 'Test retrospectivo', 'Método del conductor'], 'La entrevista es indagación.', 510],
        ['¿Cuál NO es una de las diez heurísticas?', ['Precio competitivo', 'Prevención de errores', 'Consistencia y estándares', 'Ayuda y documentación'], 'No aparece entre las de Nielsen.', 476],
        ['¿Cuál NO determina el coste de un método?', ['Color de la interfaz', 'Personal necesario', 'Tiempo de análisis', 'Necesidad de coordinación'], 'Los otros tres son los criterios.', 513],
        ['¿Cuál NO es una medida de rendimiento?', ['Facilidad percibida', 'Tiempo por tarea', 'Errores en menús', 'Consultas a la ayuda'], 'La facilidad percibida es subjetiva.', 505]
      ],
      relacionar: [
        { titulo: 'Método y su rasgo', parejas: [['Heurística', 'De tres a cinco expertos'], ['Grupo de discusión', 'De seis a nueve usuarios'], ['Test retrospectivo', 'Se revisa un vídeo'], ['Logging', 'Estadísticas automáticas'], ['Conductor', 'El evaluador guía al usuario']] },
        { titulo: 'Tipo de pregunta y ejemplo', parejas: [['General', 'Edad y ocupación'], ['Abierta', '¿Qué mejorarías?'], ['Escalar', 'Poco 1 2 3 4 5 mucho'], ['Opción múltiple', '¿Qué software has usado?'], ['Ordenada', 'Numera de más a menos útil']] },
        { titulo: 'Heurística y lo que pide', parejas: [['Estado visible', 'Informar de lo que ocurre'], ['Control y libertad', 'Deshacer y rehacer'], ['Minimizar la memoria', 'Opciones a la vista'], ['Flexibilidad', 'Aceleradores para expertos'], ['Diseño minimalista', 'Sin información de sobra']] },
        { titulo: 'Beneficio de la usabilidad y su causa', parejas: [['Producción', 'Se evita rediseñar'], ['Mantenimiento', 'Menos formación y soporte'], ['Uso', 'Más productividad']] }
      ],
      clasificar: [
        { titulo: '¿Artefacto o afloramiento? (p. 488)', grupos: ['Artefacto', 'Afloramiento'], items: [['Bloc de notas', 0], ['Tamaño de los cubículos', 1], ['Formulario', 0], ['Tipo de uniforme', 1], ['Informe', 0]] },
        { titulo: '¿Entrevista o cuestionario?', grupos: ['Entrevista', 'Cuestionario'], items: [['Más flexible', 0], ['Llega a más gente', 1], ['Se adapta al entrevistado', 0], ['Se analiza con más rigor', 1]] },
        { titulo: '¿Qué heurística se incumple?', grupos: ['Estado visible', 'Control y libertad', 'Lenguaje del usuario'], items: [['Sube un archivo y no se ve si avanza', 0], ['Entraste por error y no puedes salir', 1], ['«Excepción 0x80 en el buffer»', 2], ['No hay deshacer', 1], ['No se sabe si se guardó', 0]] }
      ],
      ordenar: [{ titulo: 'Cuestionarios, según cuándo se pasan (p. 493)', pasos: ['Pretest', 'Postarea', 'Postest'] },
        { titulo: 'Coste, de menor a mayor (p. 514)', pasos: ['Evaluación heurística', 'Recorrido cognitivo', 'Medida de prestaciones'] },
        { titulo: 'Primeras cinco heurísticas de Nielsen (p. 476)', pasos: ['Estado visible', 'Lenguaje de los usuarios', 'Control y libertad', 'Consistencia y estándares', 'Prevención de errores'] }]
    },
    10: {
      huecos: [
        ['CUA son las siglas de Common User ___.', ['Access', 'Action', 'Agent'], 562],
        ['«Sensación de progreso y logro» es el principio de IBM de ___.', ['satisfacción', 'evidencia', 'afinidad'], 536],
        ['El estándar aprobado por un comité legal es de ___.', ['iure', 'facto', 'estilo'], 549],
        ['Guía de estilo se conoce en la industria como look and ___.', ['feel', 'find', 'form'], 556]
      ],
      intruso: [
        ['¿Cuál NO es un estándar de facto?', ['ISO 9241', 'Lenguaje C', 'X-Windows', 'CUA'], 'ISO 9241 es de iure.', 551],
        ['¿Cuál NO es un nivel del modelo gráfico de CUA?', ['Evaluación', 'Presentación', 'Acciones', 'Interacción'], 'Son tres niveles.', 574],
        ['¿Cuál NO es un principio de IBM?', ['Rentabilidad', 'Familiaridad', 'Seguridad', 'Versatilidad'], 'No aparece en la lista de 2001.', 530],
        ['¿Cuál NO es un beneficio de los estándares?', ['Interfaz siempre usable', 'Identidad común', 'Menos formación', 'Terminología común'], 'Seguirlos no garantiza la usabilidad.', 547]
      ],
      relacionar: [
        { titulo: 'Principio de IBM y su idea', parejas: [['Simplicidad', 'Usabilidad antes que funciones'], ['Estímulo', 'Acciones previsibles y reversibles'], ['Versatilidad', 'Varias técnicas de interacción'], ['Personalización', 'Adaptar la interfaz'], ['Afinidad', 'Parecerse a objetos cotidianos']] },
        { titulo: 'Más principios de IBM', parejas: [['Apoyo', 'Dar control y asistencia'], ['Familiaridad', 'Partir de lo que ya se sabe'], ['Evidencia', 'Controles visibles'], ['Seguridad', 'Evitar errores con ayuda'], ['Disponibilidad', 'Todo usable en cualquier momento']] },
        { titulo: 'Norma y de qué trata', parejas: [['ISO 9241', 'Ergonomía de terminales'], ['ISO/IEC 9126', 'Calidad del software'], ['ISO/IEC 11581', 'Iconos'], ['ISO 11064', 'Centros de control'], ['ISO 13407', 'Diseño centrado en la persona']] },
        { titulo: 'Componente de CUA y qué hace', parejas: [['Botón pulsable', 'Ejecuta una acción'], ['Caja de combinación', 'Lista en la que se puede escribir'], ['Botones de radio', 'Elegir solo una opción'], ['Botones de comprobación', 'Marcar varias opciones']] },
        { titulo: 'Autor y año', parejas: [['Simpson', '1985'], ['Preece', '1994'], ['Mandel', '1997'], ['IBM', '2001']] }
      ],
      clasificar: [
        { titulo: '¿Consistencia interna o externa? (p. 528)', grupos: ['Interna', 'Externa'], items: [['Misma terminología en toda la aplicación', 0], ['Igual que otras del sistema operativo', 1], ['Botones con el mismo comportamiento', 0], ['Seguir la guía de la plataforma', 1]] },
        { titulo: '¿Modal o no modal? (p. 578)', grupos: ['Modal', 'No modal'], items: [['Hay que contestar para seguir', 0], ['Buscar mientras sigues escribiendo', 1], ['Bloquea la aplicación', 0]] }
      ],
      ordenar: [{ titulo: 'Proceso de un estándar de iure (p. 549)', pasos: ['Documento preliminar público', 'Enmiendas', 'Aprobación'] },
        { titulo: 'De lo más abstracto a lo más concreto', pasos: ['Principio', 'Directriz', 'Guía de estilo'] },
        { titulo: 'Principios por año de publicación', pasos: ['Simpson', 'Preece', 'Mandel', 'IBM'] }]
    }
  };
  for (const [t, b] of Object.entries(BATERIA)) {
    const p = PREGUNTAS_RAPIDAS[t], a = ACTIVIDADES[t];
    p.huecos.push(...b.huecos); p.intruso = b.intruso;
    for (const tipo of ['relacionar', 'clasificar', 'ordenar']) (a[tipo] ||= []).push(...b[tipo]);
  }
})();
