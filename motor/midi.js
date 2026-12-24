// Entrada USB-MIDI (WebMIDI). Safari en iPhone y iPad no la ofrece: ahí queda el Modo Atril.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  // Traduce un mensaje MIDI a { pulsa, midi, fuerza, canal }, o null si no es una nota.
  function leerMensaje([estado, midi, velocidad] = []) {
    const orden = estado & 0xf0;
    if (orden !== 0x90 && orden !== 0x80) return null;
    return { pulsa: orden === 0x90 && velocidad > 0, midi, fuerza: velocidad / 127, canal: estado & 0x0f };
  }

  class Midi {
    constructor({ alPulsar, alSoltar, alCambiar }) {
      Object.assign(this, { alPulsar, alSoltar, alCambiar });
      this.disponible = typeof navigator !== 'undefined' && !!navigator.requestMIDIAccess;
      this.pulsadas = new Map(); // nota -> canales que la mantienen (DUAL puede enviar dos)
    }

    // Reconecta sin preguntar solo si el permiso ya se dio antes.
    async reconectar() {
      if (!this.disponible) return;
      try {
        const p = await navigator.permissions.query({ name: 'midi' });
        if (p.state === 'granted') await this.conectar();
      } catch { /* el botón de conexión sigue disponible */ }
    }

    async conectar() {
      if (!this.acceso) {
        this.acceso = await navigator.requestMIDIAccess();
        this.acceso.onstatechange = () => this._escuchar();
      }
      this._escuchar();
    }

    _escuchar() {
      const entradas = [...this.acceso.inputs.values()].filter((e) => e.state === 'connected');
      entradas.forEach((e) => { e.onmidimessage = (m) => this._recibir(m.data); });
      if (!entradas.length) {
        for (const midi of this.pulsadas.keys()) this.alSoltar(midi);
        this.pulsadas.clear();
      }
      this.conectado = entradas.length > 0;
      this.alCambiar(entradas.map((e) => e.name));
    }

    _recibir(datos) {
      const m = leerMensaje(datos);
      if (!m) return;
      const canales = this.pulsadas.get(m.midi) || new Set();
      if (m.pulsa) {
        const nueva = canales.size === 0;
        canales.add(m.canal);
        this.pulsadas.set(m.midi, canales);
        if (nueva) this.alPulsar(m.midi, m.fuerza);
      } else if (canales.delete(m.canal) && canales.size === 0) {
        this.pulsadas.delete(m.midi);
        this.alSoltar(m.midi);
      }
    }
  }

  PS.leerMensajeMidi = leerMensaje;
  PS.Midi = Midi;
})(globalThis);
