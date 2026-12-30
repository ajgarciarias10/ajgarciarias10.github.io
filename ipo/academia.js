'use strict';
/* Pinta Hoy, Temas y Progreso a partir de IPOAcademia. */
(() => {
  const M = window.IPOMemoria, A = window.IPOAcademia, $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const barra = (n, etiqueta) => `<span class="progress" role="progressbar" aria-label="${esc(etiqueta)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}"><span style="width:${n}%"></span></span>`;
  const marca = (hecho, n) => `<span class="ac-marca${hecho ? ' es-hecho' : ''}" aria-hidden="true">${hecho ? '✓' : n}</span>${hecho ? '<span class="sr-only">Hecho: </span>' : ''}`;
  const TIPOS = { hoy: 'Repaso de hoy', practica: 'Práctica', fondo: 'Repaso a fondo', simulacro: 'Simulacro V/F', intruso: '¿Cuál sobra?', tarjetas: 'Tarjetas', escribir: 'Escribir', vf: 'Verdadero o falso', huecos: 'Completar', relacionar: 'Relacionar', clasificar: 'Clasificar', ordenar: 'Ordenar' };

  function hoy() {
    const d = A.cargar(), h = A.hoy(d), { racha, dias } = A.actividad(d), temas = A.TEMAS.map(t => A.tema(t, d)), primera = !dias.size && !Object.keys(M.data.cards).length;
    const cta = h.ahora || h.paso, fecha = FECHA_LARGA.format(new Date());
    $('hoy').innerHTML = `<p class="muted ac-fecha">${esc(fecha[0].toUpperCase() + fecha.slice(1))}${racha > 1 ? ` · ${racha} días seguidos estudiando` : ''}</p>
      <h1>${h.ahora ? 'Tu clase de hoy' : 'Clase de hoy terminada'}</h1>
      ${primera ? '<p class="lead">Un poco cada día: aprendes conceptos, los practicas y vuelven justo antes de que se te olviden.</p>' : ''}
      <ol class="card ac-lista">${h.lista.map((x, i) => `<li class="${x === h.ahora ? 'es-ahora' : ''}">${marca(x.hecho, i + 1)}<div><strong>${esc(x.titulo)}</strong><p>${esc(x.detalle)}</p></div>${x === h.ahora ? '' : `${x.hecho ? '<span></span>' : `<a href="${esc(x.href)}" aria-label="Abrir: ${esc(x.titulo)}">Abrir</a>`}`}</li>`).join('')}</ol>
      ${cta ? `<a class="button ac-empezar" href="${esc(cta.href)}">${h.ahora ? (primera ? 'Empezar' : `Empezar: ${esc(cta.titulo)}`) : `Seguir: ${esc(cta.titulo)}`}</a>` : ''}`;
    $('curso').innerHTML = `<div class="ac-fila"><h2>Tu curso</h2><span class="muted">${temas.filter(t => t.superado).length} de ${temas.length} temas superados</span></div>
      <ol class="ac-mapa">${temas.map(t => `<li><a href="temas.html?tema=${t.tema}"${t.superado ? ' class="es-hecho"' : ''}><span>${t.tema}</span><span class="ac-nombre">${esc(t.titulo)}</span>${barra(t.avance, `Avance del tema ${t.tema}`)}</a></li>`).join('')}</ol>`;
  }

  function listaTemas() {
    const d = A.cargar();
    $('temas').innerHTML = `<ol class="ac-temas">${A.TEMAS.map(n => A.tema(n, d)).map(t => `<li><a class="card" href="temas.html?tema=${t.tema}">${marca(t.superado, t.tema)}<div><h2>${esc(t.titulo)}</h2>
      <p>${t.superado ? 'Tema superado' : t.avance ? `Sigue: ${esc(t.siguiente.titulo.toLowerCase())}` : 'Sin empezar'} · ${t.hechos} de ${t.pasos.length} pasos</p></div>${barra(t.avance, `Avance del tema ${t.tema}`)}</a></li>`).join('')}</ol>`;
  }
  function detalleTema(n) {
    const t = A.tema(n), otro = A.TEMAS.includes(n + 1) ? n + 1 : null;
    document.title = `Tema ${n} · IPO`;
    $('temas-cabecera').innerHTML = `<span class="eyebrow">Tema ${n} · pp. ${esc(t.paginas)}</span><h1>${esc(t.titulo)}</h1>`;
    $('temas').innerHTML = `<ol class="card ac-lista">${t.pasos.map((p, i) => `<li class="${p === t.siguiente ? 'es-ahora' : ''}">${marca(p.hecho, i + 1)}<div><strong>${esc(p.titulo)}</strong><p>${esc(p.detalle)}</p></div>
        <a ${p === t.siguiente ? 'class="button" ' : ''}href="${esc(p.href)}" aria-label="${p.hecho ? 'Repetir' : 'Empezar'}: ${esc(p.titulo)}">${p.hecho ? 'Repetir' : p.avance ? 'Continuar' : 'Empezar'}</a></li>`).join('')}</ol>
      ${t.superado ? `<p><strong>Tema superado.</strong> Los conceptos seguirán saliendo en tu repaso diario.${otro ? ` <a href="temas.html?tema=${otro}">Ir al Tema ${otro}</a>` : ''}</p>` : ''}
      <p class="muted">Conceptos afianzados (los recuerdas tras varios días): ${t.afianzados} de ${t.conceptos}.</p>
      <p>Ejercicios de memorizar acertados: ${M.bateria(n).bien} de ${M.bateria(n).total}. <a href="memorizar.html?tema=${n}&empezar=fondo">Repasar a fondo</a> · <a href="memorizar.html?tema=${n}&empezar=simulacro">Simulacro V/F</a></p>
      <h2>Apuntes del tema</h2><div class="ac-apuntes">${M.conceptos([n]).map(c => `<details><summary>${esc(c.termino)}</summary><p>${esc(c.tarjeta[1])}</p><ul class="mem-puntos">${c.tarjeta[2].map(p => `<li>${esc(p)}</li>`).join('')}</ul><p class="muted">Temario, p. ${esc(c.pagina)}</p></details>`).join('')}</div>`;
  }

  function progreso() {
    const d = A.cargar(), temas = A.TEMAS.map(t => A.tema(t, d)), act = A.actividad(d), aciertos = d.respuestas.filter(r => r.correct).length;
    const dato = (n, texto) => `<div><strong>${n}</strong><span>${texto}</span></div>`;
    const tabla = (cab, filas) => `<div class="weekly-table"><table><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    $('resumen').innerHTML = `<div class="ac-datos">${dato(temas.filter(t => t.superado).length + ' / 10', 'temas superados')}${dato(temas.reduce((n, t) => n + t.afianzados, 0) + ' / ' + temas.reduce((n, t) => n + t.conceptos, 0), 'conceptos afianzados')}
      ${dato(d.respuestas.length ? Math.round(aciertos / d.respuestas.length * 100) + ' %' : '–', 'preguntas de test acertadas')}${dato(act.dias.size, `${act.dias.size === 1 ? 'día' : 'días'} de estudio${act.racha > 1 ? ` · ${act.racha} seguidos` : ''}`)}</div>`;
    $('por-tema').innerHTML = `<h2>Por temas</h2>${tabla(['Tema', 'Pasos', 'Afianz.', 'Práctica', 'Test'], temas.map(t => [`<a href="temas.html?tema=${t.tema}">${t.tema}. ${esc(t.titulo)}</a>`, `${t.hechos}/${t.pasos.length}`, `${t.afianzados}/${t.conceptos}`,
      M.data.practicas[t.tema] ? M.data.practicas[t.tema].mejor + ' %' : '–', d.respuestas.filter(r => String(r.tema) === String(t.tema) && r.correct).length]))}`;
    const s = M.data.historial;
    $('memoria').innerHTML = `<h2>Sesiones de Memorizar</h2>${s.length ? tabla(['Fecha', 'Actividad', 'Tema', 'A la primera'], s.slice(0, 20).map(x => [esc(FECHA_CORTA.format(new Date(x.at))), esc(TIPOS[x.tipo] || x.tipo) + (x.completa ? '' : ' (a medias)'), x.tema === 'visto' ? 'Varios' : esc(x.tema), `${x.aciertos} de ${x.intentos}`]))
      : '<p class="muted">Aquí verás el resultado de cada sesión que hagas.</p>'}`;
  }

  if ($('hoy')) hoy();
  if ($('resumen')) progreso();
  if ($('temas')) { const n = Number(new URLSearchParams(location.search).get('tema')); if (A.TEMAS.includes(n)) detalleTema(n); else listaTemas(); }
})();
