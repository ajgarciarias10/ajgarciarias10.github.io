'use strict';
/* Más preguntas rápidas y casos para clasificar. Los puntos que faltaban se detectaron comparando el banco con
   una batería de preguntas de una compañera; las frases son propias y cada una está comprobada en IPO2627.pdf.
   Mismo formato que PREGUNTAS_RAPIDAS y ACTIVIDADES, a las que se añaden. */
(() => {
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
    PREGUNTAS_RAPIDAS[t].huecos.push(...(huecos[t] || []));
    if (clasificar[t]) (ACTIVIDADES[t].clasificar ||= []).push(...clasificar[t]);
  }
})();
