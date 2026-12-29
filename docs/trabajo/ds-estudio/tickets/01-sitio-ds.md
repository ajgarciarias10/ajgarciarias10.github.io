# 01. Sitio de estudio de Diseño de Software

- **Rama de salida:** `main` (`5dc2735`)
- **Rama de trabajo:** `feature/ds-estudio`
- **Ficheros en propiedad:** `ds/`, `docs/trabajo/ds-estudio/tickets/01-sitio-ds.md`, `docs/BACKLOG.md`, `index.html`, `app.js`, `blog/index.html`
- **No tocar:** `ipo/`, `firestore.rules`, `firebase.json`, `graphqldesk/`
- **Agente y modelo:** Claude, sin subagentes
- **Terminado cuando:** los siete temas tienen lección, tarjetas, test y cortas; los tres exámenes están en Problemas; `node --test ds/tests/*.cjs` y las pruebas de `ipo/` y `tool/` pasan; `git diff main -- ipo/` sale vacío; comprobado en navegador a 1280 y 375 px, en claro y en oscuro, sin errores de consola.

## Contexto

Encargo del dueño del 29 de diciembre de 2026: un sitio como `ipo/` para
preparar el examen de Diseño de Software del 15 de enero de 2027. El examen
tiene test (3 puntos), dos cortas (2) y tres problemas (5).

`index.html`, `app.js` y `blog/index.html` solo se tocan para el enlace del menú.

## Qué hacer

Por este orden, un commit por paso y cada paso utilizable por sí solo:

1. Estructura, test, cortas y simulacro de teoría con el banco que ya existe.
2. Página de patrones y tarjetas.
3. Problemas de examen y simulacro completo.
4. Lecciones y ampliación de preguntas.
5. Cuenta de Google, enlace en el menú, `ds/README.md` y repaso final.

## Reglas que aplican

`AGENTS.md` 1–7 y las propias del proyecto. El material docente no se sube: ni
los PDF, ni su texto, ni capturas.

## Comentarios

### Correcciones al banco de partida

Se conservan los 163 `id`. Todas las preguntas llevan ya su página.

- `t21-02` y `t41-03`: repetían dos de las preguntas de ejemplo de 2026 que
  quedan fuera este curso. Se mantiene el `id` y se reescribe la pregunta desde
  T2.1 p. 15 y T4.1 p. 13.
- `t31-13`: es un ejercicio del tema sin solución publicada. La explicación lo dice.
- `t32-03`: la explicación citaba el mecanismo de las prácticas como si fuera del tema.
- `t21-29`: se completa la explicación con creación perezosa e hilos.
- `c-02`: el modelo se amplía con el wireflow, que es con lo que se confunde.
