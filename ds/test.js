'use strict';
(() => {
  const esc = DS.esc, T = DS.test, zona = document.getElementById('zona'), P = new URLSearchParams(location.search);
  const porId = new Map(DS_TEST.map(q => [q.id, q])), nombre = t => t === T.TODOS ? 'Todos los temas' : `${t} · ${DS.tema(t).titulo}`;
  function menu() {
    const tema = DS.IDS_TODOS.includes(P.get('tema')) ? P.get('tema') : T.TODOS, s = T.datos().sesion;
    zona.innerHTML = `${s ? `<section class="card"><h2>Tienes un test a medias</h2><p>${esc(nombre(s.filtro.tema))}: ${s.items.filter(x => x.r !== null).length} de ${s.items.length} contestadas.</p><button type="button" id="seguir">Continuar</button></section>` : ''}
      <form class="card"><h2>Nuevo test</h2><div class="campos"><label>Tema<select id="tema"><option value="${T.TODOS}">Todos, mezclados</option>${DS.IDS_TODOS.map(t => `<option value="${t}"${t === tema ? ' selected' : ''}>${esc(t === DS.PRACTICAS ? t : nombre(t))}</option>`).join('')}</select></label>
      <label>Preguntas<select id="cantidad"><option value="15">15, como en el examen</option><option value="30">30</option><option value="0">Todas</option></select></label></div>
      <label class="casilla"><input type="checkbox" id="fallos"${P.get('fallos') ? ' checked' : ''}> <span>Solo las que he fallado</span></label><p class="muted" id="cuenta" role="status"></p><button type="submit">Empezar</button></form>`;
    const $ = id => document.getElementById(id), leer = () => ({ tema: $('tema').value, cantidad: Number($('cantidad').value), soloFallos: $('fallos').checked });
    const contar = () => {
      const f = leer(), hay = f.soloFallos ? T.fallos(DS_TEST, f.tema).length : T.deTema(DS_TEST, f.tema).length;
      $('cuenta').textContent = f.soloFallos ? (hay ? `${DS.plural(hay, 'pregunta fallada', 'preguntas falladas')} por corregir.` : 'No tienes preguntas falladas aquí.')
        : `${hay} preguntas. Has acertado ${T.acertadas(DS_TEST, f.tema)}. Salen primero las que no has visto.`;
      zona.querySelector('form button').disabled = !hay;
    };
    zona.querySelector('form').onchange = contar; contar();
    zona.querySelector('form').onsubmit = e => { e.preventDefault(); T.empezar(DS_TEST, leer()); jugar(); };
    if (s) $('seguir').onclick = jugar;
  }
  function jugar() {
    const s = T.datos().sesion, inicio = s.items.findIndex(x => x.r === null);
    if (inicio < 0) { resultado(); return; }
    document.body.classList.add('en-sesion');
    DS.quiz(zona, { preguntas: s.items.map(x => DS.quiz.deTest(porId.get(x.id), x.orden)), inicio, alResponder: (i, o, p) => T.responder(p.q, i, o.valor), alAcabar: resultado });
    zona.scrollIntoView();
  }
  function resultado() {
    const r = T.terminar(), mal = r.items.filter(x => x.r !== 0), ex = DS.examen.notaTest(r.items.map(x => x.r));
    document.body.classList.remove('en-sesion');
    zona.innerHTML = `<section class="card"><h2 tabindex="-1">${r.ok} de ${r.total} bien</h2><p>Con la penalización del examen (+0,2 y −0,1) serían <strong>${DS.num(ex.nota)} de ${DS.num(r.total * 0.2)} puntos</strong>.</p>
      <div class="actions">${mal.length ? `<button type="button" id="otra">Repetir ${mal.length === 1 ? 'la fallada' : `las ${mal.length} falladas`}</button>` : ''}<button type="button" class="${mal.length ? 'secondary' : ''}" id="nuevo">Nuevo test</button></div></section>
      ${mal.length ? `<section class="card"><h2>Para repasar</h2><ol class="fallos">${mal.map(x => { const q = porId.get(x.id); return `<li><strong>${esc(q.q)}</strong><br>✗ ${esc(q.o[x.r])}<br>✓ ${esc(q.o[0])}<br><span class="muted">${esc(q.e)}</span> <span class="cita">${esc(DS.cita(q.t, q.p))}</span></li>`; }).join('')}</ol></section>` : ''}`;
    zona.querySelector('h2').focus({ preventScroll: true }); scrollTo(0, 0);
    if (mal.length) document.getElementById('otra').onclick = () => { T.repetir(mal.map(x => x.id), { tema: r.tema, soloFallos: true }); jugar(); };
    document.getElementById('nuevo').onclick = menu;
  }
  // Las preguntas que ya no existan se caen de un test a medias.
  const s = T.datos().sesion;
  if (s) { s.items = s.items.filter(x => porId.has(x.id)); if (!s.items.length) T.abandonar(); }
  menu();
})();
