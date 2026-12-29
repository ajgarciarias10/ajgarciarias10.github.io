'use strict';
(() => {
  const esc = DS.esc, R = DS.repaso, zona = document.getElementById('zona'), P = new URLSearchParams(location.search), TODOS = 'todos';
  let tema = DS.IDS_TODOS.includes(P.get('tema')) ? P.get('tema') : TODOS;
  const temas = () => tema === TODOS ? DS.IDS_TODOS : [tema];
  function menu() {
    const e = R.estado(temas()), v = R.datos().rapidas, bien = (tipo, l = R.rapidas(tipo, temas())) => `${l.filter(q => v[q.id] === 1).length} de ${l.length} acertadas`;
    zona.innerHTML = `<div class="campos"><label>Tema<select id="tema"><option value="${TODOS}">Todos</option>${DS.IDS_TODOS.map(t => `<option value="${t}"${t === tema ? ' selected' : ''}>${esc(t === DS.PRACTICAS ? t : `${t} · ${DS.tema(t).titulo}`)}</option>`).join('')}</select></label></div>
      <div class="modos"><button type="button" class="modo" data-m="hoy"${e.pendientes.length ? '' : ' disabled'}>Repaso de hoy<span>${e.pendientes.length ? DS.plural(e.pendientes.length, 'tarjeta toca', 'tarjetas tocan') : 'Nada pendiente'}</span></button>
      <button type="button" class="modo" data-m="nuevas"${e.sinVer.length ? '' : ' disabled'}>Tarjetas nuevas<span>${e.sinVer.length ? `Quedan ${e.sinVer.length} por ver` : 'Vistas todas'}</span></button>
      <button type="button" class="modo" data-m="vf">Verdadero o falso<span>${bien('vf')}</span></button><button type="button" class="modo" data-m="huecos">Completar<span>${bien('huecos')}</span></button></div>
      <p class="muted">${e.dominadas} de ${e.todas.length} tarjetas dominadas: las que ya has recordado a 14 días.</p>`;
    zona.querySelector('#tema').onchange = ev => { tema = ev.target.value; menu(); };
    zona.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => abrir(b.dataset.m); });
  }
  function abrir(modo) {
    const e = R.estado(temas());
    if (modo === 'vf' || modo === 'huecos') rapidas(modo);
    else tarjetas(modo, modo === 'hoy' ? e.pendientes : (e.nuevas.length ? e.nuevas : e.sinVer.slice(0, R.NUEVAS)));
  }
  function tarjetas(modo, cola) {
    let i = 0, sabidas = 0; const total = cola.length, repetidas = new Set(); cola = [...cola];
    const pintar = () => {
      if (i >= cola.length) { R.anotar(modo, sabidas, total); fin(`${sabidas} de ${total} a la primera`, 'Las que no sabías vuelven hoy; el resto, según su fecha.', modo); return; }
      const c = cola[i];
      zona.innerHTML = `<div class="q-pos"><span>${i + 1} de ${cola.length}</span><progress max="${cola.length}" value="${i}" aria-label="Tarjetas vistas"></progress></div>
        <article class="card tarjeta"><p class="eyebrow">${esc(c.t)}</p><h2 class="q-texto" tabindex="-1">${esc(c.q)}</h2><div id="cara"><button type="button" id="ver">Ver la respuesta</button></div></article>`;
      if (zona.getBoundingClientRect().top < 0) zona.scrollIntoView();
      zona.querySelector('#ver').focus({ preventScroll: true });
      zona.querySelector('#ver').onclick = () => {
        zona.querySelector('#cara').innerHTML = `<p class="respuesta" role="status">${esc(c.r)} <span class="cita">${esc(DS.cita(c.t, c.p))}</span></p><div class="dudas"><button type="button" data-n="0">No la sabía<small>hoy</small></button><button type="button" data-n="1">Dudé<small>mañana</small></button><button type="button" data-n="2">La sabía<small>${cuando(c)}</small></button></div>`;
        zona.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => {
          const n = Number(b.dataset.n);
          R.puntuar(c.id, n);
          if (n === 2 && !repetidas.has(c.id)) sabidas++;
          if (n === 0) { repetidas.add(c.id); cola.push(c); } // vuelve al final de esta misma tanda
          i++; pintar();
        }; });
        zona.querySelector('[data-n="2"]').focus({ preventScroll: true });
      };
    };
    pintar();
  }
  const cuando = c => { const d = DS.diasHasta(R.siguiente(R.datos().tarjetas[c.id], 2, DS.hoy()).toca); return d === 1 ? 'mañana' : `en ${d} días`; };
  function rapidas(tipo) {
    const lista = R.rapidas(tipo, temas()).slice(0, 15); let ok = 0;
    DS.quiz(zona, { preguntas: lista, alResponder: (i, o, q) => { if (o.ok) ok++; R.responder(q.id, o.ok); }, alAcabar: () => { R.anotar(tipo, ok, lista.length); fin(`${ok} de ${lista.length} bien`, 'En la próxima tanda salen primero las falladas.', tipo); } });
  }
  function fin(titulo, texto, modo) {
    zona.innerHTML = `<section class="card"><h2 tabindex="-1">${esc(titulo)}</h2><p>${esc(texto)}</p><div class="actions"><button type="button" id="menu">Seguir memorizando</button>${tema !== TODOS ? `<a class="button secondary" href="temas.html?tema=${encodeURIComponent(tema)}">Volver a ${esc(tema)}</a>` : ''}</div></section>`;
    zona.querySelector('h2').focus({ preventScroll: true }); scrollTo(0, 0);
    zona.querySelector('#menu').onclick = menu;
  }
  menu();
  if (P.get('modo') === 'hoy' && R.estado(temas()).pendientes.length) abrir('hoy');
})();
