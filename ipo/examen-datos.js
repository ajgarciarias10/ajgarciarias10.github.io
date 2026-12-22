'use strict';
/* Problemas de examen. Los enunciados están redactados de nuevo a partir del Seminario 1, los
   ejercicios propuestos y los exámenes de 2017 a 2023 (no se copian diapositivas ni capturas).
   oficial: la solución sigue la del profesor. Si es false, es una propuesta.
   Análisis jerárquico: [nombre, { s: 'o' selección | '*' iteración, plan }, [subtareas]];
   los números y la raya de tarea unitaria se ponen solos. */
const TIPOS_PROBLEMA = {
  fallos: ['Fallos de diseño', 'Mira la pantalla, di qué falla y cómo lo arreglas.'],
  tareas: ['Análisis jerárquico y GOMS', 'Descompón una tarea con las dos notaciones.'],
  recorrido: ['Recorrido cognitivo', 'Ponte en la piel de quien usa la interfaz, paso a paso.']
};
const CRITERIOS_TAREAS = [
  'La raíz es la caja 0 y las subtareas van numeradas (1, 2, 2.1…)',
  'Cada nivel que lo necesita tiene su plan con el orden y las condiciones',
  'Marco la selección con un círculo y la repetición con un asterisco',
  'En GOMS hay un GOAL principal y cada paso complejo tiene el suyo',
  'Cada [select] termina con su Rule (IF… ELSE…)',
  'Los dos análisis describen la misma tarea'
];
const CRITERIOS_GOMS = [
  'Hay un GOAL principal con el objetivo del usuario',
  'Cada método es un GOAL dentro de un [select]',
  'Los operadores son acciones básicas (apuntar, pulsar, teclear)',
  'Cada [select] termina con su Rule (IF… ELSE…)'
];
const CRITERIOS_RECORRIDO = [
  'Digo de qué parto: prototipo, escenario, tarea y tipo de usuario (p. 480)',
  'Recorro las acciones una a una, en orden',
  'En cada acción digo si el usuario sabría qué hacer',
  'En cada acción digo qué respuesta da el sistema',
  'Cierro cada recorrido con un resultado: éxito o fallo, y dónde'
];

