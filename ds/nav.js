/* DS Study Lab · Barra compartida y tema claro/oscuro. Va en <head> para fijar el tema antes de pintar. */
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem('theme'); } catch (e) { /* sin almacenamiento, se queda el oscuro */ }
  document.documentElement.setAttribute('data-theme', guardado || 'dark');
  var SECCIONES = [
    { href: 'index.html', label: 'Hoy', paginas: [] },
    { href: 'temas.html', label: 'Temas', otras: ['leccion.html'], paginas: [['temas.html', 'Por temas'], ['test.html', 'Test'], ['memorizar.html', 'Memorizar'], ['patrones.html', 'Patrones']] },
    { href: 'examen.html', label: 'Examen', paginas: [['examen.html', 'Simulacro'], ['problemas.html', 'Problemas'], ['guias.html', 'Guías'], ['casos.html', 'Casos'], ['cortas.html', 'Cortas']] },
    { href: 'progreso.html', label: 'Progreso', paginas: [] }
  ];
  function pintar() {
    var actual = location.pathname.split('/').pop() || 'index.html', tema = new URLSearchParams(location.search).get('tema');
    var seccion = SECCIONES.filter(function (s) { return s.href === actual || (s.otras || []).indexOf(actual) >= 0 || s.paginas.some(function (p) { return p[0] === actual; }); })[0];
    var enlace = function (href, label, activo) { return '<a href="' + href + '"' + (activo ? ' class="is-active"' : '') + (href === actual ? ' aria-current="page"' : '') + '>' + label + '</a>'; };
    var sub = seccion ? seccion.paginas.map(function (p) { return enlace(p[0], p[1], p[0] === actual); }).join('') : '';
    var nav = document.createElement('header');
    nav.className = 'site-nav';
    nav.innerHTML = '<div class="site-nav-inner"><a class="site-brand" href="index.html" aria-label="Inicio · DS Study Lab">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="8" height="7" rx="1.5" fill="currentColor"/><rect x="13" y="14" width="8" height="7" rx="1.5"/><path d="M7 10v7.5h6"/></svg>' +
      '<span>DS<span class="site-brand-sub"> · Study Lab</span></span></a>' +
      '<nav class="site-links" aria-label="Navegación principal">' + SECCIONES.map(function (s) { return enlace(s.href, s.label, s === seccion); }).join('') + '</nav>' +
      '<a class="site-otro" href="../ipo/" title="Ir a IPO Study Lab">IPO</a>' +
      '<button type="button" class="site-theme" aria-label="Cambiar entre modo claro y oscuro"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button></div>' +
      (sub ? '<nav class="site-sub" aria-label="' + seccion.label + '">' + sub + '</nav>' : '');
    document.body.insertBefore(nav, document.body.firstChild);
    if (tema && sub && actual !== 'temas.html') nav.querySelector('.site-sub').insertAdjacentHTML('afterbegin', '<a class="site-volver" href="temas.html?tema=' + encodeURIComponent(tema) + '">← ' + tema.replace(/[<>&"]/g, '') + '</a>');
    nav.querySelector('.site-theme').addEventListener('click', function () {
      var otro = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', otro);
      try { localStorage.setItem('theme', otro); } catch (e) { /* vale para esta página */ }
    });
    var medir = function () { document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px'); };
    window.addEventListener('resize', medir); medir();
    var alBajar = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', alBajar, { passive: true }); alBajar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();
})();
