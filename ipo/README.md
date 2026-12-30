# Academia de IPO

## Cómo se estudia

La barra tiene cuatro apartados: **Hoy** (`index.html`), **Temas** (`temas.html`), **Examen** (`examen.html`) y **Progreso** (`progreso.html`). Las demás páginas cuelgan de ellos en una segunda fila que pinta `nav.js`.

- **Hoy** propone hasta tres tareas: repasar los conceptos que tocan, avanzar un paso y corregir fallos si hay cinco o más. La racha cuenta días seguidos con actividad.
- **Cada tema** (`temas.html?tema=N`) tiene pasos: lección, práctica (70 % o más), test (30 preguntas distintas acertadas), cortas (4, al menos a medias) y, en los temas 4, 6 y 9, dos problemas con un 5. Debajo están los apuntes.
- **Lección** (`leccion.html?tema=N`): explica el tema por apartados, con lo que suele confundirse; en cada uno comprueba sus conceptos y hace V/F de nivel de examen. Los acertados se repasan al día siguiente; los fallados, el mismo día.

`academia-logica.js` calcula todo esto leyendo lo que ya guardan las demás páginas; no tiene datos propios, así que el progreso anterior cuenta. `academia.js` pinta Hoy, Temas y Progreso.

## Tests

Los tests de los diez temas y el generador comparten el progreso (`ipo_tests_v1`). El banco contiene 832 preguntas de IPO (400 en `preguntas-extra.js`, 40 por tema); las 15 que no citan página del temario ya no salen en ningún test; cada test contiene como máximo 40 preguntas disponibles. Todos los temas se pueden abrir desde `temas.html` y desde el generador mixto. Las acertadas se excluyen de nuevos tests; las falladas pueden volver a aparecer hasta que se acierten. Si no hay 40 disponibles, se indica el tamaño real del test.

La sesión conserva las preguntas, el orden de las opciones, las respuestas y la posición. Cambiar de apartado o modo conserva una sesión independiente para cada filtro. El botón «Nuevo test» se habilita al terminar; los errores y los aciertos acumulados se conservan.

Progreso, Ponte al día y Calendario muestran los repasos semanales por tema visto en clase, los tests en curso y el historial semanal. Las respuestas se atribuyen a la semana en que se contestan. Los repasos programados vencidos se marcan hechos al completar un test que incluya el tema. Los temas sin banco enlazan a la guía.

Al completar un test se acreditan los apartados con al menos dos respuestas, todas correctas, y se actualiza el progreso del calendario si todas las competencias del tema están acreditadas.

Sin cuenta, el guardado es local al navegador y al dominio. Con Google conectado, se sincroniza con Firebase. Si el almacenamiento falla se muestra un aviso junto al test. No se pueden recuperar sesiones anteriores que la versión previa no guardaba.

Validación: `node --test ipo/tests/progreso.cjs`.

El Calendario incluye un plan personal y una línea temporal semanal de clases y estudio. Puedes elegir de 0 a 6 sesiones tras cada clase, su separación, hora y duración; la primera es teórica y las siguientes practican el tema. Permite añadir sesiones puntuales, moverlas, quitarlas y marcar su realización manualmente. Los viajes desplazan las sesiones pendientes al siguiente hueco, evitando clases, prácticas, bloques semanales y otras sesiones del plan. Las sesiones ya completadas conservan su fecha.

Para época de exámenes debes indicar el inicio del repaso, la fecha del examen y los días disponibles. Alterna temas y simulacros mixtos hasta el día anterior al examen. No presupone una fecha oficial. Si no hay hueco, muestra cuántas sesiones quedan sin programar; estas no se exportan. Los temas sin banco enlazan a la guía. Los tests siguen conservando sus sesiones y excluyendo preguntas acertadas.

El plan se guarda en `ipo_plan_estudio_v1`, separado del progreso. La exportación `.ics` incluye las ocurrencias concretas del plan y los bloques semanales, respetando viajes y movimientos. Para actualizar un calendario externo, sustituye la importación anterior por la nueva.

Validación del plan y del progreso: `node --test ipo/tests/*.cjs`.

## Memorizar

