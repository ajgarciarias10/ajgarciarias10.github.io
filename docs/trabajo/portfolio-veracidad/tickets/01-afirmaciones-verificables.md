# 01. Afirmaciones verificables y enlaces vivos

- **Rama de salida:** `main`
- **Rama de trabajo:** `fix/portfolio-verified-claims`
- **Ficheros en propiedad:** `index.html`, `app.js`, `blog/index.html`, `blog/feed.xml`, `README.md`, `docs/trabajo/portfolio-veracidad/tickets/01-afirmaciones-verificables.md`
- **No tocar:** `ipo/`, `graphqldesk/`, `assets/`, `firestore.rules`, `firebase.json`
- **Agente y modelo:** asistente de IA, con revisión del dueño
- **Terminado cuando:** no queda ninguna mención a GmailKeeper ni a CleverTracker como proyecto, ni a "WebSocket" en F1, ">95%", "ABC/PSO", "87%" en SmartFruit, ni "Java/C++/relacional/SQL" en DIVINANDO; los contadores de filtros cuadran con las tarjetas; `node --test tool/agent-guard.test.mjs` pasa; la página carga sin errores de consola a 1280 y 375 px.

## Contexto

Decisión del dueño (01/12/2026), tras un inventario de los repos para solicitudes de empleo:

- Se borraron los repos `gmailkeeper-personal` y CleverTracker: sus tarjetas, artículos y enlaces quedan rotos.
- `F1-BUGAMBRA` es privado: se quita el enlace "Source Code". La demo de Vercel se mantiene (responde 200).
- F1: el tiempo real es Firestore (`onSnapshot`), no WebSocket; Gemini genera imágenes de ganadores, no resúmenes.
- SmartFruitClassifier: solo lo verificable. 92,9 % en test (CNN previa 63,2 %), transfer learning con EfficientNet-B0 y random search. El código ABC/PSO no está en el repo.
- DIVINANDO: el código es Kotlin (Android), Firebase y Python (Chaquopy); no hay Java, C++ ni SQL.
- La experiencia en Data Engineering es laboral real: se mantiene.

## Qué hacer

Quitar las tarjetas, artículos, entradas RSS, chips del terminal y respuestas de GmailKeeper y CleverTracker; corregir los textos de F1, SmartFruit y DIVINANDO en inglés y español; ajustar el stack del terminal a lo que tiene evidencia; recalcular los contadores de filtros.

## Reglas que aplican

AGENTS.md: una rama por trabajo, solo los ficheros en propiedad, sin firmas de agente, solo el dueño integra en `main` (un push a `main` publica el sitio).

## Comentarios

Hecho en una sola tanda. El enlace "Usability Audit" de IPO Study Lab sigue apuntando a `ipo/usabilidad-clevertracker.html` (está fuera de los ficheros en propiedad); su clave de traducción pasa de `projects.clever` a `projects.ipo`.

## Informe

- **Hecho:** retiradas las tarjetas, artículos, entradas RSS, sugerencias y respuestas del terminal de GmailKeeper y CleverTracker; corregidos F1 (Firestore en lugar de WebSocket, imágenes con Gemini en lugar de resúmenes, sin enlace al repo privado), SmartFruit (92,9 % medido, random search, sin ABC/PSO/87 %) y DIVINANDO (Kotlin, Android, Firebase, Chaquopy); stack y toolbox ajustados a lo que tiene evidencia (fuera Dart, Flutter, Riverpod, PostgREST, MCP, inferencia local y búsqueda vectorial); contadores 5/3/2/4/1.
- **Comprobado:** `node --test tool/agent-guard.test.mjs` (12/12); `node --check app.js`; `feed.xml` es XML válido; Chromium headless a 1280 y 375 px en `/` y `/blog/`, sin errores de consola ni scroll horizontal, en EN y ES.
- **No comprobado:** cada respuesta del terminal una por una; la vista del lector de artículos abierto.
- **Pendiente para el dueño:** LangGraph, FastAPI y LiteLLM aparecen ahora en el stack; su evidencia es `motor-agentico`, que no es público.
