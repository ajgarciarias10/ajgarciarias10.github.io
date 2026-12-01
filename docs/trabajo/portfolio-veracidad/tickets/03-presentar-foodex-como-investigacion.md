# 03. Presentar Foodex según el estado del repositorio

- **Rama de salida:** `main`
- **Rama de trabajo:** `fix/portfolio-foodex-accuracy`
- **Ficheros en propiedad:** `index.html`, `app.js`, `styles.css`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/03-presentar-foodex-como-investigacion.md`
- **No tocar:** repositorio Foodex; `ipo/`, `graphqldesk/`, capturas, `firestore.rules`, `firebase.json` y cualquier otro proyecto.
- **Agente y modelo:** Copilot / Auto
- **Terminado cuando:** la tarjeta de Foodex describe únicamente el TFG y las investigaciones de viabilidad sobre AESAN/TABULA documentadas en su repositorio; no lo presenta como implementación, arquitectura, pruebas o proyecto de IA; el filtro de investigación lo incluye y los contadores EN/ES coinciden con las ocho tarjetas.

## Contexto

El README de `ajgarciarias10/foodex` indica que el TFG sigue en desarrollo y que el repositorio comienza con documentación académica básica. Su árbol contiene investigaciones de viabilidad de AESAN y TABULA 3.0, pero no una implementación del producto. La tarjeta del portfolio, en cambio, afirmaba que ya existían arquitectura modular, pruebas automatizadas y límites de servicios, y lo clasificaba como proyecto Full AI.

## Qué hacer

1. Reescribir en inglés y español los textos de Foodex para reflejar que el trabajo actual documenta investigaciones de fuentes de datos y que aún no hay implementación.
2. Sustituir su clasificación Full AI por una categoría de investigación, con un filtro específico.
3. Ajustar los contadores de origen de proyectos sin alterar los totales ni los contadores de estado.
4. Verificar las tarjetas y filtros, la sintaxis de `app.js` y las pruebas existentes.

## Reglas que aplican

- `AGENTS.md`: trabajar en rama y worktree propios; editar solo los ficheros declarados; no integrar ni publicar desde la rama de trabajo.
- `docs/agents/procedimiento.md`: ejecutar las pruebas aplicables, empujar solo la rama de trabajo y dejar informe.

## Comentarios

El dueño pidió continuar con la revisión de veracidad del portfolio. Se contrastó Foodex con su README y los documentos `docs/investigacion/aesan.md` y `docs/investigacion/tabula.md`; estos describen spikes de viabilidad y explícitamente no autorizan integrar las fuentes ni importar sus datos.

## Informe

TASK: Corregir la descripción y clasificación de Foodex según el contenido del repositorio.
BRANCH: `fix/portfolio-foodex-accuracy`.
COMMIT: `7f63b0f`.
FILES CHANGED: `index.html`, `app.js`, `styles.css`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/03-presentar-foodex-como-investigacion.md`.
TESTS: `node --test tool/agent-guard.test.mjs` (12 pasaron); `node --check app.js`; comprobación estática de 8 tarjetas, orígenes 4/3/1 y estados 5/3; `git diff --check`.
BLOCKERS OR FINDINGS: El guard local no dictamina el ticket nuevo porque aún no existe en `origin/main`; la propiedad se limitó manualmente a los ficheros declarados. La rama de trabajo se empujó a `origin` para revisión.
WHAT I DID NOT DO: No cambié el repositorio Foodex, no abrí un PR ni integré o publiqué en `main`.
NOT VERIFIED: Navegación visual en navegador a 1280 y 375 px y errores de consola; no hay navegador disponible en este entorno.
