'use strict';
/* Pinta Hoy, Temas y Progreso. */
(() => {
  const esc = DS.esc, A = DS.academia, $ = id => document.getElementById(id), url = t => `temas.html?tema=${encodeURIComponent(t)}`;
  const barra = (n, etiqueta) => `<span class="progress" role="progressbar" aria-label="${esc(etiqueta)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}"><span style="width:${n}%"></span></span>`;
  const marca = (hecho, n) => `<span class="marca${hecho ? ' es-hecho' : ''}" aria-hidden="true">${hecho ? '✓' : n}</span>`;
  const mapa = () => `<ol class="mapa">${DS.IDS.map(A.tema).map(t => `<li><a href="${url(t.id)}"><span>${t.id}</span><span>${esc(t.titulo)}<small class="muted">${t.superado ? '✓ Superado' : `${t.hechos} de ${t.pasos.length} pasos`}</small></span>${barra(t.avance, `Avance de ${t.id}`)}</a></li>`).join('')}
    <li><a href="${url(DS.PRACTICAS)}"><span>Prácticas</span><span>${esc(DS.tema(DS.PRACTICAS).titulo)}<small class="muted">Aparte del temario</small></span>${barra(A.tema(DS.PRACTICAS).avance, 'Avance de Prácticas')}</a></li></ol>`;
  if ($('hoy')) {
    const h = A.hoy(), cta = h.ahora;
    $('hoy').innerHTML = `<p class="muted">${h.dias > 1 ? `Quedan ${h.dias} días para el examen (15 de enero de 2027)` : h.dias === 1 ? 'El examen es mañana' : h.dias === 0 ? 'El examen es hoy' : 'El examen de enero ya ha pasado'}</p><h1>${cta ? 'Qué toca hoy' : 'Hoy está todo hecho'}</h1>
      ${h.lista.length ? `<ol class="card lista">${h.lista.map((x, i) => `<li class="${x === cta ? 'es-ahora' : ''}">${marca(x.hecho, i + 1)}<div><strong>${esc(x.titulo)}</strong><p>${esc(x.detalle)}</p></div>${x === cta || x.hecho ? '' : `<a href="${esc(x.href)}" aria-label="Abrir: ${esc(x.titulo)}">Abrir</a>`}</li>`).join('')}</ol>` : ''}
      ${cta ? `<a class="button grande" href="${esc(cta.href)}">Empezar: ${esc(cta.titulo)}</a>` : '<a class="button grande" href="examen.html">Hacer un simulacro</a>'}
      <div class="fila"><h2>Temario</h2><span class="muted">${DS.IDS.filter(t => A.tema(t).superado).length} de ${DS.IDS.length} superados</span></div>${mapa()}`;
  }
  if ($('temas')) {
    const id = new URLSearchParams(location.search).get('tema');
    if (!DS.IDS_TODOS.includes(id)) $('temas').innerHTML = mapa();
    else {
      const t = A.tema(id), pos = DS.IDS.indexOf(id), otro = pos >= 0 && DS.IDS[pos + 1];
      document.title = `${id} · DS Study Lab`;
      $('cabecera').innerHTML = `<a href="temas.html" class="volver">← Todos los temas</a><p class="eyebrow">${id === DS.PRACTICAS ? 'Aparte del temario' : `${id} · ${t.paginas} páginas`}</p><h1>${esc(t.titulo)}</h1>`;
      $('temas').innerHTML = `<ol class="card lista">${t.pasos.map((p, i) => `<li class="${p === t.siguiente ? 'es-ahora' : ''}">${marca(p.hecho, i + 1)}<div><strong>${esc(p.titulo)}</strong><p>${esc(p.detalle)}</p></div><a ${p === t.siguiente ? 'class="button" ' : ''}href="${esc(p.href)}" aria-label="${p.hecho ? 'Repetir' : 'Empezar'}: ${esc(p.titulo)}">${p.hecho ? 'Repetir' : p.avance ? 'Continuar' : 'Empezar'}</a></li>`).join('')}</ol>
        ${t.superado ? `<p class="aviso es-ok"><strong>Tema superado.</strong>${otro ? ` <a href="${url(otro)}">Ir a ${otro}</a>` : ''}</p>` : ''}${id === DS.PRACTICAS ? '' : `<h2>Aplicarlo</h2><ul class="mapa">${DS_CASOS.filter(c => c.temas.includes(id)).map(c => `<li><a href="casos.html?id=${c.id}"><span>Caso</span><span>${esc(c.titulo)}<small class="muted">${esc(c.corto)}</small></span><span>${DS.almacen.leer('ds_casos_v1').casos[c.id]?.hecho ? '✓ Hecho' : 'Abrir'}</span></a></li>`).join('')}<li><a href="problemas.html?tema=${id}"><span>Problemas</span><span>Ejercicios del tema<small class="muted">Cada uno con su guía paso a paso</small></span><span>Abrir</span></a></li></ul>`}`;
    }
  }
  if ($('progreso')) {
    const temas = DS.IDS_TODOS.map(A.tema), r = Object.values(DS.almacen.leer('ds_tests_v1').respuestas), c = Object.values(DS.almacen.leer('ds_cortas_v1').respuestas), ex = DS.almacen.leer('ds_examen_v1').historial;
    const dato = (n, t) => `<div><strong>${n}</strong><span>${t}</span></div>`, bien = r.filter(x => x.ok).length;
    $('progreso').innerHTML = `<div class="datos">${dato(`${temas.filter(t => t.superado && t.id !== DS.PRACTICAS).length} / ${DS.IDS.length}`, 'temas superados')}${dato(`${bien} / ${DS_TEST.length}`, 'preguntas de test acertadas')}${dato(`${c.filter(x => x.nota >= 0.5).length} / ${DS_CORTAS.length}`, 'cortas con medio punto o más')}${dato(ex.length ? `${DS.num(ex[0].total)} / ${ex[0].max}` : '–', 'último simulacro')}</div>
      <div class="table-wrap"><table><thead><tr><th>Tema</th><th>Pasos</th><th>Test</th><th>Falladas</th><th>Cortas</th></tr></thead><tbody>${temas.map(t => `<tr><td><a href="${url(t.id)}">${esc(t.id)}</a></td><td>${t.hechos}/${t.pasos.length}</td><td>${r.filter(x => x.t === t.id && x.ok).length}/${DS_TEST.filter(q => q.t === t.id).length}</td><td>${r.filter(x => x.t === t.id && !x.ok).length}</td><td>${c.filter(x => x.t === t.id && x.nota >= 0.5).length}/${DS_CORTAS.filter(q => q.t === t.id).length}</td></tr>`).join('')}</tbody></table></div>`;
    const estado = (texto, mal) => { $('copia-estado').className = `aviso ${mal ? 'es-mal' : 'es-ok'}`; $('copia-estado').textContent = texto; };
    $('exportar').onclick = () => {
      try {
        const enlace = document.createElement('a'); enlace.href = URL.createObjectURL(new Blob([JSON.stringify(DS.almacen.exportar(), null, 1)], { type: 'application/json' }));
        enlace.download = `ds-progreso-${DS.hoy()}.json`; enlace.click(); setTimeout(() => URL.revokeObjectURL(enlace.href), 1000); estado('Copia descargada.');
      } catch (e) { estado('No se pudo crear la copia: parte del progreso guardado está dañado.', true); }
    };
    $('importar').onchange = async e => {
      const archivo = e.target.files[0]; e.target.value = '';
      if (!archivo) return;
      try {
        const copia = JSON.parse(await archivo.text());
        if (!confirm('La copia sustituirá todo tu progreso de DS en este navegador. ¿Seguir?')) return;
        DS.almacen.importar(copia); location.reload();
      } catch (err) { estado(err instanceof SyntaxError ? 'El archivo no es un JSON válido.' : err.message, true); }
    };
  }
})();
