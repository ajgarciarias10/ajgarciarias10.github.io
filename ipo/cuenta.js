'use strict';
(() => {
  const config = window.IPO_CUENTA_CONFIG;
  let account, identity, fatal = '', connectionPending = false, panel;
  const isConfigured = () => Boolean(config?.firebase?.projectId && window.crearFirebaseIPO);
  function render() {
    window.dispatchEvent(new Event('ipo-account'));
    if (!panel) return;
    // Fuera de Mi cuenta basta una línea, salvo que haya algo que resolver.
    panel.classList.toggle('necesita-atencion', Boolean(fatal || account?.conflict || account?.stale));
    panel.querySelector('[data-email]').textContent = identity?.email || 'Tu progreso y tests de estudio';
    panel.querySelector('[data-status]').textContent = fatal || account?.status || (!isConfigured()
      ? 'El progreso se guarda en este navegador. Firebase no está disponible.'
      : 'Puedes conectar tu cuenta Google para sincronizar el progreso.');
    const connect = panel.querySelector('[data-connect]');
    if (connect) {
      connect.hidden = false;
      connect.textContent = account?.user ? 'Cambiar cuenta de Google' : 'Conectar con Google';
      connect.disabled = connectionPending || !isConfigured();
    }
    const logout = panel.querySelector('[data-logout]'); if (logout) logout.hidden = !account?.user;
    const sync = panel.querySelector('[data-sync]'); if (sync) sync.hidden = !account?.user || !account.ready;
    const download = panel.querySelector('[data-download-local]'); if (download) download.hidden = !account?.conflict;
    const recover = panel.querySelector('[data-recover]'); if (recover) recover.hidden = !account?.conflict;
    document.querySelectorAll('main > *').forEach(el => {
      if (el !== panel && el.tagName !== 'HEADER' && el.tagName !== 'SCRIPT') el.inert = Boolean(account?.conflict);
    });
    const importButton = panel.querySelector('[data-import]');
    if (importButton) importButton.hidden = !account?.user || !account.ready || location.pathname.split('/').pop() !== 'cuenta.html';
  }
  function mount() {
    const accountPage = location.pathname.split('/').pop() === 'cuenta.html';
    panel = document.createElement('section'); panel.className = `card account-panel${accountPage ? '' : ' is-compact'}`;
    panel.setAttribute('aria-label', accountPage ? 'Cuenta y guardado' : 'Estado del guardado');
    panel.innerHTML = '<strong data-email></strong><p data-status role="status" aria-live="polite"></p>' + (accountPage ?
      '<div class="actions"><button type="button" data-connect>Conectar con Google</button>' +
      '<button type="button" class="secondary" data-sync hidden>Guardar / Reintentar</button>' +
      '<button type="button" class="secondary" data-import hidden>Importar mi progreso de este navegador</button>' +
      '<button type="button" class="secondary" data-download-local hidden>Descargar copia local (JSON)</button>' +
      '<button type="button" class="secondary" data-recover hidden>Recuperar la última copia guardada</button>' +
      '<button type="button" class="ghost" data-logout hidden>Desconectar</button></div>' :
      '<div class="actions"><a class="button secondary" href="cuenta.html">Mi cuenta y progreso</a></div>');
    const header = document.querySelector('main > header');
    if (header) header.after(panel); else document.querySelector('main').prepend(panel);
    if (!accountPage) { render(); return; }
    panel.querySelector('[data-connect]').onclick = async () => {
      if (connectionPending) return;
      connectionPending = true; fatal = ''; render();
      try {
        await window.IPOFirebaseReady;
        if (account?.user && account.ready && account.dirty) {
          await account.flush();
          if (account.dirty || account.conflict) throw new Error('Guarda o resuelve los cambios pendientes antes de cambiar de cuenta.');
        }
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await window.IPOFirebase.auth.signInWithPopup(provider);
        location.reload();
      } catch (e) {
        fatal = e.code === 'auth/unauthorized-domain'
          ? `Firebase no autoriza este dominio todavía. Añade ${location.hostname} a Dominios autorizados en Authentication → Settings.`
          : e.code === 'auth/popup-blocked' ? 'El navegador bloqueó la ventana de Google. Permite ventanas emergentes y vuelve a intentarlo.'
          : e.code === 'auth/operation-not-allowed' ? 'Activa el proveedor Google en Firebase Authentication → Sign-in method.'
          : e.message || 'No se pudo conectar con Google.';
      } finally { connectionPending = false; render(); }
    };
    const action = (selector, fn) => { panel.querySelector(selector).onclick = async () => {
      try { fatal = ''; await fn(); } catch (e) { fatal = e.message || 'No se pudo completar la acción.'; } render();
    }; };
    action('[data-sync]', () => account.flush());
    action('[data-import]', async () => { await account.importGuest(); if (!account.dirty) location.reload(); });
    action('[data-download-local]', () => {
      const blob = new Blob([JSON.stringify(account.snapshot(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'copia-ipo-local-conflicto.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    action('[data-recover]', async () => {
      if (!confirm('Se usará la última versión guardada en Firebase. Descarga primero una copia local si quieres conservarla.')) return;
      await account.restoreCloud(); location.reload();
    });
    action('[data-logout]', async () => {
      if (account?.ready && account.user) await account.logout();
      await window.IPOFirebase.auth.signOut();
      location.reload();
    });
    render();
  }
  window.IPOAccountReady = (async () => {
    try {
      const { auth, authReady } = await window.IPOFirebaseReady;
      const user = await authReady;
      if (user) {
        const googleId = user.providerData?.find(provider => provider.providerId === 'google.com')?.uid;
        identity = { sub: googleId || user.uid, email: user.email, email_verified: user.emailVerified };
      }
      account = crearCuentaIPO({ api: crearFirebaseIPO(), storage: localStorage,
        domains: config.allowedDomains, notify: render });
      window.IPOAccount = account;
      // Antes de start(): hasta que la cuenta esté lista, leer o escribir falla en
      // vez de acabar en el progreso sin cuenta.
      window.IPOStorage = account.storage;
      await account.start(identity || null);
    } catch (e) {
      fatal = e.message || 'No se pudo iniciar la conexión con Firebase.';
      // Con sesión iniciada no se cae al modo sin cuenta: lo estudiado quedaría
      // fuera de la cuenta sin que nadie lo notara.
      if (identity) throw e;
      account = crearCuentaIPO({ api: { read: async () => ({ revision: '', values: {} }), write: async () => { throw new Error('Firebase no está disponible.'); } },
        storage: localStorage, domains: ['*'], notify: render });
      window.IPOAccount = account;
      await account.start(null);
      window.IPOStorage = account.storage;
    }
  })();
  window.IPOAccountReady.catch(e => { fatal = e.message; render(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.addEventListener('storage', () => { account?.checkStale(); });
  // Al volver a una pestaña o con el botón Atrás, la página puede conservar datos
  // antiguos en memoria. Todo lo suyo ya está guardado: recargar es seguro.
  const refreshIfStale = () => { if (account?.checkStale() && account.localOK) location.reload(); };
  window.addEventListener('pageshow', event => { if (event.persisted) refreshIfStale(); });
  window.addEventListener('online', () => { if (account?.ready) void account.flush(); });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshIfStale(); else if (account?.ready) void account.flush();
  });
  // Los cambios pendientes sobreviven en la copia local; avisar solo si no existe.
  window.addEventListener('beforeunload', e => { if (account?.dirty && !account.localOK) { e.preventDefault(); e.returnValue = ''; } });
})();
