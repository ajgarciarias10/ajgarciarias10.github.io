'use strict';
(async () => {
  const placeholders = [...document.querySelectorAll('script[data-ipo-script]')];
  // Descargar todo a la vez; se ejecuta en orden y solo si lo anterior ha cargado.
  placeholders.forEach(({ dataset }) => {
    if (!dataset.ipoScript || !document.head) return;
    const link = document.createElement('link'); link.rel = 'preload'; link.as = 'script'; link.href = dataset.ipoScript;
    document.head.append(link);
  });
  const espera = document.createElement('p'); espera.className = 'muted'; espera.textContent = 'Cargando tu progreso…';
  const aviso = setTimeout(() => { espera.setAttribute('role', 'status'); document.querySelector('main').append(espera); }, 500);
  try {
    // Nunca cargar progreso de otro usuario mientras se verifica la identidad
    // ni escribir valores vacíos antes de restaurar el progreso remoto.
    await window.IPOAccountReady;
    if (window.IPOAccount.conflict) throw new Error('Resuelve el conflicto de sincronización con el panel de cuenta antes de continuar.');
    for (const placeholder of placeholders) {
      const script = document.createElement('script');
      if (placeholder.dataset.ipoScript) {
        await new Promise((resolve, reject) => {
          script.src = placeholder.dataset.ipoScript;
          script.onload = resolve; script.onerror = () => reject(new Error('No se pudo cargar la página de estudio. Recarga para reintentar.'));
          placeholder.after(script);
        });
      } else { script.textContent = placeholder.textContent; placeholder.after(script); }
    }
  } catch (error) {
    const message = document.createElement('p'); message.className = 'card'; message.setAttribute('role', 'alert');
    message.textContent = error.message;
    // Inicio no tiene cabecera: allí se coloca tras el panel de cuenta.
    (document.querySelector('main > header') || document.querySelector('main > .account-panel')).after(message);
  } finally {
    clearTimeout(aviso); espera.remove?.();
    document.documentElement?.classList.remove('cargando');
    // Tras una recarga automática, volver a donde estaba.
    try {
      const [url, y] = JSON.parse(sessionStorage.getItem('ipo_scroll')) || [];
      sessionStorage.removeItem('ipo_scroll');
      if (url === location.href) window.scrollTo({ top: y, behavior: 'instant' });
    } catch (_) {}
  }
})();
