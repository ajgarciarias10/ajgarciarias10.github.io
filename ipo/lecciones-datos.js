'use strict';
/* Lección a fondo: cada tema por apartados, con todo lo que entra y lo que suele confundirse.
   Resumen propio de IPO2627.pdf; las páginas de los apartados cubren el tema entero. */
const LECCIONES = {
  1: [
    { titulo: 'Qué es la IPO y qué busca', paginas: [16, 21], puntos: [
      'Se ocupa del diseño, la implementación y la evaluación de sistemas interactivos para personas, y estudia los fenómenos relacionados con ellos.',
      'Usuario: la persona que interactúa con un sistema informático. Interacción: cualquier intercambio de información entre persona y ordenador (Baecker y Buxton, 1987).',
      'Objetivos: mejorar la seguridad, utilidad, efectividad, eficiencia y usabilidad.',
      'Para lograr sistemas usables hay que comprender los factores psicológicos, ergonómicos, organizativos y sociales; desarrollar herramientas para los diseñadores; y conseguir una interacción eficiente, efectiva y segura.',
      'El sistema se diseña para los requisitos del usuario. El usuario no tiene que cambiar radicalmente su manera de ser.',
      'Más del 70 % del esfuerzo de desarrollo de las aplicaciones interactivas va a la interfaz (Gartner Group).'],
      trampas: [
      'Utilidad y usabilidad son dos objetivos distintos. La estética no está en la lista.',
      'El 70 % es esfuerzo de desarrollo, no tiempo de uso.'] },
    { titulo: 'La interfaz', paginas: [22, 26], puntos: [
      'En general, una interfaz es la superficie de contacto entre dos entidades. En la IPO son la persona y el ordenador.',
      'Son las partes del sistema con las que el usuario entra en contacto física y cognitivamente.',
      'Físico: teclado, ratón, pantalla. Cognitivo: lo que se presenta tiene que ser comprensible.'],
      trampas: [
      'Interfaz es el medio de contacto. Interacción es el intercambio que ocurre a través de ella.',
      'Una pantalla nítida con un mensaje incomprensible falla en lo cognitivo, no en lo físico.'] },
    { titulo: 'Disciplinas relacionadas', paginas: [27, 32], puntos: [
      'El esquema incluye psicología, diseño, sociología, ergonomía, programación, ingeniería del software e inteligencia artificial.',
      'Psicología: comportamiento y procesos mentales; cómo se procesa la información; métodos para evaluar la satisfacción. Ejemplo: colores y señales que guían la atención.',
      'Ergonomía: seguridad, eficiencia y fiabilidad; simplifica tareas y aumenta el bienestar. Controles espaciados, lo importante a la altura de los ojos, sin reflejos, colores distinguibles, postura, temperatura, tiempo y radiación. Ejemplo: ajustar letra y contraste contra la fatiga.',
      'Sociología: costumbres y tradiciones de los pueblos; tendencias culturales. Ejemplo: cómo usan las redes distintos grupos.',
      'Diseño: producción en serie de objetos útiles y visualmente agradables; muy importante para la usabilidad. Ejemplo: iconos consistentes.'],
      trampas: [
      'El color aparece en dos ejemplos: guiar la atención es psicología; reducir la fatiga es ergonomía.',
      'Evaluar la satisfacción es de la psicología. Aumentarla y dar bienestar es de la ergonomía.'] },
    { titulo: 'Qué es la usabilidad', paginas: [33, 37], puntos: [
      'Medida en que determinados usuarios pueden usar un producto para lograr objetivos específicos con efectividad, eficiencia y satisfacción en un contexto de uso dado.',
      'Para cumplir sus objetivos, un sistema debe ser usable y accesible para la mayor parte de la población.',
      'Problemas típicos: mala colocación de controles, etiquetas ambiguas, etiquetas que parecen botones y controles difíciles de recordar.',
      'Según Norman, el problema es orientar el producto a la tecnología y no a la persona.',
      'Fácil de aprender: hacer las tareas rápido y sin errores. Fácil de utilizar: usarlo de forma natural e intuitiva.'],
      trampas: [
      'Efectividad es lograrlo con precisión y plenitud. Eficiencia es lograrlo con el mínimo de recursos.',
      'La definición no vale para «cualquier usuario» ni «cualquier contexto».'] },
    { titulo: 'Aprendizaje y flexibilidad', paginas: [38, 41], puntos: [
      'Los ocho principios: facilidad de aprendizaje, flexibilidad, consistencia, robustez, recuperabilidad, tiempo de respuesta, adecuación de las tareas y disminución de la carga cognitiva.',
      'Aprendizaje: poco tiempo desde no conocer la aplicación hasta usarla con provecho, con ayuda también para usuarios intermedios. Debe ser sintetizable y familiar.',
      'Flexibilidad: multiplicidad de maneras de intercambiar información entre usuario y sistema.',
      'Sus cuatro parámetros: control del usuario, migración de tareas (corrector ortográfico), capacidad de sustitución (margen de una carta) y adaptabilidad (detectar secuencias repetidas).',
      'Dar control: deshacer, empezar y terminar operaciones, avisar si algo no se puede interrumpir, suspender una acción por otra y atajos para lo frecuente.'],
      trampas: [
      'Sintetizable: el usuario capta el cambio que produce una operación. Familiar: aprovecha lo que ya sabe.',
      'Migración cambia quién hace la tarea. Sustitución cambia un valor por otro equivalente. Adaptabilidad es un ajuste automático.'] },
    { titulo: 'El resto de principios', paginas: [42, 48], puntos: [
      'Consistencia: los mecanismos se usan siempre igual. Se logra con guías de estilo, un «look & feel» común y añadiendo funciones en vez de cambiar las conocidas.',
      'Robustez: lograr los objetivos con cualquier experiencia y en cualquier condición (sin ratón, con poca batería).',
      'Recuperabilidad: corregir una acción una vez reconocida como errónea.',
      'Tiempo de respuesta: el que necesita el sistema para mostrar sus cambios de estado. Debe ser soportable.',
      'Adecuación: permitir todas las tareas que el usuario quiere y en la forma en que las quiere hacer.',
      'Menos carga cognitiva: favorecer el reconocimiento; nada de abreviaturas y códigos complicados.'],
      trampas: [
      'Recuperabilidad es corregir después, no impedir el error antes.',
      'El tiempo de respuesta es del sistema, no del usuario.'] }
  ],
  2: [
    { titulo: 'Modelos mentales', paginas: [49, 58], puntos: [
      'La memoria no guarda la información de forma caótica, sino en estructuras semánticas. Las más relevantes para la IPO son los modelos mentales.',
      'Se forman con experiencia, entrenamiento y aprendizaje.',
      'Norman: el modelo que las personas tienen de sí mismas, de los otros, del entorno y de las cosas con las que interactúan.',
      'Son parciales (un ventilador), inestables (una app de mapas), inconsistentes (nube y disco duro) y a menudo acientíficos.',
      'Los errores aparecen cuando el sistema funciona de forma distinta al modelo. Se evita respetando las convenciones.'],
      trampas: [
      'Parcial: falta conocimiento. Inestable: cambia. Inconsistente: creencias incompatibles. Acientífico: superstición o mala interpretación.',
      'El error no se debe a no tener modelo, sino a que no coincide con el sistema.'] },
    { titulo: 'Procesamiento y sentidos', paginas: [59, 66], puntos: [
      'La Psicología Cognitiva estudia cómo se percibe, se almacena, se recupera y se aprende la información.',
      'Recorrido: sensores, memoria sensorial, atención, memoria de trabajo y memoria a largo plazo. La respuesta sale por los efectores.',
      'Entrada: vista, oído, tacto, gusto y olfato. Efectores: extremidades, dedos, ojos, cabeza y sistema vocal.',
      'Vista y oído tienen mayor incidencia; tacto y olfato, menor.'],
      trampas: [
      'Los ojos aparecen en los dos lados: perciben y también actúan.'] },
    { titulo: 'Color y brillo', paginas: [67, 73], puntos: [
      'Conos: color (rojo 64 %, verde 32 %, azul 2 %). Bastones: formas y visión nocturna. Distinguimos unos 7 millones de colores.',
      'El ojo es más sensible a verdes y amarillos y menos a los azules, que se ven mejor en la periferia. El texto fino en azul se ve borroso.',
      'Evitar rojo-verde, azul-amarillo, verde-azul y rojo-azul. Alto contraste, 5±2 colores, azul claro solo en fondos y blanco para la periferia.',
      'Luminosidad de más a menos: blanco, amarillo, cian, verde, magenta, rojo y azul. Fondo oscuro: blanco, cian o verde. Fondo claro: negro, rojo, azul o magenta.',
      'Afecta al 8 % de los hombres y al 1 % de las mujeres. Protanopia, sin rojo; deuteranopia, sin verde; tritanopia, sin azul.',
      'Más luminancia mejora la agudeza, pero si es muy alta aumenta el parpadeo.'],
      trampas: [
      'Tricromático anómalo tiene los tres conos y funcionan mal. Dicromático carece de uno. Monocromático solo tiene un tipo.'] },
    { titulo: 'Profundidad, atención, iconos y texto', paginas: [74, 80], puntos: [
      'Claves de la imagen: gradiente de textura, superposición, tamaño relativo, altura relativa, tamaño familiar y perspectiva lineal.',
      'Claves del sistema visual: disparidad binocular y paralaje de movimiento.',
      'Mayor ángulo visual, objeto más cerca. Depende del tamaño y de la distancia.',
      'La atención filtra la información. La guían los estímulos llamativos y el propio usuario, que va a las zonas de alto contenido informativo.',
      'Iconos: poca diferencia con el objeto real, misma posición, distinguibles y con una sola interpretación.',
      'Affordance: función que se percibe en la imagen. Requiere forma funcional, visibilidad y acción coherente.',
      'Texto: unas 250 palabras por minuto, letra de 9 a 12 puntos y líneas de 6 a 13 cm.'],
      trampas: [
      'Solo hay dos claves del sistema visual. Todas las demás están en la imagen.',
      '9–12 son puntos de letra y 6–13, centímetros de línea.'] },
    { titulo: 'Oído, tacto y olfato', paginas: [81, 86], puntos: [
      'Oído: de 20 Hz a 15 KHz. Se localiza el sonido por la diferencia de tiempo e intensidad entre los dos oídos.',
      'Tacto: importante en realidad virtual y para discapacidades visuales o auditivas; da realimentación al pulsar o arrastrar. Los dedos son lo más sensible.',
      'Termorreceptores, calor. Nocirreceptores, intensidad. Mecanorreceptores, presión.',
      'Cenestésico: posición del cuerpo. Vestibular: orientación, movimiento y aceleración. Ignorarlos en realidad virtual produce mareo.',
      'Olfato: conectado con las emociones, pero varía entre personas y pierde sensibilidad con la exposición.'],
      trampas: [
      'Cenestésico es dónde está mi cuerpo. Vestibular es cómo se mueve.'] },
    { titulo: 'Memoria sensorial y de trabajo', paginas: [87, 107], puntos: [
      'Sensorial: búfer de milésimas de segundo, una por sentido. Icónica (9 elementos, 250 ms) y ecoica.',
      'Atención selectiva: elegimos porque la capacidad es limitada. Lo no transferido se sobreescribe y se pierde.',
      'De trabajo: acceso en 70 ms, decae en unos 200 ms, capacidad de 7±2 unidades, variable y entrenable.',
      'Agrupar elementos en asociaciones aumenta la capacidad. Si la huella se forma mal, la asociación falla.',
      'Se recuerda mejor lo primero y lo último, y lo que tiene significado. Lo parecido se recuerda peor.',
      'Cajero: devolver la tarjeta antes que el dinero, para que no se dé por acabada la tarea.',
      'Dos tareas en el mismo almacén se estorban; en almacenes distintos, no. Un texto hablado interfiere con lo verbal; un ruido, no (Salamé y Baddeley).'],
      trampas: [
      '250 ms es la icónica, 200 ms lo que dura la de trabajo, 70 ms su acceso y 0,1 s el acceso a la de largo plazo.'] },
    { titulo: 'Memoria a largo plazo', paginas: [108, 115], puntos: [
      'Capacidad casi ilimitada, acceso más lento (0,1 s) y pérdidas más lentas.',
      'Procedimental: reglas de actuación condición-acción. Declarativa: episódica (hechos vividos en serie) y semántica (hechos y conceptos obtenidos de la experiencia).',
      'Se guarda refrescando la información.',
      'Técnicas: tiempo total, tiempo distribuido, información con significado y frases, mejor concretas.',
      'Olvido: decaimiento, pérdida por inferencia (lo nuevo borra lo antiguo) y factores emocionales. No está claro si olvidamos o solo cuesta recordar.',
      'Recuperación: recuerdo (reproducir) o reconocimiento (con pistas, menos complejo).'],
      trampas: [
      '«Ayer me atracó un extraño» es episódica. «No te fíes de los extraños» es semántica.',
      'Tiempo total: cuánto estudias. Tiempo distribuido: cómo lo repartes.'] }
  ],
  3: [
    { titulo: 'Metáforas verbales', paginas: [116, 124], puntos: [
      'Las metáforas comunican conceptos abstractos de forma familiar y accesible. La del escritorio la introdujo el Macintosh y cambió la usabilidad.',
      'Metáfora verbal: usar una palabra en otro sentido, con una relación de semejanza. Tiempo como dinero, ideas como guerra, web como navegación.',
      'Ante algo nuevo lo comparamos con lo conocido: lo que sabemos del dominio familiar se traspasa al no familiar.',
      'Ventaja: se aprende antes. Limitación: hay diferencias, como la tecla de retorno.',
      'Asimiladas las diferencias, el usuario construye un nuevo modelo mental.'],
      trampas: [
      'El traspaso va siempre de lo familiar a lo no familiar.'] },
    { titulo: 'Metáforas visuales y global', paginas: [125, 134], puntos: [
      'Metáfora visual: imagen que permite reconocer algo y, por extensión, comprender su propósito. Va desde un icono hasta la pantalla completa.',
      'Se entienden por intuición: conocimiento inmediato, sin inferencia ni razonamiento, conectado con procesos ya aprendidos.',
      'Diseñador y usuario deben compartir base cultural o la metáfora fallará.',
      'Metáfora global: da el marco a las demás, que deben integrarse en ella. El escritorio lo es.'],
      trampas: [
      'Intuición no es razonar muy rápido: es no razonar.',
      'La global es el marco, no la suma de las otras.'] },
    { titulo: 'El escritorio y el ordenador invisible', paginas: [135, 139], puntos: [
      'Fue la primera metáfora global y reproduce una oficina con sus objetos.',
      'Como en la realidad: abrir carpetas, meter unas en otras y moverlas.',
      'Propiedades ausentes: no pesan ni hacen ruido.',
      'Propiedades «mágicas»: un documento en dos carpetas, copiar conjuntos al instante y ordenar alfabéticamente.',
      'Se combina con el rollo (barra de desplazamiento), los menús y ventanas, y cortar y pegar (imprenta).',
      'Objetivo final: el ordenador invisible, sin esfuerzo cognitivo.'],
      trampas: [
      'Ausente es algo que el real tiene y el virtual no. Mágica es al revés.',
      'Carpetas dentro de carpetas no es magia.'] },
    { titulo: 'Cómo se crea una metáfora', paginas: [140, 148], puntos: [
      'Cinco fases: definición funcional, identificación de problemas del usuario, generación, evaluación y diseño de la metáfora.',
      'Definición funcional: qué puede hacer el sistema (requisitos) y qué puede hacer el usuario (tareas).',
      'Problemas: ver cómo usan funciones similares y enseñarles un prototipo.',
      'Generación: observar la manera tradicional. Son buenas candidatas las herramientas que hacen fácil lo que cuesta entender.',
      'Evaluación: volumen de estructura, aplicabilidad (falsas expectativas), representabilidad (visual, auditiva, palabras), adaptación a la audiencia y extensibilidad.',
      'Otra versión: identificar el tipo de comparación y estudiar el grado de ajuste.',
      'Errores: asociación inadecuada (vídeo para una impresora) y extensión no intuitiva (expulsar el disquete con la papelera).'],
      trampas: [
      'El prototipo se enseña al identificar problemas, no al evaluar.',
      'El diseño es la última fase: primero se escoge la metáfora y después se diseña.'] },
    { titulo: 'La fase de diseño y ejemplos', paginas: [149, 166], puntos: [
      'Diseñar la metáfora es hacer asociaciones: clases y atributos con objetos familiares; procesos y algoritmos con verbos de acción.',
      'Objetos: libro, álbum, agenda, escritorio, biblioteca. Actividades: visita, exploración, viaje. Lugares: casa, plaza, museo, ciudad, isla.',
      'Biblioteca de imágenes: escoger objetos, darles imagen, escoger verbos y darles imagen.',
      'Papelera: permite reciclar. Tijeras: su enlace con el portapapeles hay que aprenderlo. Bote de pintura: llena un objeto de color.',
      'Portapapeles: fácil de intuir, pero pobre; guarda una cosa, sin procedencia ni historial.'],
      trampas: [
      'La biblioteca es metáfora de objeto. El museo, de lugar. La visita, de actividad.'] }
  ],
  4: [
    { titulo: 'Ingeniería de la interfaz', paginas: [167, 173], puntos: [
      'Un sistema interactivo se caracteriza por el diálogo con el usuario. La interfaz se tiene en cuenta desde el principio y marca la impresión de la aplicación.',
      'Al usuario le interesa cómo usarla, no su estructura interna.',
      'Con el código hecho es muy difícil cambiar la interacción, salvo pequeños detalles, y la interfaz queda atada a los datos y funciones.',
      'Orden correcto: idea clara de la interfaz y la interacción y, después, especificaciones funcionales.',
      'Se usan técnicas de Ingeniería del Software modificadas. Aspectos: requisitos de interacción, análisis de tareas, prototipos y evaluación.'],
      trampas: [
      'La interfaz va antes que las especificaciones funcionales.'] },
    { titulo: 'Análisis de tareas', paginas: [174, 181], puntos: [
      'Tarea: unidad significativa de trabajo en la actividad de una persona sobre una aplicación.',
      'Beneficios: diseño consistente con el modelo conceptual del usuario; predecir el rendimiento y detectar problemas.',
      'Estudia la información necesaria, la terminología y los símbolos, y cómo se hacen las tareas actualmente.',
      'Preguntas: qué hacen las personas, sobre qué actúan y qué necesitan saber.',
      'Ejemplo de la TV: objetivo (grabar la película), información (canal, hora, duración) y acciones (identificar, comprobar el límite, grabar).',
      'Métodos: descomposición, basado en conocimiento y relaciones entre entidades.'],
      trampas: [
      'Orientado a objetos es el de relaciones entre entidades. El basado en conocimiento mira lo que sabe el usuario.'] },
    { titulo: 'Análisis jerárquico y GOMS', paginas: [182, 187], puntos: [
      'HTA: secuencia, selección (círculo), iteración (asterisco) y tarea unitaria (raya debajo). El plan fija orden y condiciones.',
      'GOMS (Card, Moran y Newell, 1983): describe las prestaciones de las tareas desde el punto de vista humano.',
      'Objetivos: lo que se quiere conseguir. Operadores: acciones básicas. Métodos: alternativas para un objetivo. Reglas de selección: cuál elegir.',
      'Cerrar ventana: experto, Alt-F4; si no, ratón; sistema bloqueado, Control-Alt-Supr.',
      'Implementación: tipos de interacción (posicionamiento, valor, texto, selección, arrastre), guías y estándares, entradas (petición, muestreo, evento), presentación y errores.'],
      trampas: [
      'Método es el camino. La regla de selección es el «si… entonces» que elige camino.'] },
    { titulo: 'Sketch y wireframe', paginas: [188, 202], puntos: [
      'Orden: sketch, wireframe, mockup y prototipo. Se puede obviar alguna fase.',
      'Sketch: primeros trazos en papel, tormenta de ideas. Sitúa logos, navegación, ayuda, redes y contenidos. Las anotaciones al margen sirven para otras interfaces.',
      'Wireframe: espacio, prioridad, funciones y comportamiento. Qué hace la pantalla, no cómo se ve.',
      'Consejos: grises, sin imágenes, un solo tipo de letra con varios tamaños. Jerarquía con tamaño, negrita y subrayado.',
      'Rejilla de 960 puntos, porque se divide entre 1, 2, 3, 4, 5, 6 y 12.',
      'Diseño adaptable: primero el más estrecho; móvil, tableta y escritorio.'],
      trampas: [
      'Un tipo de letra no significa un tamaño.'] },
    { titulo: 'Mockups y prototipos', paginas: [203, 222], puntos: [
      'Mockup: apariencia del producto, con color, tipografía, iconos y dimensiones. Generalmente estático. Alta fidelidad: casi el producto final. Media: transitorio.',
      'Fuertes: prueba el diseño sin código, es preciso para desarrolladores, flexible y fácil de presentar; ayuda al libro de estilo y al presupuesto.',
      'Débiles: demasiados efectos, sin rejilla ni alineación, sin versión adaptable, sin esquema de color.',
      'Prototipo: navegable y de alto detalle. Se prueban botones, formularios y experiencia. Necesario para pruebas de usabilidad.',
      'Puede obviarse en un blog o web sencilla. Lo crean diseño, cliente y desarrollo, a tamaño real y con navegación.'],
      trampas: [
      'Casi el producto final no significa que se pueda navegar.',
      'Sketch, wireframe y mockup son más abstractos y creativos. El prototipo lleva la idea a la vida.'] }
  ],
  5: [
    { titulo: 'Internacionalización y localización', paginas: [223, 232], puntos: [
      'Internacionalizar (i18n): diseñar para poder adaptarse a lenguas y regiones sin cambiar el código. Los textos están fuera y se cargan dinámicamente.',
      'Localizar (L10n): adaptar a una región concreta añadiendo componentes y traduciendo.',
      'Ventajas: un solo ejecutable, mercado mayor, recursos mejor usados, mantenimiento y nuevas localizaciones más baratos.',
      'Añadirlo al final puede hacer el programa menos estable.',
      'Se localizan texto, iconos, audio, ayuda, monedas, fechas, números, calendarios, medidas, colores, gráficos, teléfonos, direcciones y títulos honoríficos.'],
      trampas: [
      'i18n prepara. L10n adapta. Primero una y después la otra.'] },
    { titulo: 'Elementos de la interfaz', paginas: [233, 242], puntos: [
      'Cultura: «tan pronto como sea posible» es ya en Estados Unidos y quizá este mes en Latinoamérica. Cuidado con la mano izquierda, símbolos y vestimenta.',
      'Iconos dependientes: buzón, corrector ortográfico y tick.',
      'Occidente: negro, luto; blanco, matrimonio y nacimiento. Oriente: blanco, luto; rojo, matrimonio. Ni el semáforo es universal.',
      'Calendarios: gregoriano, budista, islámico, chino, hebreo. Formatos dd/mm/aaaa y mm/dd/aaaa.',
      'Números: 1,234.56 en EE. UU. y Reino Unido; 1.234,56 en la zona euro.',
      'Ordenación: tema complejo (la «ch» y la «ll», ya superado). Estados Unidos no usa el sistema métrico: milla y pulgada (2,54 cm).'],
      trampas: [
      'mm/dd/aaaa sigue siendo calendario gregoriano.'] },
    { titulo: 'Escrituras', paginas: [243, 248], puntos: [
      'Ideograma: significado propio, sin relación con la pronunciación. Fonética: cada letra representa sonidos.',
      'Tres sistemas: occidental, Oriente Medio y Extremo Oriente.',
      'Occidentales (latín, griego, cirílico): fonéticas, de izquierda a derecha, con mayúsculas y minúsculas y numeración arábiga.',
      'La latina es la más usada y añade J y W. La cirílica, en países eslavos y Asia central.',
      'Chino: 3.000 para conversar, 20.000 el conjunto estándar y 50.000 el extendido.'],
      trampas: [
      'Latín, griego y cirílico no son los tres sistemas: son las tres occidentales.'] },
    { titulo: 'Codificación', paginas: [249, 262], puntos: [
      'ASCII: 128 caracteres, para el inglés. Control: del 0 al 31 y el 127.',
      'SBCS: un octeto, hasta 256. Añade del 128 al 255. ISO 8859: -1 oeste, -2 este, -3 turco, -5 cirílico, -6 árabe, -7 griego, -8 hebreo.',
      'DBCS: 16 bits, 65.536 caracteres, para ideogramas. Mezcla caracteres de 1 octeto (ASCII) y de 2.',
      'Problemas: duplicidad, estándares inconsistentes y límite de 128 o 256.',
      'Unicode: universal, uniforme (ancho fijo de 16 bits) y no ambiguo. Compatible con ASCII y sin secuencias de escape. Más de 39.000 caracteres asignados.'],
      trampas: [
      'SBCS añade 128, no 256. DBCS no es siempre de dos octetos.'] },
    { titulo: 'Modelo de localización y guía técnica', paginas: [263, 284], puntos: [
      'Recursos localizados + código de la aplicación = producto localizado. Los recursos son datos (textos, gráficos, elementos regionales), nunca código. El código es común.',
      'Claves: extraer todo a un fichero aparte, organizar y documentar los ficheros, y crear un proceso de construcción.',
      'El texto crece: «mover» es «verschieben» en alemán (5 letras contra 11). Diálogos: 30 % de expansión.',
      'Barra de estado: la versión inglesa ocupa solo el 50 %. Menús: límite de 80 caracteres.',
      'La aceleradora puede no ser la inicial. En hebreo y árabe se invierte la presentación, controles incluidos.',
      'Documentar lo que se localiza y lo que no, hacer dos localizaciones en paralelo y tener herramientas.',
      'Java: Unicode, char de 16 bits, notación \\uxxxx y clase Locale.'],
      trampas: [
      '30 % es expansión de etiquetas. 50 %, barra de estado. 80, caracteres del menú.'] }
  ],
  6: [
    { titulo: 'Objetivos del diseño', paginas: [285, 289], puntos: [
      'Crear una interfaz transparente: no obstruye el acceso, da buena experiencia y casi no se detecta.',
      'Se logra mirando cada aspecto con sentido del conjunto y conjuntando el diseño funcional y el visual.',
      'Cada control tiene un aspecto acorde con su función y funciona de acuerdo con su aspecto.'],
      trampas: [
      'Transparente no es translúcida.'] },
    { titulo: 'Punto, línea, forma y luz', paginas: [290, 295], puntos: [
      'Elementos: punto, línea, forma, luz, color, tiempo, tamaño, formato y composición.',
      'Punto: el más simple, con fuerza atractiva; en secuencia da ritmo y dirección.',
      'Línea: organiza el espacio; crea textura, profundidad y movimiento; dirección y grosor dan expresividad.',
      'Forma: cuadrado, triángulo y círculo. Define y organiza el espacio.',
      'Luz: sugiere profundidad. El tono claro rodeado de oscuro se expande; el oscuro rodeado de claro se comprime.'],
      trampas: [
      'Expansión, claro. Compresión, oscuro.'] },
    { titulo: 'El color en la imagen', paginas: [296, 298], puntos: [
      'Tonalidad: longitud de onda. Saturación: cantidad de color. Luminosidad: cantidad de luz reflejada.',
      'Aditivo: combina luz, en pantallas. Sustractivo: pigmentos cian, magenta y amarillo, en papel.',
      'Claros, excéntricos; oscuros, concéntricos. Saturados, impacto; no saturados, sutileza. La percepción es subjetiva y cultural.',
      'Armonía: colores afines con variaciones suaves. Contraste: complementarios (rojo-verde, amarillo-violeta, azul-naranja).'],
      trampas: [
      'Demasiado contraste vibra y reduce la legibilidad.'] },
    { titulo: 'Tiempo, tamaño, formato y composición', paginas: [299, 303], puntos: [
      'El tiempo se simula con luz, contraste, textura y escala, o con una secuencia.',
      'El tamaño da peso visual, jerarquía y profundidad.',
      'Formatos horizontales, estáticos. Verticales y circulares, dinámicos.',
      'Principios de la composición: unidad y claridad. Diversidad y contraste dan dinamismo, pero complican.',
      'Zona inferior, estática y sólida. Superior, dinámica y llamativa. Izquierda, estable: admite más peso.'],
      trampas: [
      'Diversidad y contraste no son los principios.'] },
    { titulo: 'Modelos y uso del color', paginas: [304, 322], puntos: [
      'Percepción: HSV (artistas) y HLS (Tektronix). Presentación: RGB (monitores) y YIQ/YUV (televisión). CIE traduce, porque no hay correspondencia uno a uno.',
      'Simplicidad: 5±2 colores y un solo concepto por color.',
      'Consistencia: rojo en el frente, verde y amarillo en medio, azul en el fondo. Mismo significado en todas las pantallas.',
      'Claridad: colores estandarizados. Rojo, error; amarillo, advertencia; verde, progreso positivo.',
      'Lenguaje: uso común y cultural. Muchos colores puros causan fatiga.',
      'Marcus: azul para el fondo, secuencia espectral, pocos colores, brillantes para peligro o atención, y primero en blanco y negro.',
      'Murch: no extremos espectrales saturados juntos; no azul puro en texto fino; más brillo con la edad; la luz ambiental cambia los colores; no rojo y verde en la periferia; no distinguir por un solo color.'],
      trampas: [
      'Los dos desaconsejan colores adyacentes que solo difieran en el azul.',
      'Brillantes para llamar la atención es Marcus. Edad, periferia y daltonismo son Murch.'] },
    { titulo: 'Técnicas e iconos', paginas: [323, 349], puntos: [
      'Disposición (orden de lectura, cultural), énfasis (posición, color, texto), foco (lo que se ve antes) y alineación (la forma más fácil de mejorar la estética).',
      'Si todo pesa igual, la composición aburre y la navegación es difícil.',
      'Iconos desde Xerox Star: reaccionamos por instinto a las imágenes y ocupan poco. Representan objetos y funciones.',
      'Significado: contexto, función y forma representativa. Los más comprensibles combinan objeto concreto y abstracto.',
      'Similares (imagen análoga), ejemplares (un ejemplo), simbólicos (más abstracción) y arbitrarios (hay que aprenderlos).',
      'Incluir solo los detalles imprescindibles y diseñarlos en conjunto: menos esfuerzo, consistencia y estilo.'],
      trampas: [
      'Simbólico es abstracto pero con relación. Arbitrario no guarda relación.'] }
  ],
  7: [
    { titulo: 'Interacción, estilos y evolución', paginas: [350, 354], puntos: [
      'Evolución: texto, menús y navegación, manipulación directa y nuevos paradigmas (realidad virtual, ubicua y aumentada).',
      'Interacción multimodal: varios canales a la vez.',
      'Estilo: término genérico para las maneras de comunicarse con el ordenador (Preece, 1994).'],
      trampas: [
      'Estilo es cómo me comunico. Paradigma es el modelo del que derivan los sistemas.'] },
    { titulo: 'Línea de órdenes y menús', paginas: [355, 360], puntos: [
      'Órdenes: el primer estilo generalizado y todavía en uso. Palabras, abreviaturas, caracteres y teclas de función.',
      'Ventajas: flexible, iniciativa del usuario, rápida en tareas complejas, macros. Desventajas: memorización, sin indicación visual, mala gestión de errores. Mejor para expertos.',
      'Palabras enteras, más fáciles de recordar. Abreviaturas, más rápidas de ejecutar.',
      'Menús: jerárquicos, entre 3 y 8 opciones. Menos entrenamiento y tecleo, decisión estructurada.',
      'Lentos para expertos: atajos. Ocupan espacio: desplegables.'],
      trampas: [
      'El número de opciones no es 7±2, sino de 3 a 8.'] },
    { titulo: 'Interacción por voz', paginas: [361, 369], puntos: [
      'Reconocimiento: palabras aisladas (con pausas) o voz continua; dependiente (con entrenamiento) o independiente de quien habla.',
      'Síntesis por concatenación: une grabaciones; falla la entonación. Por reglas: fonemas, vocabulario indefinido, sin voz humana directa.',
      'Identificar: quién es, entre voces conocidas. Verificar: confirmar que es quien dice («mi voz es mi contraseña»).',
      'Reconocer deja las manos libres. Sintetizar deja los ojos libres.',
      'Lenguaje natural: del vocabulario limitado a los LLM. Problemas: argots, voces y diálogos de aclaración.',
      'El sonido debe relacionarse con lo que representa; puede ser natural o musical.'],
      trampas: [
      'Manos libres, reconocimiento. Ojos libres, síntesis.'] },
    { titulo: 'Manipulación directa', paginas: [370, 371], puntos: [
      'Shneiderman: representación continua de objetos y acciones; se manipulan objetos en lugar de escribir órdenes; acciones rápidas, incrementales y reversibles, con efecto inmediato.',
      'Posible por las pantallas de alta resolución y los apuntadores. Xerox Star y Macintosh. Entorno WIMP: ventanas, iconos, menús y punteros.',
      'Beneficios: novatos aprenden antes, expertos trabajan rápido y el resultado se ve.',
      'Problemas: más recursos, no toda tarea tiene objeto concreto y no toda acción se puede hacer directamente.'],
      trampas: [
      'Reversibles e incrementales: las dos palabras que suelen cambiar.'] },
    { titulo: 'Agentes y asistentes', paginas: [372, 380], puntos: [
      'La manipulación directa exige controlarlo todo. En la asistida, el usuario coopera y delega.',
      'Agente: autonomía (segundo plano, observa), inteligencia (iniciativa, se adapta) y uso personal (aprende, no insiste). Puede modificar objetos sin instrucciones.',
      'Propiedades de la aplicación. Programable: el agente llama a sus órdenes. Controlable: informa de lo que pide el usuario. Examinable: se revisan sus estructuras de datos.',
      'Asistente: lo activa el usuario, explica qué hacer, es flexible y puede aprender.'],
      trampas: [
      'El agente tiene iniciativa y es más discreto. El asistente espera a que lo llamen.'] },
    { titulo: 'Paradigmas', paginas: [381, 406], puntos: [
      'Son cuatro: sobremesa, realidad virtual, computación ubicua y realidad aumentada.',
      'Virtual: presencia física directa, tres dimensiones e interacción natural. Desventajas: coste y cansancio.',
      'Ubicua: Weiser, Xerox PARC, 1991. Muchos dispositivos pequeños en red; ordenador invisible. Necesita equipos baratos, programas ubicuos y red. Desventajas: privacidad, pérdida del entorno real e información oculta.',
      'Aumentada: usa el entorno como entrada implícita y reduce interacciones. El mundo es la interfaz.',
      'Corrientes: superponer información con gafas, o hacer participar objetos cotidianos.',
      'Líneas: superficies interactivas, bits y átomos, medio ambiente y ordenadores corporales.',
      'Futuro: coexistirán prácticamente todos los estilos.'],
      trampas: [
      'La aumentada lleva la información al mundo. La virtual lleva el mundo al ordenador.'] }
  ],
  8: [
    { titulo: 'Por qué accesibilidad', paginas: [407, 417], puntos: [
      'Usabilidad universal: que nadie quede limitado por sus diferencias. No se diseña solo para un grupo.',
      'Interés creciente: sube la edad media, la edad se relaciona con limitaciones y más gente accede a los sistemas.',
      'Discapacidad: diferencia individual que supera un límite más o menos arbitrario. Muchas personas las tienen en algún grado.',
      'Diferencias de hasta 1:20 en un grupo de 30 (Egan, 1988). Uno de cada cinco estadounidenses, según Microsoft.',
      'La mayoría de desarrolladores cree que sus productos ya son universales. Muchos gobiernos exigen requisitos.'],
      trampas: [
      'El límite es arbitrario, no objetivo.'] },
    { titulo: 'Diseño universal', paginas: [418, 420], puntos: [
      'Productos usables por el rango más amplio de personas y situaciones, comercialmente practicables, sin adaptación ni diseño especializado.',
      '1. Equitativo: usable y de precio razonable. 2. Flexible: gustos y habilidades distintos.',
      '3. Simple e intuitivo: sin importar experiencia, idioma o concentración. 4. Información perceptible: en cualquier condición.',
      '5. Tolerancia para el error: minimizar incidentes y consecuencias. 6. Esfuerzo físico mínimo. 7. Tamaño y espacio para aproximarse, alcanzar y usar.'],
      trampas: [
      'Equitativo, para todos y asequible. Flexible, a gusto de cada cual.',
      'Tolerar errores es minimizarlos, no eliminarlos.'] },
    { titulo: 'Discapacidades visuales', paginas: [421, 437], puntos: [
      'Daltonismo: protanopia sin rojo, deuteranopia sin verde, tritanopia sin azul. No codificar nada importante solo con color, usar colores distinguibles y comprobar.',
      'Visión reducida: dejar usar los gráficos hasta donde se pueda.',
      'Ceguera: cambiar de canal. Salidas: voz sintetizada y tabletas Braille. La información pasa a ser verbal.',
      'Los revisores de pantalla leen las etiquetas de texto que ponen los programadores.',
      'El teclado es la entrada más importante. Todo debe poder alcanzarse con él.'],
      trampas: [
      'Braille y voz son salida. Teclado es entrada.'] },
    { titulo: 'Auditivas, de movimiento y cognoscitivas', paginas: [438, 445], puntos: [
      'Auditivas: pocos problemas, porque dominan las claves visuales. Riesgo en las alertas sonoras: pasar a texto. Lengua de signos desde el nacimiento: vocabulario más reducido.',
      'Movimiento: mover un puntero, pulsar dos teclas o mantener una. Teclado completo o entrada por voz, cabeza o boca. Las etiquetas sirven para la voz.',
      'Cognoscitivas: envejecimiento y enfermedades degenerativas. Recetas: sencillez y evaluación con personas apropiadas.',
      'Beneficia a todos. Conducir equivale a no ver; biblioteca, a no oír; vehículo que se balancea, a manualidad limitada; pánico, a cognición limitada; otro idioma, a no leer.'],
      trampas: [
      'La segunda receta es evaluar con personas apropiadas, no usar colores.'] },
    { titulo: 'Accesibilidad web y comprobación', paginas: [446, 456], puntos: [
      'WAI: iniciativa del W3C. Asegura tecnologías accesibles, desarrolla guías y herramientas, difunde y coordina.',
      'WCAG: contenido. ATAG: herramientas de autor. UAAG: agentes de usuario (navegadores, reproductores, plug-ins).',
      'WCAG 2.1: principios, directrices, criterios de éxito (con niveles de conformidad) y técnicas.',
      'Herramientas: evaluación (informe), reparación (ayuda a quien diseña), filtros y transformadores (modifican la página para el usuario).',
      'Comprobar: listas de recomendaciones, solo teclado, ampliación de pantalla y cambio de letra.'],
      trampas: [
      'Reparación es para el diseñador. Filtro es para el usuario.'] }
  ],
  9: [
    { titulo: 'Usabilidad y diseño centrado en el usuario', paginas: [457, 469], puntos: [
      'Se implica al usuario todo lo posible, incluso en el equipo. Se observa su trabajo y se evalúan prototipos en todo el ciclo.',
      'Efectividad: precisión y plenitud; se asocia a facilidad de aprendizaje, errores y recuerdo. Eficiencia: rapidez con mínimos recursos. Satisfacción: comodidad y actitud, subjetiva.',
      'Se basa en el usuario, el contexto de uso, sus necesidades y que él decide qué es fácil.',
      'Reduce costes de producción, mantenimiento y uso, y mejora la calidad. NCR: 25 % más de producción y 25 % menos de errores.',
      'Se considera antes, durante y después, con el producto ya en el mercado.'],
      trampas: [
      'Los errores y el aprendizaje van con la efectividad, no con la eficiencia.'] },
    { titulo: 'Inspección', paginas: [470, 482], puntos: [
      'Tres familias: inspección, indagación y test.',
      'Heurística: de 3 a 5 evaluadores expertos contra principios reconocidos.',
      'Las diez: 1 estado visible, 2 lenguaje del usuario, 3 control y libertad, 4 consistencia, 5 prevenir errores, 6 minimizar memoria, 7 flexibilidad y eficiencia, 8 diseño minimalista, 9 ayudar con los errores, 10 ayuda y documentación.',
      'Recorrido cognitivo: evaluadores hacen tareas y miran comprensión y aprendizaje. Idóneo en diseño, con prototipo de papel o software, escenario, tareas y usuarios.',
      'Inspección de estándares: un experto comprueba todos los puntos de un estándar de facto o de iure.'],
      trampas: [
      'Deshacer es control y libertad, no prevención. Opciones a la vista es memoria, no estado.'] },
    { titulo: 'Observar, reunir y registrar', paginas: [483, 489], puntos: [
      'Indagación: hablar con los usuarios, observarlos y preguntarles. Indispensable en etapas tempranas.',
      'Observación de campo: en su lugar de trabajo, al inicio y en la prueba. Preguntar y observar.',
      'Artefactos: objetos físicos en uso. Afloramientos: rasgos que caracterizan el sitio.',
      'Grupo de discusión: de 6 a 9 usuarios, moderado por un ingeniero de factores humanos. Surgen reacciones e ideas espontáneas.'],
      trampas: [
      'Formulario, artefacto. Tamaño del cubículo o uniforme, afloramiento.'] },
    { titulo: 'Entrevistas, cuestionarios y logging', paginas: [490, 499], puntos: [
      'Interrogar da el punto de vista del usuario, pero es subjetivo y dificulta encontrar alternativas de diseño.',
      'Entrevista: de arriba a abajo, preparada pero adaptable; preferencias y actitudes. Cuestionario: menos flexible, más gente y más rigor.',
      'Pretest (perfil), postarea (cada tarea) y postest (al acabar todas).',
      'Preguntas: general, abierta, escalar, opción múltiple y ordenada.',
      'Logging: estadísticas automáticas de uso real, de muchos usuarios.'],
      trampas: [
      'El logging es indagación, no test.'] },
    { titulo: 'Test y medidas', paginas: [500, 509], puntos: [
      'Usuarios representativos hacen tareas reales y los evaluadores observan.',
      'Rendimiento: contar acciones visibles (tiempo, errores, consultas). Subjetivas: opiniones, preferencias y predicciones.',
      'Elegir tareas problemáticas, por experiencia, habituales o difíciles de recuperar tras un error.',
      'Resultados: problemas, datos cuantitativos, comentarios y notas. Se buscan problemas del producto y del proceso.',
      'Pensar en voz alta: modelo mental y terminología. Con dos usuarios, interacción constructiva.',
      'Retrospectivo: revisar el vídeo con el usuario. Conductor: guiar a usuarios inexpertos, que pueden preguntar.'],
      trampas: [
      'Constructiva son dos usuarios, no usuario y evaluador.'] },
    { titulo: 'Coste y conclusiones', paginas: [510, 515], puntos: [
      'Criterios: personal necesario, tiempo de recogida y análisis, y necesidad de coordinación.',
      'Bajo: solo la evaluación heurística.',
      'Alto: grupos de discusión, medida de prestaciones y pensar en voz alta.',
      'Medio: todo lo demás, como recorrido cognitivo, observación, entrevistas, cuestionarios y logging.',
      'Se evalúa durante todo el ciclo, en laboratorio o en el puesto de trabajo, con participación activa.'],
      trampas: [
      'El recorrido cognitivo es medio, aunque no participen usuarios.'] }
  ],
  10: [
    { titulo: 'Principios y directrices', paginas: [516, 529], puntos: [
      'Los diseñadores no son expertos en psicología: necesitan principios consensuados, que se plasman en reglas y guías.',
      'Principio: sentencia muy amplia, basada en investigación, abstracta y sin método.',
      'Simpson (1985): definir usuarios, dejarles el control, minimizar su trabajo, sencillez, consistencia, realimentación y no abusar de las memorias.',
      'Preece (1994): estudiar usuarios, reducir carga cognitiva, ingeniería para el error humano, consistencia y claridad.',
      'Mandel (1997): control del usuario, menos carga de memoria e interfaz consistente.',
      'Consistencia interna: dentro de la aplicación. Externa: con el sistema y otras aplicaciones.',
      'Dix: facilidad de aprendizaje, flexibilidad y robustez.'],
      trampas: [
      'Atajos, opciones por defecto y metáforas son «memoria» en Mandel. Teclado y ratón o personalizar son «control».'] },
    { titulo: 'Los principios de IBM y las directrices', paginas: [530, 542], puntos: [
      'Simplicidad: no sacrificar usabilidad por funcionalidad. Apoyo: control y asistencia. Familiaridad: conocimiento previo. Evidencia: visible e intuitivo.',
      'Estímulo: acciones previsibles y reversibles. Satisfacción: progreso y logro. Disponibilidad: cualquier objeto en cualquier momento.',
      'Seguridad: evitar errores con ayuda. Versatilidad: varias técnicas de interacción. Personalización: adaptar la interfaz. Afinidad: parecerse a lo cotidiano.',
      'Directriz: objetivo más específico derivado de un principio. Recomienda acciones y exige menos experiencia para interpretarla.'],
      trampas: [
      'Conocimiento previo es familiaridad, no satisfacción. Parecerse a lo cotidiano es afinidad.',
      'Versatilidad es elegir cómo interactuar. Personalización es cambiar la interfaz.'] },
    { titulo: 'Estándares', paginas: [543, 553], puntos: [
      'Estándar: requisito, regla o recomendación acordado por profesionales autorizados; local, nacional o internacional.',
      'Beneficios: terminología, mantenimiento, identidad, menos formación, salud y seguridad.',
      'De iure: comités con estatus legal. Documento preliminar, enmiendas y aprobación. ISO, IEC, ANSI, IEEE, CEN, W3C. Ejemplo: ANSI C.',
      'De facto: éxito o gran difusión. X-Windows, lenguaje C y CUA.',
      'ISO/IEC 9126 calidad; 9241 ergonomía de terminales; 10741 diálogos; 11581 iconos; 11064 centros de control; 13406 paneles planos; 13407 diseño centrado en la persona.'],
      trampas: [
      'C es de facto. ANSI C, de iure.'] },
    { titulo: 'Guías comerciales y CUA: presentación y acciones', paginas: [554, 579], puntos: [
      'Las guías aseguran consistencia («look and feel»). Comerciales: de fabricantes, en general de facto y a bajo nivel.',
      'CUA: IBM y Microsoft, 1987. Consistencia dentro y entre aplicaciones. CDE: interfaz para UNIX. Java: Metal.',
      'Principios de CUA: el usuario controla el diálogo, desarrolla un modelo conceptual, metáforas, consistencia y transparencia.',
      'Sobremesa: se ven carpetas y documentos, no programas y archivos.',
      'Tres niveles: presentación, acciones e interacción. Los objetos son el centro de atención.',
      'Menús desplegables y en cascada, sin pasar de dos niveles. Diálogos: móviles, de tamaño fijo, con botones y sin menús. La elipsis los anuncia.',
      'Modal: hay que completarla. No modal: se puede seguir. Caja de mensajes: solo muestra mensajes.'],
      trampas: [
      'Móvil no es redimensionable.'] },
    { titulo: 'CUA: interacción, componentes y ayuda', paginas: [580, 591], puntos: [
      'Seleccionar y actuar: primero el objeto y luego la acción, con resultado visible.',
      'Teclado: líneas discontinuas para seleccionar campos y cursor de texto para escribir. Ratón: puntero.',
      'Énfasis: de cursor, de selección, de no disponible y de estado actual.',
      'Acciones comunes: abrir fichero, imprimir y tipo de letra.',
      'Componentes: botones de radio, comprobación y pulsables; cajas de grupo, texto, lista y combinación; indicador de progreso.',
      'Ayuda: F1, botón o menú. Contextual, tutorial y glosario.'],
      trampas: [
      'Primero el objeto, después la acción.'] },
    { titulo: 'Guías web, corporativas y uso', paginas: [592, 602], puntos: [
      'Web: faltan interfaces comunes y se busca ser atractivo y diferente. Guías de Apple, Sun, IBM, W3C, Yale…',
      'Corporativa: se escoge una comercial y se amplía con características propias.',
      'Seguir una guía no garantiza la usabilidad, pero aporta más ventajas que desventajas.',
      'Ayudas a los equipos: ejemplos, guías dentro de las herramientas y formación.',
      'Facilitan diseñar y aprender, y reducen errores.'],
      trampas: [
      'Una guía corporativa no se hace desde cero.'] }
  ]
};
