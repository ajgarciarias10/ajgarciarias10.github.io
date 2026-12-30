'use strict';
(() => {
  const esc = DS.esc, zona = document.getElementById('zona'), KEY = 'ds_problemas_v1', datos = () => DS.almacen.leer(KEY).problemas, q = new URLSearchParams(location.search);
  const TIPOS = { clases: 'Diagrama de clases', secuencia: 'Diagrama de secuencia', interfaz: 'Interfaz', patrones: 'Patrones', arquitectura: 'Arquitectura', tdd: 'TDD', fuera: 'Fuera de temario' };
  const fila = p => `<li><a href="?id=${p.id}"><span>${p.puntos ? `${DS.num(p.puntos)} ${p.puntos === 1 ? 'pt' : 'pts'}` : '–'}</span><span>${esc(p.titulo)}<small class="muted">${esc(TIPOS[p.tipo])}${p.mio ? ' · escrito para esta web' : ''}</small></span><span>${p.fuera ? 'No cuenta' : datos()[p.id]?.nota != null ? `${datos()[p.id].nota >= p.puntos / 2 ? '✓ ' : ''}${DS.num(datos()[p.id].nota)}` : 'Sin hacer'}</span></a></li>`;
  function lista() {
    const tema = q.get('tema'), T = DS.IDS.includes(tema) ? [DS.tema(tema)] : DS.TEMAS;
    zona.innerHTML = `${T.length === 1 ? `<p><a href="problemas.html">← Ver todos los problemas</a></p>` : `<p class="aviso es-ojo">En el examen no puntúa ningún ejercicio que no explique las decisiones de diseño, las suposiciones y los patrones usados. Escríbelo siempre.</p><p>¿No sabes por dónde empezar? Cada problema se puede <strong>resolver paso a paso</strong>. El método está en las <a href="guias.html">guías</a>.</p>
      <h2>Exámenes</h2>${DS_ENUNCIADOS.map(e => `<h3 style="margin-top:20px">${esc(e.nombre)}</h3><ul class="mapa">${DS_PROBLEMAS.filter(p => p.enunciado === e.id).map(fila).join('')}</ul>`).join('')}`}
      <h2 style="margin-top:36px">Ejercicios del temario</h2>${T.map(t => { const l = DS_PROBLEMAS.filter(p => p.t === t.id); return l.length ? `<h3 style="margin-top:20px">${t.id} · ${esc(t.titulo)}</h3><ul class="mapa">${l.map(fila).join('')}</ul>` : ''; }).join('')}`;
  }
  /* La guía de su tipo, con lo que toca hacer en este problema en cada paso. */
  function guia(p) {
    const [id, aqui] = DS_PASOS[p.id], g = DS_GUIAS.find(x => x.id === id);
    return `<section class="card"><h2>Resuélvelo paso a paso</h2><p>Haz cada paso en papel y ábrelo si te atascas. <a href="guias.html?g=${id}">Ver la guía completa</a></p><ol class="guia-mini">${g.pasos.map((s, i) => `<li><details><summary>${i + 1}. ${esc(s.t)}</summary><p class="muted">${esc(s.haz)}</p><p><strong>Aquí:</strong> ${esc(aqui[i])}</p></details></li>`).join('')}</ol></section>`;
  }
  function uno(p) {
    const e = p.enunciado && DS_ENUNCIADOS.find(x => x.id === p.enunciado), est = datos()[p.id] || { hechos: [], justificado: false, nota: null };
    document.title = `${p.titulo} · DS Study Lab`;
    document.getElementById('cabecera').innerHTML = `<a href="problemas.html" class="volver">← Todos los problemas</a><p class="eyebrow">${esc(e ? e.nombre : DS.cita(p.t, p.p))}</p><h1>${esc(p.titulo)}</h1>`;
    zona.innerHTML = `<section class="card">${e ? `<details open><summary>Enunciado común</summary>${DS.enunciado(e)}</details>` : ''}${(p.dado || []).map(([pie, d]) => DS.dibujo.figura(d, pie)).join('')}<h2 style="margin-top:18px">Qué se pide</h2><p>${esc(p.pide)}</p>
      ${p.mio ? '<p class="muted">Este ejercicio no es del examen: lo he escrito con el mismo formato que los de 2024 y 2025.</p>' : ''}${p.fuera ? `<p class="aviso es-ojo"><strong>Fuera de temario.</strong> ${esc(p.fuera)}</p>` : ''}</section>
      ${p.t ? DS.laminas.tira('Láminas del ejercicio', [[p.t, p.p], ...p.apoyo.map(x => ['', x])]) : e ? DS.laminas.tira('Láminas de apoyo', p.apoyo.map(x => ['', x])) : ''}
      ${p.fuera ? '' : `${guia(p)}<section class="card"><h2>Pistas</h2><ol id="pistas" class="steps"></ol><button type="button" class="secondary" id="pista"></button></section>
      <section class="card"><details id="sol"><summary><strong>Ver la solución explicada</strong></summary><div></div></details></section><section class="card" id="criterios"></section>`}`;
    if (p.fuera) return;
    let n = 0; const boton = document.getElementById('pista'), poner = () => { boton.textContent = n ? `Otra pista (${n} de ${p.pistas.length})` : 'Dame una pista'; boton.hidden = n >= p.pistas.length; }; poner();
    boton.onclick = () => { const li = document.createElement('li'); li.textContent = p.pistas[n++]; document.getElementById('pistas').append(li); poner(); };
    document.getElementById('pistas').setAttribute('aria-live', 'polite');
    const sol = document.getElementById('sol'); sol.ontoggle = () => { const d = sol.querySelector('div'); if (sol.open && !d.innerHTML) d.innerHTML = DS.solucion(p); };
    DS.corregirProblema(document.getElementById('criterios'), p, est, x => { datos()[p.id] = { ...x, at: Date.now() }; DS.almacen.guardar(KEY); });
  }
  const p = DS_PROBLEMAS.find(x => x.id === q.get('id'));
  if (p) uno(p); else lista();
})();
