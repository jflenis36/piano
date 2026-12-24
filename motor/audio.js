// Sonido con Web Audio API: piano sintetizado y clic del metrónomo. No usa archivos de audio.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  class Audio {
    constructor() {
      this.ctx = null;
      this.volumen = 0.8;
      this.voces = new Set();
      this.sostenidas = new Map();
    }

    // Debe llamarse desde un toque o clic: los navegadores no permiten sonido antes.
    async despertar() {
      if (!this.ctx) {
        // En iPhone evita que el interruptor de silencio apague el sonido (Safari 16.4 o posterior).
        if (navigator.audioSession) navigator.audioSession.type = 'playback';
        this.ctx = new (g.AudioContext || g.webkitAudioContext)({ latencyHint: 'interactive' });
        this.salida = this.ctx.createGain();
        this.salida.gain.value = this.volumen;
        const limitador = this.ctx.createDynamicsCompressor();
        limitador.threshold.value = -14;
        this.salida.connect(limitador).connect(this.ctx.destination);
        const seno = new Float32Array(14);
        for (let n = 1; n < seno.length; n++) seno[n] = Math.pow(n, -1.35) * (n === 7 ? 0.3 : 1);
        this.onda = this.ctx.createPeriodicWave(new Float32Array(14), seno);
      }
      if (this.ctx.state !== 'running') await this.ctx.resume();
    }

    ahora() {
      return this.ctx ? this.ctx.currentTime : 0;
    }

    fijarVolumen(v) {
      this.volumen = v;
      if (this.ctx) this.salida.gain.setTargetAtTime(v, this.ahora(), 0.02);
    }

    _voz(midi, fuerza, inicio) {
      const { ctx } = this;
      const f = PS.notas.frecuencia(midi);
      const caida = Math.max(0.5, 3.6 * Math.pow(2, (48 - midi) / 24)); // las graves duran más
      const pico = 0.08 + 0.3 * fuerza * fuerza;

      const brillo = ctx.createBiquadFilter();
      brillo.type = 'lowpass';
      const tope = ctx.sampleRate / 2.2;
      brillo.frequency.setValueAtTime(Math.min(tope, f * (3 + 9 * fuerza)), inicio);
      brillo.frequency.setTargetAtTime(Math.min(tope, f * 2.2), inicio, caida * 0.35);

      const cuerpo = ctx.createGain();
      cuerpo.gain.setValueAtTime(0, inicio);
      cuerpo.gain.linearRampToValueAtTime(pico, inicio + 0.004);
      cuerpo.gain.setTargetAtTime(0, inicio + 0.004, caida / 2);

      const apagador = ctx.createGain();
      brillo.connect(cuerpo).connect(apagador).connect(this.salida);

      const osciladores = [-1.5, 1.5].map((cents) => {
        const o = ctx.createOscillator();
        o.setPeriodicWave(this.onda);
        o.frequency.value = f;
        o.detune.value = cents;
        o.connect(brillo);
        o.start(inicio);
        o.stop(inicio + caida * 4);
        return o;
      });
      const voz = { osciladores, apagador };
      this.voces.add(voz);
      osciladores[1].onended = () => {
        this.voces.delete(voz);
        apagador.disconnect();
      };
      return voz;
    }

    _soltar(voz, cuando, suavidad = 0.07) {
      voz.apagador.gain.setTargetAtTime(0, cuando, suavidad);
      voz.osciladores.forEach((o) => o.stop(cuando + suavidad * 8));
    }

    // Nota de duración conocida (guía sonora).
    tocar(midi, fuerza, inicio, duracion) {
      this._soltar(this._voz(midi, fuerza, inicio), inicio + duracion);
    }

    // Seno puro, para comparar frecuencias sin timbre.
    tocarPuro(midi, inicio, duracion) {
      this.tocarHz(PS.notas.frecuencia(midi), inicio, duracion);
    }

    tocarHz(hz, inicio, duracion) {
      const o = this.ctx.createOscillator();
      const v = this.ctx.createGain();
      o.frequency.value = hz;
      v.gain.setValueAtTime(0, inicio);
      v.gain.linearRampToValueAtTime(0.18, inicio + 0.03);
      v.gain.setTargetAtTime(0, inicio + duracion - 0.3, 0.08);
      o.connect(v).connect(this.salida);
      o.start(inicio);
      o.stop(inicio + duracion + 0.3);
      const voz = { osciladores: [o], apagador: v };
      this.voces.add(voz);
      o.onended = () => this.voces.delete(voz);
    }

    // Nota en vivo: suena hasta que se suelta la tecla.
    pulsar(midi, fuerza) {
      if (!this.ctx) return;
      this.liberar(midi);
      this.sostenidas.set(midi, this._voz(midi, fuerza, this.ahora()));
    }

    liberar(midi) {
      const voz = this.sostenidas.get(midi);
      if (!voz) return;
      this._soltar(voz, this.ahora());
      this.sostenidas.delete(midi);
    }

    clic(inicio, fuerte) {
      const o = this.ctx.createOscillator();
      const v = this.ctx.createGain();
      o.frequency.value = fuerte ? 1760 : 1175;
      v.gain.setValueAtTime(fuerte ? 0.35 : 0.2, inicio);
      v.gain.exponentialRampToValueAtTime(0.001, inicio + 0.05);
      o.connect(v).connect(this.salida);
      o.start(inicio);
      o.stop(inicio + 0.06);
      const voz = { osciladores: [o], apagador: v };
      this.voces.add(voz);
      o.onended = () => this.voces.delete(voz);
    }

    // Corta todo, incluso lo ya programado que aún no suena.
    silenciar() {
      for (const voz of this.voces) {
        voz.apagador.gain.cancelScheduledValues(0);
        this._soltar(voz, this.ahora(), 0.02);
      }
      this.sostenidas.clear();
    }
  }

  PS.Audio = Audio;
})(globalThis);
