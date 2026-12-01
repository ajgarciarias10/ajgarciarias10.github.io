# 01. Retirar rama remota integrada

- **Rama de salida:** `main`
- **Rama de trabajo:** `docs/clean-obsolete-branches`
- **Ficheros en propiedad:** `docs/BACKLOG.md`, `docs/trabajo/limpieza-ramas/tickets/01-retirar-rama-integrada.md`
- **No tocar:** `main`; ramas o worktrees con cambios exclusivos; ramas enlazadas a trabajo activo.
- **Agente y modelo:** Copilot / Auto
- **Terminado cuando:** se retire solo `origin/docs/metodologia-agentes`, verificada como integrada y sin PR abierto; se conserven sus ramas/worktrees locales y todas las ramas con commits exclusivos; el ticket quede documentado.

## Contexto

El inventario del 1 de diciembre de 2026 encontró cuatro ramas remotas. `origin/docs/metodologia-agentes` apunta a un commit que ya es ancestro de `origin/main` y no tiene commits exclusivos ni PR abierto. La rama local `docs/metodologia-agentes` es distinta: apunta a otro commit y permanece enlazada a un worktree, por lo que no se debe borrar ni modificar.

## Qué hacer

1. Retirar únicamente la referencia remota `origin/docs/metodologia-agentes`.
2. No borrar referencias locales, worktrees ni otras ramas.
3. Verificar que la referencia remota se retiró y documentar el resultado.

## Reglas que aplican

- `AGENTS.md`: trabajar en rama y worktree propios; no modificar `main`; preservar worktrees ajenos; no integrar.
- `docs/agents/procedimiento.md`: completar el ticket e informar lo hecho y lo no verificado.

## Comentarios

El dueño pidió registrar esta limpieza en un ticket y ejecutarla. Se retiró `origin/docs/metodologia-agentes`; se conservaron la referencia local `docs/metodologia-agentes`, su worktree y las demás ramas. GitHub muestra cuatro ramas remotas: `main`, `fix/portfolio-verified-claims`, `ajgarciarias10/exit-session-request` y `docs/clean-obsolete-branches`.

## Informe

TASK: Retirar la rama remota integrada `docs/metodologia-agentes`.
BRANCH: `docs/clean-obsolete-branches`.
COMMIT: `bd009fd` (registro del ticket y del alcance).
FILES CHANGED: `docs/BACKLOG.md`, `docs/trabajo/limpieza-ramas/tickets/01-retirar-rama-integrada.md`.
TESTS: `node --test tool/agent-guard.test.mjs` (12 pasaron); `git diff --check`; comprobación en GitHub de que la rama remota ya no existe y quedan cuatro ramas.
BLOCKERS OR FINDINGS: El guard de propiedad indicó que no dictaminaba porque el ticket está en esta rama y aún no está en `origin/main`; se comprobó manualmente que solo se cambiaron los dos ficheros declarados.
WHAT I DID NOT DO: No borré ramas locales ni worktrees; no toqué ramas con commits exclusivos, no integré en `main` ni publiqué el sitio.
NOT VERIFIED: No se hizo verificación visual en navegador; no hubo cambios del sitio.
