# 05. Marcar InternacionalizacionIPO como cerrado

- **Rama de salida:** `main`
- **Rama de trabajo:** `fix/i18nipo-closed`
- **Ficheros en propiedad:** `index.html`, `app.js`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/05-marcar-i18nipo-cerrado.md`
- **No tocar:** otros proyectos, repositorios, capturas, `ipo/`, `graphqldesk/`, `firestore.rules`, `firebase.json`.
- **Agente y modelo:** Copilot / Auto
- **Terminado cuando:** la tarjeta de InternacionalizacionIPO muestra “Closed · Completed” en inglés y “Cerrado · Finalizado” en español; el contador de estado terminado no cambia.

## Contexto

InternacionalizacionIPO está cerrada y completada, pero su tarjeta aún muestra el estado genérico “Production · Done”.

## Qué hacer

1. Añadir una traducción específica para el estado cerrado de la tarjeta.
2. Cambiar solo la insignia de InternacionalizacionIPO.
3. Validar las pruebas existentes y los contadores.

## Reglas que aplican

- `AGENTS.md`: worktree y rama propios; tocar solo ficheros declarados; no integrar ni publicar.
- `docs/agents/procedimiento.md`: validar y dejar informe.

## Comentarios

Se añadió un estado bilingüe específico a InternacionalizacionIPO sin modificar su categoría, contador ni el resto de tarjetas.

## Informe

TASK: Mostrar InternacionalizacionIPO como cerrada y completada.
BRANCH: `fix/i18nipo-closed`.
COMMIT: Pendiente.
FILES CHANGED: `index.html`, `app.js`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/05-marcar-i18nipo-cerrado.md`.
TESTS: `node --test tool/agent-guard.test.mjs` (12 pasaron); `node --check app.js`; comprobación estática EN/ES; `git diff --check`.
BLOCKERS OR FINDINGS: Ninguno.
WHAT I DID NOT DO: No cambié repositorios ni proyectos vecinos, ni integré en `main`.
NOT VERIFIED: Navegación visual en navegador a 1280 y 375 px; no hay navegador disponible en este entorno.
