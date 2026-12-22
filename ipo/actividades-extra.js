'use strict';
/* Más preguntas rápidas y casos para clasificar. Los puntos que faltaban se detectaron comparando el banco con
   una batería de preguntas de una compañera; las frases son propias y cada una está comprobada en IPO2627.pdf.
   Mismo formato que PREGUNTAS_RAPIDAS y ACTIVIDADES, a las que se añaden. */
(() => {
  const vf = {
    1: [
      ['Según Norman, las cosas son difíciles de usar porque el producto se orienta a la tecnología y no al usuario.', true, 'Es el problema que señala en «The invisible computer».', 36],
      ['La interfaz solo incluye lo que el usuario toca: teclado, ratón y pantalla.', false, 'También hay contacto cognitivo: lo que se presenta debe ser comprensible.', 26],
      ['Una aplicación usable permite centrarse en la tarea, no en la aplicación.', true, 'Es la idea de software usable.', 37],
      ['Para reducir la carga cognitiva conviene que el usuario recuerde abreviaturas y códigos.', false, 'No debe tener que recordarlos: hay que favorecer el reconocimiento.', 47],
      ['El tiempo de respuesta es lo que tarda el usuario en contestar al sistema.', false, 'Es lo que tarda el sistema en mostrar los cambios de estado al usuario.', 45],
      ['La sociología ayuda a la IPO a reflejar las costumbres y tendencias culturales.', true, 'Por ejemplo, al analizar cómo usan las redes distintos grupos.', 31]
    ],
    2: [
      ['A una persona con deuteranopia le faltan los conos del rojo.', false, 'Le faltan los del verde. Los del rojo faltan en la protanopa.', 72],
      ['Los problemas de visión del color son más comunes en hombres que en mujeres.', true, 'Afectan al 8 % de los hombres y al 1 % de las mujeres.', 72],
      ['En una pantalla conviene combinar colores oponentes, como rojo y verde.', false, 'Debe evitarse: rojo-verde, azul-amarillo, verde-azul y rojo-azul.', 70],
      ['La disparidad binocular es una clave de profundidad que da el sistema visual, no la imagen.', true, 'Las de la imagen son la superposición, el tamaño relativo o la perspectiva.', 74],
      ['Cuanto mayor es el ángulo visual de un objeto, más lejos lo percibimos.', false, 'Mayor ángulo visual significa más cerca.', 75],
      ['Los tipos de letra más legibles están entre 9 y 12 puntos.', true, 'Y las líneas, entre 6 y 13 cm.', 80],
      ['El sentido vestibular informa de la orientación, el movimiento y la aceleración.', true, 'El cenestésico informa de la posición del cuerpo y las extremidades.', 84],
      ['Los mecanorreceptores de la piel detectan el calor.', false, 'Detectan la presión; el calor, los termorreceptores.', 83],
      ['El olfato interesa a la IPO porque está conectado con el procesamiento de las emociones.', true, 'De ahí las «interfaces emocionales».', 85],
      ['Música de fondo con letra puede interferir al trabajar con información verbal.', true, 'Aunque no se le preste atención. Un ruido sin habla no afecta.', 107],
      ['El cajero debe entregar el dinero antes de devolver la tarjeta.', false, 'Al revés: así no se olvida la tarjeta al lograr el objetivo principal.', 104],
      ['Recordar algo es un proceso más sencillo que reconocerlo.', false, 'Reconocer es menos complejo, porque la información da pistas.', 114]
    ],
    3: [
      ['El objetivo final de las metáforas es hacer el ordenador invisible para el usuario.', true, 'La metáfora puede no requerir ningún esfuerzo cognitivo.', 139],
      ['Arrastrar el disquete a la papelera para expulsarlo es un buen uso de la metáfora.', false, 'Es una extensión con funciones no intuitivas: parece que se borra.', 148],
      ['La definición funcional estudia qué puede hacer el sistema y qué puede hacer el usuario.', true, 'Análisis de requisitos y análisis de tareas.', 142],
      ['Las mejores candidatas a metáfora son las herramientas ligadas a lo que el usuario entiende con facilidad.', false, 'Son las que envuelven lo que le resulta difícil: así lo hacen fácil.', 144],
      ['La metáfora ideal tiene representación visual, auditiva y palabras asociadas.', true, 'Es el criterio de representabilidad.', 145],
      ['Cortar y pegar proceden del diseño de páginas en una imprenta.', true, 'Es una metáfora combinada con la del escritorio.', 138]
    ],
    4: [
      ['Terminado el código, las características de la interacción se cambian con facilidad.', false, 'Es muy difícil, salvo pequeños detalles. Por eso la interfaz se piensa al principio.', 171],
      ['En un wireframe se recomienda usar un solo tipo de letra, aunque con distintos tamaños.', true, 'Tampoco colores (solo grises) ni imágenes.', 197],
      ['En un wireframe se usa color para distinguir los niveles de información.', false, 'Se usan tamaño, negrita y subrayado; el color no.', 200],
      ['Al hacer un mockup, llenarlo de efectos y detalles es una ventaja.', false, 'Es un punto débil: hay que quitar lo que no aporte valor.', 210],
      ['Petición, muestreo y evento son formas de gestionar las entradas del usuario.', true, 'Es uno de los factores de la implementación.', 187],
      ['Los prototipos permiten que el usuario participe desde las primeras fases.', true, 'Así puede evaluar el diseño antes de que exista el sistema final.', 189]
    ],
    5: [
      ['Es mejor añadir el soporte internacional cuando el programa ya está acabado.', false, 'Puede hacerlo menos estable que si se hace durante el desarrollo.', 231],
      ['El mismo ejecutable de un programa internacionalizado funciona en todo el mundo.', true, 'Es una de sus ventajas.', 231],
      ['Un ideograma representa un sonido concreto.', false, 'Representa un significado, sin relación con la pronunciación. El sonido, las letras fonéticas.', 244],
      ['ASCII consta de 128 caracteres y fue creado para el inglés.', true, 'Por eso se queda corto con otros idiomas.', 251],
      ['Las escrituras de Extremo Oriente necesitan un mapa de doble octeto (DBCS).', true, 'Usan ideogramas: 16 bits dan 65.536 posiciones.', 255],
      ['En el formato euro, 1.234,56 € usa la coma para los decimales.', true, 'En Estados Unidos sería $ 1,234.56.', 240],
      ['La tecla aceleradora de un menú debe ser siempre la inicial de la palabra.', false, 'Al traducir puede dar problemas: hay que permitir que sea otra.', 277],
      ['Conviene hacer dos localizaciones en paralelo para evaluar la internacionalización.', true, 'Así se ve pronto qué no se ha preparado bien.', 281],
      ['Las escrituras latina, griega y cirílica son fonéticas y se leen de izquierda a derecha.', true, 'Son las tres escrituras occidentales.', 245]
    ],
    6: [
      ['Los formatos horizontales son más estáticos que los verticales.', true, 'Los verticales y circulares son más dinámicos.', 301],
      ['Los colores claros son concéntricos y los oscuros, excéntricos.', false, 'Es al revés.', 297],
      ['Un tono claro parece más claro cerca de un tono oscuro.', true, 'Y además se expande.', 295],
      ['La zona inferior de una composición suele ser más estática y sólida que la superior.', true, 'La superior es más dinámica y llamativa.', 303],
      ['Diseñar los iconos uno a uno asegura más consistencia que diseñarlos en conjunto.', false, 'Un conjunto coordinado asegura consistencia y reduce el esfuerzo.', 332],
      ['Los iconos que combinan un objeto concreto y uno abstracto son los más comprensibles.', true, 'Son una de las tres formas representativas.', 328],
      ['Usar varios colores puros o muy saturados causa fatiga visual.', true, 'Obliga al ojo a reenfocar constantemente.', 315],
      ['Si todos los elementos tienen el mismo peso, la navegación es más fácil.', false, 'La composición es aburrida y la navegación, difícil.', 324],
      ['El orden de lectura de una pantalla es el mismo en todas las culturas.', false, 'Varía según la cultura, y afecta a la disposición.', 324]
    ],
    7: [
      ['Un menú debería tener entre 3 y 8 opciones.', true, 'Es el número ideal que da el temario.', 359],
      ['Los menús son lentos para usuarios experimentados; se compensa con atajos de teclado.', true, 'Y el espacio que ocupan, con menús desplegables.', 360],
      ['La síntesis de voz por reglas une grabaciones de voz humana.', false, 'Eso es la concatenación. Por reglas se usan fonemas, sin voz humana directa.', 362],
      ['Reconocer palabras aisladas exige hacer pausas entre ellas.', true, 'El reconocimiento de voz continua no las requiere.', 361],
      ['Verificar por voz es averiguar quién habla entre muchas voces conocidas.', false, 'Eso es identificar. Verificar es comprobar que es quien dice ser.', 364],
      ['La síntesis de voz deja los ojos libres; el reconocimiento, las manos.', true, 'Por eso sirven cuando mirar o teclear no es práctico.', 366],
      ['En la línea de órdenes, las abreviaturas son más fáciles de recordar que las palabras enteras.', false, 'Son más rápidas de ejecutar; las palabras enteras se recuerdan mejor.', 357]
    ],
    8: [
      ['Para usuarios sordos, un aviso que solo suena es suficiente.', false, 'La información sonora también debe darse en texto o de forma visual.', 438],
      ['Quien usa lengua de signos desde su nacimiento puede manejar un vocabulario escrito más reducido.', true, 'Hay que cuidar el vocabulario de la interfaz.', 439],
      ['Los lectores de pantalla describen los gráficos con etiquetas que ponen los programadores.', true, 'Son textos cortos que explican su significado.', 436],
      ['Las dos recetas para las discapacidades cognoscitivas son la sencillez y la evaluación con personas apropiadas.', true, 'Son las únicas que da el temario.', 443],
      ['Una interfaz completa por teclado ayuda a personas con problemas de movimiento.', true, 'Suele ser más sencillo que un apuntador como el ratón.', 441],
      ['Una persona que conduce está en una situación parecida a la de quien no ve la pantalla.', true, 'Tiene los ojos ocupados: por eso la accesibilidad beneficia a todos.', 445]
    ],
    9: [
      ['Una entrevista llega a más gente que un cuestionario.', false, 'El cuestionario llega a un grupo más numeroso, aunque es menos flexible.', 493],
      ['El cuestionario postarea recoge opiniones sobre cada tarea.', true, 'El postest, después de completar todas; el pretest recoge el perfil.', 493],
      ['Una pregunta abierta puede descubrir errores no previstos.', true, 'Recoge información general y subjetiva.', 494],
      ['La evaluación solo se hace al final, con el producto acabado.', false, 'Debe hacerse durante todo el ciclo de vida.', 515],
      ['Los sistemas usables reducen los costes de mantenimiento y apoyo.', true, 'Requieren menos entrenamiento y soporte.', 467],
      ['Son los diseñadores quienes determinan cuándo un producto es fácil de usar.', false, 'Son los usuarios.', 466],
      ['Los aceleradores ayudan al usuario experto sin estorbar al inexperto.', true, 'Es la heurística de flexibilidad y eficiencia de uso.', 477]
    ],
    10: [
      ['El principio de estímulo de IBM pide acciones previsibles y reversibles.', true, 'Deben producir el resultado que el usuario espera.', 535],
      ['Según IBM, la simplicidad es no sacrificar la usabilidad por la funcionalidad.', true, 'Es el primero de sus principios.', 531],
      ['El principio de versatilidad de IBM permite adaptar la interfaz a las necesidades del usuario.', false, 'Eso es la personalización. La versatilidad es soportar varias técnicas de interacción.', 539],
      ['La revelación progresiva evita abrumar al usuario.', true, 'Mandel la incluye para reducir la carga de memoria.', 527],
      ['En CUA, el clic y el doble clic pertenecen al nivel de presentación.', false, 'Pertenecen al de interacción; la presentación es el aspecto visual.', 586],
      ['Una guía corporativa parte de una guía comercial y le añade características propias.', true, 'Así se crea una imagen coherente de la organización.', 597],
      ['En CUA, la tecla F1 abre la ayuda.', true, 'También el botón y el menú de ayuda.', 591],
      ['Un estándar representa el acuerdo de un grupo de profesionales autorizados.', true, 'Puede ser local, nacional o internacional.', 544]
    ]
  };
  const huecos = {
    1: [['Software usable es el fácil de aprender y fácil de ___.', ['utilizar', 'programar', 'vender'], 37]],
    2: [
      ['Al dicromático tritanopa le faltan los conos del ___.', ['azul', 'rojo', 'verde'], 72],
      ['Leemos unas ___ palabras por minuto en buenas condiciones.', ['250', '100', '600'], 80],
      ['La ___ funciona como un filtro de la información que se va a analizar.', ['atención', 'memoria', 'visión'], 77],
      ['La conciencia de la posición del cuerpo es el sentido ___.', ['cenestésico', 'vestibular', 'háptico'], 84]
    ],
    3: [
      ['Usar un reproductor de vídeo para controlar una impresora es una asociación ___.', ['inadecuada', 'global', 'transparente'], 147],
      ['Tras generar varias metáforas, se ___ para elegir la más adecuada.', ['evalúan', 'combinan', 'traducen'], 145]
    ],
    4: [
      ['Las ___ ayudan a ordenar gráficos, texto e imágenes en un wireframe.', ['rejillas', 'heurísticas', 'metáforas'], 198],
      ['Para hacer pruebas de usabilidad son necesarios los ___.', ['prototipos', 'sketches', 'wireframes'], 190]
    ],
    5: [
      ['Un mapa de un solo octeto (SBCS) admite hasta ___ caracteres.', ['256', '128', '65.536'], 252],
      ['El límite recomendado para un menú es de ___ caracteres.', ['80', '30', '256'], 277],
      ['Los tres sistemas de escritura son occidental, Oriente Medio y Extremo ___.', ['Oriente', 'Norte', 'Occidente'], 244]
    ],
    6: [
      ['Los principios de la composición son unidad y ___.', ['claridad', 'contraste', 'simetría'], 302],
      ['El elemento más simple de la imagen es ___.', ['el punto', 'la línea', 'la forma'], 292],
      ['En pantalla se recomiendan ___ colores.', ['5±2', '7±2', '10±2'], 309]
    ],
    7: [
      ['La síntesis de voz por concatenación tiene como problema la ___.', ['entonación', 'memoria', 'velocidad'], 362],
      ['Los problemas de la realidad virtual son el alto coste y el ___ del usuario.', ['cansancio', 'entrenamiento', 'aislamiento'], 386]
    ],
    8: [
      ['Para personas ciegas, las salidas más útiles son la voz sintetizada y las tabletas de ___.', ['Braille', 'dibujo', 'control'], 434],
      ['Las discapacidades se agrupan en visuales, auditivas, de movimiento y ___.', ['cognoscitivas', 'sociales', 'culturales'], 422]
    ],
    9: [
      ['«Poco 1 2 3 4 5 mucho» es una pregunta de tipo ___.', ['escalar', 'ordenada', 'abierta'], 495],
      ['La evaluación de menor coste es la ___.', ['heurística', 'medida de prestaciones', 'grupal'], 514]
    ],
    10: [
      ['Mandel resume sus reglas en control del usuario, menos carga de memoria e interfaz ___.', ['consistente', 'transparente', 'atractiva'], 525],
      ['La ventana con la que el usuario interacciona es la ventana ___.', ['activa', 'modal', 'principal'], 574],
      ['CUA define tres tipos de ayuda: contextual, tutorial y ___.', ['glosario', 'foro', 'manual'], 591]
    ]
  };
  const clasificar = {
    1: [{ titulo: '¿Qué disciplina lo aporta?', grupos: ['Psicología', 'Ergonomía', 'Sociología'], items: [
      ['Teorías sobre cómo procesamos la información', 0], ['Evitar reflejos en la pantalla', 1], ['Costumbres de un grupo de usuarios', 2],
      ['Medir el grado de satisfacción', 0], ['Separar bien los controles', 1]] }],
    2: [{ titulo: '¿De dónde viene la clave de profundidad? (p. 74)', grupos: ['La propia imagen', 'El sistema visual'], items: [
      ['Superposición', 0], ['Disparidad binocular', 1], ['Perspectiva lineal', 0], ['Paralaje de movimiento', 1], ['Gradiente de textura', 0]] }],
    5: [{ titulo: '¿Qué esquema de codificación es?', grupos: ['ASCII', 'Doble octeto (DBCS)', 'Unicode'], items: [
      ['128 caracteres', 0], ['Mezcla caracteres de 1 y 2 octetos', 1], ['Universal, uniforme y no ambiguo', 2], ['Creado para el inglés', 0], ['Consensuado por muchas empresas', 2]] }],
    7: [{ titulo: '¿Qué técnica de voz es?', grupos: ['Reconocimiento', 'Síntesis', 'Identificación o verificación'], items: [
      ['Dictar un informe', 0], ['Oír el correo por teléfono', 1], ['«Mi voz es mi contraseña»', 2], ['Dar órdenes con las manos ocupadas', 0], ['Desbloquear un terminal', 2], ['Confirmar en voz alta una selección', 1]] }],
    8: [{ titulo: '¿A qué grupo ayuda sobre todo?', grupos: ['Visual', 'Auditiva', 'Movimiento', 'Cognoscitiva'], items: [
      ['Etiquetas de texto en los gráficos', 0], ['Subtitular los avisos sonoros', 1], ['No exigir pulsar dos teclas a la vez', 2], ['Pantallas muy sencillas', 3], ['Salida por tableta Braille', 0], ['Controlar el cursor con la cabeza', 2]] }],
    9: [{ titulo: '¿Qué cuestionario es? (p. 493)', grupos: ['Pretest', 'Postarea', 'Postest'], items: [
      ['Edad y experiencia de los participantes', 0], ['¿Ha sido fácil completar la tarea que acabas de hacer?', 1], ['¿Recomendarías comprar el producto?', 2], ['Ocupación', 0], ['Utilizar el programa en general ha sido…', 2]] }],
    10: [{ titulo: '¿Qué principio de IBM se aplica?', grupos: ['Familiaridad', 'Seguridad', 'Personalización', 'Satisfacción'], items: [
      ['Parte de lo que el usuario ya conoce', 0], ['Ofrece ayuda para evitarle errores', 1], ['Deja adaptar la interfaz', 2], ['Da sensación de progreso y logro', 3], ['Permite progresar rápidamente desde el principio', 0]] }]
  };
  for (const t of Object.keys(PREGUNTAS_RAPIDAS)) {
    PREGUNTAS_RAPIDAS[t].vf.push(...(vf[t] || []));
    PREGUNTAS_RAPIDAS[t].huecos.push(...(huecos[t] || []));
    if (clasificar[t]) (ACTIVIDADES[t].clasificar ||= []).push(...clasificar[t]);
  }
})();
