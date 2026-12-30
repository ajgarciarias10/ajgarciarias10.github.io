# 01. Que IPO cargue sin esperas ni saltos

- **Rama de salida:** `main`
- **Rama de trabajo:** `feature/ipo-carga`
- **Ficheros en propiedad:** `ipo/`, `docs/trabajo/ipo-carga/`, `docs/BACKLOG.md`
- **No tocar:** `ds/`, `firestore.rules`, `firebase.json`, `graphqldesk/`
- **Agente y modelo:** Claude, Opus
- **Terminado cuando:** el progreso se ve sin esperar a la red, nada salta al cargar y pasan las pruebas de `ipo/tests/`.

## Contexto

Petición del dueño: las recargas de IPO para cargar por dónde va son raras, y
hay que revisar la eficiencia de las funciones que muestran el contenido.

Cada página esperaba al SDK de Google, a la sesión y a Firestore antes de pintar
nada, y luego descargaba sus scripts de uno en uno.

## Qué hacer

- Pintar con la copia local de la última cuenta y confirmar sesión y nube después.
- Descargar los scripts a la vez, ejecutarlos en orden y parar si uno falla.
- Mantener la página anterior a la vista hasta tener la nueva, 400 ms como mucho.
- Quitar cálculos repetidos en test, Hoy, Temas y repaso semanal.

## Reglas que aplican

- No se envía nada a la nube hasta confirmar la cuenta.
- Una respuesta nunca se descarta: si hay progreso más reciente en otro
  dispositivo y ya se ha guardado algo aquí, es un conflicto y decide el dueño.
- Clave local nueva: `ipo_cuenta_pista_v1` (última cuenta usada, sin progreso).

## Comentarios

- Guardar en cada respuesta es lo que más cuesta al contestar. No se retrasa:
  se podrían perder respuestas.
- `recordatorios.js` no lo carga ninguna página. No se ha tocado.
- Sin verificar: cuenta de Google real; se probó con un Firebase simulado.
