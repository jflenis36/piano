// Escenario 3D único: muestra la escena que corresponde al tema y se muda entre la Ruta y el Estudio Libre.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const ESCENAS = {
    ondas: ['Comparador de Vibraciones', () => PS.Laboratorio],
    teclado: ['Anatomía del Teclado', () => PS.Teclado3D],
    postura: ['Postura y Digitación', () => PS.Postura],
    pentagrama: ['Pentagrama y Teclas', () => PS.Pentagrama3D],
    ritmo: ['Ritmo y Compás', () => PS.Ritmo3D],
  };

  class Escenario {
    constructor(motor, alFallar) {
      Object.assign(this, { motor, alFallar, hechas: {} });
      this.raiz = document.createElement('div');
      this.raiz.className = 'tarjeta laboratorio';
      this.raiz.innerHTML = `<h2 class="escena-titulo"></h2><div class="segmentos pestanas" role="tablist" aria-label="Escenas 3D">${Object.entries(ESCENAS)
        .map(([id, [t]]) => `<button type="button" role="tab" data-escena="${id}">${t}</button>`).join('')}</div>`;
      this.raiz.querySelectorAll('[data-escena]').forEach((b) => { b.onclick = () => this.mostrar({ tipo: b.dataset.escena }); });
    }

    // conPestanas: en el Estudio Libre se puede pasar de una escena a otra.
    mudar(sitio, conPestanas) {
      sitio.append(this.raiz);
      this.raiz.querySelector('.pestanas').hidden = !conPestanas;
      this.raiz.querySelector('.escena-titulo').hidden = conPestanas;
    }

    mostrar({ tipo, ...config }) {
      const [titulo, clase] = ESCENAS[tipo];
      this.raiz.querySelector('.escena-titulo').textContent = titulo;
      this.raiz.querySelectorAll('[data-escena]').forEach((b) => b.setAttribute('aria-selected', b.dataset.escena === tipo));
      let e = this.hechas[tipo];
      if (!e) {
        const caja = document.createElement('div');
        caja.className = 'lab';
        this.raiz.append(caja);
        e = this.hechas[tipo] = { caja, escena: new (clase())(caja, this.motor) };
      }
      for (const [k, x] of Object.entries(this.hechas)) {
        x.caja.hidden = k !== tipo;
        if (k !== tipo) x.escena.pausar();
      }
      this.actual = e.escena;
      e.escena.poner(config);
      if (this.encendido) this.activar();
    }

    activar() {
      this.encendido = true;
      const e = this.actual;
      e?.activar().then(() => { if (!this.encendido || this.actual !== e) e.pausar(); }).catch((x) => this.alFallar(x.message));
    }

    pausar() {
      this.encendido = false;
      this.actual?.pausar();
    }

    oir() {
      this.actual?.oir();
    }
  }
  PS.escenas = ESCENAS;
  PS.Escenario = Escenario;
})(globalThis);
