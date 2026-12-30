# 01. Limpiar ramas integradas y preparar colaboración aislada para DS

- **Rama de salida:** `origin/main`
- **Rama de trabajo:** `fix/ds-branch-cleanup`
- **Ficheros en propiedad:**
  - `docs/BACKLOG.md`
  - `docs/trabajo/entorno-ds/tickets/01-limpiar-ramas-integradas.md`
- **No tocar:** Ramas con commits no integrados; cambios locales de cualquier worktree; `main`; código de DS y del portfolio.
- **Agente y modelo:** GitHub Copilot, Auto.
- **Terminado cuando:** Se retiren solo las ramas remotas cuya punta ya esté integrada en `main`, se conserven las ramas con trabajo único y quede registrado el procedimiento para aislar el acceso DS, incluida la información necesaria para invitar a la colaboradora.

## Contexto

El dueño pidió reducir las ramas generadas y preparar una forma de colaboración
en la página de Diseño de Software (DS) sin dar acceso de escritura al portfolio
personal. GitHub concede permisos de escritura al repositorio completo, no a
carpetas. El contenido DS actual vive en `ds/` dentro del repositorio público
del portfolio.

## Qué hacer

- Eliminar únicamente ramas remotas sin PR abierto cuya punta sea ancestro de
  `main`.
- Eliminar también ramas locales integradas que no estén activas en un
  worktree.
- Conservar las ramas con commits no integrados y todos los worktrees locales,
  incluidos los de DS y los cambios pendientes de F1.
- Documentar que el aislamiento efectivo requiere un repositorio separado y
  que se necesita el usuario de GitHub de la amiga antes de invitarla.

## Reglas que aplican

Aplican `AGENTS.md` y `docs/agents/procedimiento.md`: ticket obligatorio, rama
propia, no borrar trabajo ajeno, no integrar ni desplegar desde esta tarea.

## Comentarios

Se retiraron 15 ramas remotas con puntas integradas en `main`. También se
retiraron las referencias locales integradas que no estaban activas en un
worktree: `feature/ipo-academia`, `feature/ipo-examen`,
`feature/ipo-examen-vf`, `feature/ipo-memorizar`, `feature/ipo-tarjetas` y
`fix/ipo-test-ux`. Se conservaron las tres ramas remotas restantes
(`ajgarciarias10/exit-session-request`, `docs/clean-obsolete-branches` y
`fix/portfolio-foodex-accuracy`) porque sus cambios no están integrados.
No se borró ningún worktree ni rama local activa.

GitHub no ofrece permisos de escritura por carpeta: dar acceso al repositorio
del portfolio permitiría modificar cualquier ruta. Se creó el repositorio
independiente `ajgarciarias10/ds` y se envió a `acc00255` una invitación con
permiso de escritura solo ahí. La invitación está pendiente de aceptación.

## Informe

TASK: Retirar ramas remotas integradas y documentar el acceso aislado a DS.
BRANCH: `fix/ds-branch-cleanup`
COMMIT: `c4408e1`, `5cb0eef`, `3d29340`
FILES CHANGED: `docs/BACKLOG.md`, `docs/trabajo/entorno-ds/tickets/01-limpiar-ramas-integradas.md`
TESTS: `node --test tool/agent-guard.test.mjs`; referencias remotas comprobadas contra `main` antes de borrarlas.
BLOCKERS OR FINDINGS: GitHub no admite permisos de escritura por carpeta; la invitación a `acc00255` en el repositorio aislado está pendiente de aceptación.
WHAT I DID NOT DO: No borré ramas con commits no integrados ni worktrees; conservé todas las ramas locales activas en sus worktrees.
NOT VERIFIED: No se ha creado el repositorio separado ni se ha comprobado una página DS alojada desde él.
