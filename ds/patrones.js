'use strict';
(() => {
  const esc = DS.esc, zona = document.getElementById('zona'), cita = p => `<span class="cita">${esc(DS.cita('T2.1', p))}</span>`;
  const ficha = p => `<details class="patron" id="${p.id}"><summary><strong>${esc(p.nombre)}</strong><span>${esc(p.corto)}</span></summary><dl class="ficha">
    <dt>Problema</dt><dd>${esc(p.problema)}</dd><dt>Solución</dt><dd>${esc(p.solucion)}</dd><dt>Cuándo no usarlo</dt><dd>${esc(p.no)}</dd><dt>Se confunde con</dt><dd>${esc(p.confunde)}</dd>
    <dt>Cómo justificarlo en el examen</dt><dd>«${esc(p.justifica)}»</dd></dl><p class="cita">T2.1, p. ${p.p.filter(x => typeof x === 'number').join(', ')}${p.p.includes('Larman:1') ? ' · Tabla GRASP de Larman' : ''}</p><div data-dibujo="${p.id}"></div></details>`;
  function pintar() {
    zona.innerHTML = `<section class="card"><h2>¿Qué patrón usarías aquí?</h2><p>${DS_SITUACIONES.length} situaciones. Decide el patrón y di por qué antes de mirar.</p><button type="button" id="jugar">Practicar</button></section><div id="juego" class="q-ancla"></div>
      <section><h2>GRASP: a quién asigno cada responsabilidad</h2>${DS_PATRONES.filter(p => p.familia === 'GRASP').map(ficha).join('')}</section>
      <section><h2 style="margin-top:36px">GoF que desarrolla el tema</h2>${DS_PATRONES.filter(p => p.familia === 'GoF').map(ficha).join('')}</section>
      <section><h2 style="margin-top:36px">El resto del catálogo GoF</h2><p>Basta con saber para qué sirve cada uno y dónde se clasifica.</p><div class="table-wrap"><table><thead><tr><th>Patrón</th><th>Propósito</th><th>Para qué sirve</th></tr></thead><tbody>${DS_OTROS_GOF.map(([n, tipo, t, p]) => `<tr><td><strong>${esc(n)}</strong></td><td>${esc(tipo)}</td><td>${esc(t)} ${cita(p)}</td></tr>`).join('')}</tbody></table></div></section>`;
    // El diagrama se dibuja al abrir la ficha: así la página carga ligera.
    zona.querySelectorAll('details.patron').forEach(d => { d.ontoggle = () => { const h = d.querySelector('[data-dibujo]'); if (d.open && !h.innerHTML) { const p = DS_PATRONES.find(x => x.id === d.id); h.innerHTML = DS.dibujo.figura(p.dibujo, p.pie); } }; });
    document.getElementById('jugar').onclick = jugar;
    const d = document.getElementById(location.hash.slice(1)); if (d?.matches('.patron')) { d.open = true; d.scrollIntoView(); }
  }
  function jugar() {
    const caja = document.getElementById('juego'), R = DS.repaso, v = R.datos().rapidas, id = s => `patron|${s.id}`, peso = s => ({ 0: 0, 1: 2 })[v[id(s)]] ?? 1;
    const lista = DS.mezclar(DS_SITUACIONES).sort((a, b) => peso(a) - peso(b)).slice(0, 10); let ok = 0;
    DS.quiz(caja, { preguntas: lista.map(s => ({ texto: s.q, opciones: DS.mezclar(s.o.map((o, i) => ({ texto: o, ok: i === 0 }))), porque: s.e, cita: DS.cita('T2.1', s.p), etiqueta: '¿Qué patrón y por qué?', s })),
      alResponder: (i, o, q) => { if (o.ok) ok++; R.responder(id(q.s), o.ok); },
      alAcabar: () => { caja.innerHTML = `<section class="card"><h2 tabindex="-1">${ok} de ${lista.length} bien</h2><button type="button">Otra tanda</button></section>`; caja.querySelector('h2').focus({ preventScroll: true }); caja.scrollIntoView(); caja.querySelector('button').onclick = jugar; } });
    caja.scrollIntoView();
  }
  pintar();
})();
