'use strict';
(() => {
  const $ = id => document.getElementById(id), X = window.IPOExamen;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zona = $('ex-zona'), num = n => String(n).replace('.', ',');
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

  function mostrarPortada() {
    guardarYa(); zona.hidden = true; zona.innerHTML = ''; $('ex-portada').hidden = false;
    $('ex-problemas').innerHTML = Object.entries(TIPOS_PROBLEMA).map(([tipo, [nombre, texto]]) =>
      `<h3 class="ex-tipo" id="tipo-${tipo}">${nombre}</h3><p class="muted" style="margin:0 0 10px">${texto}</p><div class="mem-tipos">${PROBLEMAS.filter(p => p.tipo === tipo).map(p => {
        const e = X.data.problemas[p.id];
        return `<button type="button" class="tile mem-tipo" data-problema="${p.id}"><strong>${esc(p.titulo)}</strong><span>${esc(p.fuente)}</span>` +
          (e?.nota != null ? `<span class="badge ${e.nota >= 5 ? 'ok' : 'wrong'}">Última: ${num(e.nota)}</span>` : e?.texto ? '<span class="badge warn">A medias</span>' : '') + '</button>';
      }).join('')}</div>`).join('');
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

  document.querySelector('main').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.problema) { guardarYa(); abrirProblema(PROBLEMAS.find(p => p.id === b.dataset.problema)); }
    else if ('volver' in b.dataset) { mostrarPortada(); window.scrollTo(0, 0); }
  });
  mostrarPortada();
  document.getElementById(`tipo-${new URLSearchParams(location.search).get('tipo')}`)?.scrollIntoView({ block: 'start', behavior: 'instant' });
})();
