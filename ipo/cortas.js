'use strict';
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = window.IPOCortas;
const PREGUNTAS = BANCO_CORTAS;
const porId = new Map(PREGUNTAS.map(q => [q.id, q]));
const NOMBRE_NOTA = { 1: '✓ La sabía', 0.5: '½ A medias', 0: '✗ No la sabía' };
let tema = new URLSearchParams(location.search).get('tema') || C.data.session?.filtro?.tema || 'all';
const enTema = q => tema === 'all' || (tema === 'examen' ? Boolean(q.examen) : q.tema === tema);
if (!PREGUNTAS.some(enTema)) tema = 'all';
let comprobada = false;
let evaluacion = null;

const pool = () => PREGUNTAS.filter(enTema);
const opciones = () => ({ cantidad: Number($('cortas-cantidad').value), soloFallos: $('cortas-fallos').checked, tema });
const fallosPendientes = () => pool().filter(q => { const a = C.data.answers[q.id]; return a && a.nota < 1; });

function nuevaRonda() {
  const s = C.nuevaRonda(pool(), opciones());
  $('cortas-estado').textContent = !s.ids.length && $('cortas-fallos').checked
    ? 'No tienes preguntas falladas en este tema. Desmarca «Solo las que fallé» para practicar con todas.' : '';
  comprobada = false;
  render();
}
function sesion() {
  const s = C.data.session;
  if (!s || !Array.isArray(s.ids)) return null;
  // Las preguntas retiradas del banco salen de la ronda sin perder el resto.
  if (s.ids.some(id => !porId.has(id))) {
    const quedan = s.ids.map((id, i) => [id, s.notas[i], i]).filter(([id]) => porId.has(id));
    s.index = quedan.filter(([, , i]) => i < s.index).length;
    s.ids = quedan.map(([id]) => id); s.notas = quedan.map(([, nota]) => nota);
    if (!s.ids.length) return null;
  }
  while (s.index < s.ids.length && s.notas[s.index] !== undefined) s.index++;
  if (s.ids.length && s.index >= s.ids.length) s.terminada = true;
  return s;
}
function contadores(s) {
  const notas = s.notas.filter(n => n !== undefined);
  $('cortas-ok').textContent = notas.filter(n => n === 1).length;
  $('cortas-med').textContent = notas.filter(n => n === 0.5).length;
  $('cortas-ko').textContent = notas.filter(n => n === 0).length;
}
function render() {
  document.querySelectorAll('.pill-tab').forEach(t => t.classList.toggle('active', t.dataset.tema === tema));
  $('cortas-fallos-n').textContent = fallosPendientes().length;
  $('cortas-hist-n').textContent = C.data.history.length;
  renderHistorial();
  const s = sesion();
  if (!s || !s.ids.length) {
    $('cortas-tarjeta').hidden = true; $('cortas-final').hidden = true;
    ['cortas-ok', 'cortas-med', 'cortas-ko'].forEach(id => { $(id).textContent = 0; });
    if (!$('cortas-estado').textContent) $('cortas-estado').textContent = 'No hay preguntas con este filtro.';
    return;
  }
  contadores(s);
  if (s.terminada) { renderFinal(s); return; }
  $('cortas-final').hidden = true;
  $('cortas-tarjeta').hidden = false;
  const q = porId.get(s.ids[s.index]);
  const previo = C.data.answers[q.id];
  $('cortas-estado').textContent = `Ronda de ${s.ids.length} pregunta${s.ids.length === 1 ? '' : 's'}` +
    (C.storageOK ? ' · se guarda automáticamente.' : ' · no se puede guardar en este navegador.');
  $('cortas-tema').textContent = `Tema ${q.tema} · ${q.temaTitulo}`;
  $('cortas-ref').textContent = (q.pagina ? `pág. ${q.pagina}` : 'Guía de estudio') + (q.examen ? ` · Examen: ${q.examen}` : '');
  $('cortas-pos').textContent = `${s.index + 1} / ${s.ids.length}` + (previo ? ` · la última vez: ${NOMBRE_NOTA[previo.nota]}` : '');
  $('cortas-enunciado').textContent = q.enunciado;
  $('cortas-respuesta').value = '';
  $('cortas-respuesta').disabled = false;
  $('cortas-comprobar').hidden = false;
  $('cortas-solucion').hidden = true;
  $('cortas-solucion').innerHTML = '';
  comprobada = false;
  $('cortas-respuesta').focus();
}
function comprobar() {
  const s = sesion();
  if (!s || s.terminada || comprobada) return;
  const q = porId.get(s.ids[s.index]);
  const texto = $('cortas-respuesta').value;
  evaluacion = C.evaluar(texto, q.claves);
  comprobada = true;
  $('cortas-respuesta').disabled = true;
  $('cortas-comprobar').hidden = true;
  const ideas = evaluacion.vacia ? '' :
    `<p class="muted" style="margin:10px 0 4px;">Ideas clave detectadas: <strong>${evaluacion.hechas} de ${evaluacion.total}</strong></p>` +
    `<ul class="ideas">${evaluacion.ideas.map(i => `<li class="${i.ok ? 'idea-ok' : 'idea-falta'}">${i.ok ? '✓' : '✗'} ${esc(i.raices[0])}${i.raices.length > 1 ? ' …' : ''}</li>`).join('')}</ul>`;
  const botones = [1, 0.5, 0].map(n =>
    `<button type="button" class="nota-btn${evaluacion.sugerida === n ? ' sugerida' : ''}" data-nota="${n}">${NOMBRE_NOTA[n]}</button>`).join('');
  $('cortas-solucion').hidden = false;
  $('cortas-solucion').innerHTML =
    `<div class="instant-banner is-correct" style="margin-top:14px;"><strong>Respuesta modelo.</strong> ${esc(q.respuesta)}</div>` + ideas +
    `<p style="margin:14px 0 6px;"><strong>¿Cómo te ha ido?</strong>${evaluacion.sugerida !== null ? ' <span class="muted">(sugerencia resaltada; decides tú)</span>' : ''}</p>` +
    `<div class="actions" id="cortas-notas">${botones}</div>`;
  $('cortas-notas').onclick = e => {
    const b = e.target.closest('[data-nota]');
    if (b) puntuar(q, texto, Number(b.dataset.nota));
  };
}
function puntuar(q, texto, nota) {
  C.puntuar(q, texto, nota);
  const s = C.data.session;
  $('cortas-notas').innerHTML = `<span class="badge ${nota === 1 ? 'ok' : nota === 0 ? 'wrong' : 'warn'}">${NOMBRE_NOTA[nota]}</span> ` +
    `<button type="button" id="cortas-siguiente" class="btn-next-random">${s.terminada ? 'Ver resultado' : 'Siguiente pregunta'}</button>`;
  $('cortas-siguiente').onclick = () => { comprobada = false; render(); };
  $('cortas-siguiente').focus();
  contadores(s);
}
function renderFinal(s) {
  $('cortas-tarjeta').hidden = true;
  const total = s.notas.reduce((a, n) => a + n, 0);
  const nota = (total / s.ids.length * 10).toFixed(1);
  const falladas = s.notas.filter(n => n < 1).length;
  $('cortas-final').hidden = false;
  $('cortas-final').innerHTML = `<h3 style="margin-top:0;">🎉 Ronda terminada</h3>` +
    `<p><strong>Nota:</strong> ${nota} / 10 · ${s.notas.filter(n => n === 1).length} sabidas, ${s.notas.filter(n => n === 0.5).length} a medias, ${s.notas.filter(n => n === 0).length} no sabidas.</p>` +
    `<p class="muted">Puedes repetir esta misma ronda o empezar otra las veces que quieras.</p>` +
    `<div class="actions"><button type="button" id="cortas-repetir">Repetir esta ronda</button>` +
    `<button type="button" class="secondary" id="cortas-otra">Otra ronda nueva</button>` +
    (falladas ? `<button type="button" class="secondary" id="cortas-repasar">Repasar ${falladas} no dominada${falladas === 1 ? '' : 's'}</button>` : '') + `</div>`;
  $('cortas-repetir').onclick = () => { C.repetirRonda(PREGUNTAS); render(); };
  $('cortas-otra').onclick = () => { $('cortas-estado').textContent = ''; nuevaRonda(); };
  if ($('cortas-repasar')) $('cortas-repasar').onclick = () => {
    const ids = new Set(s.ids.filter((id, i) => s.notas[i] < 1));
    C.nuevaRonda(PREGUNTAS.filter(q => ids.has(q.id)), { cantidad: 0, soloFallos: false, tema });
    render();
  };
}
function renderHistorial() {
  const cont = $('cortas-hist');
  if (!C.data.history.length) { cont.innerHTML = '<p class="muted">Aún no has terminado ninguna ronda.</p>'; return; }
  cont.innerHTML = C.data.history.slice(0, 15).map(h => {
    const fecha = new Date(h.at).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
    return `<div class="history-item"><div style="display:flex; justify-content:space-between; gap:8px;">` +
      `<span class="badge ${h.nota >= 5 ? 'ok' : 'wrong'}">${h.nota} / 10</span><small class="muted">${esc(fecha)}</small></div>` +
      `<p style="margin:4px 0; font-size:0.9rem;">${h.puntos} de ${h.total} puntos · temas ${h.temas.map(esc).join(', ')}</p></div>`;
  }).join('');
}

