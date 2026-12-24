// Teclado cenital de 61 teclas (C2 a C7), táctil y con varios dedos a la vez.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const BLANCAS = 36;
  const VENTANA = 15; // blancas visibles en vista ampliada: dos octavas

  class Teclado {
    constructor(marco, { alPulsar, alSoltar }) {
      this.marco = marco;
      this.alPulsar = alPulsar;
      this.alSoltar = alSoltar;
      this.teclas = new Map();
      this.dedos = new Map(); // puntero -> nota
      this.ampliado = false;
      this.primera = 14; // blanca inicial al ampliar: C4

      this._geo = new Map(PS.notas.geometria().map((t) => [t.midi, t]));
      this.cama = document.createElement('div');
      this.cama.className = 'cama';
      for (const t of this._geo.values()) {
        const el = document.createElement('div');
        el.className = 'tecla ' + (t.negra ? 'negra' : 'blanca') + (t.midi === 60 ? ' central' : '');
        el.dataset.midi = t.midi;
        el.style.left = `${(t.x / BLANCAS) * 100}%`;
        el.style.width = `${(t.ancho / BLANCAS) * 100}%`;
        el.innerHTML = '<b class="dedo"></b><span class="nombre"></span>';
        this.teclas.set(t.midi, el);
        this.cama.append(el);
      }
      marco.append(this.cama);

      marco.addEventListener('pointerdown', (e) => {
        if (e.button) return;
        e.preventDefault();
        marco.setPointerCapture(e.pointerId);
        this._mover(e);
      });
      marco.addEventListener('pointermove', (e) => this.dedos.has(e.pointerId) && this._mover(e));
      for (const fin of ['pointerup', 'pointercancel', 'lostpointercapture'])
        marco.addEventListener(fin, (e) => this._cambiar(e.pointerId, undefined));
      marco.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    _mover(e) {
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.tecla');
      const caja = el?.getBoundingClientRect();
      // Más cerca del borde inferior de la tecla, más fuerte: como la palanca real.
      const fuerza = el ? 0.4 + 0.5 * ((e.clientY - caja.top) / caja.height) : 0;
      this._cambiar(e.pointerId, el ? Number(el.dataset.midi) : null, fuerza);
    }

    // midi: nota nueva, null si el dedo está fuera de las teclas, undefined si se levantó.
    _cambiar(puntero, midi, fuerza) {
      const antes = this.dedos.get(puntero);
      if (midi === undefined) this.dedos.delete(puntero);
      else this.dedos.set(puntero, midi);
      if (antes === midi) return;
      const enUso = (n) => [...this.dedos].some(([p, m]) => p !== puntero && m === n);
      if (antes != null && !enUso(antes)) this.alSoltar(antes);
      if (midi != null && !enUso(midi)) this.alPulsar(midi, fuerza);
    }

    // clase: 'libre', 'correcta', 'mano-L' o 'mano-R'
    marcar(midi, clase, dedo) {
      const el = this.teclas.get(midi);
      if (!el) return;
      el.classList.add(clase);
      if (dedo) el.querySelector('.dedo').textContent = dedo;
    }

    desmarcar(midi, ...clases) {
      const el = this.teclas.get(midi);
      if (!el) return;
      el.classList.remove(...clases);
      if (clases.some((c) => c.startsWith('mano'))) el.querySelector('.dedo').textContent = '';
    }

    // Centro y ancho de una tecla en píxeles dentro del marco, con o sin ampliación.
    lugar(midi) {
      const t = this._geo.get(midi);
      const blanca = this.marco.clientWidth / (this.ampliado ? VENTANA : BLANCAS);
      return { x: (t.x - (this.ampliado ? this.primera : 0)) * blanca, ancho: t.ancho * blanca, negra: t.negra };
    }

    rotular(sistema) {
      for (const [midi, el] of this.teclas)
        el.querySelector('.nombre').textContent =
          sistema === 'ninguno' || PS.notas.esNegra(midi) ? '' : PS.notas.nombre(midi, sistema);
    }

    ampliar(si) {
      this.ampliado = si;
      this._ubicar();
    }

    // Mueve la vista ampliada en octavas.
    desplazar(octavas) {
      this.primera = Math.max(0, Math.min(BLANCAS - VENTANA, this.primera + octavas * 7));
      this._ubicar();
    }

    // Si la nota queda fuera de la vista ampliada, la trae.
    mostrar(midi) {
      if (!this.ampliado) return;
      const blanca = Math.floor(this._geo.get(midi).x);
      if (blanca >= this.primera && blanca < this.primera + VENTANA) return;
      this.primera = Math.max(0, Math.min(BLANCAS - VENTANA, Math.floor(blanca / 7) * 7));
      this._ubicar();
    }

    _ubicar() {
      this.marco.classList.toggle('ampliado', this.ampliado);
      this.cama.style.width = this.ampliado ? `${(BLANCAS / VENTANA) * 100}%` : '';
      this.cama.style.transform = this.ampliado ? `translateX(${(-this.primera / BLANCAS) * 100}%)` : '';
    }
  }

  PS.Teclado = Teclado;
})(globalThis);
