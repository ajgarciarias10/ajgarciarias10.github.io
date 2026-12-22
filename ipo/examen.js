'use strict';
(() => {
  const $ = id => document.getElementById(id), X = window.IPOExamen;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zona = $('ex-zona'), num = n => String(n).replace('.', ',');
  const problemas = new Map(PROBLEMAS.map(p => [p.id, p])), cortas = new Map(BANCO_CORTAS.map(q => [q.id, q]));
  const banco = new Map(BANCO_GLOBAL.map(q => [X.clave(q), q]));
  const NOTAS = [[1, 'La sabía'], [0.5, 'A medias'], [0, 'No la sabía']];
  const media = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length * 10) / 10 : 0;
  let pendiente;
  // Se guarda al parar de escribir, y también al salir de la página.
  const guardarLuego = () => { clearTimeout(pendiente); pendiente = setTimeout(() => { pendiente = null; X.save(); }, 700); };
  const guardarYa = () => { if (pendiente) { clearTimeout(pendiente); pendiente = null; X.save(); } };
  window.addEventListener('pagehide', guardarYa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) guardarYa(); });

  // Pantallas propias con fallos hechos a propósito; sus colores no siguen el tema de la página.
  const PANTALLAS = {
    riego: ['Pantalla «Control de riego»: texto verde y azul muy saturado sobre fondo oscuro con franjas amarillas; valores sin unidades; dos botones rojos iguales, Calcular y Ayuda.',
      '<b>Control de riego</b><div class="fila"><i>Largo</i><i>Ancho</i></div><div class="fila"><u>40</u><u>25</u></div><p class="v">Caudal<br>3,2</p><p class="a">Tiempo<br>18</p><div class="fila"><s>Calcular</s><s>Ayuda</s></div>'],
    gastos: ['Pantalla «Mis gastos»: gráfico diminuto sin ejes, mensaje «¡Menudo manirroto! Te has fundido 212, ¡así no llegas a fin de mes!», categorías e importes con el mismo tamaño que el título y un punto rojo o verde como único aviso.',
      '<svg width="70" height="26" aria-hidden="true"><path d="M2 20L14 16L26 22L38 4L50 14L66 8" fill="none" stroke="#c33"/></svg><p>Mis gastos</p><p>¡Menudo manirroto! Te has fundido 212, ¡así no llegas a fin de mes!</p><p>Comida 96 <em style="background:#d33"></em></p><p>Ocio 74 <em style="background:#d33"></em></p><p>Bus 42 <em style="background:#2a2"></em></p>']
  };
  const enunciado = p => p.enunciado.split('\n\n').map(t => `<p>${esc(t).replace(/\n/g, '<br>')}</p>`).join('') +
    (p.pantalla ? `<div class="ex-movil ex-${p.pantalla}" role="img" aria-label="${esc(PANTALLAS[p.pantalla][0])}">${PANTALLAS[p.pantalla][1]}</div>` : '');
  const solucion = p => `<h3>${p.oficial ? 'Solución, siguiendo la del profesor' : 'Solución propuesta (no oficial)'}</h3>` +
    (p.hta ? `<h4>Análisis jerárquico</h4><div class="ex-arbol" tabindex="0" role="group" aria-label="Diagrama; se puede desplazar en horizontal">${X.dibujar(p.hta)}</div><p class="muted ex-leyenda">○ selección · * repetición · raya debajo: tarea que no se descompone más</p>` : '') +
    (p.goms ? `<h4>GOMS</h4><pre class="ex-goms" tabindex="0">${esc(p.goms)}</pre>` : '') +
    (p.solucion ? `<ul class="ex-fallos">${p.solucion.map(([t, por, sol]) => `<li><strong>${esc(t)}</strong> ${esc(por)}<br><strong>Solución:</strong> ${esc(sol)}</li>`).join('')}</ul>` : '') +
    (p.texto ? `<dl class="ex-pasos">${p.texto.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl>` : '') +
    (p.nota ? `<p class="ex-truco"><strong>Para el examen:</strong> ${esc(p.nota)}</p>` : '');
  const criterios = (p, hechos) => `<fieldset class="ex-criterios"><legend>Marca lo que tenía tu respuesta</legend>${p.criterios.map((c, i) =>
    `<label><input type="checkbox" value="${i}"${hechos.includes(i) ? ' checked' : ''}> <span>${esc(c)}</span></label>`).join('')}</fieldset>`;
  const marcados = el => [...el.querySelectorAll('.ex-criterios input:checked')].map(i => Number(i.value));
  const notaDe = (p, hechos) => Math.round(hechos.length / p.criterios.length * 100) / 10;

  function mostrarPortada() {
    guardarYa(); zona.hidden = true; zona.innerHTML = ''; $('ex-portada').hidden = false;
    const s = X.data.simulacro;
    $('ex-simulacro').innerHTML = `<div><h2>Simulacro completo</h2><p class="muted">${s ? 'Tienes uno a medias. Tus respuestas están guardadas.' :
      `${X.PARTES.test} preguntas de test, ${X.PARTES.cortas} cortas y ${X.PARTES.problemas} problemas. El profesor no ha dicho cuántas habrá ni cuánto valen: el reparto es orientativo.`}</p></div>` +
      `<div class="actions" style="margin:0">${s ? '<button type="button" data-continuar>Continuar</button><button type="button" class="ghost" data-nuevo>Empezar otro</button>' : '<button type="button" data-nuevo>Empezar</button>'}</div>`;
    $('ex-problemas').innerHTML = Object.entries(TIPOS_PROBLEMA).map(([tipo, [nombre, texto]]) =>
      `<h3 class="ex-tipo">${nombre}</h3><p class="muted" style="margin:0 0 10px">${texto}</p><div class="mem-tipos">${PROBLEMAS.filter(p => p.tipo === tipo).map(p => {
        const e = X.data.problemas[p.id];
        return `<button type="button" class="tile mem-tipo" data-problema="${p.id}"><strong>${esc(p.titulo)}</strong><span>${esc(p.fuente)}</span>` +
          (e?.nota != null ? `<span class="badge ${e.nota >= 5 ? 'ok' : 'wrong'}">Última: ${num(e.nota)}</span>` : e?.texto ? '<span class="badge warn">A medias</span>' : '') + '</button>';
      }).join('')}</div>`).join('');
    const h = X.data.historial; $('ex-historial').hidden = !h.length;
    $('ex-historial').innerHTML = `<h2>Simulacros anteriores</h2><ul class="ex-hist">${h.slice(0, 8).map(x =>
      `<li><strong>${new Date(x.at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</strong> Test ${num(x.test)} · Cortas ${num(x.cortas)} · Problemas ${num(x.problemas)}</li>`).join('')}</ul>`;
  }
  function abrirZona(html) {
    $('ex-portada').hidden = true; zona.hidden = false; zona.innerHTML = html;
    zona.scrollIntoView({ block: 'start', behavior: 'instant' });
    zona.querySelector('h2').focus({ preventScroll: true });
  }
  const aviso = () => X.storageOK ? '' : '<p class="instant-banner is-wrong" role="alert">Este navegador no deja guardar: copia tu respuesta antes de salir.</p>';

  function abrirProblema(p) {
    const e = X.problema(p.id);
    abrirZona(`<button type="button" class="ghost" data-volver>← Todos los problemas</button><section class="card"><div class="question-meta"><span class="badge">${TIPOS_PROBLEMA[p.tipo][0]}</span><span class="badge">${esc(p.fuente)}</span></div>` +
      `<h2 tabindex="-1">${esc(p.titulo)}</h2>${enunciado(p)}<label for="ex-texto" class="muted">Tu respuesta. Si la haces en papel, como en el examen, deja esto vacío.</label>` +
      `<textarea id="ex-texto" class="${p.tipo === 'tareas' ? 'ex-mono' : ''}" rows="9">${esc(e.texto)}</textarea>${aviso()}<div class="actions"><button type="button" id="ex-ver">Ver la solución</button></div><div id="ex-sol" hidden></div></section>`);
    $('ex-texto').oninput = () => { e.texto = $('ex-texto').value; guardarLuego(); };
    $('ex-ver').onclick = () => {
      $('ex-ver').parentElement.hidden = true; const sol = $('ex-sol'); sol.hidden = false;
      sol.innerHTML = solucion(p) + criterios(p, []) + '<div class="actions"><button type="button" id="ex-nota">Guardar mi nota</button></div><p id="ex-res" role="status"></p>';
      $('ex-nota').onclick = () => {
        const n = X.valorar(p, marcados(sol)), i = PROBLEMAS.indexOf(p), otro = PROBLEMAS[(i + 1) % PROBLEMAS.length];
        $('ex-nota').textContent = 'Actualizar mi nota';
        $('ex-res').innerHTML = `<strong>${num(n)} de 10</strong> según lo que has marcado. ${n < 10 ? 'Repásalo y vuelve a hacerlo otro día sin mirar.' : 'Todo cubierto.'} <button type="button" class="ghost" data-problema="${otro.id}">Siguiente: ${esc(otro.titulo)}</button>`;
      };
    };
  }

  function abrirSimulacro() {
    const s = X.data.simulacro;
    // Si un banco ha cambiado desde que se empezó, esas preguntas ya no existen.
    s.test = s.test.filter(t => banco.has(t.clave)); s.cortas = s.cortas.filter(c => cortas.has(c.id)); s.problemas = s.problemas.filter(p => problemas.has(p.id));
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
    }).join('')], ['Problemas', s.problemas.map((x, i) => {
      const p = problemas.get(x.id);
      return `<div class="ex-pregunta" data-prob="${i}"><h4>${i + 1}. ${esc(p.titulo)}</h4>${enunciado(p)}<label for="p${i}" class="muted">Tu respuesta, o en papel</label><textarea id="p${i}" class="${p.tipo === 'tareas' ? 'ex-mono' : ''}" rows="8"${cor ? ' readonly' : ''}>${esc(x.texto)}</textarea>${cor ? solucion(p) + criterios(p, x.hechos) : ''}</div>`;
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
      escribir('[data-corta]', s.cortas, 'corta'); escribir('[data-prob]', s.problemas, 'prob');
      $('ex-corregir').onclick = () => { s.corregido = true; guardarYa(); X.save(); abrirSimulacro(); };
      return;
    }
    const notas = () => {
      const t = X.notaTest(s.test.map(x => x.r === null ? null : Boolean(banco.get(x.clave).opciones[x.r].correcta)), s.resta);
      return { t, test: t.nota, cortas: media(s.cortas.map(c => (c.nota ?? 0) * 10)), problemas: media(s.problemas.map(x => notaDe(problemas.get(x.id), x.hechos))) };
    };
    const resumen = () => {
      const n = notas(), faltan = s.cortas.filter(c => c.nota === null).length;
      $('ex-notas').innerHTML = `<div class="ex-tres"><div><strong>${num(n.test)}</strong>Test<small>${n.t.ok} bien · ${n.t.mal} mal · ${n.t.blanco} en blanco</small></div><div><strong>${num(n.cortas)}</strong>Cortas<small>${faltan ? `${faltan} sin puntuar` : 'puntuadas por ti'}</small></div><div><strong>${num(n.problemas)}</strong>Problemas<small>según lo que marques</small></div></div>` +
        `<label for="ex-resta">Cada fallo del test resta</label><select id="ex-resta">${[[0, 'Nada'], [1 / 3, 'Un tercio de acierto'], [1, 'Un acierto entero (como el verdadero o falso de 2023)']].map(([v, l], i) => `<option value="${i}"${Math.abs(v - s.resta) < 0.01 ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
      $('ex-resta').onchange = e => { s.resta = [0, 1 / 3, 1][e.target.value]; X.save(); resumen(); $('ex-resta').focus({ preventScroll: true }); };
      $('ex-falta').textContent = faltan ? `Puntúa ${faltan === 1 ? 'la corta que falta' : `las ${faltan} cortas que faltan`}` : ''; $('ex-archivar').disabled = Boolean(faltan);
    };
    resumen();
    zona.querySelectorAll('[data-corta]').forEach(d => d.querySelectorAll('[data-nota]').forEach(b => {
      b.onclick = () => { s.cortas[d.dataset.corta].nota = Number(b.dataset.nota); d.querySelectorAll('[data-nota]').forEach(x => x.setAttribute('aria-pressed', x === b)); X.save(); resumen(); };
    }));
    zona.querySelectorAll('[data-prob]').forEach(d => { d.querySelector('.ex-criterios').onchange = () => { s.problemas[d.dataset.prob].hechos = marcados(d); X.save(); resumen(); }; });
    $('ex-archivar').onclick = () => {
      const { t, ...n } = notas();
      s.problemas.forEach(x => X.valorar(problemas.get(x.id), x.hechos)); X.archivar(n); mostrarPortada();
      $('ex-historial').scrollIntoView({ block: 'center', behavior: 'instant' });
    };
  }

  document.querySelector('main').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.problema) { guardarYa(); abrirProblema(problemas.get(b.dataset.problema)); }
    else if ('volver' in b.dataset) { mostrarPortada(); window.scrollTo(0, 0); }
    else if ('continuar' in b.dataset) abrirSimulacro();
    else if ('nuevo' in b.dataset) {
      if (X.data.simulacro && !confirm('Se perderán las respuestas del simulacro que tienes a medias. ¿Empezar otro?')) return;
      X.nuevoSimulacro(BANCO_GLOBAL, BANCO_CORTAS, PROBLEMAS); abrirSimulacro();
    }
  });
  mostrarPortada();
})();
