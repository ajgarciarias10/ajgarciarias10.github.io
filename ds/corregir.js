'use strict';
/* Corrección de una pregunta corta, compartida por Cortas y Simulacro. */
DS.corregirCorta = (el, q, alGuardar, boton) => {
  let nota = null, elegida = false;
  el.innerHTML = `<div class="modelo"><strong>Respuesta modelo.</strong> ${DS.esc(q.r)} <span class="cita">${DS.esc(DS.cita(q.t, q.p))}</span></div>
    <fieldset><legend>Marca las ideas que has escrito</legend>${q.k.map((k, n) => `<label class="casilla"><input type="checkbox" value="${n}"> <span>${DS.esc(k)}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Tu nota</legend><div class="notas">${DS.cortas.NOTAS.map(n => `<button type="button" data-nota="${n}" aria-pressed="false">${DS.num(n)}</button>`).join('')}</div></fieldset>
    <div class="actions"><button type="button" class="guardar" disabled>${DS.esc(boton)}</button></div>`;
  const poner = n => { nota = n; el.querySelectorAll('[data-nota]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.nota) === n))); el.querySelector('.guardar').disabled = false; };
  el.querySelectorAll('input').forEach(c => { c.onchange = () => { if (!elegida) poner(DS.cortas.sugerida(el.querySelectorAll('input:checked').length, q.k.length)); }; });
  el.querySelectorAll('[data-nota]').forEach(b => { b.onclick = () => { elegida = true; poner(Number(b.dataset.nota)); }; });
  el.querySelector('.guardar').onclick = () => alGuardar(nota);
};
/* Corrección de un problema con su lista de criterios: [[puntos, criterio]]. */
DS.corregirProblema = (el, p, estado, alCambiar) => {
  el.innerHTML = `<fieldset><legend>Corrígete: marca lo que tiene tu solución</legend>
    <label class="casilla"><input type="checkbox" class="justifica"${estado.justificado ? ' checked' : ''}> <span><strong>He explicado las decisiones, las suposiciones y los patrones.</strong> Sin esto el ejercicio no puntúa.</span></label>
    ${p.criterios.map(([pts, texto], n) => `<label class="casilla"><input type="checkbox" value="${n}"${estado.hechos.includes(n) ? ' checked' : ''}> <span>${DS.esc(texto)} <span class="cita">${DS.num(pts)}</span></span></label>`).join('')}</fieldset><p role="status"><strong class="nota"></strong></p>`;
  const contar = avisar => {
    const hechos = [...el.querySelectorAll('input[value]:checked')].map(c => Number(c.value)), justificado = el.querySelector('.justifica').checked;
    const nota = DS.examen.notaProblema(p, hechos, justificado);
    el.querySelector('.nota').textContent = `${DS.num(nota)} de ${DS.num(p.puntos)} ${p.puntos === 1 ? 'punto' : 'puntos'}${hechos.length && !justificado ? '. No puntúa porque falta la justificación' : ''}`;
    if (avisar) alCambiar({ hechos, justificado, nota });
  };
  el.querySelectorAll('input').forEach(c => { c.onchange = () => contar(true); }); contar(false);
};
