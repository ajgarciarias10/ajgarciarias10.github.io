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

El dueño pidió registrar esta limpieza en un ticket y ejecutarla. Se confirmó que `origin/docs/metodologia-agentes` está integrada, no tiene commits únicos y no tiene PR abierto. El worktree `metodologia` y la rama local con ese nombre se preservarán.

## Informe

Pendiente de ejecutar la retirada remota y verificarla.
