// PianoStudioEngine: une teclado, sonido, reloj, progreso, USB-MIDI y cartuchos.
// No contiene lecciones ni canciones; esas viven en cartuchos/.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const PAUSA = 20; // segundos sin tocar tras los que deja de contar la práctica

  class PianoStudioEngine extends EventTarget {
    constructor({ marcoTeclado, almacen }) {
      super();
      this.audio = new PS.Audio();
      this.progreso = new PS.Progreso(almacen);
      this.aprendizaje = new PS.Aprendizaje(this.progreso, PS.competencias);
      this.teclado = new PS.Teclado(marcoTeclado, {
        alPulsar: (m, f) => this._pulsar(m, f, !this.tecladoMudo, 'pantalla'),
        alSoltar: (m) => this._soltar(m),
      });
      this.midi = new PS.Midi({
        alPulsar: (m, f) => this._pulsar(m, f, false, 'midi'), // el PSR-E383 ya suena por sí mismo
        alSoltar: (m) => this._soltar(m),
        alCambiar: (nombres) => this._avisar('midi', { nombres }),
      });
      this.transporte = new PS.Transporte({
        ahora: () => this.audio.ahora(),
        alProgramar: (a, b, t) => this._programar(a, b, t),
      });
      this.compas = [4, 4];
      this.metronomo = true;
      this.sonarGuia = true;
      this.manos = { L: true, R: true };
      this.cartucho = null;
      this.modo = null; // null, 'metronomo', 'guia' o 'muestra'
      this._visual = []; // cambios de pantalla pendientes, según el reloj de audio
      this._orden = 0;
      this._practica = { ultima: 0, segundos: 0, notas: 0 };
      setInterval(() => this._volcarPractica(), 5000);
    }

    _avisar(tipo, detail) {
      this.dispatchEvent(new CustomEvent(tipo, { detail }));
    }

    async _pulsar(midi, fuerza, sonar, origen) {
      const correcta = !!this.evaluador?.pulsar(midi, fuerza, this.posicion());
      this.teclado.marcar(midi, correcta ? 'correcta' : 'libre');
      this._contar(1);
      if (this.modo === 'guia') this._origen = this._origen === undefined || this._origen === origen ? origen : 'pantalla';
      this._avisar('nota', { midi, fuerza, correcta, origen });
      if (!sonar) return;
      this._sonando = (this._sonando || new Set()).add(midi);
      await this.audio.despertar();
      if (this._sonando.has(midi)) this.audio.pulsar(midi, fuerza); // pudo soltarse al despertar
    }

    _soltar(midi) {
      this._avisar('suelta', { midi });
      this._sonando?.delete(midi);
      this.evaluador?.soltar(midi, this.posicion());
      this.audio.liberar(midi);
      this.teclado.desmarcar(midi, 'libre', 'correcta');
    }

    // En Modo Atril se practica en el teclado físico, así que la guía y el metrónomo también suman tiempo.
    _contar(notas) {
      const ahora = Date.now() / 1000;
      const p = this._practica;
      const salto = ahora - p.ultima;
      p.segundos += salto < PAUSA ? salto : 1;
      p.notas += notas;
      p.ultima = ahora;
    }

    _volcarPractica() {
      const p = this._practica;
      if (!p.segundos) return;
      this.progreso.sumarPractica(p.segundos, p.notas);
      p.segundos = p.notas = 0;
      this._avisar('progreso');
    }

    insertar(cartucho) {
      this.detener();
      this.cartucho = cartucho;
      this.mapa = PS.notas.mapaCompases(cartucho.compas, cartucho.compases, cartucho.cambiosDeCompas);
      PS.sugerirDedos(cartucho.notas);
      this.bucle = null;
      this.transporte.cambiarBpm(cartucho.bpm);
      this._avisar('cartucho', { cartucho });
    }

    // Del compás a al b, ambos incluidos, en bucle o una sola vez. Sin argumentos toca la pieza completa una vez.
    fijarBucle(a, b, unaVez = false) {
      this.detener();
      this.bucle = a ? { a, b, unaVez } : null;
    }

    get repite() {
      return !!this.bucle && !this.bucle.unaVez;
    }

    // Tramo activo de la pieza, en negras.
    _tramoActual() {
      const primero = this.mapa[(this.bucle?.a || 1) - 1];
      const ultimo = this.mapa[(this.bucle?.b || this.mapa.length) - 1];
      return { a: primero.inicio, b: ultimo.inicio + ultimo.duracion, tipo: primero.tipo, previa: primero.duracion };
    }

    // Dónde va la guía: lineal (negativa en la cuenta previa, sigue creciendo en el bucle) y en la pieza.
    posicion() {
      if (!this.cartucho) return null;
      const { a, b } = this._tramoActual();
      const suena = this.modo === 'guia';
      const retraso = suena ? this.audio.ctx.outputLatency || 0 : 0;
      const lineal = suena ? this.transporte.posicionEn(this.audio.ahora() - retraso) : this.pausa ?? 0;
      const vuelta = this.repite ? Math.max(0, Math.floor(lineal / (b - a))) : 0;
      return { lineal, vuelta, pieza: a + lineal - vuelta * (b - a), a, b, suena };
    }

    // Detiene la guía y recuerda el lugar para seguir desde ahí.
    pausar() {
      if (this.modo !== 'guia') return;
      const { lineal, a, b } = this.posicion();
      const p = Math.max(0, Math.floor(lineal)) % (b - a);
      this.detener(false, true);
      this.pausa = p;
      this._avisar('estado', { modo: null });
    }

    // Toca una secuencia corta: { bpm, notas: [{ midi | hz, inicio, duracion, fuerza }], clics }. Ilumina sus teclas si `luz`.
    async sonar({ bpm, notas = [], clics = [] }, { luz = true, alPosicion } = {}) {
      this.detener();
      const turno = this._turno;
      await this.audio.despertar();
      if (turno !== this._turno) return 0;
      const t0 = this.audio.ahora() + 0.08;
      const s = 60 / bpm;
      let fin = 0;
      for (const n of notas) {
        const [a, d] = [t0 + n.inicio * s, n.duracion * s];
        fin = Math.max(fin, a + d);
        if (n.hz) this.audio.tocarHz(n.hz, a, d);
        else this.audio.tocar(n.midi, n.fuerza ?? 0.62, a, d - 0.02);
        if (luz && n.midi) {
          this._enPantalla(a, () => { this.teclado.mostrar(n.midi); this.teclado.marcar(n.midi, 'suena'); alPosicion?.(n.inicio); });
          this._enPantalla(a + d * 0.92, () => this.teclado.desmarcar(n.midi, 'suena'));
        }
      }
      for (const c of clics) { this.audio.clic(t0 + c.pos * s, c.fuerte); fin = Math.max(fin, t0 + (c.pos + 1) * s); }
      this.modo = 'muestra';
      this._enPantalla(fin, () => this.detener());
      this._avisar('estado', { modo: 'muestra' });
      this._pintar();
      return { t0, segundos: fin - t0 };
    }

    async iniciar(modo) {
      const desde = modo === 'guia' ? this.pausa : null;
      this.detener();
      const turno = this._turno;
      await this.audio.despertar();
      if (turno !== this._turno) return; // se detuvo o reinició mientras despertaba el audio
      this.modo = modo;
      this._origen = undefined;
      let inicio = 0;
      if (modo === 'guia') {
        this.tramo = this._tramoActual();
        inicio = desde ?? -this.tramo.previa; // al empezar, un compás de cuenta previa
        this.evaluador = new PS.Evaluador(this.cartucho.notas.filter((n) => this.manos[n.mano]), this.tramo, () => this.transporte.bpm, inicio);
      }
      this.transporte.iniciar(inicio);
      this._avisar('estado', { modo });
      this._pintar();
    }

    // completa: la pieza llegó sola hasta el final.
    detener(completa = false, enPausa = false) {
      this._turno = (this._turno || 0) + 1;
      this.pausa = null;
      if (!this.modo) return;
      this.transporte.detener();
      this.audio.silenciar();
      this._visual = [];
      cancelAnimationFrame(this._cuadro);
      for (const midi of this.teclado.teclas.keys()) this.teclado.desmarcar(midi, 'mano-L', 'mano-R', 'suena');
      const evaluador = this.evaluador;
      this.evaluador = null;
      this.modo = null;
      this._avisar('estado', { modo: null });
      const resultado = evaluador?.resultado(completa);
      if (resultado) {
        this.progreso.registrarResultado(this.cartucho.id, resultado.precision);
        this._avisar('progreso');
      }
      if (completa || (resultado && !enPausa)) this._avisar('fin', { completa, resultado: resultado && { ...resultado, origen: this._origen } });
    }

    _programar(desde, hasta, tiempoDe) {
      const clic = (p, suma) => {
        const t = tiempoDe(p.pos + suma);
        if (this.metronomo || this.modo === 'metronomo' || p.pos + suma < 0) this.audio.clic(t, p.fuerte);
        this._enPantalla(t, () => {
          this._contar(0);
          this._avisar('pulso', { ...p, previa: p.pos + suma < 0 });
        });
      };
      if (this.modo === 'metronomo') {
        PS.pulsosEntre(desde, hasta, this.compas, null).forEach((p) => clic(p, 0));
        return;
      }
      const { a, b, tipo } = this.tramo;
      if (desde < 0) PS.pulsosEntre(desde, Math.min(hasta, 0), tipo, null).forEach((p) => clic(p, 0));
      const fin = this.repite ? Infinity : b - a;
      for (const tr of PS.tramosDeBucle(desde, Math.min(hasta, fin), a, b)) {
        PS.pulsosEntre(tr.desde, tr.hasta, tipo, this.mapa).forEach((p) => clic(p, tr.suma));
        for (const n of this.cartucho.notas) {
          if (!this.manos[n.mano] || n.inicio < tr.desde - 1e-9 || n.inicio >= tr.hasta - 1e-9) continue;
          const t0 = tiempoDe(n.inicio + tr.suma);
          // La nota se corta al cerrar el bucle y termina un poco antes para separar repeticiones.
          const t1 = tiempoDe(Math.min(n.inicio + n.duracion, b) + tr.suma) - 0.03;
          if (this.sonarGuia) this.audio.tocar(n.midi, n.fuerza || 0.65, t0, t1 - t0);
          const clase = `mano-${n.mano}`;
          this._enPantalla(t0, () => {
            this.teclado.mostrar(n.midi);
            this.teclado.marcar(n.midi, clase, n.dedo);
          });
          this._enPantalla(t1, () => this.teclado.desmarcar(n.midi, clase));
        }
      }
      if (hasta >= fin && !this._cerrado()) this._enPantalla(tiempoDe(fin), () => this.detener(true));
    }

    // Evita programar el final más de una vez por reproducción.
    _cerrado() {
      if (this._finDe === this._turno) return true;
      this._finDe = this._turno;
      return false;
    }

    _enPantalla(tiempo, hacer) {
      this._visual.push({ tiempo, hacer, orden: this._orden++ });
      this._visual.sort((x, y) => x.tiempo - y.tiempo || x.orden - y.orden);
    }

    _pintar() {
      const turno = this._turno;
      while (this._visual.length && this._visual[0].tiempo <= this.audio.ahora() - (this.audio.ctx.outputLatency || 0)) {
        this._visual.shift().hacer();
        if (turno !== this._turno) return;
      }
      this._cuadro = requestAnimationFrame(() => this._pintar());
    }
  }

  g.PianoStudioEngine = PianoStudioEngine;
})(globalThis);
