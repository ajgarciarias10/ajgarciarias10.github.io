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

### Estado

Hechos los cinco pasos. 263 preguntas de test (33 o más por tema), 46 cortas,
61 apartados de lección, 24 situaciones de patrones y los tres exámenes
resueltos como propuesta. Prácticas se queda con 6 de test y 2 cortas: no es
uno de los siete temas y no tiene lección.

### Decisiones

- Nota mínima del test: 0. El encargo no lo dice.
- `ds/README.md` va en inglés, como pide `AGENTS.md`; el de `ipo/` está en español.
- En el simulacro con el enunciado de 2026, el ejercicio 3 (base de datos, fuera
  de temario) se sustituye por un boceto de interfaz propio, marcado como tal.
- Sin resolver por pedir buscar bibliografía o webs: T1.1 p. 32, T2.1 p. 108 y T3.2 p. 43.
- La regla de los años bisiestos (T4.1 p. 57) no está en las diapositivas; la solución la da como suposición.
- El temario se contradice en dos puntos y la lección lo avisa: los ejes del
  diagrama de secuencia (T1.2 p. 23) y si un Singleton admite subclases (T2.1 pp. 77 y 78).

### Sin verificar

- Entrar con Google de verdad y guardar en Firestore: probado con un Firebase simulado.
- Las soluciones no las ha revisado el profesor.
