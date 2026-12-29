'use strict';
/* Enunciados y soluciones en HTML, compartidos por Problemas y Simulacro. */
DS.enunciado = e => `<h3>${DS.esc(e.titulo)}</h3>${e.texto.map(t => `<p>${DS.esc(t)}</p>`).join('')}${(e.dibujos || []).map(([pie, d]) => DS.dibujo.figura(d, pie)).join('')}`;
DS.solucion = p => {
  const esc = DS.esc, lista = (t, l) => l?.length ? `<h4>${t}</h4><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '', s = p.solucion;
  return `<p class="aviso es-ojo"><strong>Solución propuesta.</strong> No es la del profesor${s.varias ? ' y hay otras válidas' : ''}.</p>${lista('Suposiciones', s.supuestos)}
    ${(s.dibujos || []).map(([pie, d]) => DS.dibujo.figura(d, pie)).join('')}${lista('Resultado', s.resultado)}
    <h4>Decisiones y por qué</h4><dl class="ficha">${s.decisiones.map(([d, porque]) => `<dt>${esc(d)}</dt><dd>${esc(porque)}</dd>`).join('')}</dl>${lista('También valdría', s.varias)}
    <p class="cita">Apoyo: ${esc(p.apoyo.map(x => DS.cita('', x)).join(' · '))}</p>`;
};
