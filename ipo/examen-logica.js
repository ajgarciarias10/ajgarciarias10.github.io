'use strict';
/* Preparación del examen, sin DOM: progreso, simulacro, corrección y dibujo del análisis jerárquico. */
window.IPOExamen = (() => {
  const KEY = 'ipo_examen_v1', PARTES = { test: 20, cortas: 4, problemas: 2 };
  const store = () => window.IPOStorage || localStorage;
  let data, storageOK = true;
  try { data = JSON.parse(store().getItem(KEY) || 'null'); } catch (_) { data = null; }
  if (!data || data.version !== 1 || !data.problemas) data = { version: 1, problemas: {}, simulacro: null, historial: [] };
  const save = () => {
    try { store().setItem(KEY, JSON.stringify(data)); storageOK = true; } catch (_) { storageOK = false; }
  };
  const mezclar = (list, azar = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const problema = id => (data.problemas[id] ||= { texto: '', hechos: [], nota: null });
  /* La nota de un problema es la parte de criterios que la persona marca como cumplidos. */
  function valorar(p, hechos) {
    const e = problema(p.id);
    e.hechos = hechos; e.nota = Math.round(hechos.length / p.criterios.length * 100) / 10; e.at = Date.now(); save();
    return e.nota;
  }

  /* Dos preguntas de test por tema (solo las que citan el temario), cuatro cortas de temas
     distintos, primero de exámenes, y dos problemas: uno de tareas y otro de los demás tipos. */
  function nuevoSimulacro(banco, cortas, problemas) {
    const test = [];
    for (const t of new Set(banco.map(q => String(q.tema)))) {
      const delTema = banco.map((q, i) => ({ q, i })).filter(({ q }) => String(q.tema) === t && q.pagina);
      test.push(...mezclar(delTema).slice(0, PARTES.test / 10));
    }
    const elegidas = [], temas = new Set();
    for (const q of [...mezclar(cortas.filter(q => q.examen)), ...mezclar(cortas.filter(q => !q.examen))]) {
      if (elegidas.length === PARTES.cortas) break;
      if (!temas.has(q.tema)) { temas.add(q.tema); elegidas.push(q); }
    }
    // Antes los que aún no se han valorado.
    const orden = mezclar(problemas).sort((a, b) => (data.problemas[a.id]?.nota != null) - (data.problemas[b.id]?.nota != null));
    data.simulacro = {
      inicio: Date.now(), corregido: false, resta: 0,
      test: mezclar(test).map(({ q, i }) => ({ clave: clave(q), orden: mezclar(q.opciones.map((_, n) => n)), r: null })),
      cortas: elegidas.map(q => ({ id: q.id, texto: '', nota: null })),
      problemas: [orden.find(p => p.tipo === 'tareas'), orden.find(p => p.tipo !== 'tareas')].map(p => ({ id: p.id, texto: '', hechos: [] }))
    };
    save();
    return data.simulacro;
  }
  const clave = q => `${q.tema}|${q.enunciado}`;
  /* resta: lo que descuenta cada fallo (0, 1/3 o 1). En blanco no suma ni resta. */
  function notaTest(respuestas, resta) {
    const ok = respuestas.filter(r => r === true).length, mal = respuestas.filter(r => r === false).length;
    const nota = respuestas.length ? Math.max(0, (ok - mal * resta) / respuestas.length * 10) : 0;
    return { ok, mal, blanco: respuestas.length - ok - mal, nota: Math.round(nota * 10) / 10 };
  }
  function archivar(notas) {
    data.historial.unshift({ at: Date.now(), ...notas }); data.historial = data.historial.slice(0, 30);
    data.simulacro = null; save();
  }

  /* ---------- Análisis jerárquico en SVG ---------- */
  const escSVG = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const partir = (texto, max) => {
    const lineas = [''];
    for (const w of texto.split(' ')) {
      const l = lineas[lineas.length - 1];
      if (l && (l + ' ' + w).length > max) lineas.push(w); else lineas[lineas.length - 1] = l ? l + ' ' + w : w;
    }
    return lineas;
  };
  function numerar(nodo, num = '0') {
    const [nombre, op = {}, hijos = []] = nodo;
    return { nombre, num, s: op.s || '', plan: op.plan || '', hijos: hijos.map((h, i) => numerar(h, num === '0' ? String(i + 1) : `${num}.${i + 1}`)) };
  }
  function dibujar(raiz) {
    const W = 112, H = 50, SEP = 12, LINEA = 14, arbol = numerar(raiz), out = [];
    // El plan se escribe a la derecha de la línea que baja, en el hueco que hay hasta el borde de sus subtareas.
    const medir = n => {
      n.hijos.forEach(medir);
      // Las alternativas sin subtareas se apilan en vertical: así el árbol cabe a lo ancho.
      n.pila = n.hijos.length > 1 && !n.plan && n.hijos.every(h => h.s === 'o' && !h.hijos.length);
      if (n.pila) { n.ancho = W + 28; n.lineas = []; return; }
      const suma = n.hijos.reduce((a, h) => a + h.ancho, 0) + SEP * Math.max(0, n.hijos.length - 1);
      n.ancho = Math.max(W, suma, n.plan ? 250 : 0);
      n.lineas = n.plan ? partir(n.plan, Math.max(17, Math.floor((n.ancho / 2 - 8) / 6.1))) : [];
      n.suma = suma;
    };
    medir(arbol);
    // Todas las cajas de un nivel quedan a la misma altura: manda el plan más largo.
    const caida = [];
    (function niveles(n, d) { if (n.hijos.length && !n.pila) caida[d] = Math.max(caida[d] || 30, n.lineas.length * LINEA + 22); n.hijos.forEach(h => niveles(h, d + 1)); })(arbol, 0);
    let fondo = 0;
    const pintar = (n, x, y, d) => {
      const cx = x + n.ancho / 2, ls = partir(n.nombre, 16);
      fondo = Math.max(fondo, y + H);
      out.push(`<rect x="${cx - W / 2}" y="${y}" width="${W}" height="${H}" class="hta-caja"/>`,
        `<text x="${cx - W / 2 + 5}" y="${y + 12}" class="hta-num">${n.num}</text>`);
      if (n.s) out.push(`<text x="${cx + W / 2 - 6}" y="${y + (n.s === '*' ? 18 : 13)}" text-anchor="end" class="hta-simbolo${n.s === '*' ? ' es-iteracion' : ''}">${n.s === '*' ? '*' : '○'}</text>`);
      ls.forEach((l, i) => out.push(`<text x="${cx}" y="${y + 31 + (i - (ls.length - 1) / 2) * 13}" text-anchor="middle" class="hta-texto">${escSVG(l)}</text>`));
      if (!n.hijos.length) { out.push(`<path d="M${cx - W / 2} ${y + H + 4}h${W}" class="hta-linea"/>`); return; }
      if (n.pila) {
        const x0 = cx - W / 2 - 10, y1 = y + H + 16, alto = H + 14;
        out.push(`<path d="M${cx} ${y + H}v7H${x0}V${y1 + alto * (n.hijos.length - 1) + H / 2}${n.hijos.map((_, i) => `M${x0} ${y1 + alto * i + H / 2}h10`).join('')}" class="hta-linea"/>`);
        n.hijos.forEach((h, i) => pintar(h, cx - h.ancho / 2, y1 + alto * i, d + 1));
        return;
      }
      const y2 = y + H + caida[d]; let hx = cx - n.suma / 2;
      out.push(`<path d="M${cx} ${y + H}V${y2 - 8}M${hx} ${y2 - 8}h${n.suma}" class="hta-linea"/>`);
      n.lineas.forEach((l, i) => out.push(`<text x="${cx + 7}" y="${y + H + 15 + i * LINEA}" class="hta-plan">${escSVG(l)}</text>`));
      n.hijos.forEach(h => { pintar(h, hx, y2, d + 1); hx += h.ancho + SEP; });
    };
    pintar(arbol, 4, 4, 0);
    const w = arbol.ancho + 8, h = fondo + 10;
    const leer = n => `${n.num} ${n.nombre}${n.s === '*' ? ' (se repite)' : n.s ? ' (selección)' : ''}${n.plan ? `. ${n.plan}` : ''}. ` + n.hijos.map(leer).join('');
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escSVG(leer(arbol).trim())}">${out.join('')}</svg>`;
  }
  return { KEY, PARTES, data, save, problema, valorar, nuevoSimulacro, clave, notaTest, archivar, numerar, dibujar, get storageOK() { return storageOK; } };
})();
