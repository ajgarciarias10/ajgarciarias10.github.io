# 01. Elegir qué temas se mezclan en el test

- **Rama de salida:** `main`
- **Rama de trabajo:** `feature/ipo-mezcla`
- **Ficheros en propiedad:** `ipo/`, `docs/trabajo/ipo-mezcla/`, `docs/BACKLOG.md`
- **No tocar:** `ds/`, `firestore.rules`, `firebase.json`, `graphqldesk/`
- **Agente y modelo:** Claude, Opus
- **Terminado cuando:** se puede hacer un test con cualquier combinación de temas y pasan las pruebas de `ipo/tests/`.

## Contexto

Petición del dueño: no encontraba el test mezclado y necesita mezclar los temas que quiera.
Solo se podía elegir un tema o todos, y el enlace no salía dentro de un tema.

## Qué hacer

- Marcar y desmarcar temas en `generador.html`. «Todo» los vuelve a poner todos.
- Recordar la última selección. Un test a medias se retoma con la misma mezcla.
- Enseñar «Test mezclado» también dentro de un tema y titular igual la página.

## Reglas que aplican

- Las claves de sesión de «todo» y de un solo tema no cambian: no se pierde ningún test.
- Una mezcla se guarda en `ipo_tests_v1` solo mientras está a medias. Hay 1023 combinaciones
  y el progreso de la cuenta tiene un tamaño máximo.

## Comentarios

- `generador.js` no lo carga ninguna página: el test usa `test.js`. No se ha tocado.
