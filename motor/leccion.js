// Cápsula teórica: texto con glosario, botones que mueven la escena 3D y preguntas de comprobación.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // hechas: Set con 'p0', 'p1'… (preguntas acertadas) y '3d' (escena probada). alAvanzar se llama al sumar una.
  PS.pintarLeccion = (caja, l, { escenario, hechas = new Set(), alAvanzar = () => {} }) => {
    caja.innerHTML = `
      <h2>${seguro(l.titulo)}</h2>
      ${l.secciones.map((s) => `<h3>${seguro(s.titulo)}</h3><p>${PS.conGlosario(s.texto)}</p>`).join('')}
      <div class="pruebas"><h3>Compruébalo en 3D</h3>${(l.pruebas || []).map((p, k) => `<button type="button" data-prueba="${k}">${seguro(p.rotulo)}</button>`).join('')}</div>
      ${l.preguntas.map((q, n) => `<div class="pregunta" data-pregunta="${n}"><h3>${n + 1}. ${seguro(q.texto)}</h3>${q.opciones.map((o, k) => `<button type="button" data-op="${k}">${seguro(o)}</button>`).join('')}<p role="status"></p></div>`).join('')}`;
    caja.scrollTop = 0;
    escenario.mostrar(l.escena);
    const sumar = (clave) => {
      if (hechas.has(clave)) return;
      hechas.add(clave);
      alAvanzar();
    };
    caja.querySelectorAll('[data-prueba]').forEach((b) => {
      b.onclick = () => {
        const { rotulo, ...cambio } = l.pruebas[b.dataset.prueba];
        escenario.mostrar({ ...(cambio.tipo ? {} : l.escena), ...cambio });
        escenario.oir();
        caja.querySelectorAll('[data-prueba]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        sumar('3d');
      };
    });
    caja.querySelectorAll('[data-pregunta]').forEach((d) => {
      const n = d.dataset.pregunta;
      const q = l.preguntas[n];
      const pintar = (k) => {
        const ok = k === q.correcta;
        d.querySelectorAll('[data-op]').forEach((x) => { x.className = +x.dataset.op === k ? (ok ? 'bien' : 'mal') : ''; });
        d.querySelector('p').textContent = ok ? `Correcto. ${q.porque}` : 'Todavía no. Vuelve a leer y prueba otra vez.';
        return ok;
      };
      if (hechas.has(`p${n}`)) pintar(q.correcta);
      d.querySelectorAll('[data-op]').forEach((b) => { b.onclick = () => pintar(+b.dataset.op) && sumar(`p${n}`); });
    });
  };
  // Lo que pide la cápsula: probar la escena (si trae botones) y acertar todas las preguntas.
  PS.metaLeccion = (l) => (l.pruebas?.length ? 1 : 0) + l.preguntas.length;
})(globalThis);
