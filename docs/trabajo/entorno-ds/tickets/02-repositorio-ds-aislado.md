# 02. Aislar DS en un repositorio propio

- **Rama de salida:** `origin/main`
- **Rama de trabajo:** `feature/ds-isolated-workspace`
- **Ficheros en propiedad:**
  - `docs/BACKLOG.md`
  - `docs/trabajo/entorno-ds/tickets/02-repositorio-ds-aislado.md`
- **No tocar:** El código del portfolio fuera de `ds/`; materiales docentes de `.orca/drops/`; `ipo/`; ramas y worktrees de otros trabajos; `firestore.rules` y `firebase.json`.
- **Agente y modelo:** GitHub Copilot, Auto.
- **Terminado cuando:** Existe `ajgarciarias10/ds` con solo el contenido de `ds/`, GitHub Pages publica el sitio, y la invitación de escritura a `acc00255` está pendiente o aceptada únicamente para ese repositorio.

## Contexto

El dueño pidió que una amiga pueda trabajar en la página de Diseño de Software
sin acceso al portfolio personal. GitHub aplica permisos de escritura al
repositorio completo, no a carpetas. La solución es aislar el sitio en un
repositorio propio llamado `ds`; la cuenta indicada es `acc00255`.

## Qué hacer

- Exportar a la raíz del nuevo repositorio únicamente el historial y los
  archivos de `ds/` de `origin/main`; no copiar otras carpetas ni los
  materiales docentes locales.
- Crear el repositorio público `ajgarciarias10/ds` para mantener accesible el
  sitio que ya era público, habilitar GitHub Pages y comprobar su URL.
- Invitar a `acc00255` con permiso de escritura en el nuevo repositorio y
  verificar que no recibe acceso al repositorio del portfolio.
- No borrar ni editar la copia `ds/` del portfolio en este ticket.

## Reglas que aplican

Aplican `AGENTS.md` y `docs/agents/procedimiento.md`: ticket obligatorio,
worktree aislado, ficheros acotados, nada de materiales docentes y no tocar el
resto del portfolio.

## Comentarios

Se creó `ajgarciarias10/ds` como repositorio público y se publicó en `main`
solo el subárbol `ds/` (60 archivos y su historial). El árbol del repositorio
nuevo coincide exactamente con ese subárbol. GitHub Pages está configurado en
`main:/` con URL `https://ajgarciarias10.github.io/ds/`; el build sigue en
estado `built` y la página devuelve HTTP 200 con el título `Hoy · DS Study Lab`.

Se envió a `acc00255` una invitación con permiso `write` solo en `ds`. La
invitación está pendiente de aceptación. Su permiso efectivo en el repositorio
del portfolio es `read` (público), no `write`. La suite `node --test
tests/*.cjs` pasó (45 pruebas).

## Informe

TASK: Crear una copia aislada del sitio DS y ofrecer acceso solo a ese repo.
BRANCH: `feature/ds-isolated-workspace`
COMMIT: `ee67761`
FILES CHANGED: `docs/BACKLOG.md`, `docs/trabajo/entorno-ds/tickets/02-repositorio-ds-aislado.md`
TESTS: `node --test tests/*.cjs` — 45 pruebas pasan; el árbol de `ajgarciarias10/ds` coincide con los 60 archivos del subárbol `ds/`; Pages responde HTTP 200.
BLOCKERS OR FINDINGS: La invitación de escritura para `acc00255` está pendiente de aceptación.
WHAT I DID NOT DO: No cambié ni eliminé `ds/` del repositorio del portfolio y no invité a la colaboradora al portfolio.
NOT VERIFIED: Aceptación de la invitación y revisión visual en navegador.
