# 01. Guardado fiable en IPO

- **Rama de salida:** main
- **Rama de trabajo:** `fix/ipo-guardado`
- **Ficheros en propiedad:** `ipo/cuenta-datos.js`, `ipo/cuenta-firebase.js`, `ipo/cuenta.js`, `ipo/cuenta.html`, `ipo/cuenta-arranque.js`, `ipo/progreso.js`, `ipo/test.js`, `ipo/repasos-semanales.js`, `ipo/README.md`, `ipo/tests/guardado.cjs`, `docs/trabajo/ipo-guardado/tickets/01-guardado-fiable.md`
- **No tocar:** `firestore.rules`, `firebase.json`
- **Terminado cuando:** `node --test ipo/tests/*.cjs` pasa y cambiar de página a mitad de un guardado no muestra un conflicto.

## Contexto

El dueño pidió revisar y arreglar los problemas de guardado de la página de estudio.

## Comentarios

Sin comprobar: una sesión real de Google contra Firebase. La prueba en navegador usa un Firebase simulado.
