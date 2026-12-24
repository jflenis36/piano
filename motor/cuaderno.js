// Cuaderno de ideas: graba un motivo corto, lo pasa a pentagrama y lo transforma. Se guarda con tu progreso.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const BLANCAS = [0, 2, 4, 5, 7, 9, 11];
  const enDo = (notas) => notas.every((n) => BLANCAS.includes(n.midi % 12));
  const grado = (m) => Math.floor(m / 12) * 7 + BLANCAS.indexOf(m % 12);
  const deGrado = (k) => 12 * Math.floor(k / 7) + BLANCAS[((k % 7) + 7) % 7];
  const cabe = (notas) => notas.every((n) => PS.notas.enTeclado(n.midi));

  // Ajusta lo tocado a semicorcheas y a una sola voz: cada nota termina, como tarde, cuando empieza la siguiente.
  PS.cuantizar = (crudas, total, paso = 0.25) => {
    const r = (x) => Math.round(x / paso) * paso;
    const l = [];
    for (const n of [...crudas].sort((a, b) => a.inicio - b.inicio)) {
      const inicio = Math.max(0, r(n.inicio));
      if (inicio >= total || l.some((x) => x.inicio === inicio)) continue;
      l.push({ midi: n.midi, inicio, duracion: Math.max(paso, r(n.duracion)) });
    }
    l.forEach((n, i) => { n.duracion = Math.min(n.duracion, (l[i + 1]?.inicio ?? total) - n.inicio); });
    return l;
  };

  // Las cuatro transformaciones de la lección «Desarrollar un motivo». Con solo blancas se mueven por grados; si no, por semitonos.
  PS.transformar = (notas, cual, total) => {
    const blanco = enDo(notas);
    const mover = (n, k) => (blanco ? deGrado(grado(n.midi) + k) : n.midi + 2 * k);
    const espejo = (n) => (blanco ? deGrado(2 * grado(notas[0].midi) - grado(n.midi)) : 2 * notas[0].midi - n.midi);
    const l = {
      secuencia: () => notas.map((n) => ({ ...n, midi: mover(n, 1) })),
      inversion: () => notas.map((n) => ({ ...n, midi: espejo(n) })),
      retrogradacion: () => notas.map((n) => ({ ...n, inicio: total - n.inicio - n.duracion })).reverse(),
      aumentacion: () => notas.map((n) => ({ ...n, inicio: n.inicio * 2, duracion: n.duracion * 2 })),
    }[cual]();
    return cabe(l) ? l : null;
  };
  const NOMBRES = { secuencia: 'Subir un grado', inversion: 'Invertir', retrogradacion: 'De atrás adelante', aumentacion: 'Al doble de lento' };

  class Cuaderno {
    constructor({ raiz, motor, marcoTeclado }) {
      Object.assign(this, { raiz, motor, marcoTeclado });
      raiz.innerHTML = `<div class="tarjeta cuaderno"><div class="fila"><h2>Cuaderno de ideas</h2>
        <label>Compases <select class="c-compases"><option>2</option><option>4</option></select></label>
        <label class="tempo"><output>70</output><input type="range" class="c-bpm" min="40" max="120" value="70" aria-label="Velocidad en BPM"><span>BPM</span></label>
        <button type="button" class="c-grabar principal">Grabar</button><button type="button" class="c-oir">Oír</button></div>
        <p class="aviso-gim" role="status">Graba una idea con las teclas de abajo, o con tu Yamaha si está conectado. Una nota a la vez.</p>
        <div class="hoja-gim c-hoja"></div>
        <div class="fila c-cambios"><span>Transformar:</span>${Object.entries(NOMBRES).map(([k, t]) => `<button type="button" data-t="${k}">${t}</button>`).join('')}<input type="text" class="c-nombre" maxlength="40" placeholder="Nombre de la idea" aria-label="Nombre de la idea"><button type="button" class="c-guardar verde">Guardar</button></div>
        <div class="c-lista"></div></div><div class="sitio-teclado"></div>`;
      this.$ = (s) => raiz.querySelector(s);
      this.partitura = new PS.Partitura(this.$('.c-hoja'));
      this.$('.c-bpm').oninput = (e) => { this.$('.tempo output').value = e.target.value; };
      this.$('.c-grabar').onclick = () => (this.toma ? this._parar(false) : this._grabar());
      this.$('.c-oir').onclick = () => (motor.modo ? motor.detener() : motor.sonar({ bpm: +this.$('.c-bpm').value, notas: this.idea.notas }));
      raiz.querySelectorAll('[data-t]').forEach((b) => {
        b.onclick = () => {
          const l = PS.transformar(this.idea.notas, b.dataset.t, this.idea.compases * 4);
          if (!l) return this._aviso('Esa versión se sale de las 61 teclas.');
          this._poner({ ...this.idea, compases: b.dataset.t === 'aumentacion' ? this.idea.compases * 2 : this.idea.compases, notas: l });
          return this._aviso(`${NOMBRES[b.dataset.t]}. Óyela y decide si la guardas.`);
        };
      });
      this.$('.c-guardar').onclick = () => this._guardar();
      motor.addEventListener('nota', ({ detail }) => this.activo && this.toma && this._nota(detail.midi));
      motor.addEventListener('suelta', ({ detail }) => this.activo && this.toma && this._suelta(detail.midi));
      motor.addEventListener('estado', ({ detail }) => { if (this.activo) this.$('.c-oir').textContent = detail.modo && !this.toma ? 'Detener' : 'Oír'; });
    }

    get lista() { return this.motor.progreso.datos.cuaderno; }

    activar() {
      this.activo = true;
      this.$('.sitio-teclado').append(this.marcoTeclado);
      this.motor.teclado.ampliar(false);
      this._poner(this.idea || null);
      this._listar();
    }

    desactivar() {
      if (this.toma) this._parar(false);
      this.activo = false;
      this.motor.detener();
    }

    _aviso(t) { this.$('.aviso-gim').textContent = t; }

    async _grabar() {
      const bpm = +this.$('.c-bpm').value;
      const compases = +this.$('.c-compases').value;
      const pulsos = 4 + compases * 4;
      const toma = (this.toma = { bpm, compases, notas: [], abiertas: new Map() });
      this.$('.c-grabar').textContent = 'Cancelar';
      const r = await this.motor.sonar({ bpm, clics: Array.from({ length: pulsos }, (_, i) => ({ pos: i, fuerte: i % 4 === 0 })) });
      if (this.toma !== toma || !r) return;
      toma.t0 = r.t0 + (4 * 60) / bpm;
      const cuadro = () => {
        if (this.toma !== toma) return;
        const p = this._pos();
        this._aviso(p < 0 ? `Prepárate: ${Math.max(1, Math.floor(p + 4) + 1)}` : `Grabando: compás ${Math.floor(p / 4) + 1} de ${compases}`);
        if (p >= compases * 4 || !this.motor.modo) this._parar(true);
        else requestAnimationFrame(cuadro);
      };
      cuadro();
    }

    _pos() {
      const { audio } = this.motor;
      return ((audio.ahora() - (audio.ctx.outputLatency || 0) - this.toma.t0) * this.toma.bpm) / 60;
    }

    _nota(midi) {
      if (this.toma.t0 === undefined) return;
      const p = this._pos();
      if (p > -0.25) this.toma.abiertas.set(midi, p);
    }

    _suelta(midi) {
      const a = this.toma.abiertas.get(midi);
      if (a === undefined) return;
      this.toma.abiertas.delete(midi);
      this.toma.notas.push({ midi, inicio: a, duracion: this._pos() - a });
    }

    _parar(completa) {
      const { toma } = this;
      if (completa) for (const m of [...toma.abiertas.keys()]) this._suelta(m);
      this.toma = null;
      this.motor.detener();
      this.$('.c-grabar').textContent = 'Grabar';
      const notas = completa ? PS.cuantizar(toma.notas, toma.compases * 4) : [];
      if (!notas.length) return this._aviso(completa ? 'No llegó ninguna nota. Espera cuatro golpes y toca.' : 'Grabación cancelada.');
      this._poner({ compases: toma.compases, notas });
      return this._aviso('Así quedó escrita. Óyela, transfórmala o guárdala.');
    }

    _poner(idea) {
      this.idea = idea;
      this.raiz.querySelectorAll('.c-cambios button, .c-oir').forEach((b) => { b.disabled = !idea; });
      const hoja = this.$('.c-hoja');
      hoja.replaceChildren();
      if (!idea) return;
      this.partitura = new PS.Partitura(hoja);
      const media = idea.notas.reduce((s, n) => s + n.midi, 0) / idea.notas.length;
      const mano = media < 58 ? 'L' : 'R';
      this.partitura.dibujar({ compas: [4, 4], compases: idea.compases, tonalidad: 'C', solo: mano, notas: idea.notas.map((n) => ({ ...n, mano })) }, { escala: 1.1, cursor: false });
    }

    _guardar() {
      const nombre = this.$('.c-nombre').value.trim() || `Idea ${this.lista.length + 1}`;
      const idea = { id: Date.now(), nombre, bpm: +this.$('.c-bpm').value, compases: this.idea.compases, notas: this.idea.notas };
      this.lista.push(idea);
      this.motor.aprendizaje.tocar(['composicion'], { valor: 1, fuente: 'propia', obra: `idea_${idea.id}` });
      this.$('.c-nombre').value = '';
      this._aviso(this.motor.progreso.persistente ? `«${nombre}» guardada.` : 'No se pudo guardar en este navegador.');
      this._listar();
    }

    _listar() {
      const caja = this.$('.c-lista');
      caja.innerHTML = this.lista.length ? this.lista.map((x, i) => `<div><button type="button" data-i="${i}">${seguro(x.nombre)}</button><button type="button" data-b="${i}" aria-label="Borrar ${seguro(x.nombre)}">×</button></div>`).join('') : '';
      caja.querySelectorAll('[data-i]').forEach((b) => {
        b.onclick = () => {
          const x = this.lista[b.dataset.i];
          this.$('.c-bpm').value = this.$('.tempo output').value = x.bpm;
          this._poner({ compases: x.compases, notas: x.notas });
          this._aviso(`«${x.nombre}»`);
        };
      });
      caja.querySelectorAll('[data-b]').forEach((b) => {
        b.onclick = () => {
          if (b.dataset.seguro !== 'si') { b.dataset.seguro = 'si'; b.textContent = '¿Borrar?'; setTimeout(() => { if (b.isConnected) { b.dataset.seguro = ''; b.textContent = '×'; } }, 3000); return; }
          this.lista.splice(+b.dataset.b, 1);
          this.motor.progreso.guardar();
          this._listar();
        };
      });
    }
  }
  PS.Cuaderno = Cuaderno;
})(globalThis);
