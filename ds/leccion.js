'use strict';
/* Una lección: lista de apartados y, en cada uno, ideas, confusiones y unas preguntas para comprobar.
   Un apartado cuenta al terminar sus preguntas. Se puede abrir cualquiera sin seguir el orden. */
(() => {
  const esc = DS.esc, zona = document.getElementById('zona'), P = new URLSearchParams(location.search), CLAVE = 'ds_lecciones_v1';
  const t = DS_LECCIONES[P.get('tema')] ? P.get('tema') : null;
  const cabecera = html => { document.getElementById('cabecera').innerHTML = html; };
  if (!t) {
    cabecera('<h1>Lecciones</h1><p class="lead">Elige un tema.</p>');
    zona.innerHTML = `<ul>${DS.IDS.filter(x => DS_LECCIONES[x]).map(x => `<li><a href="leccion.html?tema=${x}">${x} · ${esc(DS.tema(x).titulo)}</a></li>`).join('')}</ul>`;
    return;
  }
  const L = DS_LECCIONES[t], cita = p => `<span class="cita">${esc(DS.cita(t, p))}</span>`, banco = new Map(DS_TEST.map(q => [q.id, q]));
  const estado = () => { const temas = DS.almacen.leer(CLAVE).temas; return temas[t] ||= { paso: 0, hecha: false, vistos: [] }; };
  const visto = i => estado().vistos.includes(i);
  function marcar(i) {
    const e = estado();
    if (!e.vistos.includes(i)) e.vistos.push(i);
    e.paso = e.vistos.length; e.hecha = e.paso >= L.length; e.at = Date.now();
    DS.almacen.guardar(CLAVE);
  }
  const punto = ([clave, texto, p]) => `<li><strong>${esc(clave)}</strong> ${esc(texto)} ${cita(p)}</li>`;
  const tabla = x => `<div class="table-wrap" tabindex="0" role="group" aria-label="Tabla"><table><thead><tr>${x.cab.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.filas.map(f => `<tr>${f.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div><p>${cita(x.p)}</p>`;
  function abrir(i, mover) {
    const a = L[i], fichas = (a.patrones || []).map(id => DS_PATRONES.find(p => p.id === id));
    history.replaceState(null, '', `leccion.html?tema=${encodeURIComponent(t)}&ap=${i + 1}`);
    zona.innerHTML = `<details class="indice"><summary>Apartado ${i + 1} de ${L.length} <span class="muted">· ver todos</span></summary><ol>${L.map((x, n) => `<li><button type="button" class="enlace" data-ir="${n}"${n === i ? ' aria-current="step"' : ''}>${esc(x.titulo)}</button>${visto(n) ? ' <span class="muted">✓ hecho</span>' : ''}</li>`).join('')}</ol></details>
      <article class="leccion"><h2 tabindex="-1">${esc(a.titulo)}</h2><ul class="ideas">${a.ideas.map(punto).join('')}</ul>
      ${a.tabla ? tabla(a.tabla) : ''}${(a.codigo || []).map(([n, x, p]) => `<h3>${esc(n)}</h3><pre tabindex="0" aria-label="Código: ${esc(n)}"><code>${esc(x)}</code></pre><p>${cita(p)}</p>`).join('')}${(a.dibujos || []).map(([n, d]) => DS.dibujo.figura(d, n)).join('')}
      ${fichas.map(p => `${DS.dibujo.figura(p.dibujo, `${p.nombre}: ${p.pie.charAt(0).toLowerCase()}${p.pie.slice(1)}`)}<p><a href="patrones.html#${p.id}">Ver la ficha de ${esc(p.nombre)}</a></p>`).join('')}
      <section class="aviso es-ojo"><h3>No confundas</h3><ul>${a.ojo.map(punto).join('')}</ul></section>
      ${DS.laminas.tira('Láminas de este apartado', [...a.ideas, ...a.ojo, ...(a.codigo || [])].map(x => [t, x[2]]).concat(a.tabla ? [[t, a.tabla.p]] : []))}
      ${a.uso ? `<section class="aviso"><h3>En el examen</h3><p>${esc(a.uso)}</p></section>` : ''}</article>
      <section id="comprobar" class="q-ancla"><button type="button" id="empezar" class="grande button">Comprobar: ${DS.plural(a.test.length, 'pregunta', 'preguntas')}</button></section>`;
    zona.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => abrir(Number(b.dataset.ir), true); });
    zona.querySelector('#empezar').onclick = () => comprobar(i);
    if (mover) { zona.querySelector('h2').focus({ preventScroll: true }); scrollTo(0, 0); }
  }
  function comprobar(i) {
    const caja = document.getElementById('comprobar'), lista = L[i].test.map(id => DS.quiz.deTest(banco.get(id), DS.mezclar([0, 1, 2]))); let ok = 0;
    DS.quiz(caja, { preguntas: lista, textoFin: 'Terminar apartado',
      alResponder: (n, o, q) => { if (o.ok) ok++; DS.test.apuntar(q.q, o.ok); DS.test.guardar(); },
      alAcabar: () => {
        marcar(i);
        const sig = [...L.keys()].map(n => (i + 1 + n) % L.length).find(n => !visto(n));
        caja.innerHTML = `<section class="card"><h2 tabindex="-1">${ok} de ${lista.length} bien</h2><p>${ok < lista.length ? 'Las falladas quedan en tu repaso de fallos.' : 'Apartado dominado por ahora.'}${sig === undefined ? ' Has terminado la lección.' : ''}</p><div class="actions">${sig === undefined ? `<a class="button" href="temas.html?tema=${t}">Seguir con ${t}</a>` : `<button type="button" id="siguiente">Siguiente: ${esc(L[sig].titulo)}</button>`}<button type="button" class="secondary" id="releer">Releer</button></div></section>`;
        caja.querySelector('h2').focus({ preventScroll: true }); caja.scrollIntoView({ block: 'nearest' });
        if (sig !== undefined) caja.querySelector('#siguiente').onclick = () => abrir(sig, true);
        caja.querySelector('#releer').onclick = () => abrir(i, true);
      } });
    caja.querySelector('.q-texto').focus({ preventScroll: true }); caja.scrollIntoView();
  }
  document.title = `Lección ${t} · DS Study Lab`;
  cabecera(`<p class="eyebrow">Lección · ${t}</p><h1>${esc(DS.tema(t).titulo)}</h1>`);
  const pedido = Number(P.get('ap')) - 1, pendiente = L.findIndex((_, n) => !visto(n));
  abrir(L[pedido] ? pedido : Math.max(0, pendiente), false);
})();
