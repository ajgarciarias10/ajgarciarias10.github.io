'use strict';
/* Lección de un tema: cada apartado se explica entero, se fijan sus conceptos y se cierra con
   verdadero o falso de nivel de examen. */
(() => {
  const M = window.IPOMemoria, A = window.IPOAcademia, zona = document.getElementById('leccion');
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pedido = Number(new URLSearchParams(location.search).get('tema'));
  const t = A.TEMAS.includes(pedido) ? pedido : A.TEMAS.find(x => !A.pasos(x)[0].hecho) || 1;
  const conceptos = M.conceptos([t]), secuencia = [];
  const lejos = (a, p) => Math.max(a.paginas[0] - p, p - a.paginas[1], 0);
  const suApartado = c => LECCIONES[t].reduce((mejor, a) => lejos(a, c.pagina) < lejos(mejor, c.pagina) ? a : mejor);
  // El orden es fijo: el paso guardado tiene que significar lo mismo al volver.
  const afirmaciones = a => {
    const lista = M.rapidas('vf', [t]).filter(q => !lejos(a, q.pagina)).sort((x, y) => x.pagina - y.pagina || x.id.localeCompare(y.id));
    const n = Math.min(4, lista.length);
    return Array.from({ length: n }, (_, k) => lista[Math.floor(k * lista.length / n)]);
  };
  const apartados = LECCIONES[t].map(a => {
    const inicio = secuencia.length, suyos = conceptos.filter(c => suApartado(c) === a);
    secuencia.push(['apartado', a]);
    for (let k = 0; k < suyos.length; k += 3) {
      const grupo = suyos.slice(k, k + 3);
      secuencia.push(...grupo.map(c => ['ver', c]), ...grupo.map(c => ['comprobar', c]));
    }
    secuencia.push(...afirmaciones(a).map(q => ['vf', q]));
    return { titulo: a.titulo, inicio };
  });
  const preguntas = secuencia.filter(([tipo]) => tipo === 'comprobar' || tipo === 'vf').length;
  document.getElementById('leccion-titulo').textContent = TEMAS_CURSO[t].titulo;
  document.getElementById('leccion-tema').textContent = `Tema ${t} · Lección`;
  document.title = `Lección del Tema ${t} · IPO`;
  // La lección anterior era más corta: un paso guardado en ella no vale para esta.
  const guardada = M.data.lecciones[t]?.version === 2 ? M.data.lecciones[t] : {};
  let i = guardada.paso || 0, bien = guardada.bien || 0;
  if (i >= secuencia.length) i = bien = 0;

  function ir(n) {
    i = n;
    if (i >= secuencia.length) { M.leccion(t, { version: 2, paso: 0, bien: 0, hecha: true }); return final(); }
    M.leccion(t, { version: 2, paso: i, bien });
    pintar(true);
  }
  function marco(html) {
    const actual = apartados.findLastIndex(a => a.inicio <= i);
    zona.innerHTML = `<section class="card question-card" id="lec-card" tabindex="-1">
      <div class="quiz-head"><div class="progress" role="progressbar" aria-label="Avance de la lección" aria-valuemin="0" aria-valuemax="${secuencia.length}" aria-valuenow="${i}"><span style="width:${i / secuencia.length * 100}%"></span></div><span class="muted">${i + 1} de ${secuencia.length}</span></div>
      <details class="lec-indice"><summary>Apartado ${actual + 1} de ${apartados.length}: ${esc(apartados[actual].titulo)}</summary><ol>${apartados.map((a, n) => `<li><button type="button" class="ghost" data-ir="${a.inicio}"${n === actual ? ' aria-current="step"' : ''}>${esc(a.titulo)}</button></li>`).join('')}</ol></details>
      ${html}
      <p class="muted lec-aviso" role="status">${M.storageOK ? '' : 'No se está guardando el avance. Recarga la página antes de seguir.'}</p></section>`;
  }
  function pintar(enfocar) {
    const [tipo, c] = secuencia[i], [pregunta, respuesta, puntos] = c.tarjeta || [];
    if (tipo === 'apartado') {
      marco(`<h2 class="lec-termino">${esc(c.titulo)}</h2><ul class="lec-puntos">${c.puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
        <div class="lec-trampas"><h3>No confundas</h3><ul>${c.trampas.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div><p class="muted">Temario, pp. ${c.paginas[0]}–${c.paginas[1]}</p>
        <div class="actions"><button type="button" data-ir="${i + 1}">Siguiente</button></div>`);
    } else if (tipo === 'vf') {
      marco(`<p class="eyebrow">Nivel de examen</p><h2 class="mem-pregunta">${esc(c.texto)}</h2>
        <div class="mem-grupos mem-vf">${c.opciones.map((o, n) => `<button type="button" class="mem-ficha" data-opcion="${n}">${o}</button>`).join('')}</div><div id="lec-fb" aria-live="polite"></div>`);
    } else if (tipo === 'ver') {
      marco(`<h2 class="lec-termino">${esc(c.termino)}</h2><p class="lec-respuesta">${esc(respuesta)}</p>
        <ul class="mem-puntos">${puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="muted">Temario, p. ${esc(c.pagina)}</p>
        <div class="actions"><button type="button" data-ir="${i + 1}">${secuencia[i + 1][0] === 'comprobar' ? 'Comprobar' : 'Siguiente'}</button>${['ver', 'apartado'].includes(secuencia[i - 1]?.[0]) ? `<button type="button" class="ghost" data-ir="${i - 1}">Anterior</button>` : ''}</div>`);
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
    const [tipo, c] = secuencia[i], esVF = tipo === 'vf', buena = esVF ? String(c.correcta) : c.id, ok = boton.dataset.opcion === buena;
    if (esVF) M.responder(c.id, ok); else M.aprender(c.id, ok);
    if (ok) bien++;
    // Se guarda ya en el paso siguiente: recargar no permite contestar dos veces.
    M.leccion(t, { version: 2, paso: i + 1, bien });
    zona.querySelectorAll('[data-opcion]').forEach(b => { b.disabled = true; if (b.dataset.opcion === buena) b.classList.add('es-ok'); else if (b === boton) b.classList.add('es-mal'); });
    document.getElementById('lec-fb').innerHTML = `<p><strong>${ok ? 'Correcto.' : esVF ? `Es ${c.opciones[c.correcta].toLowerCase()}.` : 'No es esa.'}</strong> ${esc(esVF ? c.porque : c.tarjeta[1])}</p><p class="muted">${esVF ? `Temario, p. ${esc(c.pagina)}${ok ? '' : ' · Saldrá la primera cuando practiques.'}` : ok ? 'Lo repasarás mañana.' : 'Lo tendrás en el repaso de hoy.'}</p>
      <div class="actions"><button type="button" data-ir="${i + 1}">${i + 1 === secuencia.length ? 'Terminar' : 'Continuar'}</button></div>`;
    zona.querySelector('#lec-fb [data-ir]').focus({ preventScroll: true });
    zona.querySelector('#lec-fb').scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function final() {
    const sig = A.siguiente(t);
    zona.innerHTML = `<section class="card question-card" id="lec-card" tabindex="-1"><h2>Lección terminada</h2><p>Has acertado ${bien} de ${preguntas} preguntas. Los conceptos entran ya en tu repaso diario.</p>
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
