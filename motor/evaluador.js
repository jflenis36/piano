// Compara lo que tocas (USB-MIDI o teclas en pantalla) con lo que pide la guía.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const MARGEN = 0.35; // segundos de tolerancia para dar una nota por tocada
  const A_TIEMPO = 0.12;

  class Evaluador {
    // inicio: posición lineal desde la que se empieza a pedir notas.
    constructor(notas, { a, b }, bpm, inicio) {
      this.notas = notas.filter((n) => n.inicio >= a && n.inicio < b);
      Object.assign(this, { a, b, bpm, vuelta: 0 });
      this.libres = new Set(this.notas.filter((n) => n.inicio - a >= inicio - 1e-9));
      this.total = { pedidas: 0, acertadas: 0, aTiempo: 0, duracionBien: 0, deMas: 0, fuerzas: [] };
      this.abiertas = new Map();
      this.tocado = false;
    }

    // Da por perdidas las notas que ya pasaron.
    _avanzar(p) {
      if (p.vuelta > this.vuelta) {
        this.total.pedidas += this.libres.size;
        this.libres = new Set(this.notas);
        this.vuelta = p.vuelta;
      }
      const limite = p.pieza - (MARGEN * this.bpm()) / 60;
      for (const n of this.libres) {
        if (n.inicio >= limite) continue;
        this.libres.delete(n);
        this.total.pedidas++;
      }
    }

    pulsar(midi, fuerza, p) {
      this.tocado = true;
      this._avanzar(p);
      const seg = (n) => Math.abs(n.inicio - p.pieza) * (60 / this.bpm());
      const n = [...this.libres].filter((x) => x.midi === midi && seg(x) <= MARGEN).sort((x, y) => seg(x) - seg(y))[0];
      if (!n) {
        this.total.deMas++;
        return false;
      }
      this.libres.delete(n);
      this.total.pedidas++;
      this.total.acertadas++;
      if (seg(n) <= A_TIEMPO) this.total.aTiempo++;
      this.total.fuerzas.push(fuerza);
      this.abiertas.set(midi, { n, desde: p.lineal });
      return true;
    }

    soltar(midi, p) {
      const x = this.abiertas.get(midi);
      if (!x || !p) return;
      this.abiertas.delete(midi);
      const parte = (p.lineal - x.desde) / x.n.duracion;
      if (parte > 0.55 && parte < 1.45) this.total.duracionBien++;
    }

    // null si no se tocó nada: en Modo Atril la app no oye el piano y no inventa una nota.
    resultado(completa) {
      if (!this.tocado) return null;
      const t = this.total;
      const pedidas = t.pedidas + (completa ? this.libres.size : 0);
      if (!pedidas) return null;
      const media = t.fuerzas.reduce((s, f) => s + f, 0) / (t.fuerzas.length || 1);
      return { ...t, pedidas, precision: t.acertadas / Math.max(pedidas, t.acertadas + t.deMas), fuerza: media };
    }
  }

  PS.Evaluador = Evaluador;
})(globalThis);