`memorizar.html` reúne nueve actividades (simulacro de 20 V/F con penalización, tarjetas, escribir, verdadero o falso, completar, ¿cuál sobra?, relacionar, clasificar y ordenar), un «Repaso a fondo» de 33 ejercicios que empieza por lo fallado y lo no visto (`actividades-bateria.js`) y un «Repaso de hoy» con repetición espaciada: cada concepto recordado vuelve a 1, 3, 7, 14 y 30 días; el olvidado vuelve el mismo día. Los conceptos nuevos entran por las lecciones. Todas las sesiones guardan su resultado en `historial`; si se deja una a medias, se puede continuar después (`sesion`). El contenido está en `actividades-datos.js`, su ampliación en `actividades-extra.js` y las dos caras de las tarjetas (pregunta, respuesta y puntos clave), en `tarjetas-datos.js`; el progreso en `ipo_memoria_v1`, que se sincroniza con la cuenta. Cada actividad cita su página del temario y una prueba impide que entre contenido ajeno.

## Problemas y examen

El profesor anunció para la Ordinaria I test, preguntas cortas y problemas como los del seminario. `problemas.html` reúne los 13 problemas y `examen.html`, un simulacro de 40 preguntas de test (cuatro por tema) y 4 cortas. Los enunciados y soluciones están en `examen-datos.js`, redactados de nuevo (sin copiar diapositivas ni capturas), e indican si la solución sigue la del profesor o es una propuesta. El progreso va en `ipo_examen_v1`, que se sincroniza con la cuenta. Las preguntas cortas que cayeron en otros años están en el filtro «De examen» de `cortas.html`.

## Cuenta Google y Firebase

La web usa Firebase Authentication para elegir una cuenta Google y Cloud Firestore para sincronizar el progreso. El adaptador mantiene `IPOStorage`, así que las pantallas de estudio no dependen directamente del proveedor. Sin iniciar sesión, el progreso permanece en el navegador. Al conectar una cuenta vacía se puede importar el progreso local desde Mi cuenta.

Los datos se guardan en `users/{uid}/study/progress`. La transacción compara la revisión remota antes de escribir; si otro dispositivo guardó primero, los cambios locales quedan conservados y se muestra el conflicto. Cada revisión se anota en la copia local antes de enviarla, de modo que cambiar de página a mitad de un guardado no se confunde con otro dispositivo. Una pestaña antigua no puede sobrescribir lo que guardó otra: pide recargar. Al acercarse al límite de 1 MiB de Firestore se retira el detalle por pregunta de los tests más antiguos; sus notas se conservan. Las reglas en `firestore.rules` limitan lectura y escritura al UID autenticado. Las personas que administran el proyecto Firebase pueden acceder a su base de datos.

### Activación en Firebase

1. En Authentication, habilitar el proveedor Google.
2. En Authentication → Settings → Authorized domains, añadir `ajgarciarias10.github.io` (y `localhost` solo para pruebas locales).
3. Crear la base de datos Cloud Firestore y publicar `firestore.rules` con Firebase CLI (`firebase deploy --only firestore:rules`). El proyecto de esta app es `web-ipo-f7e7a`.
4. El archivo `cuenta-config.js` contiene la configuración pública de la aplicación web. No contiene client secrets.

Los datos que estaban en Google Drive no se migran automáticamente. Descarga la copia JSON anterior y usa Restaurar copia JSON desde Mi cuenta; también puedes importar el progreso invitado del navegador si la cuenta Firestore está vacía.

El SDK se carga desde Firebase CDN porque este sitio estático no usa un empaquetador.

## Tests repetibles y preguntas cortas

`generador.html` mezcla los temas que se marquen y recuerda la última selección (`settings.temas`). También admite la dirección `generador.html?tema=2,5,7`. Las mezclas de varios temas solo se guardan mientras están a medias.

Los tests de tema y el generador mixto incluyen por defecto también las preguntas ya acertadas, así que se pueden repetir las veces que se quiera. La casilla «Incluir preguntas ya acertadas» vuelve al comportamiento anterior (solo las no acertadas). Al terminar un test, «Repetir este test» plantea las mismas preguntas con otro orden, y «Nuevo test» sortea otras.

`cortas.html` ofrece 81 preguntas cortas (7–9 por tema, `preguntas-cortas.js`): se responde por escrito, se compara con la respuesta modelo y las ideas clave detectadas, y la persona se puntúa (sabida, a medias, no sabida). Las rondas (5, 10, 20 o todas) se repiten sin límite, con opción de repasar solo las falladas. El progreso se guarda en `ipo_cortas_v1` y se sincroniza con la cuenta.

Validación: `node --test tests/*.cjs`.

Las lecciones (`lecciones-datos.js`) recorren cada tema por apartados; los verdadero o falso (`actividades-examen.js`, 42 por tema) imitan el nivel del examen: frases casi literales con una sola pieza cambiada.
