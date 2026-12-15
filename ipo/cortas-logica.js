'use strict';
/* Lógica de las preguntas cortas, sin DOM: comparación de la respuesta con las ideas clave y
   gestión de las rondas (se pueden repetir las veces que se quiera). */
window.IPOCortas = (() => {
  const KEY = 'ipo_cortas_v1';
  const store = () => window.IPOStorage || localStorage;
  const normalizar = texto => ' ' + String(texto ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9:,./ ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  /* Cada idea clave es una lista de raíces alternativas; cuenta si la respuesta contiene alguna. */
  function evaluar(respuesta, claves) {
    const texto = normalizar(respuesta);
    const vacia = texto.trim().length === 0;
    const ideas = claves.map(raices => ({
      raices, ok: !vacia && raices.some(r => texto.includes(normalizar(r).trim() === '' ? '\u0000' : normalizar(r).trim()))
    }));
    const hechas = ideas.filter(i => i.ok).length;
    const ratio = claves.length ? hechas / claves.length : 0;
    const sugerida = vacia ? null : ratio >= 0.7 ? 1 : ratio >= 0.4 ? 0.5 : 0;
    return { ideas, hechas, total: claves.length, ratio, sugerida, vacia };
  }
  let data;
  try { data = JSON.parse(store().getItem(KEY) || 'null'); } catch (_) { data = null; }
  if (!data || data.version !== 1 || !data.answers) data = { version: 1, answers: {}, session: null, history: [] };
  data.history ||= [];
  let storageOK = true;
  const save = () => {
    try { store().setItem(KEY, JSON.stringify(data)); storageOK = true; } catch (_) { storageOK = false; }
    window.dispatchEvent?.(new Event('ipo-progress'));
  };
  const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  /* Nueva ronda: cualquier pregunta del filtro puede volver a salir, hayas acertado o no. */
  function nuevaRonda(pool, { cantidad = 10, soloFallos = false, tema = 'all' } = {}) {
    let candidatas = pool;
    if (soloFallos) candidatas = pool.filter(q => (data.answers[q.id]?.nota ?? 1) < 1 && data.answers[q.id]);
    const elegidas = shuffle(candidatas).slice(0, cantidad > 0 ? cantidad : candidatas.length);
    data.session = { ids: elegidas.map(q => q.id), index: 0, respuestas: [], notas: [], filtro: { cantidad, soloFallos, tema }, terminada: elegidas.length === 0 };
    save();
    return data.session;
  }
  /* Repite exactamente las mismas preguntas, en otro orden y sin respuestas. */
  function repetirRonda(pool) {
    const s = data.session;
    if (!s || !s.ids.length) return null;
    const porId = new Map(pool.map(q => [q.id, q]));
    const elegidas = shuffle(s.ids.map(id => porId.get(id)).filter(Boolean));
    data.session = { ids: elegidas.map(q => q.id), index: 0, respuestas: [], notas: [], filtro: s.filtro, terminada: elegidas.length === 0 };
    save();
    return data.session;
  }
  function puntuar(q, texto, nota) {
    const s = data.session;
    if (!s || s.terminada || s.notas[s.index] !== undefined) return;
    s.respuestas[s.index] = String(texto ?? '');
    s.notas[s.index] = nota;
    const previo = data.answers[q.id] || { intentos: 0, aciertos: 0 };
    data.answers[q.id] = { nota, at: Date.now(), tema: q.tema, intentos: previo.intentos + 1, aciertos: previo.aciertos + (nota === 1 ? 1 : 0) };
    if (s.notas.length === s.ids.length && s.notas.every(n => n !== undefined)) {
      s.terminada = true;
      const total = s.notas.reduce((a, n) => a + n, 0);
      data.history.unshift({ at: Date.now(), total: s.ids.length, puntos: total,
        nota: Number((total / s.ids.length * 10).toFixed(1)), temas: [...new Set(s.ids.map(id => id.split('-')[0].slice(1)))] });
      data.history = data.history.slice(0, 100);
    }
    save();
  }
  return { KEY, data, normalizar, evaluar, nuevaRonda, repetirRonda, puntuar, save, shuffle,
    get storageOK() { return storageOK; } };
})();
