'use strict';
/* Batería para repasar a fondo: al menos 40 preguntas rápidas por tema, parejas para unir, casos para
   clasificar, series para ordenar y «¿Cuál sobra?». Frases propias comprobadas en IPO2627.pdf.
   vf: [frase, ¿verdadera?, motivo, página] · huecos: [frase, [correcta, otra, otra], página]
   intruso: [pregunta, [el que sobra, otro, otro, otro], motivo, página] */
(() => {
  const BATERIA = {
    1: {
      vf: [
        ['La IPO se ocupa del diseño, la implementación y la evaluación de sistemas interactivos.', true, 'Y del estudio de los fenómenos relacionados con ellos.', 19],
        ['Usuario es quien programa el sistema.', false, 'Es la persona que interactúa con un sistema informático.', 19],
        ['La interacción es cualquier intercambio de información entre la persona y el ordenador.', true, 'Definición de Baecker y Buxton (1987).', 19],
        ['Los usuarios deben cambiar su manera de ser para adaptarse al sistema.', false, 'Es el sistema el que se diseña para satisfacer sus requisitos.', 20],
        ['La seguridad es uno de los objetivos de la IPO.', true, 'Junto a utilidad, efectividad, eficiencia y usabilidad.', 20],
        ['Los factores organizativos y sociales quedan fuera de la IPO.', false, 'Hay que comprender los psicológicos, ergonómicos, organizativos y sociales.', 20],
        ['Más del 70 % del esfuerzo de desarrollo de las aplicaciones interactivas se dedica a la interfaz.', true, 'Dato de Gartner Group.', 21],
        ['Solo hay interfaces en la informática.', false, 'En la vida cotidiana hay muchos ejemplos.', 23],
        ['La ergonomía se ocupa de la postura, la temperatura y el tiempo ante el ordenador.', true, 'Son aspectos de salud.', 30],
        ['La ergonomía recomienda juntar los controles todo lo posible.', false, 'Recomienda una colocación espaciada.', 30],
        ['El diseño persigue objetos útiles y visualmente agradables.', true, 'Es muy importante para conseguir programas usables.', 32],
        ['La usabilidad se mide igual en cualquier contexto y para cualquier usuario.', false, 'Depende de determinados usuarios, objetivos y contexto de uso.', 34],
        ['Una etiqueta que parece un botón es un problema de diseño.', true, 'El usuario intentará pulsarla.', 35],
        ['La ayuda a los usuarios intermedios no influye en la facilidad de aprendizaje.', false, 'Deben recibir ayuda para llegar a su nivel máximo.', 39],
        ['Un sistema es familiar si se apoya en lo que el usuario ya conoce.', true, 'Del mundo real o de otros sistemas.', 39],
        ['Los atajos de teclado para tareas frecuentes dan control al usuario.', true, 'Es uno de los consejos de flexibilidad.', 41],
        ['Para ser consistente, conviene cambiar las funciones conocidas en vez de añadir otras.', false, 'Es mejor añadir al conjunto existente que cambiar lo conocido.', 42],
        ['La robustez depende de que el usuario sea experto.', false, 'Debe cumplirse sea cual sea su experiencia.', 43],
        ['El sistema debe permitir las tareas en la forma en que el usuario quiere hacerlas.', true, 'Es la adecuación de las tareas.', 46],
        ['La IPO es interdisciplinar.', true, 'Es una de las conclusiones del tema.', 48]
      ],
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
        { titulo: 'Principios de usabilidad, en el orden del temario (p. 38)', pasos: ['Facilidad de aprendizaje', 'Flexibilidad', 'Consistencia', 'Robustez', 'Recuperabilidad'] }]
    },
    2: {
      vf: [
        ['Los modelos mentales son a menudo parciales e inestables.', true, 'La persona no conoce el sistema por completo y sus ideas cambian.', 54],
        ['Un modelo mental puede basarse en la superstición.', true, 'Son a menudo acientíficos.', 54],
        ['Los errores aparecen cuando el sistema funciona de forma distinta al modelo mental.', true, 'Por ejemplo, un carrito que lleva directamente al pago.', 55],
        ['La vista y el tacto son los sentidos con mayor incidencia en la IPO.', false, 'Son la vista y el oído; en menor grado, el tacto y el olfato.', 66],
        ['El ojo es más sensible a los azules que a los verdes.', false, 'Es más sensible a verdes y amarillos, y menos a los azules.', 68],
        ['La mayoría de los conos son sensibles al rojo.', true, 'Rojo 64 %, verde 32 % y azul 2 %.', 67],
        ['El oído humano distingue sonidos entre 20 Hz y 15 KHz.', true, 'Es el rango que da el temario.', 81],
        ['La memoria sensorial guarda la información durante minutos.', false, 'La guarda milésimas de segundo.', 90],
        ['La memoria de trabajo puede mejorarse con entrenamiento.', true, 'Y su capacidad varía según la persona.', 97],
        ['El acceso a la memoria a largo plazo es más rápido que a la de trabajo.', false, 'Es más lento: 0,1 s frente a 70 ms.', 109],
        ['Es más fácil recordar elementos parecidos entre sí.', false, 'Los elementos similares son más difíciles de recordar.', 103],
        ['Las frases concretas se recuerdan mejor que las abstractas.', true, 'Es una de las técnicas de memorización.', 112]
      ],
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
      vf: [
        ['Las metáforas solo aparecen en la poesía.', false, 'Son parte del lenguaje y salen en las conversaciones cotidianas.', 121],
        ['Las metáforas comunican conceptos abstractos de forma familiar.', true, 'Por eso son accesibles.', 119],
        ['Ante una herramienta nueva tendemos a compararla con algo conocido.', true, 'Es el punto de partida de las metáforas verbales.', 122],
        ['La tecla de retorno hace exactamente lo mismo en el ordenador y en la máquina de escribir.', false, 'En la máquina mueve el carro; en el ordenador, el puntero.', 124],
        ['Las diferencias entre el objeto real y el virtual impiden construir un modelo mental.', false, 'Una vez asimiladas, el usuario construye uno nuevo.', 124],
        ['Una metáfora visual puede ser desde una imagen pequeña hasta una pantalla completa.', true, 'Su tamaño varía.', 126],
        ['La intuición es un razonamiento largo.', false, 'Es una cognición inmediata, sin inferencia ni razonamiento.', 129],
        ['Todas las metáforas de un sistema deben integrarse en la metáfora global.', true, 'La global les da el marco.', 131],
        ['Las carpetas virtuales pesan y hacen ruido, como las de papel.', false, 'Esas propiedades físicas están ausentes.', 137],
        ['En el ordenador, un documento puede estar en dos carpetas a la vez.', true, 'Es una propiedad «mágica».', 137],
        ['El escritorio no se puede combinar con otras metáforas.', false, 'Se combina con menús, ventanas, el rollo o cortar y pegar.', 138],
        ['Las metáforas visuales deben diseñarse con una metodología.', true, 'Son cruciales en un sistema interactivo.', 141],
        ['Para generar una metáfora conviene examinar cómo se hace la tarea de forma tradicional.', true, 'Se observan oficinas, fábricas o escuelas y sus herramientas.', 144],
        ['Cualquier comparación sirve para una metáfora.', false, 'No todas valen: un final de proceso no debería ser un funeral.', 146],
        ['El portapapeles es una metáfora pobre.', true, 'Solo guarda una cosa y no tiene historial.', 161],
        ['La papelera permite recuperar lo que se depositó en ella.', true, 'Permite reciclar los objetos.', 158],
        ['La relación entre las tijeras y el portapapeles se entiende sin aprenderla.', false, 'Ese enlace tiene que aprenderse.', 159]
      ],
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
        ['¿Cuál NO es una fase del diseño de metáforas?', ['Venta de la metáfora', 'Definición funcional', 'Generación', 'Evaluación'], 'Falta la identificación de problemas del usuario.', 141],
        ['¿Cuál NO se usa para evaluar una metáfora?', ['Precio', 'Representabilidad', 'Extensibilidad', 'Aplicabilidad de la estructura'], 'También se valoran el volumen de estructura y la adaptación a la audiencia.', 145],
        ['¿Cuál NO puede hacer una carpeta de papel?', ['Ordenarse sola por el alfabeto', 'Guardar documentos', 'Abrirse', 'Moverse por la mesa'], 'Es una de las propiedades mágicas.', 137]
      ],
      relacionar: [
        { titulo: 'Metáfora y qué aporta', parejas: [['Papelera', 'Tirar y poder recuperar'], ['Tijeras', 'Separar un trozo de documento'], ['Bote de pintura', 'Llenar un objeto de color'], ['Portapapeles', 'Pasar información entre aplicaciones'], ['Correo', 'Enviar algo a un destinatario lejano']] },
        { titulo: 'Fase y qué se hace en ella', parejas: [['Definición funcional', 'Entender qué se va a modelar'], ['Problemas del usuario', 'Ver qué le cuesta'], ['Generación', 'Buscar candidatas en el trabajo real'], ['Evaluación', 'Escoger la más adecuada']] },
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
      vf: [
        ['La interfaz determina en gran medida la impresión que da una aplicación.', true, 'El usuario se fija en cómo usarla.', 170],
        ['La interfaz se debe plantear cuando el código está casi terminado.', false, 'Hay que tener una idea clara desde el principio.', 172],
        ['En los sistemas interactivos no sirven las técnicas de Ingeniería del Software.', false, 'Se aplican modificando algunos aspectos.', 173],
        ['El análisis de tareas permite predecir el rendimiento humano.', true, 'Y detectar problemas de uso.', 175],
        ['Descomponer tareas es dividirlas en otras más simples.', true, 'Es uno de los tres métodos.', 181],
        ['El análisis de relaciones entre entidades está orientado a objetos.', true, 'Se centra en actores, objetos, relaciones y acciones.', 181],
        ['En GOMS, los objetivos describen lo que el usuario pretende conseguir.', true, 'Los operadores son las acciones básicas.', 185],
        ['En GOMS solo hay un método para cada objetivo.', false, 'Existen alternativas: cerrar con el teclado o con el ratón.', 185],
        ['Un sketch se hace a tamaño real y con los colores definitivos.', false, 'Son los primeros trazos en papel.', 191],
        ['Al hacer un sketch hay que evitar equivocarse.', false, 'Lo mejor es experimentar sin miedo.', 193],
        ['Un wireframe se centra en qué hace la pantalla, no en cómo se ve.', true, 'Asigna espacio y prioriza contenidos.', 194],
        ['Un mockup suele ser navegable.', false, 'Generalmente es estático; el navegable es el prototipo.', 206],
        ['En la creación de un prototipo intervienen diseño, cliente y desarrollo.', true, 'Los tres equipos participan.', 217],
        ['Un prototipo es imprescindible en cualquier proyecto.', false, 'Puede obviarse en una web sencilla o un blog.', 216]
      ],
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
      vf: [
        ['Un producto internacionalizado está preparado para usarse fuera del país donde se creó.', true, 'Es la definición de la introducción.', 226],
        ['Localizar consiste en adaptar el software a una región o lengua concreta.', true, 'Se añaden componentes y se traduce el texto.', 230],
        ['«Tan pronto como sea posible» significa lo mismo en todas las culturas.', false, 'En Estados Unidos es «inmediatamente»; en Latinoamérica puede ser este mes.', 235],
        ['En la cultura occidental el blanco se asocia al luto.', false, 'Se asocia al matrimonio y al nacimiento; el luto es negro.', 238],
        ['Los colores del semáforo se pueden dar por universales.', false, 'Ni siquiera esos se pueden asumir de forma generalizada.', 238],
        ['Existen calendarios distintos del gregoriano.', true, 'Budista, islámico, chino o hebreo.', 239],
        ['La ordenación alfabética funciona igual en todos los idiomas.', false, 'Es un tema complejo; la «ch» y la «ll» son un ejemplo ya superado.', 241],
        ['La escritura cirílica se usa en ruso, búlgaro y serbio.', true, 'Y en lenguas de Asia central.', 246],
        ['ASCII sirve para cualquier idioma.', false, 'Con 128 posiciones se queda corto.', 251],
        ['Los caracteres de 0 a 31 de ASCII son letras mayúsculas.', false, 'Son especiales, normalmente de control.', 251],
        ['Unicode mezcla sin problema caracteres alfabéticos, ideográficos y símbolos.', true, 'Los trata a todos de la misma manera.', 257],
        ['La versión inglesa puede llenar la barra de estado.', false, 'Solo debe ocupar el 50 %, porque la traducción crece.', 276]
      ],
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
      vf: [
        ['Los controles deben tener un aspecto acorde con su función.', true, 'Y funcionar de acuerdo con su aspecto.', 289],
        ['Una secuencia de puntos puede dar ritmo y dirección a la imagen.', true, 'Y ayuda a dirigir la visión.', 292],
        ['La línea solo sirve para separar espacios.', false, 'También crea texturas, profundidad y movimiento.', 293],
        ['Las formas básicas son el cuadrado, el triángulo y el círculo.', true, 'Sirven para definir y organizar el espacio.', 294],
        ['El sistema sustractivo combina pigmentos y se usa en el papel.', true, 'Cian, magenta y amarillo.', 296],
        ['La percepción del color es igual para todas las personas.', false, 'Es subjetiva y depende de factores culturales.', 297],
        ['La zona izquierda de una composición admite más peso sin desequilibrarse.', true, 'Es más estable.', 303],
        ['Existe una correspondencia exacta entre los modelos perceptuales y los de presentación.', false, 'No hay un mapeo uno a uno; para traducir está CIE.', 307],
        ['Conviene cambiar el significado de un color de una pantalla a otra.', false, 'Hay que mantenerlo: es consistencia.', 310],
        ['Un icono debe incluir todos los detalles del objeto.', false, 'Solo los imprescindibles.', 330],
        ['Un buen diseño es solo cuestión de buen gusto.', false, 'Se basa en conocimientos sobre la percepción humana.', 349]
      ],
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
      vf: [
        ['Una interacción multimodal usa varios canales a la vez.', true, 'Por ejemplo, voz y gestos.', 354],
        ['La línea de órdenes ya no se usa.', false, 'Fue el primer estilo generalizado y sigue en uso.', 357],
        ['Los menús suelen organizarse de forma jerárquica.', true, 'Y hay guías de estilo para diseñarlos.', 359],
        ['Los menús desplegables evitan que el menú ocupe demasiado espacio.', true, 'Es la solución que da el temario.', 360],
        ['El reconocimiento de voz continua exige pausas entre palabras.', false, 'Las pausas son para las palabras aisladas.', 361],
        ['La síntesis por concatenación usa grabaciones de voz.', true, 'Su problema es la entonación.', 362],
        ['El sonido debe guardar relación con lo que representa.', true, 'Es útil cuando los ojos están ocupados.', 367],
        ['Con el lenguaje natural nunca hacen falta aclaraciones.', false, 'Pueden ser necesarios diálogos de aclaración.', 369],
        ['Toda tarea se puede describir con objetos concretos en la manipulación directa.', false, 'Es uno de sus problemas: no todas se pueden.', 371],
        ['En la interacción asistida el usuario dirige cada paso.', false, 'Coopera con el agente, que reduce su esfuerzo.', 373],
        ['Un agente insiste en su solución aunque el usuario elija otra.', false, 'No insiste: se adapta al usuario.', 375],
        ['La realidad virtual exige indicaciones sensoriales en tres dimensiones.', true, 'Junto a sensación de presencia e interacción natural.', 384],
        ['La computación ubicua necesita ordenadores baratos y de bajo consumo.', true, 'Y una red que lo unifique todo.', 392],
        ['La realidad aumentada lleva la información al mundo real.', true, 'La virtual mete al usuario en el ordenador.', 395],
        ['En el futuro solo quedará un estilo de interacción.', false, 'Coexistirán prácticamente todos.', 406]
      ],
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
      vf: [
        ['La usabilidad universal busca que nadie quede limitado por sus diferencias.', true, 'Cualquier persona debería poder usar la interfaz sin problemas.', 410],
        ['Conviene diseñar pensando solo en un grupo de población concreto.', false, 'Impone barreras innecesarias.', 410],
        ['La edad está relacionada con las limitaciones funcionales.', true, 'Es una razón del mayor interés por la accesibilidad.', 411],
        ['La mayoría de los desarrolladores cree que sus productos ya son universales.', true, 'Y por eso no se esfuerza más.', 416],
        ['Las diferencias individuales en un grupo de 30 personas son mínimas.', false, 'Pueden llegar a un factor de 1:20.', 416],
        ['Ninguna ley obliga a que los productos públicos sean accesibles.', false, 'Muchos gobiernos han fijado requisitos.', 417],
        ['El diseño universal exige adaptar el producto a cada persona.', false, 'Debe servir sin adaptación ni diseño especializado.', 418],
        ['El uso equitativo incluye que el precio sea razonable.', true, 'Para personas con diferentes habilidades.', 419],
        ['Un producto solo es universal si resulta comercialmente practicable.', true, 'Forma parte de la definición.', 418],
        ['El color puede ser la única señal de una conducta importante.', false, 'Nunca debe codificarse solo con color.', 426],
        ['A una persona con visión reducida se le deben quitar todos los elementos gráficos.', false, 'Debe poder usarlos hasta donde le sea posible.', 432],
        ['El ratón es el mejor dispositivo para una persona ciega.', false, 'Le es más útil el teclado.', 437],
        ['Algunas personas controlan el ordenador con la voz, la cabeza o la boca.', true, 'Son sistemas alternativos de entrada.', 440],
        ['El envejecimiento aumenta el interés por las discapacidades cognoscitivas.', true, 'También el aumento de las enfermedades degenerativas.', 442],
        ['Una web accesible también ayuda con poco ancho de banda o con reflejos en la pantalla.', true, 'Beneficia en muchas situaciones.', 448],
        ['La WAI pertenece a Microsoft.', false, 'La alberga el W3C.', 449],
        ['Las herramientas de reparación ayudan a quien diseña.', true, 'Los filtros y transformadores ayudan a los usuarios.', 453]
      ],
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
      vf: [
        ['En el diseño centrado en el usuario, este puede formar parte del equipo.', true, 'Se le implica tanto como sea posible.', 460],
        ['Un sistema interactivo debe permitir alcanzar una meta en un dominio de aplicación.', true, 'Es su objetivo.', 461],
        ['La satisfacción es un factor objetivo.', false, 'Es subjetivo: comodidad y actitud positiva.', 465],
        ['La usabilidad deja de importar cuando el producto sale al mercado.', false, 'Hay que seguir preguntando a los usuarios.', 469],
        ['La inspección la pueden hacer usuarios finales que conocen el dominio.', true, 'También especialistas y consultores.', 474],
        ['El recorrido cognitivo es idóneo en la etapa de diseño.', true, 'Suele hacerse con un prototipo.', 479],
        ['Una inspección de estándares solo revisa una parte de la interfaz.', false, 'Comprueba todos los puntos, de forma minuciosa.', 482],
        ['En un grupo de discusión no hace falta moderador.', false, 'Lo modera un ingeniero de factores humanos.', 489],
        ['Las entrevistas suelen ir de arriba a abajo.', true, 'De lo general a lo concreto.', 491],
        ['La entrevista se improvisa por completo.', false, 'Se prepara con un conjunto de preguntas básicas.', 492],
        ['El logging recoge datos de muchos usuarios de forma automática.', true, 'Por ejemplo, la frecuencia de los mensajes de error.', 499],
        ['En la medida de prestaciones los participantes hacen tareas reales.', true, 'Y representan a usuarios reales.', 502],
        ['«¿Comprará el producto?» es una medida de rendimiento.', false, 'Es subjetiva: predice el comportamiento.', 505],
        ['El método del conductor se usa con usuarios inexpertos.', true, 'Descubre qué información necesitan.', 509],
        ['La evaluación heurística tiene un coste alto.', false, 'Es la de coste bajo.', 514],
        ['La evaluación puede hacerse en el laboratorio o en el puesto de trabajo.', true, 'Conviene la participación activa del usuario.', 515]
      ],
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
      vf: [
        ['Los diseñadores son expertos en las habilidades psicológicas de los usuarios.', false, 'No lo son; por eso necesitan principios consensuados.', 519],
        ['Un principio indica el método exacto para lograr su objetivo.', false, 'Es abstracto y no especifica métodos.', 522],
        ['Simpson aconseja dejar el control a los usuarios.', true, 'Y no cargar la memoria de trabajo.', 523],
        ['Preece incluye reducir la carga cognitiva.', true, 'También estudiar a los usuarios y mantener la consistencia.', 524],
        ['La consistencia interna se refiere a otras aplicaciones del sistema.', false, 'Eso es la externa; la interna es dentro de la aplicación.', 528],
        ['El principio de evidencia de IBM pide objetos y controles visibles.', true, 'E intuitivos.', 534],
        ['Una directriz es más específica que un principio.', true, 'Y requiere menos experiencia para interpretarla.', 542],
        ['Los estándares facilitan una terminología común.', true, 'También el mantenimiento, la identidad y la formación.', 547],
        ['Un estándar de iure se aprueba en pocos días.', false, 'El proceso es complejo y puede durar años.', 549],
        ['El lenguaje C nació como estándar de facto.', true, 'ANSI C es su versión de iure.', 551],
        ['Las guías comerciales las producen los fabricantes.', true, 'Suelen ser estándares de facto.', 557],
        ['CDE es una interfaz gráfica para Windows.', false, 'Es para UNIX.', 565],
        ['La apariencia gráfica propia de Java Swing se llama Metal.', true, 'También puede imitar a Motif, Windows o MacOS.', 567],
        ['En CUA los usuarios controlan el diálogo.', true, 'Es uno de sus principios básicos.', 573]
      ],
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
    p.vf.push(...b.vf); p.huecos.push(...b.huecos); p.intruso = b.intruso;
    for (const tipo of ['relacionar', 'clasificar', 'ordenar']) (a[tipo] ||= []).push(...b[tipo]);
  }
})();
