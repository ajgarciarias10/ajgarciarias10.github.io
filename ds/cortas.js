'use strict';
(() => {
  const esc = DS.esc, C = DS.cortas, zona = document.getElementById('zona'), P = new URLSearchParams(location.search), porId = new Map(DS_CORTAS.map(q => [q.id, q]));
  function menu() {
    const tema = DS.IDS_TODOS.includes(P.get('tema')) ? P.get('tema') : 'todos', s = C.datos().sesion, r = C.datos().respuestas;
    zona.innerHTML = `${s ? `<section class="card"><h2>Tienes una ronda a medias</h2><p>${s.items.filter(x => x.nota !== null).length} de ${s.items.length} puntuadas.</p><button type="button" id="seguir">Continuar</button></section>` : ''}
      <form class="card"><h2>Nueva ronda</h2><div class="campos"><label>Tema<select id="tema"><option value="todos">Todos, mezclados</option>${DS.IDS_TODOS.map(t => `<option${t === tema ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      <label>Preguntas<select id="cantidad"><option value="2">2, como en el examen</option><option value="5" selected>5</option><option value="0">Todas</option></select></label></div>
      <label class="casilla"><input type="checkbox" id="fallos"> <span>Solo las que no me sé (menos de 0,75)</span></label><p id="cuenta" class="muted" role="status"></p><button type="submit">Empezar</button></form>
      <section><h2>Todas las preguntas</h2><ul class="mapa">${DS_CORTAS.map(q => `<li><a href="#" data-id="${q.id}"><span>${q.t}</span><span>${esc(q.q)}${q.real ? ' <span class="badge brand">Cayó en 2026</span>' : ''}</span><span>${r[q.id] ? `${DS.num(r[q.id].nota)} de 1` : 'Sin hacer'}</span></a></li>`).join('')}</ul></section>`;
    const $ = id => document.getElementById(id);
    zona.querySelector('form').onsubmit = e => {
      e.preventDefault();
      if (C.empezar(DS_CORTAS, { tema: $('tema').value, cantidad: Number($('cantidad').value), soloFallos: $('fallos').checked })) jugar();
      else $('cuenta').textContent = 'No tienes ninguna pendiente con ese filtro.';
    };
    zona.querySelectorAll('[data-id]').forEach(a => { a.onclick = e => { e.preventDefault(); C.empezar(DS_CORTAS, { id: a.dataset.id }); jugar(); }; });
    if (s) $('seguir').onclick = jugar;
  }
  function jugar() {
    const s = C.datos().sesion, i = s.items.findIndex(x => x.nota === null);
    if (i < 0) { resultado(); return; }
    const x = s.items[i], q = porId.get(x.id);
    zona.innerHTML = `<div class="q-pos"><span>${i + 1} de ${s.items.length}</span><progress max="${s.items.length}" value="${i}" aria-label="Preguntas puntuadas"></progress></div>
      <article class="card"><p class="eyebrow">${esc(q.t)}${q.real ? ' · Cayó en 2026' : ''}</p><h2 class="q-texto" tabindex="-1" id="enunciado">${esc(q.q)}</h2>
      <textarea id="texto" rows="7" aria-labelledby="enunciado" placeholder="Escribe como lo harías en el examen">${esc(x.texto)}</textarea><div id="solucion"><div class="actions"><button type="button" id="comparar">Comparar</button></div></div></article>`;
    const texto = document.getElementById('texto'); let espera;
    const guardar = () => { clearTimeout(espera); C.escribir(i, texto.value); };
    texto.oninput = () => { clearTimeout(espera); espera = setTimeout(guardar, 400); }; texto.onblur = guardar;
    zona.scrollIntoView(); zona.querySelector('h2').focus({ preventScroll: true });
    document.getElementById('comparar').onclick = () => {
      guardar(); texto.readOnly = true; texto.oninput = texto.onblur = null;
      const caja = document.getElementById('solucion'); caja.innerHTML = '';
      DS.corregirCorta(caja, q, nota => { C.puntuar(q, i, nota); jugar(); }, i === s.items.length - 1 ? 'Ver resultado' : 'Siguiente');
    };
  }
  function resultado() {
    const r = C.terminar();
    zona.innerHTML = `<section class="card"><h2 tabindex="-1">${DS.num(r.puntos)} de ${r.total} puntos</h2><ul class="fallos">${r.items.map(x => `<li>${esc(porId.get(x.id).q)} <strong>${DS.num(x.nota)}</strong></li>`).join('')}</ul><button type="button">Otra ronda</button></section>`;
    zona.querySelector('h2').focus({ preventScroll: true }); scrollTo(0, 0);
    zona.querySelector('button').onclick = menu;
  }
  const s = C.datos().sesion;
  if (s) { s.items = s.items.filter(x => porId.has(x.id)); if (!s.items.length) C.abandonar(); }
  menu();
})();
