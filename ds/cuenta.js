'use strict';
/* Arranca la cuenta antes que el resto de la página y pinta su panel en Progreso.
   En las demás páginas solo aparece un aviso si hay algo que resolver. */
(() => {
  const config = window.DS_CUENTA_CONFIG, enProgreso = location.pathname.split('/').pop() === 'progreso.html';
  let cuenta, identidad, fallo = '', conectando = false, panel;
  const configurada = () => Boolean(config?.firebase?.projectId && window.crearFirebaseDS);
  /* ¿Se ha usado una cuenta aquí? Si no, que Firebase no cargue no le importa a quien estudia sin cuenta. */
  const huboCuenta = () => { try { return Object.keys(localStorage).some(k => k.startsWith('ds_cuenta_datos_v1:')); } catch (e) { return false; } };
  const hayLocal = () => { try { return cuenta.keys.some(k => localStorage.getItem(k) !== null); } catch (e) { return false; } };
  function pintar() {
    if (!panel) return;
    const conflicto = Boolean(cuenta?.conflict), atencion = conflicto || Boolean(cuenta?.stale) || Boolean(fallo && huboCuenta());
    panel.hidden = !enProgreso && !atencion;
    panel.classList.toggle('es-aviso', atencion);
    panel.querySelector('[data-email]').textContent = identidad?.email || 'Sin cuenta';
    panel.querySelector('[data-status]').textContent = fallo || cuenta?.status || 'Conecta tu cuenta de Google para seguir en otros dispositivos.';
    document.querySelectorAll('main > *').forEach(el => { if (el !== panel && el.tagName !== 'HEADER') el.inert = conflicto; });
    if (!enProgreso) return;
    const b = n => panel.querySelector(`[data-${n}]`), dentro = Boolean(cuenta?.user && cuenta.ready);
    b('connect').textContent = cuenta?.user ? 'Cambiar de cuenta' : 'Conectar con Google';
    b('connect').disabled = conectando || !configurada();
    b('sync').hidden = !dentro || conflicto;
    b('import').hidden = !dentro || conflicto || Object.keys(cuenta.snapshot().values).length > 0 || !hayLocal();
    b('download').hidden = b('recover').hidden = !conflicto;
    b('logout').hidden = b('nota').hidden = !cuenta?.user;
  }
  function montar() {
    panel = document.createElement('section'); panel.className = 'card cuenta'; panel.setAttribute('aria-label', 'Cuenta y guardado');
    panel.innerHTML = `<h2>Tu cuenta</h2><p><strong data-email></strong></p><p data-status role="status"></p>${enProgreso
      ? `<div class="actions"><button type="button" data-connect></button><button type="button" class="secondary" data-sync hidden>Guardar ahora</button><button type="button" class="secondary" data-import hidden>Subir el progreso de este navegador</button><button type="button" class="secondary" data-download hidden>Descargar copia local</button><button type="button" class="secondary" data-recover hidden>Recuperar lo guardado en la cuenta</button><button type="button" class="secondary" data-logout hidden>Desconectar</button></div><p class="muted" data-nota hidden>IPO usa la misma sesión de Google: desconectar aquí también la cierra allí.</p>`
      : '<div class="actions"><a class="button secondary" href="progreso.html">Resolverlo en Progreso</a></div>'}`;
    const cab = document.querySelector('main > header');
    if (cab) cab.after(panel); else document.querySelector('main').prepend(panel);
    if (enProgreso) acciones();
    pintar();
  }
  function acciones() {
    const al = (sel, f) => { panel.querySelector(sel).onclick = async () => { try { fallo = ''; await f(); } catch (e) { fallo = e.message || 'No se pudo completar la acción.'; } pintar(); }; };
    panel.querySelector('[data-connect]').onclick = async () => {
      if (conectando) return;
      conectando = true; fallo = ''; pintar();
      try {
        await window.DSFirebaseReady;
        if (cuenta?.user && cuenta.ready && cuenta.dirty) { await cuenta.flush(); if (cuenta.dirty || cuenta.conflict) throw new Error('Guarda o resuelve los cambios pendientes antes de cambiar de cuenta.'); }
        const google = new firebase.auth.GoogleAuthProvider(); google.setCustomParameters({ prompt: 'select_account' });
        await window.DSFirebase.auth.signInWithPopup(google); location.reload();
      } catch (e) {
        fallo = { 'auth/popup-blocked': 'El navegador ha bloqueado la ventana de Google. Permite las ventanas emergentes y repite.', 'auth/popup-closed-by-user': 'Has cerrado la ventana de Google sin conectar.', 'auth/unauthorized-domain': `Firebase no autoriza este dominio (${location.hostname}).` }[e.code] || e.message || 'No se pudo conectar con Google.';
      } finally { conectando = false; pintar(); }
    };
    al('[data-sync]', () => cuenta.flush());
    al('[data-import]', async () => { await cuenta.importGuest(); if (!cuenta.dirty) location.reload(); });
    al('[data-download]', () => {
      // Mismo formato que «Exportar copia», para poder importarla después.
      const datos = Object.fromEntries(Object.entries(cuenta.snapshot().values).map(([k, v]) => [k, JSON.parse(v)]));
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'ds-study-lab', version: 1, fecha: new Date().toISOString(), datos }, null, 1)], { type: 'application/json' }));
      a.download = 'ds-copia-local.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    al('[data-recover]', async () => { if (!confirm('Se usará lo guardado en la cuenta y se perderán los cambios de este navegador. Descarga antes la copia local si los quieres. ¿Seguir?')) return; await cuenta.restoreCloud(); location.reload(); });
    al('[data-logout]', async () => { if (cuenta?.ready && cuenta.user) await cuenta.logout(); await window.DSFirebase.auth.signOut(); location.reload(); });
  }
  window.DSCuentaLista = (async () => {
    try {
      const { authReady } = await window.DSFirebaseReady, u = await authReady;
      if (u) identidad = { sub: u.uid, email: u.email, email_verified: u.emailVerified };
      cuenta = crearCuentaDS({ api: crearFirebaseDS(), storage: localStorage, domains: config.allowedDomains, notify: pintar });
      window.DSStorage = cuenta.storage;
      await cuenta.start(identidad || null);
    } catch (e) {
      fallo = e.message || 'No se pudo conectar con Firebase.';
      if (identidad) throw e; // Con sesión iniciada no se cae al modo sin cuenta: se perdería de vista lo estudiado.
      if (huboCuenta()) fallo = 'Sin conexión con tu cuenta: lo que hagas ahora se guarda solo en este navegador. Recarga cuando tengas conexión.';
      cuenta = crearCuentaDS({ api: {}, storage: localStorage, domains: ['*'], notify: pintar });
      await cuenta.start(null); window.DSStorage = cuenta.storage;
    }
    pintar();
  })();
  window.DSCuentaLista.catch(e => { fallo = e.message; pintar(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
  // Si otra pestaña guardó algo más nuevo, se recarga al volver: lo de esta página ya está guardado.
  const alVolver = () => { if (cuenta?.checkStale() && cuenta.localOK) location.reload(); };
  addEventListener('storage', () => { cuenta?.checkStale(); });
  addEventListener('pageshow', e => { if (e.persisted) alVolver(); });
  addEventListener('online', () => { if (cuenta?.ready) void cuenta.flush(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) alVolver(); else if (cuenta?.ready) void cuenta.flush(); });
  addEventListener('beforeunload', e => { if (cuenta?.dirty && !cuenta.localOK) { e.preventDefault(); e.returnValue = ''; } });
})();
