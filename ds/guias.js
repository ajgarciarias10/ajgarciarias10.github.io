'use strict';
/* Guías paso a paso y detector de patrones. */
(() => {
  const esc = DS.esc, zona = document.getElementById('zona'), cab = document.getElementById('cabecera'), q = new URLSearchParams(location.search), g = DS_GUIAS.find(x => x.id === q.get('g'));
  const citas = l => `<span class="cita">${esc(l.map(p => DS.cita('', p)).join(' · '))}</span>`;
  if (!g) {
    zona.innerHTML = `<ul class="mapa">${DS_GUIAS.map(x => `<li><a href="?g=${x.id}"><span>${esc(x.tipo)}</span><span>${esc(x.titulo)}<small class="muted">${esc(x.corto)}</small></span><span>${x.pasos.length} pasos</span></a></li>`).join('')}</ul>
      <p style="margin-top:24px">Cada <a href="problemas.html">problema</a> tiene su guía propia con estos mismos pasos. Para practicar decisiones sueltas, haz los <a href="casos.html">casos prácticos</a>.</p>`;
    return;
  }
  document.title = `${g.titulo} · DS Study Lab`;
  cab.innerHTML = `<a href="guias.html" class="volver">← Todas las guías</a><p class="eyebrow">Guía · ${esc(g.tipo)}</p><h1>${esc(g.titulo)}</h1><p class="lead">${esc(g.corto)}.</p>`;
  const paso = (s, i) => `<li class="card guia-paso"><h2>${i + 1}. ${esc(s.t)}</h2><p>${esc(s.haz)}</p>
    <h3>Fíjate en</h3><ul>${s.mira.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <h3>Escribe</h3><p class="modelo">${esc(s.escribe)}</p>
    <h3>Ejemplo: taller de bicis</h3><p>${esc(s.ejemplo)}</p>${s.dibujo ? DS.dibujo.figura(s.dibujo[1], s.dibujo[0]) : ''}<p>${citas(s.p)}</p></li>`;
  const mios = DS_PROBLEMAS.filter(p => DS_PASOS[p.id]?.[0] === g.id);
  zona.innerHTML = `${g.detector ? '<section class="card" id="detector" aria-label="Detector de patrones"></section>' : ''}
    <p class="aviso es-ojo"><strong>El error de siempre.</strong> ${esc(g.error)}</p>
    <ol class="guia">${g.pasos.map(paso).join('')}</ol>
    <h2>Practica esta guía</h2><ul class="mapa">${mios.map(p => `<li><a href="problemas.html?id=${p.id}"><span>${esc(p.t || p.enunciado.slice(1))}</span><span>${esc(p.titulo)}</span><span>Abrir</span></a></li>`).join('')}</ul>
    <p class="muted">El taller de bicis está escrito para esta web. El método sale de las páginas citadas.</p>`;
  if (g.detector) detector(document.getElementById('detector'));

  function detector(el) {
    let camino = [];
    function pintar(mover) {
      const paso = camino.length ? camino.at(-1).a : 'inicio', fin = paso.startsWith('f:') && DS_FINALES[paso.slice(2)], n = !fin && DS_DETECTOR[paso];
      const migas = camino.length ? `<ol class="migas">${camino.map((c, i) => `<li><button type="button" class="enlace" data-ir="${i}" aria-label="Cambiar la respuesta: ${esc(c.t)}">${esc(c.t)}</button></li>`).join('')}</ol>` : '';
      el.innerHTML = `<p class="eyebrow">Detector de patrones</p>${migas}` + (fin
        ? `<h2 tabindex="-1">${esc(fin.nombre)}</h2><p>${esc(fin.por)} ${citas([fin.p])}</p><h3>Escríbelo así</h3><p class="modelo">${esc(fin.di)}</p><p class="aviso es-ojo"><strong>Antes de darlo por bueno.</strong> ${esc(fin.ojo)}</p><div class="actions"><button type="button" data-otra>Otro problema</button>${fin.patron ? `<a class="button secondary" href="patrones.html#${fin.patron}">Ver la ficha</a>` : ''}</div>`
        : `<h2 tabindex="-1">${esc(n.q)}</h2><div class="q-opciones">${n.o.map(([t], i) => `<button type="button" class="opcion opcion-lisa" data-n="${i}">${esc(t)}</button>`).join('')}</div>`);
      el.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => { const [t, a] = n.o[b.dataset.n]; camino.push({ t, a }); pintar(true); }; });
      el.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => { camino = camino.slice(0, Number(b.dataset.ir)); pintar(true); }; });
      const otra = el.querySelector('[data-otra]'); if (otra) otra.onclick = () => { camino = []; pintar(true); };
      if (mover) { el.querySelector('h2').focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 70) el.scrollIntoView(); }
    }
    pintar(false);
  }
})();
