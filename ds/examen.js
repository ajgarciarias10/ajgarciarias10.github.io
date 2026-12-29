'use strict';
(() => {
  const esc = DS.esc, X = DS.examen, zona = document.getElementById('zona'), F = X.FORMATO;
  const test = new Map(DS_TEST.map(q => [q.id, q])), corta = new Map(DS_CORTAS.map(q => [q.id, q]));
  const ENUNCIADOS = window.DS_ENUNCIADOS || [], problema = id => window.DS_PROBLEMAS.find(p => p.id === id);
  const fecha = at => new Date(at).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  let reloj;
  function menu() {
    clearInterval(reloj);
    const h = X.datos().historial;
    zona.innerHTML = `${ENUNCIADOS.length ? `<section class="card"><h2>Examen completo</h2><p>15 de test, 2 cortas y un enunciado con 3 problemas. 2 horas, nota sobre 10. Los problemas, en papel.</p><button type="button" data-completo="1">Empezar el examen</button></section>` : ''}
      <section class="card"><h2>Solo teoría</h2><p>15 de test y 2 cortas. 20 minutos, nota sobre 5.</p><button type="button"${ENUNCIADOS.length ? ' class="secondary"' : ''} data-completo="">Empezar la teoría</button></section>
      <p class="muted">Test: +0,2 por acierto, −0,1 por fallo y 0 en blanco. La nota mínima del test es 0; el examen no lo aclara y es una suposición. El formato es el de enero de 2026: el de 2027 puede cambiar.</p>
      <section><h2>Tus simulacros</h2>${h.length ? `<div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Test</th><th>Cortas</th><th>Problemas</th><th>Nota</th></tr></thead><tbody>${h.map(s => `<tr><td>${esc(fecha(s.at))}</td><td>${DS.num(s.test)}</td><td>${DS.num(s.cortas)}</td><td>${s.max === 10 ? DS.num(s.problemas) : '–'}</td><td><strong>${DS.num(s.total)}</strong> / ${s.max}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Aquí verás la nota de cada uno.</p>'}</section>`;
    zona.querySelectorAll('[data-completo]').forEach(b => { b.onclick = () => { X.nuevo({ banco: DS_TEST, cortas: DS_CORTAS, enunciados: ENUNCIADOS, completo: Boolean(b.dataset.completo) }); hacer(); scrollTo(0, 0); }; });
  }
  const tiempo = ms => { const s = Math.ceil(ms / 1000), d = n => String(n).padStart(2, '0'); return `${Math.floor(s / 3600)}:${d(Math.floor(s / 60) % 60)}:${d(s % 60)}`; };
  function hacer() {
    const a = X.datos().actual, enun = ENUNCIADOS.find(e => e.id === a.enunciado);
    zona.innerHTML = `<div class="ex-barra"><span class="ex-reloj" role="timer" aria-label="Tiempo que queda"></span><span class="muted" id="hechas"></span><button type="button" id="entregar">Entregar</button></div>
      <section class="card"><h2>Test · 3 puntos</h2>${a.test.map((x, i) => { const q = test.get(x.id); return `<fieldset class="ex-pregunta" data-i="${i}"><legend>${i + 1}. ${esc(q.q)}</legend><div class="q-opciones">${x.orden.map((n, k) => `<button type="button" class="opcion" data-n="${n}" aria-pressed="${x.r === n}"><span class="q-letra">${'abc'[k]}</span><span>${esc(q.o[n])}</span><span class="q-marca"></span></button>`).join('')}</div></fieldset>`; }).join('')}</section>
      <section class="card"><h2>Cortas · 2 puntos</h2>${a.cortas.map((x, i) => `<div class="ex-pregunta"><h3 id="c${i}">${i + 1}. ${esc(corta.get(x.id).q)}</h3><textarea rows="7" data-corta="${i}" aria-labelledby="c${i}">${esc(x.texto)}</textarea></div>`).join('')}</section>
      ${enun ? `<section class="card"><h2>Problemas · 5 puntos</h2><p class="aviso es-ojo">Hazlos en papel. No puntúa ningún ejercicio que no explique las decisiones de diseño, las suposiciones y los patrones usados.</p>${DS.enunciado(enun)}
        <ol>${a.problemas.map(x => `<li><p>${esc(problema(x.id).pide)} <strong>[${DS.num(problema(x.id).puntos)} ${problema(x.id).puntos === 1 ? 'punto' : 'puntos'}]</strong>${problema(x.id).mio ? ' <span class="muted">Escrito para esta web: el del examen era de bases de datos, fuera de temario.</span>' : ''}</p></li>`).join('')}</ol></section>` : ''}
      <div class="actions"><button type="button" id="entregar2">Entregar y corregir</button><button type="button" class="ghost" id="dejar">Abandonar sin nota</button></div>`;
    const contar = () => { document.getElementById('hechas').textContent = `${a.test.filter(x => x.r !== null).length} de ${a.test.length} de test`; };
    contar();
    zona.querySelectorAll('fieldset[data-i]').forEach(f => f.querySelectorAll('.opcion').forEach(b => { b.onclick = () => {
      const x = a.test[Number(f.dataset.i)], n = Number(b.dataset.n);
      x.r = x.r === n ? null : n; // pulsar otra vez la deja en blanco
      f.querySelectorAll('.opcion').forEach(o => o.setAttribute('aria-pressed', String(Number(o.dataset.n) === x.r)));
      X.guardar(); contar();
    }; }));
    zona.querySelectorAll('[data-corta]').forEach(t => { t.oninput = () => { a.cortas[Number(t.dataset.corta)].texto = t.value; clearTimeout(t.espera); t.espera = setTimeout(X.guardar, 400); }; t.onblur = X.guardar; });
    const fin = () => { clearInterval(reloj); X.entregar(DS_TEST); corregir(); scrollTo(0, 0); };
    const pedir = () => { const b = a.test.filter(x => x.r === null).length; if (confirm(b ? `Dejas ${DS.plural(b, 'pregunta', 'preguntas')} de test en blanco. ¿Entregar?` : '¿Entregar el examen?')) fin(); };
    document.getElementById('entregar').onclick = document.getElementById('entregar2').onclick = pedir;
    document.getElementById('dejar').onclick = () => { if (confirm('Se perderá este simulacro. ¿Abandonarlo?')) { X.abandonar(); menu(); scrollTo(0, 0); } };
    const pulso = () => { const q = X.restante(a), r = zona.querySelector('.ex-reloj'); if (!r) return; r.textContent = tiempo(q); r.classList.toggle('poco', q < 6e5); if (!q) { fin(); zona.insertAdjacentHTML('afterbegin', '<p class="aviso es-ojo" role="alert">Se ha acabado el tiempo. Esto es lo que tenías.</p>'); } };
    clearInterval(reloj); reloj = setInterval(pulso, 1000); pulso();
  }
  function corregir() {
    const a = X.datos().actual, n = X.notaTest(a.test.map(x => x.r)), mal = a.test.filter(x => x.r !== 0);
    zona.innerHTML = `<section class="card"><h2 tabindex="-1">Test: ${DS.num(n.nota)} de 3</h2><p>${n.ok} bien, ${n.mal} mal y ${n.blanco} en blanco.</p>${mal.length ? `<details><summary>Ver las ${mal.length} que no has acertado</summary><ol class="fallos">${mal.map(x => { const q = test.get(x.id); return `<li><strong>${esc(q.q)}</strong><br>${x.r === null ? 'En blanco' : `✗ ${esc(q.o[x.r])}`}<br>✓ ${esc(q.o[0])}<br><span class="muted">${esc(q.e)}</span> <span class="cita">${esc(DS.cita(q.t, q.p))}</span></li>`; }).join('')}</ol></details>` : ''}</section>
      <section class="card"><h2>Cortas</h2>${a.cortas.map((x, i) => `<div class="ex-pregunta" data-c="${i}"><h3>${esc(corta.get(x.id).q)}</h3><p class="escrito">${x.texto ? esc(x.texto) : '<span class="muted">En blanco</span>'}</p><div class="correccion"></div></div>`).join('')}</section>
      ${a.problemas.length ? `<section class="card"><h2>Problemas</h2>${a.problemas.map((x, i) => `<div class="ex-pregunta" data-p="${i}"><h3>${i + 1}. ${esc(problema(x.id).pide)}</h3><details><summary>Ver la solución propuesta</summary><div class="sol"></div></details><div class="correccion"></div></div>`).join('')}</section>` : ''}
      <section class="card" id="final"></section>`;
    const total = () => {
      const r = X.resumen(a, problema), faltan = a.cortas.filter(x => x.nota === null).length;
      document.getElementById('final').innerHTML = `<h2>Nota: ${DS.num(r.total)} de ${r.max}</h2><div class="datos"><div><strong>${DS.num(r.test.nota)}</strong><span>Test, de 3</span></div><div><strong>${DS.num(r.cortas)}</strong><span>Cortas, de 2</span></div>${r.problemas.map((p, i) => `<div><strong>${DS.num(p.nota)}</strong><span>Problema ${i + 1}, de ${DS.num(p.max)}</span></div>`).join('')}</div>
        ${faltan ? `<p>Te ${faltan === 1 ? 'falta 1 corta' : `faltan ${faltan} cortas`} por puntuar.</p>` : ''}<button type="button"${faltan ? ' disabled' : ''}>Guardar la nota</button>`;
      document.querySelector('#final button').onclick = () => { X.archivar(X.resumen(a, problema)); menu(); scrollTo(0, 0); };
    };
    zona.querySelectorAll('[data-c]').forEach(d => {
      const x = a.cortas[Number(d.dataset.c)], q = corta.get(x.id), caja = d.querySelector('.correccion');
      const hecha = () => { caja.innerHTML = `<p><strong>${DS.num(x.nota)} de 1.</strong> <button type="button" class="ghost">Cambiar</button></p>`; caja.querySelector('button').onclick = abrir; };
      const abrir = () => DS.corregirCorta(caja, q, nota => { x.nota = nota; DS.cortas.apuntar(q, nota); DS.cortas.guardar(); X.guardar(); hecha(); total(); }, 'Guardar esta nota');
      if (x.nota === null) abrir(); else hecha();
    });
    zona.querySelectorAll('[data-p]').forEach(d => {
      const x = a.problemas[Number(d.dataset.p)], p = problema(x.id);
      d.querySelector('.sol').innerHTML = DS.solucion(p);
      DS.corregirProblema(d.querySelector('.correccion'), p, x, e => { x.hechos = e.hechos; x.justificado = e.justificado; X.guardar(); total(); });
    });
    total();
  }
  const a = X.datos().actual;
  if (a && (a.test.some(x => !test.has(x.id)) || a.cortas.some(x => !corta.has(x.id)))) X.abandonar();
  if (!X.datos().actual) menu(); else if (X.datos().actual.fase === 'haciendo') hacer(); else corregir();
})();
