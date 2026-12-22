'use strict';
(() => {
  const $ = id => document.getElementById(id), X = window.IPOExamen;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zona = $('ex-zona'), num = n => String(n).replace('.', ',');
  const cortas = new Map(BANCO_CORTAS.map(q => [q.id, q]));
  const banco = new Map(BANCO_GLOBAL.map(q => [X.clave(q), q]));
  const NOTAS = [[1, 'La sabía'], [0.5, 'A medias'], [0, 'No la sabía']];
  const media = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length * 10) / 10 : 0;
  let pendiente;
  // Se guarda al parar de escribir, y también al salir de la página.
  const guardarLuego = () => { clearTimeout(pendiente); pendiente = setTimeout(() => { pendiente = null; X.save(); }, 700); };
  const guardarYa = () => { if (pendiente) { clearTimeout(pendiente); pendiente = null; X.save(); } };
  window.addEventListener('pagehide', guardarYa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) guardarYa(); });

  function mostrarPortada() {
    guardarYa(); zona.hidden = true; zona.innerHTML = ''; $('ex-portada').hidden = false;
    const s = X.data.simulacro;
    $('ex-simulacro').innerHTML = `<div><h2>Simulacro de test y cortas</h2><p class="muted">${s ? 'Tienes uno a medias. Tus respuestas están guardadas.' :
      `${X.PARTES.test} preguntas de test y ${X.PARTES.cortas} cortas. Los problemas se practican aparte. El profesor no ha dicho cuántas habrá ni cuánto valen: el reparto es orientativo.`}</p></div>` +
      `<div class="actions" style="margin:0">${s ? '<button type="button" data-continuar>Continuar</button><button type="button" class="ghost" data-nuevo>Empezar otro</button>' : '<button type="button" data-nuevo>Empezar</button>'}</div>`;
    const h = X.data.historial; $('ex-historial').hidden = !h.length;
    $('ex-historial').innerHTML = `<h2>Simulacros anteriores</h2><ul class="ex-hist">${h.slice(0, 8).map(x =>
      `<li><strong>${new Date(x.at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</strong> Test ${num(x.test)} · Cortas ${num(x.cortas)}</li>`).join('')}</ul>`;
  }
  function abrirZona(html) {
    $('ex-portada').hidden = true; zona.hidden = false; zona.innerHTML = html;
    zona.scrollIntoView({ block: 'start', behavior: 'instant' });
    zona.querySelector('h2').focus({ preventScroll: true });
  }
  const aviso = () => X.storageOK ? '' : '<p class="instant-banner is-wrong" role="alert">Este navegador no deja guardar: copia tu respuesta antes de salir.</p>';

  function abrirSimulacro() {
    const s = X.data.simulacro;
    // Si un banco ha cambiado desde que se empezó, esas preguntas ya no existen.
    s.test = s.test.filter(t => banco.has(t.clave)); s.cortas = s.cortas.filter(c => cortas.has(c.id));
    const cor = s.corregido;
    const test = s.test.map((t, i) => {
      const q = banco.get(t.clave);
      return `<fieldset class="ex-pregunta" data-test="${i}"><legend>${i + 1}. ${esc(q.enunciado)}</legend>${t.orden.map(o => {
        const op = q.opciones[o], clase = !cor ? '' : op.correcta ? (t.r === o ? ' correct-choice' : ' revealed-correct') : t.r === o ? ' wrong-choice' : '';
        return `<label class="option${clase}${cor ? ' is-disabled' : ''}"><input type="radio" name="t${i}" value="${o}"${t.r === o ? ' checked' : ''}${cor ? ' disabled' : ''}><span>${esc(op.texto)}${cor && (op.correcta || t.r === o) ? `<span class="option-feedback" style="display:block">${esc(op.explicacion)}</span>` : ''}</span></label>`;
      }).join('')}${cor ? `<small class="muted">Tema ${q.tema} · pág. ${q.pagina}${t.r === null ? ' · En blanco' : ''}</small>` : '<button type="button" class="ghost ex-borrar" data-borrar>Dejar en blanco</button>'}</fieldset>`;
    }).join('');
    const partes = [['Test', test], ['Preguntas cortas', s.cortas.map((c, i) => {
      const q = cortas.get(c.id);
      return `<div class="ex-pregunta" data-corta="${i}"><label for="c${i}"><strong>${i + 1}. ${esc(q.enunciado)}</strong></label><textarea id="c${i}" rows="6"${cor ? ' readonly' : ''}>${esc(c.texto)}</textarea>` +
        (cor ? `<p class="ex-truco"><strong>Respuesta modelo (tema ${q.tema}, pág. ${q.pagina}).</strong> ${esc(q.respuesta)}</p><div class="actions" role="group" aria-label="Tu nota">${NOTAS.map(([n, t]) => `<button type="button" class="ghost ex-nota" data-nota="${n}" aria-pressed="${c.nota === n}">${t}</button>`).join('')}</div>` : '') + '</div>';
    }).join('')]];
    abrirZona(`<button type="button" class="ghost" data-volver>← ${cor ? 'Volver' : 'Guardar y salir'}</button><h2 tabindex="-1">${cor ? 'Corrección' : 'Simulacro'}</h2>${aviso()}` +
      (cor ? '<section class="card ex-notas" id="ex-notas"></section>' : '') + partes.map(([t, h]) => `<section class="card"><h3>${t}</h3>${h}</section>`).join('') +
      `<div class="card gen-actions ex-fin">${cor ? '<button type="button" id="ex-archivar">Guardar y terminar</button><span id="ex-falta" role="status"></span>' : '<button type="button" id="ex-corregir">Corregir</button><span class="muted" id="ex-cuenta" role="status"></span>'}</div>`);
    if (!cor) {
      const contar = () => { const n = s.test.filter(t => t.r === null).length; $('ex-cuenta').textContent = n ? `${n} de test en blanco` : 'Test completo'; };
      contar();
      zona.querySelectorAll('[data-test]').forEach(f => {
        const t = s.test[f.dataset.test];
        f.onchange = e => { t.r = Number(e.target.value); X.save(); contar(); };
        f.querySelector('[data-borrar]').onclick = () => { t.r = null; f.querySelectorAll('input').forEach(i => { i.checked = false; }); X.save(); contar(); };
      });
      const escribir = (sel, lista, k) => zona.querySelectorAll(sel).forEach(d => { const a = d.querySelector('textarea'); a.oninput = () => { lista[d.dataset[k]].texto = a.value; guardarLuego(); }; });
      escribir('[data-corta]', s.cortas, 'corta');
      $('ex-corregir').onclick = () => { s.corregido = true; guardarYa(); X.save(); abrirSimulacro(); };
      return;
    }
    const notas = () => {
      const t = X.notaTest(s.test.map(x => x.r === null ? null : Boolean(banco.get(x.clave).opciones[x.r].correcta)), s.resta);
      return { t, test: t.nota, cortas: media(s.cortas.map(c => (c.nota ?? 0) * 10)) };
    };
    const resumen = () => {
      const n = notas(), faltan = s.cortas.filter(c => c.nota === null).length;
      $('ex-notas').innerHTML = `<div class="ex-resumen"><div><strong>${num(n.test)}</strong>Test<small>${n.t.ok} bien · ${n.t.mal} mal · ${n.t.blanco} en blanco</small></div><div><strong>${num(n.cortas)}</strong>Cortas<small>${faltan ? `${faltan} sin puntuar` : 'puntuadas por ti'}</small></div></div>` +
        `<label for="ex-resta">Cada fallo del test resta</label><select id="ex-resta">${[[0, 'Nada'], [1 / 3, 'Un tercio de acierto'], [1, 'Un acierto entero (como el verdadero o falso de 2023)']].map(([v, l], i) => `<option value="${i}"${Math.abs(v - s.resta) < 0.01 ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
      $('ex-resta').onchange = e => { s.resta = [0, 1 / 3, 1][e.target.value]; X.save(); resumen(); $('ex-resta').focus({ preventScroll: true }); };
      $('ex-falta').textContent = faltan ? `Puntúa ${faltan === 1 ? 'la corta que falta' : `las ${faltan} cortas que faltan`}` : ''; $('ex-archivar').disabled = Boolean(faltan);
    };
    resumen();
    zona.querySelectorAll('[data-corta]').forEach(d => d.querySelectorAll('[data-nota]').forEach(b => {
      b.onclick = () => { s.cortas[d.dataset.corta].nota = Number(b.dataset.nota); d.querySelectorAll('[data-nota]').forEach(x => x.setAttribute('aria-pressed', x === b)); X.save(); resumen(); };
    }));
    $('ex-archivar').onclick = () => {
      const { t, ...n } = notas();
      X.archivar(n); mostrarPortada();
      $('ex-historial').scrollIntoView({ block: 'center', behavior: 'instant' });
    };
  }

  document.querySelector('main').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if ('volver' in b.dataset) { mostrarPortada(); window.scrollTo(0, 0); }
    else if ('continuar' in b.dataset) abrirSimulacro();
    else if ('nuevo' in b.dataset) {
      if (X.data.simulacro && !confirm('Se perderán las respuestas del simulacro que tienes a medias. ¿Empezar otro?')) return;
      X.nuevoSimulacro(BANCO_GLOBAL, BANCO_CORTAS); abrirSimulacro();
    }
  });
  mostrarPortada();
})();