const PROBLEMAS = [
  {
    id: 'riego', tipo: 'fallos', titulo: 'Control de riego', fuente: 'Como el problema 1 del seminario', oficial: false, pantalla: 'riego',
    enunciado: 'Esta pantalla de móvil sirve para calcular cuánto regar una parcela. Tiene problemas de diseño. Identifícalos y propón una solución para cada uno.',
    solucion: [
      ['Poco contraste y mala legibilidad.', 'El verde y el azul muy saturados sobre un fondo oscuro con franjas obligan a forzar la vista y cansan.', 'Texto claro de alto contraste y un fondo liso.'],
      ['Mal uso del color en los botones.', 'El rojo se asocia a error o peligro, y aquí lo llevan las acciones normales.', 'Un color de acción para «Calcular» y uno neutro para «Ayuda»; el rojo, solo para errores o para borrar.'],
      ['No se distingue la acción principal.', '«Calcular» y «Ayuda» tienen el mismo aspecto y peso.', 'Destacar «Calcular» por tamaño, color o posición y dejar «Ayuda» más discreta.'],
      ['Datos sin unidades.', '«Caudal 3,2» no dice si son litros por minuto o por hora.', 'Escribir siempre la unidad junto al valor.']
    ],
    criterios: ['Contraste y legibilidad del texto', 'Fondo recargado', 'Rojo en botones que no son de peligro', 'Botón principal igual que el secundario', 'Doy una solución concreta para cada fallo', 'Justifico con un principio del Tema 6']
  },
  {
    id: 'gastos', tipo: 'fallos', titulo: 'Mis gastos', fuente: 'Como el problema 2 del seminario', oficial: false, pantalla: 'gastos',
    enunciado: 'Esta pantalla resume los gastos de la semana. Tiene problemas de diseño. Identifícalos y propón una solución para cada uno.',
    solucion: [
      ['Tono inadecuado.', 'Regañar con bromas resta seriedad y confianza a una aplicación de dinero.', 'Lenguaje neutro con datos: «Has gastado 212 €, 32 € más que tu límite semanal».'],
      ['Gráfico confuso.', 'Es muy pequeño y no tiene ejes ni unidades.', 'Ampliarlo y etiquetar los días y los euros.'],
      ['Falta jerarquía visual.', 'Título, categorías e importes tienen el mismo tamaño y todo compite por la atención.', 'Distintos tamaños y grosores: primero el total, luego las categorías.'],
      ['El color es la única pista.', 'El punto rojo o verde no lo distingue una persona daltónica.', 'Añadir un icono o un texto: «Por encima del límite».']
    ],
    criterios: ['Tono poco serio', 'Gráfico pequeño o sin ejes', 'Todo tiene el mismo tamaño', 'Estado indicado solo con color', 'Doy una solución concreta para cada fallo', 'Justifico con un principio del Tema 6']
  },
  {
    id: 'churros', tipo: 'tareas', titulo: 'Pedir churros', fuente: 'Seminario 1, problema 3', oficial: true,
    enunciado: 'Con una aplicación móvil se piden churros a domicilio. El usuario ya está registrado y se identifica al entrar. Puede elegir el idioma (español o inglés) y cambiarlo las veces que quiera. Después elige el tipo (por unidades, roscas pequeñas o roscas grandes) y la cantidad, confirma y compra. El pago se carga en su cuenta.\n\nAnaliza la tarea mediante análisis jerárquico y GOMS.',
    hta: ['Pedir churros', { plan: 'Plan 0: hacer 1, 2, 3, 4, 5 y 6 en este orden' }, [
      ['Identificarse'], ['Seleccionar idioma', { s: '*' }, [['Español', { s: 'o' }], ['Inglés', { s: 'o' }]]],
      ['Elegir tipo', {}, [['Unidades', { s: 'o' }], ['Roscas pequeñas', { s: 'o' }], ['Roscas grandes', { s: 'o' }]]],
      ['Seleccionar cantidad'], ['Confirmar'], ['Comprar']]],
    goms: `GOAL: PEDIR-CHURROS
    IDENTIFICARSE
    GOAL: SELECCIONAR-IDIOMA
    GOAL: ELEGIR-TIPO
    SELECCIONAR-CANTIDAD
    CONFIRMAR
    COMPRAR

GOAL: SELECCIONAR-IDIOMA
    [select GOAL: ESPAÑOL
            GOAL: INGLÉS]
    Rule 1: IF (USUARIO-HISPANO) ESPAÑOL
            ELSE INGLÉS
    [select GOAL: SALIR
            GOAL: SELECCIONAR-IDIOMA]
    Rule 2: IF (TERMINAR) SALIR
            ELSE SELECCIONAR-IDIOMA

GOAL: ELEGIR-TIPO
    [select GOAL: POR-UNIDADES
            GOAL: ROSCAS-PEQUEÑAS
            GOAL: ROSCAS-GRANDES]
    Rule 1: IF (QUIERE-UNIDADES) POR-UNIDADES
            ELSE IF (QUIERE-PEQUEÑAS) ROSCAS-PEQUEÑAS
            ELSE ROSCAS-GRANDES`,
    nota: 'La repetición es un asterisco en el árbol y, en GOMS, un objetivo que se vuelve a llamar a sí mismo con una regla para salir.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'fotocopias', tipo: 'tareas', titulo: 'Hacer fotocopias', fuente: 'Seminario 1, problema 5', oficial: true,
    enunciado: 'Una fotocopiadora pide una clave antes de usarse. Permite copiar en color o en blanco y negro, en A4 o A3, y elegir el número de copias. Solo hay que tocar la configuración si la actual no sirve.\n\nAnaliza la tarea mediante análisis jerárquico y GOMS. Los dos análisis deben describir la tarea de la misma forma.',
    hta: ['Hacer fotocopias', { plan: 'Plan 0: hacer 1, 2, 4 y 5 en este orden. Si la configuración no es correcta, hacer 3 antes de 4' }, [
      ['Introducir clave'], ['Colocar documento'],
      ['Actualizar configuración', { plan: 'Plan 3: hacer 3.1, 3.2 y 3.3 en cualquier orden, según haga falta' }, [
        ['Elegir tamaño', {}, [['Pulsar A4', { s: 'o' }], ['Pulsar A3', { s: 'o' }]]], ['Indicar n.º de copias'],
        ['Elegir modo', {}, [['Pulsar color', { s: 'o' }], ['Pulsar B/N', { s: 'o' }]]]]],
      ['Pulsar copiar'], ['Recoger copias']]],
    goms: `GOAL: FOTOCOPIAR
    INTRODUCIR-CLAVE
    COLOCAR-DOCUMENTO
    GOAL: ACTUALIZAR-CONFIGURACIÓN
    PULSAR-COPIAR
    RECOGER-COPIAS

GOAL: ACTUALIZAR-CONFIGURACIÓN
    [select GOAL: CONFIGURAR
                GOAL: ELEGIR-TAMAÑO
                INDICAR-NÚMERO-DE-COPIAS
                GOAL: ELEGIR-MODO
            GOAL: NO-CONFIGURAR]
    Rule 1: IF (HAY-QUE-CONFIGURAR) CONFIGURAR
            ELSE NO-CONFIGURAR

GOAL: ELEGIR-TAMAÑO
    [select GOAL: A4
                PULSAR-A4
            GOAL: A3
                PULSAR-A3]
    Rule 1: IF (TAMAÑO-ES-A4) A4
            ELSE A3

GOAL: ELEGIR-MODO
    [select GOAL: COLOR
                PULSAR-COLOR
            GOAL: BLANCO-Y-NEGRO
                PULSAR-B/N]
    Rule 1: IF (COPIAS-EN-COLOR) COLOR
            ELSE BLANCO-Y-NEGRO`,
    nota: 'Un paso opcional se escribe en el plan («si…, hacer 3») y, en GOMS, como una selección entre hacerlo y no hacerlo.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'encuesta', tipo: 'tareas', titulo: 'Rellenar una encuesta', fuente: 'Seminario 1, problema 6', oficial: true,
    enunciado: 'Una encuesta tiene 5 preguntas que se contestan por orden. Al acabar se puede volver a empezar tantas veces como se quiera, siempre en el mismo orden. Cada pregunta se puede responder en dos idiomas, y se puede cambiar de idioma en cualquiera. La quinta tiene 3 subpreguntas que se contestan en el orden que se quiera.\n\nAnaliza la tarea mediante análisis jerárquico y GOMS.',
    hta: ['Encuesta', { s: '*', plan: 'Plan 0: hacer 1, 2, 3, 4 y 5 en este orden; repetir si se quiere' }, [
      ...[1, 2, 3, 4].map(n => [`Pregunta ${n}`, {}, [['Idioma 1', { s: 'o' }], ['Idioma 2', { s: 'o' }]]]),
      ['Pregunta 5', { plan: 'Plan 5: hacer 5.1, 5.2 y 5.3 en cualquier orden' }, [1, 2, 3].map(n => [`Subpregunta ${n}`, {}, [['Idioma 1', { s: 'o' }], ['Idioma 2', { s: 'o' }]]])]]],
    goms: `GOAL: ENCUESTA
    GOAL: PREGUNTA-1
    GOAL: PREGUNTA-2
    GOAL: PREGUNTA-3
    GOAL: PREGUNTA-4
    GOAL: PREGUNTA-5
    GOAL: TERMINAR-O-REPETIR

GOAL: PREGUNTA-X          (X = 1, 2, 3, 4, 5.1, 5.2 o 5.3)
    [select GOAL: X-IDIOMA-1
                RESPONDER-X
            GOAL: X-IDIOMA-2
                RESPONDER-X]
    Rule 1: IF (RESPONDER-EN-IDIOMA-1) X-IDIOMA-1
            ELSE X-IDIOMA-2

GOAL: PREGUNTA-5
    GOAL: ELEGIR-SUBPREGUNTA      (tres veces, sin repetir)

GOAL: ELEGIR-SUBPREGUNTA
    [select GOAL: PREGUNTA-5.1
            GOAL: PREGUNTA-5.2
            GOAL: PREGUNTA-5.3]
    Rule 1: IF (FALTA-5.1 Y QUIERE-HACERLA) PREGUNTA-5.1
            ELSE IF (FALTA-5.2 Y QUIERE-HACERLA) PREGUNTA-5.2
            ELSE PREGUNTA-5.3

GOAL: TERMINAR-O-REPETIR
    [select GOAL: TERMINAR
                PULSAR-SALIR
            GOAL: REPETIR
                GOAL: ENCUESTA]
    Rule 1: IF (VOLVER-A-EMPEZAR) REPETIR
            ELSE TERMINAR`,
    nota: 'Si varias subtareas son iguales, un solo GOAL con una variable X ahorra mucho tiempo en el examen.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'receta', tipo: 'tareas', titulo: 'Crear una receta', fuente: 'Ejercicios propuestos de la asignatura', oficial: false,
    enunciado: 'En una aplicación de cocina se crean recetas propias. La pantalla pide una foto, el título, los comensales, los ingredientes y los pasos.\n\n• Foto: se puede subir una, hacerla con la cámara o no poner ninguna.\n• Cada ingrediente necesita cantidad y nombre, en cualquier orden.\n• Cada paso necesita texto e imagen, en cualquier orden.\n• Al final se guarda, se publica o se cancela.\n\nAnaliza la tarea mediante análisis jerárquico y GOMS.',
    hta: ['Crear receta', { plan: 'Plan 0: hacer 1, 2 y 3; repetir 4 por cada ingrediente y 5 por cada paso; hacer 6' }, [
      ['Añadir foto', {}, [['Subir foto', { s: 'o' }], ['Hacer foto', { s: 'o' }], ['Sin foto', { s: 'o' }]]],
      ['Escribir título'], ['Indicar comensales'],
      ['Añadir ingrediente', { s: '*', plan: 'Plan 4: cualquier orden' }, [['Escribir cantidad'], ['Escribir nombre']]],
      ['Añadir paso', { s: '*', plan: 'Plan 5: cualquier orden' }, [['Escribir texto'], ['Añadir imagen']]],
      ['Finalizar', {}, [['Guardar', { s: 'o' }], ['Publicar', { s: 'o' }], ['Cancelar', { s: 'o' }]]]]],
    goms: `GOAL: CREAR-RECETA
    GOAL: AÑADIR-FOTO
    ESCRIBIR-TÍTULO
    INDICAR-COMENSALES
    GOAL: AÑADIR-INGREDIENTES
    GOAL: AÑADIR-PASOS
    GOAL: FINALIZAR

GOAL: AÑADIR-FOTO
    [select GOAL: SUBIR-FOTO
            GOAL: HACER-FOTO
            GOAL: SIN-FOTO]
    Rule 1: IF (TIENE-FOTO) SUBIR-FOTO
            ELSE IF (QUIERE-HACERLA) HACER-FOTO
            ELSE SIN-FOTO

GOAL: AÑADIR-INGREDIENTES
    [select GOAL: CANTIDAD-PRIMERO
                ESCRIBIR-CANTIDAD
                ESCRIBIR-NOMBRE
            GOAL: NOMBRE-PRIMERO
                ESCRIBIR-NOMBRE
                ESCRIBIR-CANTIDAD]
    Rule 1: IF (SABE-LA-CANTIDAD) CANTIDAD-PRIMERO
            ELSE NOMBRE-PRIMERO
    [select GOAL: OTRO
                PULSAR-+INGREDIENTE
                GOAL: AÑADIR-INGREDIENTES
            GOAL: TERMINAR]
    Rule 2: IF (QUEDAN-INGREDIENTES) OTRO
            ELSE TERMINAR

GOAL: AÑADIR-PASOS
    (igual que AÑADIR-INGREDIENTES, con texto e imagen)

GOAL: FINALIZAR
    [select GOAL: GUARDAR
            GOAL: PUBLICAR
            GOAL: CANCELAR]
    Rule 1: IF (QUIERE-COMPARTIRLA) PUBLICAR
            ELSE IF (QUIERE-CONSERVARLA) GUARDAR
            ELSE CANCELAR`,
    nota: '«En cualquier orden» se resuelve en el árbol con el plan; en GOMS, con una selección entre los órdenes posibles.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'pared', tipo: 'tareas', titulo: 'Colgar algo en la pared', fuente: 'Examen de enero de 2020', oficial: false,
    enunciado: 'Quieres colgar un objeto en la pared. No se sabe de antemano cuántos agujeros harán falta. Los tacos pueden ser del 6 o del 10, y en cada uno se pone un cáncamo o una alcayata.\n\nAnaliza la tarea mediante análisis jerárquico y GOMS.',
    hta: ['Colgar objeto', { plan: 'Plan 0: hacer 1; repetir 2 hasta que no queden agujeros; hacer 3' }, [
      ['Marcar los puntos'],
      ['Preparar agujero', { s: '*', plan: 'Plan 2: hacer 2.1, 2.2, 2.3 y 2.4 en este orden' }, [
        ['Elegir taco', {}, [['Del 6', { s: 'o' }], ['Del 10', { s: 'o' }]]], ['Taladrar'], ['Meter el taco'],
        ['Poner soporte', {}, [['Cáncamo', { s: 'o' }], ['Alcayata', { s: 'o' }]]]]],
      ['Colgar']]],
    goms: `GOAL: COLGAR-OBJETO
    MARCAR-PUNTOS
    GOAL: PREPARAR-AGUJEROS
    COLGAR

GOAL: PREPARAR-AGUJEROS
    GOAL: ELEGIR-TACO
    TALADRAR
    METER-TACO
    GOAL: PONER-SOPORTE
    [select GOAL: REPETIR
                GOAL: PREPARAR-AGUJEROS
            GOAL: TERMINAR]
    Rule 1: IF (QUEDAN-AGUJEROS) REPETIR
            ELSE TERMINAR

GOAL: ELEGIR-TACO
    [select GOAL: TACO-6
            GOAL: TACO-10]
    Rule 1: IF (PESA-MUCHO) TACO-10
            ELSE TACO-6

GOAL: PONER-SOPORTE
    [select GOAL: CÁNCAMO
            GOAL: ALCAYATA]
    Rule 1: IF (EL-OBJETO-LLEVA-GANCHO) CÁNCAMO
            ELSE ALCAYATA`,
    nota: '«El número no está predeterminado» quiere decir iteración: asterisco en el árbol.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'chuches', tipo: 'tareas', titulo: 'Comprar chuches en línea', fuente: 'Examen extraordinario de junio de 2023', oficial: false,
    enunciado: 'Una tienda web vende chuches de 10 tipos por unidades y 5 productos al peso, mezclados como quiera el cliente. Si se activa un modo para niños, el pedido se limita a 20 unidades en total y a 100 gramos por producto. Si no se activa, no hay límites.\n\nAnaliza la tarea mediante GOMS. Como práctica, haz también el análisis jerárquico. En el examen se pedía además un boceto de la interfaz que correspondiera al análisis: dibújalo en papel.',
    hta: ['Comprar chuches', { plan: 'Plan 0: hacer 1; repetir 2 hasta completar la mezcla; hacer 3. En modo niños, no pasar de 20 unidades ni de 100 g por producto' }, [
      ['Elegir modo', {}, [['Modo niños', { s: 'o' }], ['Sin límites', { s: 'o' }]]],
      ['Añadir producto', { s: '*' }, [
        ['Por unidades', { s: 'o', plan: 'Plan 2.1: en orden' }, [['Elegir tipo'], ['Indicar unidades']]],
        ['Al peso', { s: 'o', plan: 'Plan 2.2: en orden' }, [['Elegir producto'], ['Indicar gramos']]]]],
      ['Confirmar pedido']]],
    goms: `GOAL: COMPRAR-CHUCHES
    GOAL: ELEGIR-MODO
    GOAL: AÑADIR-PRODUCTOS
    CONFIRMAR-PEDIDO

GOAL: ELEGIR-MODO
    [select GOAL: MODO-NIÑOS
                ACTIVAR-OPCIÓN
            GOAL: SIN-LÍMITES]
    Rule 1: IF (EL-PEDIDO-ES-PARA-NIÑOS) MODO-NIÑOS
            ELSE SIN-LÍMITES

GOAL: AÑADIR-PRODUCTOS
    [select GOAL: POR-UNIDADES
                ELEGIR-TIPO
                INDICAR-UNIDADES
            GOAL: AL-PESO
                ELEGIR-PRODUCTO
                INDICAR-GRAMOS]
    Rule 1: IF (QUIERE-UNIDADES) POR-UNIDADES
            ELSE AL-PESO
    [select GOAL: SEGUIR
                GOAL: AÑADIR-PRODUCTOS
            GOAL: TERMINAR]
    Rule 2: IF (QUIERE-MÁS Y (SIN-LÍMITES O QUEDA-CUPO)) SEGUIR
            ELSE TERMINAR`,
    nota: 'Las restricciones van en los planes y en las reglas, no como tareas nuevas.',
    criterios: [...CRITERIOS_TAREAS, 'Los límites solo se aplican en modo niños']
  },
  {
    id: 'llamar', tipo: 'tareas', titulo: 'Llamar por teléfono', fuente: 'Examen de enero de 2018', oficial: false,
    enunciado: 'Una aplicación permite llamar de cuatro formas: marcando el número, eligiendo un contacto de la agenda, devolviendo la última llamada recibida o repitiendo la última enviada.\n\nAnaliza la tarea mediante GOMS. Como práctica, haz también el análisis jerárquico. En el examen se pedía además un prototipo en papel.',
    hta: ['Llamar', { plan: 'Plan 0: hacer 1 y 2 en este orden' }, [
      ['Elegir número', {}, [['Marcarlo', { s: 'o' }], ['Agenda', { s: 'o', plan: 'Plan 1.2: en orden' }, [['Abrir agenda'], ['Elegir contacto']]], ['Última recibida', { s: 'o' }], ['Última enviada', { s: 'o' }]]],
      ['Pulsar Llamar']]],
    goms: `GOAL: LLAMAR
    GOAL: ELEGIR-NÚMERO
    PULSAR-LLAMAR

GOAL: ELEGIR-NÚMERO
    [select GOAL: MARCAR
                TECLEAR-NÚMERO
            GOAL: USAR-AGENDA
                PULSAR-AGENDA
                BUSCAR-CONTACTO
                PULSAR-CONTACTO
            GOAL: ÚLTIMA-RECIBIDA
                PULSAR-ÚLTIMA-RECIBIDA
            GOAL: ÚLTIMA-ENVIADA
                PULSAR-ÚLTIMA-ENVIADA]
    Rule 1: IF (DEVOLVER-LLAMADA) ÚLTIMA-RECIBIDA
            ELSE IF (REPETIR-LLAMADA) ÚLTIMA-ENVIADA
            ELSE IF (ESTÁ-EN-LA-AGENDA) USAR-AGENDA
            ELSE MARCAR`,
    nota: 'Con cuatro alternativas, encadena ELSE IF y deja la más general para el final.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'formula', tipo: 'tareas', titulo: 'Extender una fórmula', fuente: 'Examen de julio de 2017', oficial: true,
    enunciado: 'En una hoja de cálculo, una fórmula se extiende de dos maneras: arrastrando la esquina inferior derecha de la celda activa, o copiando la celda y pegándola en la de destino. Copiar y pegar se puede hacer con el ratón o con el teclado.\n\nAnaliza la tarea mediante GOMS.',
    goms: `GOAL: EXTENDER-FÓRMULA
    [select GOAL: ARRASTRAR-CONTROLADOR
                APUNTAR-CELDA
                PULSAR-IZQ-SOBRE-CONTROLADOR
                ARRASTRAR-HASTA-DESTINO
                SOLTAR
            GOAL: COPIAR-Y-PEGAR
                GOAL: COPIAR-CELDA
                GOAL: PEGAR-CELDA]
    Rule 1: IF (MUCHAS-CELDAS-CONTIGUAS) ARRASTRAR-CONTROLADOR
            ELSE COPIAR-Y-PEGAR

GOAL: COPIAR-CELDA
    [select GOAL: USAR-RATÓN
                APUNTAR-CELDA
                CLIC-DERECHO
                MOVER-A-COPIAR
                CLIC-IZQUIERDO
            GOAL: USAR-TECLADO
                APUNTAR-CELDA
                PULSAR-CTRL-C]
    Rule 1: IF (USUARIO-EXPERTO) USAR-TECLADO
            ELSE USAR-RATÓN

GOAL: PEGAR-CELDA
    (igual que COPIAR-CELDA, con PEGAR y CTRL-V)`,
    nota: 'Divide: resuelve copiar y pegar como objetivos aparte y luego úsalos en el principal.',
    criterios: CRITERIOS_GOMS
  },
  {
    id: 'negrita', tipo: 'tareas', titulo: 'Poner un texto en negrita', fuente: 'Examen de enero de 2017', oficial: false,
    enunciado: 'En un procesador de textos, un texto se pone en negrita con el ratón o con el teclado.\n\nAnaliza el proceso mediante análisis jerárquico y GOMS.',
    hta: ['Poner en negrita', {}, [
      ['Con el ratón', { s: 'o', plan: 'Plan 1: en orden' }, [['Seleccionar texto'], ['Ir al menú'], ['Pulsar Negrita']]],
      ['Con el teclado', { s: 'o', plan: 'Plan 2: en orden' }, [['Seleccionar texto'], ['Pulsar Ctrl+N']]]]],
    goms: `GOAL: NEGRITA-TEXTO
    [select GOAL: USAR-MÉTODO-RATÓN
                SELECCIONAR-TEXTO-RATÓN
                MOVER-RATÓN-AL-MENÚ
                BUSCAR-OPCIÓN-NEGRITA
                PULSAR-IZQ-SOBRE-NEGRITA
            GOAL: USAR-MÉTODO-TECLADO
                SELECCIONAR-TEXTO-TECLADO
                TECLEAR-CTRL-N]
    Rule 1: IF (USUARIO-EXPERTO) USAR-MÉTODO-TECLADO
            ELSE USAR-MÉTODO-RATÓN`,
    nota: 'El enunciado pedía análisis jerárquico y el examen resuelto que aportaste contesta con GOMS. El GOMS sigue esa solución; el árbol es una propuesta. En el examen, usa la notación que te pidan.',
    criterios: CRITERIOS_TAREAS
  },
  {
    id: 'tranvia', tipo: 'recorrido', titulo: 'Conducir un tranvía con la mente', fuente: 'Seminario 1, problema 4', oficial: true,
    enunciado: 'Se diseña un sistema para conducir un tranvía con un casco que lee las ondas cerebrales. Hay un prototipo que simula la conducción. Se quiere evaluar una situación extrema: un coche se salta un semáforo y va a chocar con el tranvía.\n\nExplica cómo harías la evaluación por recorrido cognitivo y escribe tres recorridos, con evaluadores y resultados distintos.',
    texto: [
      ['Punto de partida', 'Prototipo simulador; escenario: cruce con un coche que no respeta el semáforo; tarea: evitar el choque; usuarios: conductores de tranvía que empiezan con el casco.'],
      ['Evaluador 1', 'Ve la señal de 30 km/h y piensa en reducir: el tranvía baja la velocidad. Ve venir el coche demasiado rápido, piensa en frenar y baja a 20 km/h. El coche no para, cree que van a chocar y el tranvía se detiene. Resultado: éxito.'],
      ['Evaluador 2', 'Se distrae con una discusión entre viajeros y no ve la señal; va a 50 km/h. Los gritos le avisan a 10 metros del cruce: el tranvía frena, pero choca a 30 km/h. Resultado: fallo crítico. Falta un aviso sonoro que recupere su atención.'],
      ['Evaluador 3', 'Reduce al ver la señal. Ve el coche, siente peligro y el tranvía baja a 20 km/h. El coche frena a tiempo, se tranquiliza y el tranvía vuelve a 30 km/h y cruza. Resultado: éxito.']
    ],
    nota: 'Al menos un recorrido debe fallar y servir para proponer una mejora: para eso se evalúa.',
    criterios: [...CRITERIOS_RECORRIDO, 'Los tres recorridos acaban de forma distinta y uno descubre un problema']
  },
  {
    id: 'musica', tipo: 'recorrido', titulo: 'Reproductor de música', fuente: 'Examen de julio de 2019', oficial: false,
    enunciado: 'Un reproductor de música para móvil reproduce listas guardadas o una carpeta. Tiene tres modos: aleatorio, repetir la canción y repetir la lista o carpeta.\n\nHaz un recorrido cognitivo de la tarea «reproducir una lista probando los modos de reproducción». En el examen se pedía además el prototipo en papel: dibújalo antes, porque el recorrido se hace sobre él.',
    texto: [
      ['Punto de partida', 'Prototipo en papel; escenario: alguien quiere oír su lista «Correr»; usuario: usa el móvil a diario, pero no conoce esta aplicación.'],
      ['1. Pulsar «Listas»', 'Sabe qué hacer: la pestaña usa una palabra conocida. El sistema muestra sus listas y resalta la pestaña.'],
      ['2. Pulsar «Correr»', 'La reconoce por el nombre. El sistema abre la lista y empieza la primera canción; el botón pasa de reproducir a pausa.'],
      ['3. Activar «Aleatorio»', 'El icono de flechas cruzadas es habitual. Al activarlo cambia de color y aparece el texto «Aleatorio activado».'],
      ['4. Activar «Repetir canción»', 'Aquí duda: el mismo icono sirve para repetir la canción y la lista, y solo cambia un «1» pequeño. Puede activar el modo que no quería.'],
      ['5. Pasar a «Repetir lista»', 'Vuelve a pulsar el mismo icono y desaparece el «1». No aparece ningún texto, así que no está seguro de qué modo ha quedado.'],
      ['Resultado', 'Completa la tarea con dudas en los pasos 4 y 5. Mejora: escribir el nombre del modo activo bajo el icono o separar los dos botones.']
    ],
    nota: 'Una tabla con las columnas acción, ¿sabe qué hacer?, respuesta del sistema y problema es rápida de escribir y fácil de corregir.',
    criterios: [...CRITERIOS_RECORRIDO, 'Pruebo los tres modos de reproducción o explico cuál falla']
  }
];
