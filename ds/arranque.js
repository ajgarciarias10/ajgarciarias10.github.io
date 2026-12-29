'use strict';
/* Carga, en orden, los scripts de estudio de la página cuando el progreso ya se puede leer. */
(async () => {
  const avisar = texto => {
    let p = document.getElementById('aviso-guardado');
    if (!p) { p = document.createElement('p'); p.id = 'aviso-guardado'; p.className = 'aviso es-mal'; p.setAttribute('role', 'alert'); document.querySelector('main').prepend(p); }
    p.textContent = texto;
  };
  window.addEventListener('ds-aviso', e => avisar(e.detail));
  // Si la cuenta tarda en responder, que no parezca que la página está vacía.
  const espera = document.createElement('p'); espera.className = 'muted'; espera.setAttribute('role', 'status');
  const reloj = setTimeout(() => { document.querySelector('main').append(espera); espera.textContent = 'Cargando tu progreso…'; }, 400);
  try {
    await window.DSCuentaLista;
    await Promise.all([...document.querySelectorAll('script[data-ds]')].map(hueco => new Promise((bien, mal) => {
      const s = document.createElement('script');
      s.src = hueco.dataset.ds; s.async = false; s.onload = bien;
      s.onerror = () => mal(new Error('No se pudo cargar la página de estudio. Recárgala para volver a intentarlo.'));
      document.body.append(s);
    })));
  } catch (e) { avisar(e.message); }
  finally { clearTimeout(reloj); espera.remove(); }
})();