$('cortas-temas').innerHTML = `<button class="pill-tab" data-tema="all">Todas (${PREGUNTAS.length})</button>` +
  `<button class="pill-tab" data-tema="examen">De examen (${PREGUNTAS.filter(q => q.examen).length})</button>` +
  Object.keys(TEMAS_CORTAS).map(t => `<button class="pill-tab" data-tema="${t}">Tema ${t} (${PREGUNTAS.filter(q => q.tema === t).length})</button>`).join('');
document.querySelectorAll('.pill-tab').forEach(t => { t.onclick = () => { tema = t.dataset.tema; $('cortas-estado').textContent = ''; nuevaRonda(); }; });
$('cortas-comprobar').onclick = comprobar;
$('cortas-nueva').onclick = () => { $('cortas-estado').textContent = ''; nuevaRonda(); };
$('cortas-cantidad').onchange = () => { $('cortas-estado').textContent = ''; nuevaRonda(); };
$('cortas-fallos').onchange = () => { $('cortas-estado').textContent = ''; nuevaRonda(); };
$('cortas-respuesta').addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); comprobar(); }
});
{
  const f = C.data.session?.filtro;
  if (f) { $('cortas-cantidad').value = String(f.cantidad); $('cortas-fallos').checked = Boolean(f.soloFallos); }
}
// Al llegar desde un tema se practica ese tema, no la ronda de otro que quedó guardada.
const pedido = new URLSearchParams(location.search).get('tema');
if (sesion() && (!pedido || C.data.session.filtro?.tema === tema)) render(); else nuevaRonda();
