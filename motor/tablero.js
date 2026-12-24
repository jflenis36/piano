// Pantallas de conjunto: mapa del currículo, panel de progreso, sesiones de repaso y diagnóstico.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const CLASE = ['nada', 'intro', 'intro', 'ayuda', 'solo', 'consolida', 'dominado', 'repaso'];
  const chip = (v) => `<span class="estado-c ${CLASE[v.estado]}">${PS.estadosAprendizaje[v.estado]}${v.declarado ? ' (según tú)' : ''}</span>`;

  // --- Reglas de recomendación, sin pantalla ---
  // Una lección está resuelta si se completó o si ya demostraste sin ayuda todo lo que trabaja.
  PS.leccionResuelta = (a, l) => a.hecha(l.id) || (a.datos.diagnostico && l.comp.every((c) => !PS.competencias.get(c).ejecucion && a.listo(c)));
  // La siguiente es la primera sin resolver cuyos cimientos estén; si a todas les falta alguno, la primera sin resolver.
  PS.siguienteLeccion = (a, filtro = () => true) => {
    const faltan = [...PS.lecciones.values()].filter((l) => filtro(l) && !PS.leccionResuelta(a, l));
    const firme = (c) => a.listo(c) || PS.competencias.get(c).ejecucion || [...PS.lecciones.values()].some((l) => l.comp.includes(c) && a.hecha(l.id));
    return faltan.find((l) => l.comp.every((c) => PS.competencias.get(c).requiere.every((r) => l.comp.includes(r) || firme(r)))) || faltan[0] || null;
  };
  // Dónde insistir: lo que fallas con frecuencia o tienes flojo.
  PS.paraReforzar = (a) => [...PS.competencias.values()].filter((c) => !c.ejecucion).map((c) => ({ c, v: a.ver(c.id), e: a.errorFrecuente(c.id) }))
    .filter(({ v }) => v.sinAyuda >= 6 && v.precision < 0.75).sort((x, y) => x.v.precision - y.v.precision)[0] || null;

  // Diagnóstico: orden de prueba. Si una no sale, las que se apoyan en ella no se preguntan.
  PS.ordenDiagnostico = ['notas_teclado', 'figuras', 'clave_sol', 'clave_fa', 'compas', 'alteraciones', 'semitonos', 'escala_mayor', 'armaduras', 'triadas', 'intervalos', 'intervalos_oido', 'acordes_oido', 'funciones', 'septimas'];
  PS.siguienteDiagnostico = (resultados) => {
    const cae = (id) => resultados[id] === false || PS.competencias.get(id).requiere.some(cae);
    return PS.ordenDiagnostico.find((id) => resultados[id] === undefined && !cae(id)) || null;
  };

  class Tablero {
    // acciones: { leccion(l, opciones), sesion(ids, opciones), dia(n) }
    constructor({ motor, curriculo, progreso, acciones }) {
      Object.assign(this, { motor, curriculo, panel: progreso, acciones });
      this.a = motor.aprendizaje;
    }

    // --- Currículo ---
    pintarCurriculo(n) {
      const { a } = this;
      const sig = PS.siguienteLeccion(a);
      this.etapa = n || this.etapa || sig?.etapa || 1;
      const e = PS.etapas.get(this.etapa);
      const van = (x) => x.lecciones.filter((l) => PS.leccionResuelta(a, l)).length;
      const comps = [...new Set(e.lecciones.flatMap((l) => l.comp))];
      this.curriculo.innerHTML = `
        <nav class="tarjeta etapas" aria-label="Etapas">${[...PS.etapas.values()].map((x) => {
    const k = van(x);
    return `<button type="button" data-etapa="${x.n}" aria-pressed="${x === e}"><b>${x.n}</b><span>${seguro(x.titulo)}<i class="barrita"><i style="width:${(100 * k) / x.lecciones.length}%"></i></i></span><small>${k}/${x.lecciones.length}</small></button>`;
  }).join('')}</nav>
        <section class="tarjeta etapa">
          <p class="tenue">Etapa ${e.n} de ${PS.etapas.size}</p><h2>${seguro(e.titulo)}</h2><p>${seguro(e.meta)}</p>
          <h3>Lecciones</h3>
          <div class="lecciones">${e.lecciones.map((l) => {
    const f = a.verLeccion(l.id);
    const [clase, texto] = f.fin ? ['hecha', f.demostrada ? 'Demostrada' : `Completada · ${Math.round((f.mejor || 0) * 100)} %`] : PS.leccionResuelta(a, l) ? ['hecha', 'Ya la demostraste'] : f.pasos.length ? ['curso', `En curso · ${f.pasos.length} de 6`] : l === sig ? ['toca', 'Sigue esta'] : ['', 'Sin empezar'];
    return `<button type="button" class="${clase}" data-leccion="${l.id}"><span><strong>${seguro(l.titulo)}</strong><small>${seguro(l.meta)}</small></span><em>${texto}${l.dia ? `<br>Día ${l.dia}` : ''}</em></button>`;
  }).join('')}</div>
          <h3>Qué sabrás hacer</h3>
          <p class="tenue">Puedes estudiar en cualquier orden. Cada habilidad se domina con aciertos sin ayuda, en días distintos y con casos nuevos.</p>
          <div class="habilidades">${comps.map((c) => this._habilidad(c)).join('')}</div>
        </section>`;
      this.curriculo.querySelectorAll('[data-etapa]').forEach((b) => { b.onclick = () => { this.pintarCurriculo(+b.dataset.etapa); this.curriculo.querySelector('.etapa').scrollTop = 0; }; });
      this.curriculo.querySelectorAll('[data-leccion]').forEach((b) => { b.onclick = () => this.acciones.leccion(PS.lecciones.get(b.dataset.leccion)); });
      this.curriculo.querySelector('.etapas [aria-pressed=true]').scrollIntoView({ block: 'nearest' });
      this._habilidades(this.curriculo);
    }

    // Una competencia con su estado, sus pruebas y lo que falta.
    _habilidad(id) {
      const c = PS.competencias.get(id);
      const v = this.a.ver(id);
      const err = this.a.errorFrecuente(id);
      const prueba = c.ejecucion ? (v.sinAyuda ? `${plural(v.sinAyuda, 'ejecución lograda', 'ejecuciones logradas')}${v.declarado ? ', valoradas por ti' : ''}` : 'Sin ejecuciones todavía')
        : v.sinAyuda ? `${plural(v.sinAyuda, 'respuesta', 'respuestas')} sin ayuda · ${Math.round(v.precision * 100)} % · ${plural(v.dias, 'día', 'días')}` : 'Sin pruebas todavía';
      return `<details class="habilidad"><summary><span>${seguro(c.titulo)}</span>${chip(v)}</summary>
        <p>${prueba}.${err ? ` Error más repetido: ${PS.clasesDeError[err]}.` : ''}${v.prox > 0 ? ` Próximo repaso: ${v.prox === 1 ? 'mañana' : `en ${v.prox} días`}.` : ''}</p>
        ${v.estado === 6 ? '<p>Dominio demostrado. Volverá a repaso de vez en cuando.</p>' : `<p class="tenue">Para dominarla falta: ${seguro((v.falta.length ? v.falta : ['empezar a practicarla']).join('; '))}.</p>`}
        ${c.retos.length ? `<button type="button" data-practicar="${id}">Practicar ahora</button>` : ''}</details>`;
    }

    _habilidades(caja) {
      caja.querySelectorAll('[data-practicar]').forEach((b) => { b.onclick = () => this.acciones.sesion([b.dataset.practicar], { porCada: 8 }); });
    }

    // --- Progreso ---
    pintarProgreso(piezas) {
      const { a } = this;
      const { progreso } = this.motor;
      const todas = [...PS.competencias.values()].map((c) => ({ c, v: a.ver(c.id) }));
      const lecciones = [...PS.lecciones.values()];
      const seg = Object.values(progreso.datos.dias).reduce((s, x) => s + x.segundos, 0);
      const cuenta = (f) => todas.filter(f).length;
      const cifras = [
        [lecciones.filter((l) => a.verLeccion(l.id).pasos.length).length, 'lecciones estudiadas'], [lecciones.filter((l) => a.hecha(l.id)).length, `completadas de ${lecciones.length}`],
        [cuenta(({ v }) => v.logrado >= 4), 'habilidades sin ayuda'], [cuenta(({ v }) => v.logrado === 6), `dominadas de ${todas.length}`],
        [a.porRepasar(99).length, 'por repasar hoy'], [`${Math.round(seg / 60)} min`, `${plural(progreso.racha(), 'día seguido', 'días seguidos')}`],
      ];
      const medidas = todas.filter(({ v }) => v.precision !== null && v.sinAyuda >= 6);
      const lista = (l, vacio) => (l.length ? `<ul>${l.map(({ c, v }) => `<li>${seguro(c.titulo)} <b>${Math.round(v.precision * 100)} %</b></li>`).join('')}</ul>` : `<p class="tenue">${vacio}</p>`);
      const fuertes = medidas.filter(({ v }) => v.precision >= 0.85).sort((x, y) => y.v.precision - x.v.precision).slice(0, 5);
      const debiles = medidas.filter(({ v }) => v.precision < 0.75).sort((x, y) => x.v.precision - y.v.precision).slice(0, 5);
      this.panel.innerHTML = `
        <section class="tarjeta">
          <h2>Tu progreso</h2>
          <div class="cifras-p">${cifras.map(([n, t]) => `<div><strong>${n}</strong><span>${t}</span></div>`).join('')}</div>
          <div class="fila">${a.porRepasar(99).length ? '<button type="button" class="principal repasar">Repasar ahora</button>' : ''}<button type="button" class="diagnostico">Hacer diagnóstico</button></div>
          <h3>Fortalezas</h3>${lista(fuertes, 'Aparecen tras seis respuestas sin ayuda en una misma habilidad.')}
          <h3>Dificultades</h3>${lista(debiles, 'Ninguna detectada por ahora.')}
          <h3>De dónde sale cada dato</h3>
          <ul class="fuentes"><li><b>Medido en tu Yamaha:</b> notas recibidas por USB-MIDI.</li><li><b>Medido en pantalla:</b> respuestas y teclas que tocas en la app.</li><li><b>Según tú:</b> lo que marcas en Modo Atril. Nunca cuenta como dominio.</li></ul>
          <h3>Piezas y ejercicios</h3>${piezas}
        </section>
        <section class="tarjeta"><h2>Habilidades</h2>${Object.entries(PS.areas).map(([k, t]) => {
    const l = todas.filter(({ c }) => c.area === k);
    return `<h3>${t} <small class="tenue">${l.filter(({ v }) => v.logrado === 6).length} de ${l.length} dominadas</small></h3><div class="habilidades">${l.map(({ c }) => this._habilidad(c.id)).join('')}</div>`;
  }).join('')}</section>`;
      if (this.panel.querySelector('.repasar')) this.panel.querySelector('.repasar').onclick = () => this.acciones.sesion(a.porRepasar(4), { porCada: 3, titulo: 'Repaso de hoy' });
      this.panel.querySelector('.diagnostico').onclick = () => this.acciones.diagnostico();
      this._habilidades(this.panel);
    }
  }

  // Sesión suelta de preguntas: repaso, refuerzo, práctica de una habilidad o diagnóstico.
  class Sesion {
    constructor({ raiz, motor, entrenador, alCerrar }) {
      Object.assign(this, { raiz, motor, entrenador, alCerrar });
    }

    abrir(ids, { porCada = 4, titulo = 'Práctica', guiada = false } = {}) {
      this.titulo = titulo;
      this.raiz.replaceChildren(this.entrenador.raiz);
      this.entrenador.empezar({ preguntas: PS.armarSesion(this.motor.aprendizaje, ids, porCada), guiada, alTerminar: (r) => this._fin(ids, { porCada, titulo, guiada }, r) });
    }

    _fin(ids, opciones, { bien, n, peor }) {
      const { aprendizaje } = this.motor;
      const filas = ids.map((id) => {
        const v = aprendizaje.ver(id);
        return `<li>${seguro(PS.competencias.get(id).titulo)}: ${chip(v)}${v.prox > 0 ? ` <small class="tenue">vuelve ${v.prox === 1 ? 'mañana' : `en ${v.prox} días`}</small>` : ''}</li>`;
      }).join('');
      this._tarjeta(`${bien} de ${n}`, PS.remedios[peor] || (bien / n >= 0.8 ? 'Buen recuerdo. Los repasos se irán espaciando.' : 'Lo que falló volverá pronto, con preguntas distintas.'), `<ul class="estados">${filas}</ul>`, [
        ['Otra ronda', () => this.abrir(ids, opciones)], ['Terminar', () => this.alCerrar(), 'principal'],
      ]);
    }

    _tarjeta(titulo, texto, extra, botones) {
      this.raiz.innerHTML = `<div class="a-mensaje"><div class="tarjeta"><h2>${seguro(titulo)}</h2><p>${seguro(texto)}</p>${extra}<div class="fila"></div></div></div>`;
      this.raiz.querySelector('.fila').append(...botones.map(([t, onclick, className = '']) => Object.assign(document.createElement('button'), { type: 'button', textContent: t, onclick, className })));
    }

    // Seis preguntas por habilidad. Con cinco aciertos se da por demostrada; con menos, se saltan las que dependen de ella.
    diagnosticar() {
      this.titulo = 'Diagnóstico';
      const { aprendizaje } = this.motor;
      const res = {};
      const cerrar = () => {
        aprendizaje.datos.diagnostico = aprendizaje.dia;
        this.motor.progreso.guardar();
        const si = Object.keys(res).filter((k) => res[k]);
        const sig = PS.siguienteLeccion(aprendizaje);
        const nombres = (l) => l.map((k) => `<li>${seguro(PS.competencias.get(k).titulo)}</li>`).join('');
        const no = Object.keys(res).filter((k) => !res[k]);
        this._tarjeta('Tu punto de partida', `Es una estimación con pocas preguntas: orienta la ruta, no certifica dominio.${sig ? ` Te conviene seguir con «${sig.titulo}», etapa ${sig.etapa}.` : ''}`,
          `${si.length ? `<h3>Ya lo haces sin ayuda</h3><ul>${nombres(si)}</ul>` : ''}${no.length ? `<h3>Conviene trabajar</h3><ul>${nombres(no)}</ul>` : ''}`, [['Ver mi ruta', () => this.alCerrar(), 'principal']]);
      };
      const paso = () => {
        const id = PS.siguienteDiagnostico(res);
        if (!id) return cerrar();
        this.raiz.replaceChildren(this.entrenador.raiz);
        return this.entrenador.empezar({
          preguntas: PS.armarSesion(aprendizaje, [id], 6), guiada: false,
          alTerminar: ({ bien, n }) => {
            res[id] = n >= 5 && bien >= 5;
            const sigue = PS.siguienteDiagnostico(res);
            if (!sigue) return cerrar();
            return this._tarjeta(`${PS.competencias.get(id).titulo}: ${bien} de ${n}`, `Sigue: ${PS.competencias.get(sigue).titulo.toLowerCase()}.`, '', [['Terminar aquí', cerrar], ['Continuar', paso, 'principal']]);
          },
        });
      };
      this._tarjeta('Diagnóstico', `Seis preguntas por habilidad, sin pistas. Si algo no lo sabes, pulsa «No lo sé»: también es información. Dura entre 3 y 20 minutos y puedes parar cuando quieras.`, '', [['Volver', () => this.alCerrar()], ['Empezar', paso, 'principal']]);
    }

    salir() { this.entrenador.desactivar(); }
  }

  PS.chipEstado = chip;
  PS.Tablero = Tablero;
  PS.Sesion = Sesion;
})(globalThis);
