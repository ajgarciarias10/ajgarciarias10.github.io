'use strict';
/* Shared progress: stable question identities across topic and global banks. */
window.IPOStudy = (() => {
  const KEY = 'ipo_tests_v1';
  let storageOK = true;
  let data;
  try {
    data = JSON.parse((window.IPOStorage || localStorage).getItem(KEY) || 'null');
  } catch (_) { storageOK = false; }
  if (!data || data.version !== 1 || !data.answers || !data.sessions || !data.weeks) {
    data = { version: 1, answers: {}, sessions: {}, weeks: {} };
  }
  data.history ||= [];
  // Se consulta miles de veces por página: calcularla una sola vez por pregunta.
  const identities = new WeakMap();
  const identity = q => {
    let id = identities.get(q);
    if (id === undefined) identities.set(q, id = JSON.stringify([String(q.tema), q.enunciado]));
    return id;
  };
  const week = (d = new Date()) => {
    const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
    return fechaISO(monday);
  };
  // Firestore admite 1 MiB por documento y ahí va todo el progreso. Al acercarse,
  // se retira el detalle por pregunta de los tests más antiguos (se conservan
  // fecha, nota y aciertos) y las rondas de corrección ya terminadas.
  const MAX_BYTES = 700000;
  const bytes = text => new TextEncoder().encode(text).length;
  function serialize() {
    let text = JSON.stringify(data);
    if (text.length * 3 <= MAX_BYTES || bytes(text) <= MAX_BYTES) return text;
    const active = Object.values(data.activeCorrections || {}).map(c => [...c.ids].sort().join('|'));
    for (const [key, s] of Object.entries(data.sessions)) {
      let correction = null;
      try { correction = JSON.parse(key)[4]; } catch (_) {}
      if (correction && s.completed && !active.includes(correction)) delete data.sessions[key];
    }
    text = JSON.stringify(data);
    let excess = bytes(text) - MAX_BYTES * 0.8;
    for (let i = data.history.length - 1; i >= 0 && excess > 0; i--) {
      const h = data.history[i];
      if (!h.ids) continue;
      excess -= bytes(JSON.stringify([h.ids, h.responses]));
      delete h.ids; delete h.responses;
    }
    return JSON.stringify(data);
  }
  const save = () => {
    try { (window.IPOStorage || localStorage).setItem(KEY, serialize()); storageOK = true; }
    catch (_) { storageOK = false; }
  };
  /* repeat = true: el test puede incluir preguntas ya acertadas, así que se puede repetir las veces que se quiera. */
  const eligible = (pool, failed = false, repeat = false) => pool.filter(q => {
    // Sin página del temario no entran en el examen: no salen ni al corregir fallos antiguos.
    if (q.pagina === null) return false;
    const result = data.answers[identity(q)];
    if (failed) return result?.correct === false;
    return repeat || !result || !result.correct;
  });
  const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  function session(key, pool, failed = false, fresh = false, repeat = false) {
    if (!fresh && data.sessions[key] && Array.isArray(data.sessions[key].ids) && Array.isArray(data.sessions[key].responses)) {
      const existing = data.sessions[key];
      if (!Array.isArray(existing.orders)) existing.orders = [];
      existing.responses = existing.responses.slice(0, existing.ids.length);
      existing.orders = existing.orders.slice(0, existing.ids.length);
      if (!Number.isInteger(existing.index)) existing.index = existing.responses.length;
      existing.completed = Boolean(existing.completed);
      const known = new Map(pool.map(q => [identity(q), q]));
      for (let i = existing.ids.length - 1; i >= 0; i--) {
        if (!known.has(existing.ids[i])) {
          existing.ids.splice(i, 1); existing.orders.splice(i, 1);
          if (i < existing.responses.length) existing.responses.splice(i, 1);
        }
      }
      existing.ids.forEach((id, i) => {
        const question = known.get(id);
        const order = existing.orders[i];
        if (!Array.isArray(order) || order.length !== question.opciones.length || new Set(order).size !== question.opciones.length || order.some(n => !Number.isInteger(n) || n < 0 || n >= question.opciones.length)) {
          existing.orders[i] = shuffle(question.opciones.map((_, n) => n));
        }
      });
      // Another topic/global test may have mastered a queued question since it was saved.
      if (!existing.completed && !existing.repeat) {
        for (let i = existing.ids.length - 1; i >= existing.responses.length; i--) {
          if (data.answers[existing.ids[i]]?.correct) {
            existing.ids.splice(i, 1);
            existing.orders.splice(i, 1);
          }
        }
        if (existing.responses.length === existing.ids.length) existing.completed = true;
        existing.index = Math.max(0, Math.min(existing.index, Math.max(0, existing.ids.length - 1)));
        save();
      }
      return existing;
    }
    const questions = shuffle(eligible(pool, failed, repeat)).slice(0, 40);
    const s = { repeat: Boolean(repeat && !failed), week: week(), ids: questions.map(identity), index: 0,
      orders: questions.map(q => shuffle(q.opciones.map((_, i) => i))), responses: [], completed: false };
    data.sessions[key] = s;
    save();
    return s;
  }
  /* Vuelve a plantear exactamente las mismas preguntas, en otro orden y con las opciones barajadas. */
  function replay(key, pool) {
    const old = data.sessions[key];
    if (!old || !Array.isArray(old.ids) || !old.ids.length) return null;
    const byId = new Map(pool.map(q => [identity(q), q]));
    const questions = shuffle(old.ids.map(id => byId.get(id)).filter(Boolean));
    if (!questions.length) return null;
    const s = { repeat: true, week: week(), ids: questions.map(identity), index: 0,
      orders: questions.map(q => shuffle(q.opciones.map((_, i) => i))), responses: [], completed: false };
    data.sessions[key] = s;
    save();
    return s;
  }
  function answer(s, q, option) {
    if (s.completed || s.responses[s.index] !== undefined || !q.opciones[option]) return;
    s.responses[s.index] = option;
    const correct = Boolean(q.opciones[option].correcta);
    data.answers[identity(q)] = { correct, at: Date.now(), tema: String(q.tema) };
    const weekly = data.weeks[week()] ||= {};
    const record = weekly[q.tema] ||= { answered: 0, correct: 0, tests: 0 };
    record.answered++;
    if (correct) record.correct++;
    if (s.responses.length === s.ids.length && s.responses.every(x => Number.isInteger(x))) {
      s.completed = true;
      [...new Set(s.ids.map(id => JSON.parse(id)[0]))].forEach(t => {
        if (weekly[t]) weekly[t].tests++;
      });
      data.history ||= [];
      if (!s.savedToHistory) {
        s.savedToHistory = true;
        const correctCount = s.ids.filter(id => data.answers[id]?.correct).length;
        s.historyId = 'test_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        data.history.unshift({
          id: s.historyId,
          fecha: fechaISO(new Date()),
          timestamp: Date.now(),
          week: week(),
          total: s.ids.length,
          aciertos: correctCount,
          fallos: s.ids.length - correctCount,
          nota: Number(((correctCount / (s.ids.length || 1)) * 10).toFixed(1)),
          completado: true,
          ids: [...s.ids],
          responses: [...s.responses]
        });
      }
      // Finish due reminders only for themes actually covered by this test.
      try {
        const reminders = JSON.parse((window.IPOStorage || localStorage).getItem('ipo_recordatorios_v1') || 'null');
        if (reminders && Array.isArray(reminders.repasos)) {
          const themes = new Set(s.ids.map(id => JSON.parse(id)[0]));
          reminders.repasos.forEach(r => {
            if (themes.has(String(r.tema)) && r.fecha <= fechaISO(new Date())) r.hecho = true;
          });
          (window.IPOStorage || localStorage).setItem('ipo_recordatorios_v1', JSON.stringify(reminders));
        }
      } catch (_) { /* Keep quiz usable without reminder storage. */ }
    }
    save();
    window.dispatchEvent(new Event('ipo-progress'));
  }
  function saveCurrentTest(s) {
    if (!s) return null;
    data.history ||= [];
    // Un test terminado ya se anotó al acabar: guardarlo otra vez lo contaría doble.
    if (s.completed && s.savedToHistory) { save(); return data.history.find(h => h.id === s.historyId) || null; }
    const correctCount = s.responses.filter((r, i) => {
      const id = s.ids[i];
      return data.answers[id]?.correct;
    }).length;
    const item = {
      id: s.manualId ||= 'test_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      fecha: fechaISO(new Date()),
      timestamp: Date.now(),
      week: week(),
      total: s.ids.length,
      contestadas: s.responses.length,
      aciertos: correctCount,
      fallos: s.responses.length - correctCount,
      nota: Number(((correctCount / (s.responses.length || 1)) * 10).toFixed(1)),
      completado: Boolean(s.completed),
      ids: [...s.ids],
      responses: [...s.responses]
    };
    data.history = data.history.filter(h => h.id !== item.id);
    data.history.unshift(item);
    if (s.completed) { s.savedToHistory = true; s.historyId = item.id; }
    save();
    window.dispatchEvent(new Event('ipo-progress'));
    return item;
  }
  return { data, identity, week, eligible, session, replay, answer, save, saveCurrentTest, get storageOK() { return storageOK; } };
})();
