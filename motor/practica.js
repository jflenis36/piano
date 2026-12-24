// Escenario de práctica: controles, pentagrama, cascada y teclado.
// Libre: eliges mano y bucle. En secuencia: izquierda, derecha y juntas, con repeticiones que cumplir.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const ICONO = {
    tocar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    inicio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h3v14H5zM20 5v14L9 12z"/></svg>',
  };
  const VISTAS = [['ambas', 'Cascada + Pentagrama'], ['partitura', 'Solo Pentagrama'], ['ciega', 'Modo Ojos Cerrados']];
  const MANOS = { L: 'Mano Izquierda (L)', R: 'Mano Derecha (R)', LR: 'Juntas (L+R)' };
  const LISTA = { L: 'Mano izquierda lista', R: 'Mano derecha lista', LR: 'Manos juntas listas' };
  const PRECISION = 0.9; // con USB-MIDI, desde aquí una repetición cuenta como sin error

  class Practica {
    // extremo: elemento propio de la pantalla (selector de rutina o de pieza) que va al inicio de los controles.
    constructor(motor, { marcoTeclado, extremo, secuencia = false, bpm: [min, max] = [40, 100] }) {
      Object.assign(this, { motor, marcoTeclado, secuencia, vista: 'ambas', hechas: new Set() });
      const raiz = (this.raiz = document.createElement('div'));
      raiz.className = `practica${secuencia ? ' secuencia' : ''}`;
      raiz.innerHTML = `
        <div class="controles">
          <div class="grupo extremo"></div>
          <div class="segmentos manos" role="group" aria-label="Mano">
            ${Object.entries(MANOS).map(([m, t], i) => `<button type="button" data-mano="${m}">${secuencia ? `${i + 1}. ` : ''}${t}<i class="puntos"></i></button>`).join('')}
          </div>
          <select class="vista" aria-label="Vista">${VISTAS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>
          <div class="grupo transporte">
            <button type="button" class="icono volver" aria-label="Volver al inicio">${ICONO.inicio}</button>
            <button type="button" class="tocar">${ICONO.tocar}<span>Play</span></button>
          </div>
          <label class="tempo"><output></output><input type="range" min="${min}" max="${max}" step="${secuencia ? 5 : 1}" aria-label="Velocidad"><span>${secuencia ? '%' : 'BPM'}</span></label>
          ${secuencia ? '<label class="llave"><input type="checkbox" class="repetir"><span>Bucle libre</span></label>'
    : `<div class="grupo bucle">
            <label class="llave"><input type="checkbox" class="repetir"><span>Bucle</span></label>
            <label>del <select class="desde" aria-label="Desde el compás"></select></label>
            <label>al <select class="hasta" aria-label="Hasta el compás"></select></label>
          </div>`}
          <label class="llave"><input type="checkbox" class="clic" checked><span>Metrónomo</span></label>
          <label class="llave"><input type="checkbox" class="guia" checked><span>Sonido guía</span></label>
          <button type="button" class="limpia">Ver limpio</button>
          <i class="corte"></i>
          <button type="button" class="ampliar">Ampliar teclas</button>
        </div>
        <div class="hoja"></div>
        <div class="canal"><canvas></canvas><p class="ciego">Cierra los ojos y toca de memoria. La app lleva el pulso.</p><p class="letrero" role="status"></p></div>
        <div class="sitio-teclado"></div>
        <div class="resultado" hidden></div>`;
      const $ = (s) => raiz.querySelector(s);
      this.$ = $;
      if (extremo) $('.extremo').append(extremo);
      this.partitura = new PS.Partitura($('.hoja'));
      this.cascada = new PS.Cascada($('canvas'), motor.teclado);

      raiz.querySelectorAll('[data-mano]').forEach((b) => { b.onclick = () => this.elegirMano(b.dataset.mano); });
      $('.tocar').onclick = () => (motor.modo === 'guia' ? motor.pausar() : motor.iniciar('guia'));
      $('.volver').onclick = () => { motor.detener(); this._soltarPausa(); };
      $('.tempo input').oninput = () => this._velocidad();
      $('.clic').onchange = (e) => { motor.metronomo = e.target.checked; };
      $('.guia').onchange = (e) => { motor.sonarGuia = e.target.checked; };
      $('.repetir').onchange = (e) => this._bucle(e.target);
      if (!secuencia) $('.desde').onchange = $('.hasta').onchange = (e) => this._bucle(e.target);
      $('.ampliar').onclick = () => { motor.teclado.ampliar(!motor.teclado.ampliado); this._rotuloAmpliar(); };
      $('.limpia').onclick = () => this._limpia(!document.body.classList.contains('atril'));
      $('.vista').onchange = (e) => { this.vista = e.target.value; this._acomodar(); };

      const si = (fn) => (e) => this.activa && fn(e.detail);
      motor.addEventListener('estado', si(() => this._estado()));
      motor.addEventListener('pulso', si((p) => this._letrero(p.previa ? String(p.pulso) : this.vista === 'ciega' ? `Compás ${p.compas}` : '')));
      motor.addEventListener('fin', si((d) => this._fin(d)));
      new ResizeObserver(() => {
        clearTimeout(this._espera);
        this._espera = setTimeout(() => this.activa && this._partitura(), 120);
      }).observe(raiz);
    }

    activar() {
      this.activa = true;
      this.$('.sitio-teclado').append(this.marcoTeclado);
      Object.assign(this.motor, { metronomo: this.$('.clic').checked, sonarGuia: this.$('.guia').checked, tecladoMudo: false });
      this._rotuloAmpliar();
      if (this.secuencia ? this.plan : this.cartucho) this._montar(true);
      const cuadro = () => {
        if (!this.activa) return;
        this._pintar();
        requestAnimationFrame(cuadro);
      };
      requestAnimationFrame(cuadro);
    }

    // Modo Atril despejado: quedan la partitura, el teclado y el botón de tocar.
    _limpia(si) {
      document.body.classList.toggle('atril', si);
      this.$('.limpia').textContent = si ? 'Mostrar controles' : 'Ver limpio';
    }

    desactivar() {
      this.activa = false;
      this._limpia(false);
      this.marcoTeclado.classList.remove('oscuro');
      this.motor.detener();
    }

    // --- Práctica libre ---
    cargar(cartucho) {
      this.hechas.clear();
      this.cartucho = cartucho;
      this._montar();
    }

    // --- Secuencia guiada ---
    // plan: {
    //   tareas: [{ clave, titulo, cartucho, tramo: [a, b], bpm, meta: % mínimo que cuenta, reps }],
    //   avance: (clave) => { L, R, LR }, estricta: las tareas van en orden,
    //   alSumar(), alCompletar() }
    planear(plan, indice = 0) {
      this.plan = plan;
      this.indice = Math.min(indice, Math.max(0, plan.tareas.length - 1));
      const tarea = plan.tareas[this.indice];
      this.cartucho = tarea?.cartucho || null;
      this._montar();
    }

    get tarea() {
      return this.plan?.tareas[this.indice];
    }

    _faltan(mano, tarea = this.tarea) {
      return Math.max(0, tarea.reps - (this.plan.avance(tarea.clave)[mano] || 0));
    }

    _manos(tarea) {
      return tarea.manos || PS.manosDe(tarea.cartucho, tarea.tramo);
    }

    // Tarea terminada: todas sus manos cumplieron.
    lista(tarea) {
      return this._manos(tarea).every((m) => !this._faltan(m, tarea));
    }

    // Repeticiones hechas y pedidas en todo el plan.
    cuenta() {
      let [van, total] = [0, 0];
      for (const t of this.plan.tareas) for (const m of this._manos(t)) {
        total += t.reps;
        van += t.reps - this._faltan(m, t);
      }
      return { van, total };
    }

    _montar(mismo = false) {
      const { motor, $ } = this;
      const { cartucho } = this;
      this.raiz.classList.toggle('sin-pieza', !cartucho);
      motor.detener();
      if (!cartucho || !this.activa) return;
      const barra = $('.tempo input');
      if (motor.cartucho !== cartucho) motor.insertar(cartucho);
      this.cascada.preparar(motor.cartucho, motor.mapa);
      this.raiz.dataset.vista = this.vista;
      this.marcoTeclado.classList.toggle('oscuro', this.vista === 'ciega');
      if (this.secuencia) {
        if (!mismo) barra.value = Math.max(+barra.min, this.tarea.meta || 60);
        $('.repetir').checked = false;
        this._velocidad();
        this._bucle($('.repetir'));
        this.orden = this._manos(this.tarea);
        this.elegirMano(this.orden.find((m) => this._faltan(m)) || this.orden.at(-1));
      } else {
        if (!mismo) barra.value = cartucho.bpm;
        this._velocidad();
        for (const s of ['.desde', '.hasta']) $(s).replaceChildren(...motor.mapa.map((c) => new Option(c.numero)));
        $('.hasta').value = Math.min(4, motor.mapa.length);
        $('.repetir').checked = false;
        this._bucle($('.repetir'));
        this.orden = PS.manosDe(cartucho, [1, cartucho.compases]);
        this.elegirMano(this.orden[0]);
      }
    }

    _velocidad() {
      const v = +this.$('.tempo input').value;
      const bpm = this.secuencia ? Math.round((this.tarea.bpm * v) / 100) : v;
      this.motor.transporte.cambiarBpm(bpm);
      this.$('.tempo output').value = v;
      if (!this.secuencia) return;
      const corta = v < (this.tarea.meta || 0);
      this.$('.tempo span').textContent = `% · ${bpm} BPM`;
      this.$('.tempo').classList.toggle('no-cuenta', corta);
    }

    get cuentaVelocidad() {
      return +this.$('.tempo input').value >= (this.tarea.meta || 0);
    }

    elegirMano(cual) {
      this.mano = cual;
      this.motor.detener();
      this.motor.manos = { L: cual.includes('L'), R: cual.includes('R') };
      this.$('.resultado').hidden = true;
      this._soltarPausa();
      this._botonesMano();
      this._partitura();
    }

    _botonesMano() {
      this.raiz.querySelectorAll('[data-mano]').forEach((b) => {
        const m = b.dataset.mano;
        const i = this.orden.indexOf(m);
        b.setAttribute('aria-pressed', m === this.mano);
        b.disabled = i < 0 || (this.secuencia && this.orden.slice(0, i).some((x) => this._faltan(x)));
        const falta = this.secuencia && i >= 0 ? this._faltan(m) : 0;
        b.classList.toggle('hecha', this.secuencia ? i >= 0 && !falta : this.hechas.has(m));
        b.querySelector('.puntos').textContent = this.secuencia && falta && i >= 0 ? ` ${this.tarea.reps - falta}/${this.tarea.reps}` : '';
      });
    }

    _acomodar() {
      this.raiz.dataset.vista = this.vista;
      this.marcoTeclado.classList.toggle('oscuro', this.vista === 'ciega');
      this._partitura();
    }

    _partitura() {
      const hoja = this.$('.hoja');
      if (!this.cartucho || !hoja.clientHeight) return;
      const sola = this.vista === 'partitura';
      // Con la cascada, la hoja mide justo un renglón y deja el resto a las barras.
      const alto = this.raiz.clientHeight;
      this.partitura.dibujar(this.motor.cartucho, { manos: this.motor.manos, escala: sola ? 1.15 : Math.max(0.78, Math.min(1.15, alto / 760)) });
      hoja.style.flexBasis = sola ? '' : `${Math.min(alto * 0.4, Math.max(...this.partitura.sistemas.map((s) => s.caja.offsetHeight)))}px`;
    }

    _pintar() {
      const p = this.cartucho && this.motor.posicion();
      if (!p) return;
      this.cascada.repite = this.motor.repite;
      if (this.vista === 'ambas') this.cascada.dibujar(p, this.motor.manos);
      if (this.vista !== 'ciega') this.partitura.mover(Math.max(p.a, p.pieza));
      const ev = this.motor.evaluador;
      if (ev?.tocado && p.lineal > 0) this._letrero(`${ev.total.acertadas} de ${ev.total.pedidas}`, true);
    }

    _bucle(quien) {
      const { $, motor } = this;
      if (this.secuencia) {
        motor.fijarBucle(...this.tarea.tramo, !$('.repetir').checked);
        motor.pausa = null;
        return;
      }
      const [d, h] = [$('.desde'), $('.hasta')];
      if (quien !== $('.repetir')) $('.repetir').checked = true;
      if (+d.value > +h.value) (quien === d ? h : d).value = quien.value;
      if ($('.repetir').checked) motor.fijarBucle(+d.value, +h.value);
      else motor.fijarBucle();
      motor.pausa = null;
    }

    // Tarjeta con título, texto y botones [rótulo, acción, clase].
    _tarjeta(titulo, texto, botones) {
      const caja = this.$('.resultado');
      caja.innerHTML = '<h3></h3><p></p><div class="fila"></div>';
      caja.querySelector('h3').textContent = titulo;
      caja.querySelector('p').textContent = texto;
      caja.querySelector('.fila').append(...botones.map(([t, fn, clase = '']) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = t;
        b.className = clase;
        b.onclick = () => { caja.hidden = true; fn?.(); };
        return b;
      }));
      caja.hidden = false;
    }

    informar(titulo, texto) {
      this._tarjeta(titulo, texto, [['Cerrar', null, 'principal']]);
    }

    _soltarPausa() {
      this.motor.pausa = null;
      this._estado();
    }

    _estado() {
      const suena = this.motor.modo === 'guia';
      this.$('.tocar').innerHTML = `${suena ? ICONO.pausa : ICONO.tocar}<span>${suena ? 'Pausa' : this.motor.pausa ? 'Seguir' : 'Play'}</span>`;
      this.$('.tocar').classList.toggle('suena', suena);
      if (suena) this.$('.resultado').hidden = true;
      this._letrero('');
    }

    _letrero(texto, chico = false) {
      const l = this.$('.letrero');
      if (l.textContent !== texto) l.textContent = texto;
      l.classList.toggle('chico', chico);
    }

    _rotuloAmpliar() {
      this.$('.ampliar').textContent = this.motor.teclado.ampliado ? 'Ver las 61 teclas' : 'Ampliar teclas';
    }

    _fin({ completa, resultado }) {
      const medido = resultado && (this.motor.midi.conectado || resultado.acertadas + resultado.deMas >= resultado.pedidas / 2);
      const datos = medido ? `${resultado.acertadas} de ${resultado.pedidas} notas · ${resultado.aTiempo} a tiempo · ${resultado.duracionBien} con buena duración · ${resultado.deMas} de más · fuerza media ${Math.round(resultado.fuerza * 100)} %` : '';
      const titulo = medido ? `${Math.round(resultado.precision * 100)} % de precisión` : '¿Cómo te salió?';
      if (this.secuencia) return this._finSecuencia(completa, medido ? resultado : null, titulo, datos);
      if (!completa && !medido) return undefined;
      const repetir = ['Repetir', () => this.motor.iniciar('guia')];
      const seguir = () => {
        if (completa) this.hechas.add(this.mano);
        this._botonesMano();
        const otra = this.orden[this.orden.indexOf(this.mano) + 1];
        return otra ? [`Seguir: ${MANOS[otra]}`, () => this.elegirMano(otra), 'principal'] : ['Cerrar', null, 'principal'];
      };
      if (medido) {
        if (completa) this._evidencia(resultado.precision, resultado);
        return this._tarjeta(titulo, datos, [repetir, seguir()]);
      }
      const valorar = (v) => () => {
        this._evidencia({ bien: 1, 'a medias': 0.7, repetir: 0.4 }[v], null);
        this.motor.progreso.autoevaluar(this.cartucho.id, v);
        if (v === 'bien') this._tarjeta('Bien. Un paso más', 'Sigue el orden: izquierda, derecha y juntas.', [repetir, seguir()]);
        else this._tarjeta('Baja la velocidad y repite por partes', 'Marca el bucle en los compases difíciles y vuelve con 10 BPM menos.', [repetir]);
      };
      return this._tarjeta(titulo, 'En Modo Atril la app no oye tu Yamaha, así que tú decides.', [['Me salió fluido', valorar('bien')], ['Con algún tropiezo', valorar('a medias')], ['Necesito repetir', valorar('repetir')]]);
    }

    // Deja la evidencia de una pasada completa. fuente: medida por USB-MIDI, tocada en pantalla o según tú.
    _evidencia(valor, medido) {
      if (medido && !medido.origen) return; // cable conectado, pero nadie tocó: no hay nada que anotar
      const ids = PS.competenciasDePieza(this.cartucho);
      const fuente = !medido ? 'propia' : medido.origen === 'midi' ? 'midi' : 'pantalla';
      if (ids.length) this.motor.aprendizaje.tocar(ids, { valor, fuente, obra: this.cartucho.id.replace(/__v\d$/, '') });
    }

    _finSecuencia(completa, medido, titulo, datos) {
      if (!completa) return undefined;
      if (medido) this._evidencia(medido.precision, medido);
      const otra = ['Repetir', () => this.motor.iniciar('guia')];
      if (!this.cuentaVelocidad) return this._tarjeta('Buen ensayo', `Para sumar a la meta, llega al ${this.tarea.meta} % de velocidad (${Math.round((this.tarea.bpm * this.tarea.meta) / 100)} BPM).`, [otra, [`Tocar al ${this.tarea.meta} %`, () => { this.$('.tempo input').value = this.tarea.meta; this._velocidad(); this.motor.iniciar('guia'); }, 'principal']]);
      const falta = this._faltan(this.mano);
      const numero = falta ? `Repetición ${this.tarea.reps - falta + 1} de ${this.tarea.reps}. ` : '';
      const lento = ['Repetir más lento', () => { const b = this.$('.tempo input'); b.value = Math.max(+b.min, +b.value - 10); this._velocidad(); this.motor.iniciar('guia'); }];
      if (medido) {
        if (medido.precision >= PRECISION) return this._sumar(`${titulo}. ${numero}${datos}`);
        return this._tarjeta(titulo, `${datos}. Para sumar hace falta un ${PRECISION * 100} %.`, [lento, [...otra, 'principal']]);
      }
      return this._tarjeta(titulo, `${numero}En Modo Atril la app no oye tu Yamaha: marca «Sin errores» solo si todas las notas salieron bien y a tiempo.`, [['Sin errores', () => { this._evidencia(1, null); this._sumar(); }, 'verde'], ['Tuve un error', () => { this._evidencia(0.7, null); this._tarjeta('Vuelve a intentarlo', 'Esta repetición no suma. Mira qué nota falló antes de seguir.', [lento, [...otra, 'principal']]); }]]);
    }

    _sumar(texto = '') {
      const { plan, tarea, mano } = this;
      const a = plan.avance(tarea.clave);
      a[mano] = (a[mano] || 0) + 1;
      plan.alSumar?.();
      this._botonesMano();
      if (this._faltan(mano)) {
        if (!texto) return this.motor.iniciar('guia');
        return this._tarjeta('Repetición sin errores ✓', texto, [['Siguiente repetición', () => this.motor.iniciar('guia'), 'principal']]);
      }
      const sigue = this.orden[this.orden.indexOf(mano) + 1];
      if (sigue) {
        this.elegirMano(sigue);
        return this._tarjeta(`${LISTA[mano]} ✓`, `${texto ? texto + '. ' : ''}Ahora: ${MANOS[sigue]}.`, [['Empezar', () => this.motor.iniciar('guia'), 'principal']]);
      }
      const k = plan.tareas.findIndex((t, i) => i > this.indice && !this.lista(t));
      if (plan.tareas.every((t) => this.lista(t))) return plan.alCompletar?.();
      if (k < 0) return this._tarjeta('Sección completa ✓', 'Izquierda, derecha y juntas, sin errores.', [['Cerrar', null, 'principal']]);
      const t = plan.tareas[k];
      return this._tarjeta('Sección completa ✓', `Sigue: ${t.titulo}.`, [['Continuar', () => (plan.alElegir || ((i) => this.planear(plan, i)))(k), 'principal']]);
    }
  }

  PS.nombresMano = MANOS;
  PS.Practica = Practica;
})(globalThis);
