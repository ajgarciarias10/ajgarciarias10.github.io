# 04. Enlazar F1-BUGAMBRA a GitHub Pages

- **Rama de salida:** `main`
- **Rama de trabajo:** `fix/f1-github-pages-link`
- **Ficheros en propiedad:** `index.html`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/04-enlazar-f1-github-pages.md`
- **No tocar:** `ipo/`, `graphqldesk/`, `assets/`, `firestore.rules`, `firebase.json`, otros proyectos.
- **Agente y modelo:** Copilot / Auto
- **Terminado cuando:** el botón Ver App / Live Demo de F1-BUGAMBRA enlaza a `https://ajgarciarias10.github.io/F1-BUGAMBRA/`; las comprobaciones existentes pasan.

## Contexto

F1-BUGAMBRA ya está publicado mediante GitHub Pages en `https://ajgarciarias10.github.io/F1-BUGAMBRA/`. El portfolio sigue mostrando el despliegue anterior de Vercel como demo principal.

## Qué hacer

1. Sustituir el enlace de demo de la tarjeta F1-BUGAMBRA por GitHub Pages.
2. Mantener intactos el resto de enlaces y textos del portfolio.
3. Validar la sintaxis y el alcance del ticket.

## Reglas que aplican

- `AGENTS.md`: una rama y worktree propios; solo ficheros en propiedad; no integrar ni publicar desde la rama.
- `docs/agents/procedimiento.md`: ejecutar las pruebas aplicables e informar lo hecho y no verificado.

## Comentarios

Se confirmó con GitHub Pages API que el repositorio F1-BUGAMBRA usa la rama `main` y su sitio público es `https://ajgarciarias10.github.io/F1-BUGAMBRA/`; la URL respondió HTTP 200.

## Informe

TASK: Enlazar el botón Ver App / Live Demo de F1-BUGAMBRA a su GitHub Pages.
BRANCH: `fix/f1-github-pages-link`.
COMMIT: `b50d7f7`.
FILES CHANGED: `index.html`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/04-enlazar-f1-github-pages.md`.
TESTS: `node --test tool/agent-guard.test.mjs` (12 pasaron); `node --check app.js`; `git diff --check`; URL confirmada con HTTP 200.
BLOCKERS OR FINDINGS: No hay cambios fuera de la tarjeta F1-BUGAMBRA.
WHAT I DID NOT DO: No cambié el terminal ni otros proyectos.
NOT VERIFIED: Navegador a 1280 y 375 px; no hay navegador disponible en este entorno.
