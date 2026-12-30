/* ============================================================================
   IPO · Barra de navegación compartida + tema claro/oscuro.
   Se carga en <head> (sin defer) para fijar el tema antes del primer pintado.
   ========================================================================== */
(function () {
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  // El modo oscuro (espacial) es el predeterminado.
  document.documentElement.setAttribute('data-theme', stored || 'dark');

  // Mientras llega el contenido el navegador mantiene la página anterior, en vez de
  // enseñar esta a medias. Con un tope, por si la red va lenta.
  var raiz = document.documentElement;
  raiz.classList.add('cargando');
  setTimeout(function () { raiz.classList.remove('cargando'); }, 400);
  document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('script[data-ipo-script]')) raiz.classList.remove('cargando');
  });

  // Cuatro apartados; las páginas de cada uno salen en una segunda fila.
  var SECCIONES = [
    { href: 'index.html', label: 'Hoy', paginas: [] },
    { href: 'temas.html', label: 'Temas', paginas: [['temas.html', 'Por temas'], ['memorizar.html', 'Memorizar'], ['generador.html', 'Test mezclado']], otras: /^(leccion|tema-\d+)\.html$/ },
    { href: 'examen.html', label: 'Examen', paginas: [['examen.html', 'Simulacro'], ['cortas.html', 'Cortas'], ['problemas.html', 'Problemas']] },
    { href: 'progreso.html', label: 'Progreso', paginas: [['progreso.html', 'Resultados'], ['cuenta.html', 'Mi cuenta'], ['calendario.html', 'Calendario']], otras: /^(ponte-al-dia|guia-estudio|usabilidad-f1)\.html$/ }
  ];
  function esDe(s, pagina) {
    return s.href === pagina || s.paginas.some(function (p) { return p[0] === pagina; }) || Boolean(s.otras && s.otras.test(pagina));
  }
  /* Tema al que pertenece la página, para poder volver a él. */
  function temaDe(pagina) {
    var n = (pagina.match(/^tema-(\d+)\.html$/) || location.search.match(/[?&]tema=(\d+)(?=&|$)/) || [])[1];
    var tipo = pagina === 'problemas.html' && (location.search.match(/[?&]tipo=(\w+)/) || [])[1];
    return n || { tareas: 4, fallos: 6, recorrido: 9 }[tipo] || null;
  }

  function pageName() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function render() {
    if (document.querySelector('.site-nav')) return;
    var current = pageName();
    var seccion = SECCIONES.filter(function (s) { return esDe(s, current); })[0];
    var links = SECCIONES.map(function (s) {
      return '<a href="' + s.href + '"' + (s === seccion ? ' class="is-active"' + (s.href === current ? ' aria-current="page"' : '') : '') + '>' + s.label + '</a>';
    }).join('');
    var tema = temaDe(current), sub = '';
    if (tema) sub = current === 'temas.html' ? '<a href="temas.html">← Todos los temas</a>' : '<a href="temas.html?tema=' + tema + '">← Tema ' + tema + '</a>';
    if (tema) sub += '<a href="generador.html"' + (current === 'generador.html' ? ' class="is-active" aria-current="page"' : '') + '>Test mezclado</a>';
    if (!tema && seccion) sub = seccion.paginas.map(function (p) {
      return '<a href="' + p[0] + '"' + (p[0] === current ? ' class="is-active" aria-current="page"' : '') + '>' + p[1] + '</a>';
    }).join('');

    var nav = document.createElement('header');
    nav.className = 'site-nav';
    nav.innerHTML =
      '<div class="site-nav-inner">' +
        '<a class="site-brand" href="index.html" aria-label="Inicio · IPO Study Lab">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="4" fill="currentColor"/>' +
            '<ellipse cx="12" cy="12" rx="10.5" ry="4.2" stroke="currentColor" stroke-width="1.3" opacity=".55" transform="rotate(-20 12 12)"/>' +
          '</svg>' +
          '<span>IPO<span class="site-brand-sub"> · UJA</span></span>' +
        '</a>' +
        '<nav class="site-links" aria-label="Navegación principal">' + links + '</nav>' +
        '<button type="button" class="site-theme" aria-label="Cambiar entre modo claro y oscuro" title="Modo claro / oscuro">' +
          '<svg class="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></svg>' +
          '<svg class="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>' +
        '</button>' +
      '</div>' + (sub ? '<nav class="site-sub" aria-label="' + (tema ? 'Volver' : seccion.label) + '">' + sub + '</nav>' : '');

    document.body.insertBefore(nav, document.body.firstChild);

    nav.querySelector('.site-theme').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });

    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
