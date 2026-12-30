'use strict';
/* Preguntas de elegir una opción. La usan los tests, las lecciones, Memorizar y Patrones.
   Al contestar solo cambia la propia pregunta: la página no se vuelve a pintar ni salta.
   preguntas: [{ texto, opciones: [{ texto, ok, valor, porque }], porque, cita, etiqueta, extra }]
   El porqué puede ser de la pregunta o de cada opción. extra: HTML que se enseña al contestar. */
DS.quiz = (el, { preguntas, inicio = 0, alResponder = () => {}, alAcabar, textoFin = 'Ver resultado' }) => {
  const esc = DS.esc, LETRAS = 'ABCDEF';
  let i = inicio, respondida = false;
  function pintar(enfocar) {
    const q = preguntas[i]; respondida = false;
    el.innerHTML = `<div class="q-pos"><span>${i + 1} de ${preguntas.length}</span><progress max="${preguntas.length}" value="${i}" aria-label="Preguntas contestadas"></progress></div>
      <article class="card q-card"><p class="eyebrow">${esc(q.etiqueta || '')}</p><h2 class="q-texto" tabindex="-1">${esc(q.texto)}</h2>
      <div class="q-opciones${q.opciones.length === 2 ? ' q-dos' : ''}">${q.opciones.map((o, n) => `<button type="button" class="opcion" data-n="${n}"><span class="q-letra" aria-hidden="true">${LETRAS[n]}</span><span class="q-op">${esc(o.texto)}</span><span class="q-marca"></span></button>`).join('')}</div>
      <div class="q-pie" role="status"></div></article>`;
    el.querySelectorAll('.opcion').forEach(b => { b.onclick = () => responder(Number(b.dataset.n)); });
    if (enfocar) { el.querySelector('.q-texto').focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 70) el.scrollIntoView(); }
  }
  function responder(n) {
    if (respondida) return;
    respondida = true;
    const q = preguntas[i], ok = q.opciones[n].ok;
    el.querySelectorAll('.opcion').forEach((b, k) => {
      b.disabled = true;
      if (q.opciones[k].ok) { b.classList.add('es-ok'); b.querySelector('.q-marca').textContent = '✓ Correcta'; }
      else if (k === n) { b.classList.add('es-mal'); b.querySelector('.q-marca').textContent = '✗ Tu respuesta'; }
    });
    alResponder(i, q.opciones[n], q);
    const ultima = i === preguntas.length - 1, pie = el.querySelector('.q-pie');
    el.querySelector('progress').value = i + 1;
    pie.innerHTML = `<div class="aviso ${ok ? 'es-ok' : 'es-mal'}"><strong>${ok ? 'Bien.' : 'No.'}</strong> ${esc(q.opciones[n].porque || q.porque)} <span class="cita">${esc(q.cita)}</span></div><button type="button">${ultima ? esc(textoFin) : 'Siguiente'}</button>${q.extra || ''}`;
    const sig = pie.querySelector(':scope > button');
    sig.onclick = () => { if (ultima) alAcabar(); else { i++; pintar(true); } };
    sig.focus({ preventScroll: true });
    if (sig.getBoundingClientRect().bottom > innerHeight) sig.scrollIntoView({ block: 'end' });
  }
  const tecla = e => {
    if (!el.isConnected || respondida || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const n = /^[1-6]$/.test(e.key) ? Number(e.key) - 1 : LETRAS.indexOf(e.key.toUpperCase());
    if (e.key.length === 1 && n >= 0 && preguntas[i]?.opciones[n]) { e.preventDefault(); responder(n); }
  };
  if (DS.quiz.tecla) document.removeEventListener('keydown', DS.quiz.tecla);
  document.addEventListener('keydown', DS.quiz.tecla = tecla);
  if (preguntas.length) pintar(false);
};
/* De una pregunta del banco, con el orden de opciones ya barajado, a lo que pinta el quiz. */
DS.quiz.deTest = (q, orden) => ({ texto: q.q, opciones: orden.map(n => ({ texto: q.o[n], ok: n === 0, valor: n })), porque: q.e, cita: DS.cita(q.t, q.p), etiqueta: q.t, q });
