'use strict';
/* Lección de un tema: se explican tres conceptos y se comprueban antes de seguir. */
(() => {
  const M = window.IPOMemoria, A = window.IPOAcademia, zona = document.getElementById('leccion');
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pedido = Number(new URLSearchParams(location.search).get('tema'));
  const t = A.TEMAS.includes(pedido) ? pedido : A.TEMAS.find(x => !A.pasos(x)[0].hecho) || 1;
  const conceptos = M.conceptos([t]), secuencia = [];
  for (let i = 0; i < conceptos.length; i += 3) {
    const grupo = conceptos.slice(i, i + 3);
    secuencia.push(...grupo.map(c => ['ver', c]), ...grupo.map(c => ['comprobar', c]));
  }
  document.getElementById('leccion-titulo').textContent = TEMAS_CURSO[t].titulo;
  document.getElementById('leccion-tema').textContent = `Tema ${t} · Lección`;
  document.title = `Lección del Tema ${t} · IPO`;
  let i = M.data.lecciones[t]?.paso || 0, bien = M.data.lecciones[t]?.bien || 0;
  if (i >= secuencia.length) i = bien = 0;

  function ir(n) {
    i = n;
    if (i >= secuencia.length) { M.leccion(t, { paso: 0, bien: 0, hecha: true }); return final(); }
    M.leccion(t, { paso: i, bien });
    pintar(true);
  }
  function marco(html) {
    zona.innerHTML = `<section class="card question-card" id="lec-card" tabindex="-1">
      <div class="quiz-head"><div class="progress" role="progressbar" aria-label="Avance de la lección" aria-valuemin="0" aria-valuemax="${secuencia.length}" aria-valuenow="${i}"><span style="width:${i / secuencia.length * 100}%"></span></div><span class="muted">${i + 1} de ${secuencia.length}</span></div>
      ${html}
      <p class="muted lec-aviso" role="status">${M.storageOK ? '' : 'No se está guardando el avance. Recarga la página antes de seguir.'}</p></section>`;
  }
  function pintar(enfocar) {
    const [tipo, c] = secuencia[i], [pregunta, respuesta, puntos] = c.tarjeta;
    if (tipo === 'ver') {
      marco(`<h2 class="lec-termino">${esc(c.termino)}</h2><p class="lec-respuesta">${esc(respuesta)}</p>
        <ul class="mem-puntos">${puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="muted">Temario, p. ${esc(c.pagina)}</p>
        <div class="actions"><button type="button" data-ir="${i + 1}">${secuencia[i + 1][0] === 'comprobar' ? 'Comprobar' : 'Siguiente'}</button>${secuencia[i - 1]?.[0] === 'ver' ? `<button type="button" class="ghost" data-ir="${i - 1}">Anterior</button>` : ''}</div>`);
    } else {
      // Primero los conceptos recién vistos: son los que se confunden entre sí.
      const cerca = conceptos.filter(o => o.id !== c.id).sort((a, b) => Math.abs(conceptos.indexOf(a) - conceptos.indexOf(c)) - Math.abs(conceptos.indexOf(b) - conceptos.indexOf(c))).slice(0, 2);
      const opciones = [c, ...cerca].map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      marco(`<p class="eyebrow">Sin mirar atrás</p><h2 class="mem-pregunta">${esc(pregunta)}</h2>
        <div class="mem-grupos">${opciones.map(o => `<button type="button" class="mem-ficha" data-opcion="${esc(o.id)}">${esc(o.def)}</button>`).join('')}</div><div id="lec-fb" aria-live="polite"></div>`);
    }
    if (enfocar) { const card = document.getElementById('lec-card'); card.focus({ preventScroll: true }); if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start', behavior: 'instant' }); }
  }
  function responder(boton) {
    const c = secuencia[i][1], ok = boton.dataset.opcion === c.id;
    M.aprender(c.id, ok); if (ok) bien++;
    // Se guarda ya en el paso siguiente: recargar no permite contestar dos veces.
    M.leccion(t, { paso: i + 1, bien });
    zona.querySelectorAll('[data-opcion]').forEach(b => { b.disabled = true; if (b.dataset.opcion === c.id) b.classList.add('es-ok'); else if (b === boton) b.classList.add('es-mal'); });
    document.getElementById('lec-fb').innerHTML = `<p><strong>${ok ? 'Correcto.' : 'No es esa.'}</strong> ${esc(c.tarjeta[1])}</p><p class="muted">${ok ? 'Lo repasarás mañana.' : 'Lo tendrás en el repaso de hoy.'}</p>
      <div class="actions"><button type="button" data-ir="${i + 1}">${i + 1 === secuencia.length ? 'Terminar' : 'Continuar'}</button></div>`;
    zona.querySelector('#lec-fb [data-ir]').focus({ preventScroll: true });
    zona.querySelector('#lec-fb').scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function final() {
    const sig = A.siguiente(t);
    zona.innerHTML = `<section class="card question-card" id="lec-card" tabindex="-1"><h2>Lección terminada</h2><p>Has acertado ${bien} de ${conceptos.length} comprobaciones. Los conceptos entran ya en tu repaso diario.</p>
      <p class="muted" role="status">${M.storageOK ? 'Guardado en tu progreso.' : 'No se ha podido guardar. Recarga la página.'}</p>
      <div class="actions">${sig ? `<a class="button" href="${sig.href}">Siguiente: ${esc(sig.titulo)}</a>` : ''}<a class="button secondary" href="temas.html?tema=${t}">Ver el tema</a></div></section>`;
    i = bien = 0;
    document.getElementById('lec-card').focus({ preventScroll: true });
  }
  zona.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ir) ir(Number(b.dataset.ir)); else if (b.dataset.opcion) responder(b);
  };
  pintar(false);
})();
