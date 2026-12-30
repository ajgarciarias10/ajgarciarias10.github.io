'use strict';
/* Casos prácticos: decisiones encadenadas y, al final, la justificación por escrito.
   Se guarda cada paso: si sales a medias, sigues donde estabas. */
(() => {
  const esc = DS.esc, zona = document.getElementById('zona'), CLAVE = 'ds_casos_v1', datos = () => DS.almacen.leer(CLAVE).casos, guardar = () => DS.almacen.guardar(CLAVE);
  const c = DS_CASOS.find(x => x.id === new URLSearchParams(location.search).get('id'));
  const estado = x => { const e = datos()[x.id]; return !e ? 'Sin hacer' : e.hecho ? `✓ ${e.mejor} de ${x.pasos.length}` : e.paso >= x.pasos.length ? 'Falta escribir' : `Paso ${e.paso + 1}`; };
  if (!c) {
    zona.innerHTML = `<ul class="mapa">${DS_CASOS.map(x => `<li><a href="?id=${x.id}"><span>${x.temas.join(' ')}</span><span>${esc(x.titulo)}<small class="muted">${esc(x.corto)}</small></span><span>${estado(x)}</span></a></li>`).join('')}</ul>
      <p class="muted" style="margin-top:20px">Son situaciones escritas para esta web y resueltas con lo que hay en el temario.</p>`;
    return;
  }
  document.title = `${c.titulo} · DS Study Lab`;
  document.getElementById('cabecera').innerHTML = `<a href="casos.html" class="volver">← Todos los casos</a><p class="eyebrow">Caso práctico · ${esc(c.temas.join(' y '))}</p><h1>${esc(c.titulo)}</h1>`;
  zona.innerHTML = `<details class="card" open><summary><strong>La situación</strong></summary>${c.escena.map(t => `<p>${esc(t)}</p>`).join('')}${c.dado ? DS.dibujo.figura(c.dado[1], c.dado[0]) : ''}</details><section id="juego" class="q-ancla"></section>`;
  const juego = document.getElementById('juego');
  let e = datos()[c.id] ||= { paso: 0, bien: 0, hecho: false, mejor: 0, texto: '' };
  if (e.hecho) resumen(false); else if (e.paso >= c.pasos.length) escribir(false); else decidir();

  function decidir() {
    const preguntas = c.pasos.map((s, i) => ({ texto: s.q, etiqueta: `Decisión ${i + 1}`, cita: DS.cita('', s.p), extra: s.dibujo ? DS.dibujo.figura(s.dibujo[1], s.dibujo[0]) : '',
      opciones: DS.mezclar(s.o.map(([texto, porque], n) => ({ texto, ok: n === (s.ok || 0), porque: n === (s.ok || 0) ? porque : `${porque} Mejor: ${s.o[s.ok || 0][0].charAt(0).toLowerCase()}${s.o[s.ok || 0][0].slice(1)}. ${s.o[s.ok || 0][1]}` }))) }));
    DS.quiz(juego, { preguntas, inicio: e.paso, textoFin: 'Justificar por escrito',
      alResponder: (i, o) => { e.paso = i + 1; if (o.ok) e.bien++; e.at = Date.now(); guardar(); },
      alAcabar: () => escribir(true) });
  }
  const mover = () => { juego.querySelector('h2').focus({ preventScroll: true }); juego.scrollIntoView(); };
  function escribir(ir) {
    juego.innerHTML = `<section class="card"><p class="eyebrow">Como en el examen</p><h2 tabindex="-1">${esc(c.cierre.pide)}</h2><label for="texto" class="sr-only">Tu justificación</label><textarea id="texto" rows="7" placeholder="Tu justificación"></textarea><div class="actions"><button type="button" id="comparar">Comparar con el modelo</button></div><div id="modelo"></div></section>`;
    const t = juego.querySelector('#texto'); t.value = e.texto || ''; let reloj;
    const apuntar = () => { clearTimeout(reloj); reloj = null; if (e.texto === t.value) return; e.texto = t.value; guardar(); };
    t.oninput = () => { clearTimeout(reloj); reloj = setTimeout(apuntar, 600); }; t.onblur = apuntar; addEventListener('pagehide', apuntar);
    juego.querySelector('#comparar').onclick = b => {
      apuntar(); b.target.hidden = true;
      juego.querySelector('#modelo').innerHTML = `<div class="modelo"><strong>Una respuesta posible.</strong> ${esc(c.cierre.modelo)}</div><fieldset><legend>Marca lo que has escrito</legend>${c.cierre.claves.map((k, n) => `<label class="casilla"><input type="checkbox" value="${n}"> <span>${esc(k)}</span></label>`).join('')}</fieldset><div class="actions"><button type="button" id="fin">Terminar el caso</button></div>`;
      juego.querySelector('.modelo').tabIndex = -1; juego.querySelector('.modelo').focus({ preventScroll: true });
      juego.querySelector('#fin').onclick = () => { apuntar(); Object.assign(e, { hecho: true, mejor: Math.max(e.mejor || 0, e.bien), claves: juego.querySelectorAll('input:checked').length, at: Date.now() }); guardar(); resumen(true); };
    };
    if (ir) mover();
  }
  function resumen(ir) {
    const sig = DS_CASOS.find(x => x !== c && !datos()[x.id]?.hecho), T = c.temas[0];
    juego.innerHTML = `<section class="card"><h2 tabindex="-1">Caso terminado</h2><p>${e.bien} de ${c.pasos.length} decisiones bien y ${e.claves || 0} de ${c.cierre.claves.length} ideas en tu justificación.</p>${e.texto ? `<details><summary>Lo que escribiste</summary><p class="escrito">${esc(e.texto)}</p></details>` : ''}
      <details><summary>Repasar las decisiones</summary><ol class="fallos">${c.pasos.map(s => `<li><strong>${esc(s.q)}</strong><br>${esc(s.o[s.ok || 0][0])}. ${esc(s.o[s.ok || 0][1])} <span class="cita">${esc(DS.cita('', s.p))}</span></li>`).join('')}</ol>${c.pasos.filter(s => s.dibujo).map(s => DS.dibujo.figura(s.dibujo[1], s.dibujo[0])).join('')}<p class="modelo"><strong>Justificación.</strong> ${esc(c.cierre.modelo)}</p></details>
      <div class="actions">${sig ? `<a class="button" href="?id=${sig.id}">Siguiente: ${esc(sig.titulo)}</a>` : `<a class="button" href="problemas.html?tema=${T}">Problemas de ${T}</a>`}<button type="button" class="secondary" id="otra">Repetir</button></div></section>`;
    juego.querySelector('#otra').onclick = () => { e = datos()[c.id] = { paso: 0, bien: 0, hecho: false, mejor: e.mejor || 0, texto: '' }; guardar(); decidir(); mover(); };
    if (ir) mover();
  }
})();
