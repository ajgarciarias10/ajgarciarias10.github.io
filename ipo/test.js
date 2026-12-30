'use strict';
const $ = id => document.getElementById(id);
const TEMA = document.documentElement.dataset.tema || '1';
const escapeHTML = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = values => {
  const a = [...values];
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const isGlobal = typeof BANCO_GLOBAL !== 'undefined';
const QUESTIONS = isGlobal ? BANCO_GLOBAL.map(q => ({ ...q, bloque: q.bloqueIndex }))
  : BANCO.map(q => ({ ...q, tema: TEMA }));
const BY_ID = new Map(QUESTIONS.map(q => [IPOStudy.identity(q), q]));
let activeScope = 'all';
IPOStudy.data.settings ||= {};
const TEMAS_BANCO = [...new Set(QUESTIONS.map(q => String(q.tema)))].sort((a, b) => a - b);
// 'all', un tema ('3') o varios ordenados ('2,5,7'): así la misma mezcla es siempre la misma sesión.
function normalizeTemas(value) {
  const wanted = String(value || '').split(',').map(t => t.trim());
  const chosen = TEMAS_BANCO.filter(t => wanted.includes(t));
  return !chosen.length || chosen.length === TEMAS_BANCO.length ? 'all' : chosen.join(',');
}
let onlyFailed = new URLSearchParams(location.search).get('fallos') === '1';
// El repaso de fallos enlaza sin tema y cuenta los de todos: ahí no se aplica la última selección.
let activeTema = isGlobal ? normalizeTemas(new URLSearchParams(location.search).get('tema')
  || (onlyFailed ? 'all' : IPOStudy.data.settings.temas)) : TEMA;
let correctionIds = null; // identities of the questions being corrected (null = normal test)
const correctionKey = isGlobal ? 'global' : TEMA;
let currentQuestion = null;
let currentOrder = [];
let currentAnswer = null;
let streak = 0;
let countCorrect = 0;
let countWrong = 0;
let failedIds = new Set();
let sessionHistory = [];
let session;
// Modo repetible (por defecto): los tests incluyen también las preguntas ya acertadas.
let repeatMode = IPOStudy.data.settings.repeat !== false;
const labelBlock = q => isGlobal ? q.bloqueNombre : BLOQUES[q.bloque];
function getMatchingPool() {
  if (correctionIds) return QUESTIONS.filter(q => correctionIds.has(IPOStudy.identity(q)));
  const temas = activeTema.split(',');
  return QUESTIONS.filter(q => (activeTema === 'all' || temas.includes(String(q.tema))) &&
    (activeScope === 'all' || q.bloque === Number(activeScope)));
}
function sessionKey() {
  const corr = correctionIds ? [...correctionIds].sort().join('|') : null;
  return JSON.stringify([isGlobal ? 'global' : TEMA, activeTema, activeScope, onlyFailed, corr, repeatMode ? 'repetible' : 'sin-acertadas']);
}
// Marca o desmarca un tema. Desde «Todo», empieza una mezcla nueva con ese tema.
function toggleTema(tema) {
  const now = activeTema === 'all' ? [] : activeTema.split(',');
  changeTemas(tema === 'all' ? 'all' : (now.includes(tema) ? now.filter(t => t !== tema) : [...now, tema]).join(','));
}
function changeTemas(value) {
  // Una mezcla solo se conserva a medias: guardar cada combinación llenaría el progreso.
  const inProgress = session.responses.length > 0 && !session.completed;
  if (activeTema.includes(',') && !inProgress) delete IPOStudy.data.sessions[sessionKey()];
  leaveCorrection();
  activeTema = normalizeTemas(value);
  IPOStudy.data.settings.temas = activeTema;
  if (location.search) history.replaceState(null, '', location.pathname);
  openSession();
  IPOStudy.save();
}
function pendingFailures() {
  if (!session) return [];
  return session.ids.filter(id => IPOStudy.data.answers[id]?.correct === false);
}
function startCorrection() {
  const failed = pendingFailures();
  if (!failed.length) return;
  correctionIds = new Set(failed);
  IPOStudy.data.activeCorrections ||= {};
  const previousOnlyFailed = IPOStudy.data.activeCorrections[correctionKey]?.previousOnlyFailed ?? onlyFailed;
  IPOStudy.data.activeCorrections[correctionKey] = {
    ids: failed, tema: activeTema, scope: activeScope, previousOnlyFailed
  };
  IPOStudy.save();
  onlyFailed = true;
  if ($('filter-failed')) $('filter-failed').checked = true;
  openSession(true);
}
function leaveCorrection() {
  const saved = IPOStudy.data.activeCorrections?.[correctionKey];
  correctionIds = null;
  if (!saved) return;
  onlyFailed = Boolean(saved.previousOnlyFailed);
  if ($('filter-failed')) $('filter-failed').checked = onlyFailed;
  delete IPOStudy.data.activeCorrections[correctionKey];
  IPOStudy.save();
}
function restoreCorrection() {
  const saved = IPOStudy.data.activeCorrections?.[correctionKey];
  if (!saved || !Array.isArray(saved.ids) || !saved.ids.length) return;
  correctionIds = new Set(saved.ids);
  activeTema = saved.tema;
  activeScope = saved.scope;
  onlyFailed = true;
  if ($('filter-failed')) $('filter-failed').checked = true;
  if ($('scope-selector')) $('scope-selector').value = activeScope;
}
function replayTest() {
  const again = IPOStudy.replay(sessionKey(), getMatchingPool());
  if (!again) return openSession(true);
  session = again;
  syncSession();
}
function openSession(fresh = false) {
  session = IPOStudy.session(sessionKey(), getMatchingPool(), onlyFailed, fresh, repeatMode);
  syncSession();
}
function syncSession() {
  sessionHistory = session.responses.map((answer, i) => {
    const question = BY_ID.get(session.ids[i]);
    const option = question?.opciones?.[answer];
    return question && option && { question, order: session.orders?.[i] || [], answer, isCorrect: option.correcta };
  }).filter(Boolean).reverse();
  countCorrect = sessionHistory.filter(e => e.isCorrect).length;
  countWrong = sessionHistory.length - countCorrect;
  streak = 0;
  for (const entry of sessionHistory) { if (!entry.isCorrect) break; streak++; }
  failedIds = new Set(IPOStudy.eligible(getMatchingPool(), true).map(q => q.id ?? q.globalId));
  currentQuestion = BY_ID.get(session.ids[session.index]);
  currentOrder = Array.isArray(session.orders?.[session.index]) ? session.orders[session.index] : [];
  currentAnswer = session.responses[session.index] ?? null;
  if (currentQuestion && currentAnswer !== null && !currentQuestion.opciones[currentAnswer]) {
    session.responses.splice(session.index);
    session.completed = false;
    currentAnswer = null;
    IPOStudy.save();
  }
  renderHistory();
  updateStatsDisplay();
  renderProgress();
  if (currentQuestion) renderCurrent();
  else {
    $('gen-prompt').textContent = 'No quedan preguntas disponibles en este filtro.';
    $('gen-options').innerHTML = ''; renderedKey = null;
    $('gen-options').parentElement.classList.toggle('is-answered', false);
    $('gen-banner').hidden = true;
  }
  $('btn-next').disabled = !currentQuestion || currentAnswer === null;
  $('btn-next').textContent = session.completed && currentQuestion ? 'Ver resultado' : 'Siguiente';
}
function nextRandomQuestion() {
  if (!session || currentAnswer === null || session.completed) return;
  session.index++;
  IPOStudy.save();
  syncSession();
}
function exportCurrentTestJSON() {
  const testData = {
    fecha: new Date().toISOString(),
    tema: activeTema,
    apartado: activeScope,
    total: session ? session.ids.length : 0,
    contestadas: session ? session.responses.length : 0,
    aciertos: countCorrect,
    fallos: countWrong,
    nota: session ? Number(((countCorrect / (session.ids.length || 1)) * 10).toFixed(1)) : 0,
    completado: Boolean(session?.completed),
    preguntas: session ? session.ids.map((id, i) => {
      const q = BY_ID.get(id);
      const resp = session.responses[i];
      return {
        enunciado: q ? q.enunciado : id,
        tema: q ? q.tema : '',
        apartado: q ? labelBlock(q) : '',
        respuestaElegida: resp !== undefined && q?.opciones[resp] ? q.opciones[resp].texto : null,
        esCorrecta: resp !== undefined && q?.opciones[resp] ? Boolean(q.opciones[resp].correcta) : false,
        explicacion: resp !== undefined && q?.opciones[resp] ? q.opciones[resp].explicacion : ''
      };
    }) : []
  };
  const blob = new Blob([JSON.stringify(testData, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `test-ipo-${activeTema}-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function renderSaveStatus() {
  const account = window.IPOAccount;
  const cloud = !account?.user ? '' : account.conflict || account.stale || account.dirty ? account.status : 'Sincronizado con Firebase.';
  if ($('test-save')) $('test-save').textContent = account?.stale ? account.status
    : !IPOStudy.storageOK ? 'No se ha podido guardar: el almacenamiento del navegador no está disponible.'
    : `${account?.localOK === false ? '' : 'Sesión guardada en este navegador. '}${cloud || 'Puedes salir y continuar aquí.'}`;
  if ($('banner-save')) $('banner-save').textContent = !IPOStudy.storageOK || account?.stale ? 'El test no se ha podido guardar.'
    : `✓ Test guardado en tu historial. ${account?.user ? cloud : 'Conecta Google para sincronizarlo entre tus dispositivos.'}`;
}
function renderProgress() {
  const answered = session ? session.responses.length : 0;
  if ($('test-progress')) $('test-progress').textContent = !session.ids.length ? 'Sin preguntas'
    : session.completed ? `Test terminado · ${session.ids.length} preguntas` : `Pregunta ${session.index + 1} de ${session.ids.length}`;
  if ($('test-bar')) { $('test-bar').max = session.ids.length || 1; $('test-bar').value = answered; }
  if ($('test-status')) $('test-status').textContent = session.completed
    ? 'Test terminado (con o sin fallos). Puedes corregir los fallos las veces que quieras o iniciar otro test.'
    : repeatMode
      ? `Test de ${session.ids.length} pregunta${session.ids.length === 1 ? '' : 's'} (máximo 40), incluidas las que ya acertaste: puedes repetirlo las veces que quieras. El repaso se registra al terminar.`
      : session.ids.length < 40 ? `Hay ${session.ids.length} preguntas disponibles de las 40 previstas, sin repetir aciertos.` : 'Responde las 40 preguntas. El repaso se registra al terminar.';
  if ($('btn-reset')) {
    $('btn-reset').textContent = 'Nuevo test';
    $('btn-reset').disabled = session.ids.length > 0 && !session.completed;
  }
  if ($('btn-download-test')) {
    $('btn-download-test').hidden = answered === 0;
  }
  if ($('test-completed-banner')) {
    $('test-completed-banner').hidden = !session.completed;
    if (session.completed) {
      const pending = pendingFailures().length;
      const title = correctionIds ? 'Ronda de corrección terminada' : '¡Test completado!';
      const fixMsg = pending
        ? `<p style="margin:6px 0;">Te quedan <strong>${pending}</strong> pregunta${pending === 1 ? '' : 's'} por corregir. Puedes repasarlas cuantas veces quieras.</p>`
        : `<p style="margin:6px 0;">🏆 No te quedan fallos pendientes en este test.</p>`;
      $('test-completed-banner').innerHTML = `<h3 style="margin-top:0;">🎉 ${title}</h3>` +
        `<p style="margin:6px 0;"><strong>Calificación:</strong> ${(countCorrect / (session.ids.length || 1) * 10).toFixed(1)} / 10 · ${countCorrect} de ${session.ids.length} aciertos (${Math.round((countCorrect / (session.ids.length || 1)) * 100)}%)</p>` +
        fixMsg +
        `<p id="banner-save" class="muted" style="margin:4px 0 12px; font-size:0.9rem;"></p>` +
        `<div class="actions" style="margin-top:10px;">` +
        `<button type="button" id="btn-banner-replay">Repetir este test</button>` +
        `<button type="button" class="secondary" id="btn-banner-new">Nuevo test</button>` +
        (pending ? `<button type="button" id="btn-banner-fix">Corregir ${pending} fallo${pending === 1 ? '' : 's'}</button>` : '') +
        `<a class="button secondary" href="memorizar.html${/^\d+$/.test(activeTema) ? `?tema=${activeTema}` : ''}">Memorizar conceptos</a>` +
        `<button type="button" class="secondary" id="btn-banner-download">Descargar informe del test (JSON)</button>` +
        (window.IPOAccount?.user ? `<button type="button" class="secondary" id="btn-banner-sync">Sincronizar progreso</button>` : `<a href="cuenta.html" class="button secondary">Conectar con Google</a>`) +
        `</div>`;
      if ($('btn-banner-fix')) $('btn-banner-fix').onclick = () => { startCorrection(); showQuestion(); };
      if ($('btn-banner-replay')) $('btn-banner-replay').onclick = () => { replayTest(); showQuestion(); };
      if ($('btn-banner-new')) $('btn-banner-new').onclick = () => { leaveCorrection(); openSession(true); showQuestion(); };
      if ($('btn-banner-download')) $('btn-banner-download').onclick = exportCurrentTestJSON;
      if ($('btn-banner-sync')) $('btn-banner-sync').onclick = () => { window.IPOAccount?.flush?.(); };
    }
  }
  renderSaveStatus();
  document.querySelectorAll('.pill-tab').forEach(t => {
    const on = t.dataset.tema === activeTema || activeTema.split(',').includes(t.dataset.tema);
    t.classList.toggle('active', on);
    t.setAttribute('aria-pressed', on);
  });
  if ($('temas-elegidos')) {
    const temas = activeTema.split(','), total = getMatchingPool().filter(q => q.pagina !== null).length;
    $('temas-elegidos').textContent = activeTema === 'all' ? 'Ahora: todos los temas.'
      : temas.length === 1 ? `Ahora: solo el tema ${temas[0]}. Toca otro para mezclarlo.`
      : `Ahora: temas ${temas.slice(0, -1).join(', ')} y ${temas.at(-1)}${correctionIds ? ', corrigiendo fallos' : ` · ${total} preguntas`}.`;
  }
}

let renderedKey = null, renderedAnswer = null;
function renderCurrent() {
  if (!currentQuestion) return;
  const q = currentQuestion;
  if ($('gen-topic-badge')) $('gen-topic-badge').textContent = q.temaTitulo || `Tema ${q.tema}`;
  const isAnswered = currentAnswer !== null;

  if ($('gen-block-badge')) $('gen-block-badge').textContent = labelBlock(q) || 'General';
  if ($('gen-ref-badge')) {
    $('gen-ref-badge').textContent = q.pagina ? `pág. ${q.pagina}` : (q.pagina === null ? 'Guía de estudio' : 'Caso real');
  }

  if ($('gen-prompt')) $('gen-prompt').textContent = q.enunciado;

  const banner = $('gen-banner');
  if (banner) {
    banner.hidden = !isAnswered;
    if (isAnswered) {
      const isCorrect = q.opciones[currentAnswer].correcta;
      banner.className = `instant-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`;
      banner.textContent = isCorrect ? '✓ ¡Correcto!'
        : `✗ Era la ${'ABCD'[currentOrder.findIndex(oi => q.opciones[oi].correcta)]}`;
    }
  }

  // Las opciones se crean una vez por pregunta. Al contestar solo se marcan:
  // recrearlas hacía parpadear la tarjeta y perdía el foco.
  const optionsContainer = $('gen-options');
  const key = JSON.stringify([IPOStudy.identity(q), currentOrder]);
  if (renderedKey !== key || renderedAnswer !== null) {
    renderedKey = key;
    optionsContainer.innerHTML = currentOrder.map((oi, idx) => `<label class="option">
        <input type="radio" name="gen-opt" value="${oi}">
        <div style="flex:1; min-width:0;">
          <span><strong>${'ABCD'[idx]}.</strong> ${escapeHTML(q.opciones[oi].texto)}</span>
        </div>
      </label>`).join('');
  }
  renderedAnswer = currentAnswer;
  if (isAnswered) [...optionsContainer.children].forEach((label, idx) => {
    const oi = currentOrder[idx], o = q.opciones[oi], chosen = oi === currentAnswer;
    const input = label.querySelector('input');
    input.checked = chosen; input.disabled = true;
    label.classList.add('is-disabled');
    if (chosen) label.classList.add(o.correcta ? 'correct-choice' : 'wrong-choice');
    else if (o.correcta) label.classList.add('revealed-correct');
    const badge = chosen ? `${o.correcta ? '✓' : '✗'} Tu respuesta` : o.correcta ? '✓ Respuesta correcta' : '';
    if (badge) label.querySelector('span').insertAdjacentHTML('beforeend', ` <span class="badge ${o.correcta ? 'ok' : 'wrong'}">${badge}</span>`);
    label.querySelector('div').insertAdjacentHTML('beforeend', `<div class="option-feedback">${escapeHTML(o.explicacion)}</div>`);
  });
  $('gen-options').parentElement.classList.toggle('is-answered', isAnswered);

  updateStatsDisplay();
}

function handleAnswer(choiceIdx) {
  if (currentAnswer !== null || !currentQuestion) return;
  IPOStudy.answer(session, currentQuestion, choiceIdx);
  syncSession();
  if (session.completed) {
    const competencies = leerCompetencias();
    const themes = [...new Set(sessionHistory.map(e => e.question.tema))];
    themes.filter(t => Number(t)).forEach(t => {
      const comp = competencies[t] ||= {};
      const blocks = [...new Set(QUESTIONS.filter(q => q.tema === t).map(q => q.bloque))];
      blocks.forEach(b => {
        const entries = sessionHistory.filter(e => e.question.tema === t && e.question.bloque === b);
        if (entries.length >= 2 && entries.every(e => e.isCorrect)) comp[b] = fechaISO(new Date());
      });
      if (blocks.every(b => comp[b])) marcarTemaSuperadoEnCalendario(t);
    });
    guardarCompetencias(competencies);
  }
}
// Contesta sin que se mueva la opción pulsada, aunque crezca lo que tiene encima.
function chooseAnswer(choiceIdx) {
  if (currentAnswer !== null || !currentQuestion) return;
  const option = $('gen-options').children[currentOrder.indexOf(choiceIdx)];
  const top = option.getBoundingClientRect().top;
  handleAnswer(choiceIdx);
  window.scrollBy({ top: option.getBoundingClientRect().top - top, behavior: 'instant' });
  $('btn-next').focus({ preventScroll: true });
}
const NAV_HEIGHT = 76;
function showQuestion() {
  const prompt = $('gen-prompt'), top = prompt.getBoundingClientRect().top;
  // Mover la página solo si el enunciado ha quedado fuera de la vista.
  if (top < NAV_HEIGHT || top > window.innerHeight * 0.5) window.scrollBy({ top: top - NAV_HEIGHT - 56, behavior: 'instant' });
  prompt.focus({ preventScroll: true });
}
function goNext() {
  if (currentAnswer === null) return;
  if (session.completed) {
    $('test-completed-banner').scrollIntoView({ block: 'center' });
    $('test-completed-banner').focus({ preventScroll: true });
    return;
  }
  nextRandomQuestion(); showQuestion();
}

function triggerStreakBump() {
  const el = $('streak-val');
  if (el && el.parentElement) {
    el.parentElement.classList.remove('bump');
    void el.parentElement.offsetWidth;
    el.parentElement.classList.add('bump');
  }
}

function updateStatsDisplay() {
  if ($('streak-val')) $('streak-val').textContent = streak;
  if ($('correct-val')) $('correct-val').textContent = countCorrect;
  if ($('wrong-val')) $('wrong-val').textContent = countWrong;
  if ($('failed-count')) $('failed-count').textContent = failedIds.size;
  if ($('failed-box')) $('failed-box').hidden = failedIds.size === 0;
}

function renderHistory() {
  const countEl = $('history-count');
  if (countEl) countEl.textContent = sessionHistory.length;
  const listEl = $('history-list');
  if (!listEl) return;

  if (!sessionHistory.length) {
    listEl.innerHTML = '<p class="muted">Aún no has respondido ninguna pregunta en esta sesión.</p>';
    return;
  }

  listEl.innerHTML = sessionHistory.map(entry => {
    const q = entry.question;
    const isCor = entry.isCorrect;
    const chosen = q.opciones[entry.answer];
    return `<div class="history-item">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="badge ${isCor ? 'ok' : 'wrong'}">${isCor ? '✓ Acierto' : '✗ Fallo'}</span>
        <small class="muted">${escapeHTML(labelBlock(q))} · ${q.pagina ? `pág. ${q.pagina}` : 'Caso real'}</small>
      </div>
      <h4>${escapeHTML(q.enunciado)}</h4>
      <p style="font-size:0.9rem; margin:4px 0;"><strong>Tu elección:</strong> ${escapeHTML(chosen.texto)}</p>
      <p style="font-size:0.85rem; color:var(--muted); margin:0;">${escapeHTML(chosen.explicacion)}</p>
    </div>`;
  }).join('');
}

// All navigation preserves the current test; unanswered questions cannot be skipped.
$('gen-options').onchange = e => {
  if (e.target.name === 'gen-opt') chooseAnswer(Number(e.target.value));
};
// Con las flechas se recorren las opciones sin contestar; Espacio elige.
$('gen-options').onkeydown = e => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step || e.target.name !== 'gen-opt') return;
  e.preventDefault();
  const inputs = [...$('gen-options').querySelectorAll('input')];
  inputs[(inputs.indexOf(e.target) + step + inputs.length) % inputs.length].focus();
};
$('btn-next').onclick = goNext;
$('btn-skip').hidden = true;
$('btn-reset').onclick = () => { leaveCorrection(); openSession(true); showQuestion(); };
if ($('filter-failed')) $('filter-failed').checked = onlyFailed;
if ($('filter-failed')) $('filter-failed').onchange = e => {
  leaveCorrection();
  onlyFailed = e.target.checked;
  openSession();
};
if ($('scope-selector')) {
  $('scope-selector').innerHTML = '<option value="all">Todos los apartados</option>' +
    BLOQUES.map((name, i) => `<option value="${i}">${escapeHTML(name)}</option>`).join('');
  const scope = new URLSearchParams(location.search).get('apartado');
  if (scope !== null && BLOQUES[Number(scope)]) activeScope = scope;
  $('scope-selector').value = activeScope;
  $('scope-selector').onchange = e => { leaveCorrection(); activeScope = e.target.value; openSession(); };
}
document.querySelectorAll('.pill-tab').forEach(tab => {
  const theme = tab.dataset.tema;
  const available = theme === 'all' || QUESTIONS.some(q => String(q.tema) === theme);
  tab.hidden = !available;
  if (available && theme === 'all') {
    const count = QUESTIONS.filter(q => q.pagina !== null).length;
    tab.textContent = `Todo (${count})`;
  } else if (available && /^\d+$/.test(theme)) {
    const count = QUESTIONS.filter(q => q.pagina !== null && String(q.tema) === theme).length;
    tab.textContent = `Tema ${theme} (${count})`;
  }
  if (available) tab.onclick = () => toggleTema(theme);
});
window.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const active = document.activeElement, onOption = active.name === 'gen-opt';
  if (!onOption && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A', 'SUMMARY'].includes(active.tagName)) return;
  const i = ['1', '2', '3', '4'].indexOf(e.key);
  if (i !== -1 && currentAnswer === null && currentOrder[i] !== undefined) {
    e.preventDefault(); chooseAnswer(currentOrder[i]);
  } else if ((e.key === ' ' || e.key === 'Enter') && currentAnswer !== null) {
    e.preventDefault(); goNext();
  }
});
const progress = document.createElement('section');
progress.className = 'card';
progress.innerHTML = '<p id="test-status"></p>' +
  '<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin:8px 0;">' +
  '<button type="button" id="btn-save-test" class="button secondary" style="font-size:0.85rem; padding:5px 12px;">💾 Guardar en el historial</button>' +
  '<button type="button" id="btn-download-test" class="button secondary" style="font-size:0.85rem; padding:5px 12px;" hidden>📥 Descargar test realizado</button>' +
  '</div>' +
  '<label class="inline" style="font-size:0.88rem; cursor:pointer; display:flex; gap:8px; align-items:center; margin:6px 0;"><input type="checkbox" id="opt-repeat"> Incluir preguntas ya acertadas (repetir el test las veces que quiera)</label>' +
  '<small id="test-save" class="muted"></small>';
// Lo que se usa en cada pregunta va arriba; los ajustes del test, debajo.
const card = document.querySelector('.question-card');
card.after(progress);
const position = document.createElement('div');
position.className = 'test-position';
position.innerHTML = '<span id="test-progress"></span><progress id="test-bar" value="0" max="1" aria-labelledby="test-progress"></progress>';
const result = document.createElement('section');
result.id = 'test-completed-banner'; result.className = 'card'; result.hidden = true; result.tabIndex = -1;
card.before(result, position);
$('gen-prompt').tabIndex = -1;
$('gen-banner').setAttribute('role', 'status');
$('btn-next').before($('gen-banner')); // junto al botón: no empuja las opciones
if ($('btn-save-test')) {
  $('btn-save-test').onclick = () => {
    if (session) {
      IPOStudy.saveCurrentTest(session);
      window.IPOAccount?.flush?.();
      renderSaveStatus();
    }
  };
}
if ($('btn-download-test')) $('btn-download-test').onclick = exportCurrentTestJSON;
if ($('opt-repeat')) {
  $('opt-repeat').checked = repeatMode;
  $('opt-repeat').onchange = e => {
    leaveCorrection();
    repeatMode = e.target.checked;
    IPOStudy.data.settings.repeat = repeatMode;
    IPOStudy.save();
    openSession();
  };
}
document.querySelectorAll('.kbd-hint').forEach(el => { el.textContent = 'Teclas: 1–4 responder · Espacio siguiente'; });
window.addEventListener('ipo-account', renderSaveStatus);
restoreCorrection();
openSession();
