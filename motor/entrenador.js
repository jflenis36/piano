// Sesión de preguntas: muestra cada reto, lo comprueba y deja la evidencia en el modelo de aprendizaje.
// guiada: con nombres, pistas y segundo intento. Sin guía: un intento y nada escrito en las teclas.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  class Entrenador {
    constructor(motor, marcoTeclado) {
      Object.assign(this, { motor, marcoTeclado });
      const raiz = (this.raiz = document.createElement('div'));
      raiz.className = 'entrenador';
      raiz.innerHTML = `
        <div class="e-cabeza"><span class="e-modo"></span><div class="e-puntos" aria-hidden="true"></div><span class="e-cuenta"></span></div>
        <div class="e-centro">
          <h2 class="e-enunciado"></h2>
          <div class="e-figura"></div>
          <div class="e-respuesta"></div>
          <p class="e-dice" role="status"></p>
        </div>
        <div class="fila acciones e-acciones"></div>
        <div class="sitio-teclado"></div>`;
      this.$ = (s) => raiz.querySelector(s);
      motor.addEventListener('nota', ({ detail }) => this.activa && this._tecla(detail.midi));
      g.addEventListener('keydown', (e) => {
        if (!this.activa || e.code !== 'Space' || !this.golpes) return;
        e.preventDefault();
        if (!e.repeat) this._golpe();
      });
      let espera;
      new ResizeObserver(() => { clearTimeout(espera); espera = setTimeout(() => this.activa && this._figura(), 150); }).observe(raiz);
    }

    // preguntas: [{ comp, reto: [tipo, params] | objeto listo }]
    empezar({ preguntas, guiada = false, alTerminar }) {
      this.desactivar();
      Object.assign(this, { preguntas, guiada, alTerminar, i: -1, cuentas: {}, historial: [] });
      this.activa = true;
      this.$('.sitio-teclado').append(this.marcoTeclado);
      this.siguiente();
    }

    desactivar() {
      if (!this.activa) return;
      this.activa = false;
      clearTimeout(this.reloj);
      this.golpes = null;
      this._cerrarCuentas();
      this.motor.detener();
      this._limpiar();
      this.motor.teclado.ampliar(false);
      this.motor.teclado.rotular(this.motor.progreso.datos.ajustes.nombres || 'letra');
    }

    // Las sesiones a medias también cuentan: cada respuesta ya dada es una evidencia.
    _cerrarCuentas() {
      if (this.guiada) this.motor.progreso.guardar();
      else for (const [id, c] of Object.entries(this.cuentas || {})) this.motor.aprendizaje.cerrarSesion(id, c);
      this.cuentas = {};
    }

    _limpiar() {
      for (const m of this.motor.teclado.teclas.keys()) this.motor.teclado.desmarcar(m, 'respuesta', 'fallo', 'marcada', 'suena');
    }

    siguiente() {
      this.motor.detener();
      this.golpes = null;
      clearTimeout(this.reloj);
      this.i++;
      if (this.i >= this.preguntas.length) return this._fin();
      const p = this.preguntas[this.i];
      this.comp = p.comp;
      this.reto = p.reto.enunciado ? p.reto : PS.generarReto(p.reto);
      Object.assign(this, { resuelto: false, ayuda: this.guiada, fallos: 0, dadas: [], oculta: false });
      this._pintar();
      return undefined;
    }

    _pintar() {
      const { reto, $ } = this;
      const { respuesta: a } = reto;
      const n = this.preguntas.length;
      this._limpiar();
      $('.e-modo').textContent = this.guiada ? 'Con ayuda' : 'Sin ayuda';
      $('.e-puntos').innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < this.i ? (this.historial[i] ? 'bien' : 'mal') : i === this.i ? 'ahora' : ''}"></i>`).join('');
      $('.e-cuenta').textContent = `${this.i + 1} de ${n}`;
      $('.e-enunciado').textContent = reto.enunciado;
      this._dice('');
      const caja = $('.e-respuesta');
      caja.className = `e-respuesta${a.hojas ? ' con-hojas' : ''}`;
      caja.replaceChildren();
      const usaTeclas = a.modo === 'teclas' || reto.figura?.teclas;
      this.raiz.classList.toggle('con-teclado', !!usaTeclas);
      if (usaTeclas) this._teclado();
      if (a.modo === 'opciones') a.opciones.forEach((t, k) => {
        const b = Object.assign(document.createElement('button'), { type: 'button', textContent: a.hojas ? '' : t });
        b.dataset.op = k;
        if (a.hojas) b.innerHTML = `<b>${seguro(t)}</b><div class="mini-hoja"></div>`;
        b.onclick = () => this._elegir(k);
        caja.append(b);
      });
      if (a.modo === 'ritmo') {
        const b = Object.assign(document.createElement('button'), { type: 'button', className: 'golpe', textContent: 'Empezar' });
        b.onpointerdown = (e) => { e.preventDefault(); if (this.golpes) this._golpe(); };
        b.onclick = () => { if (!this.golpes && !this.resuelto) this._contarRitmo(); };
        caja.append(b);
      }
      this._figura();
      this._acciones();
      if (reto.figura?.ocultar) {
        this.reloj = setTimeout(() => { this.oculta = true; this._figura(); this._dice('Ahora de memoria.'); }, reto.figura.ocultar * 1000);
      }
      if (reto.suena) this.reloj = setTimeout(() => this.oir(), 350);
    }

    _teclado() {
      const { teclado, progreso } = this.motor;
      const { figura, respuesta: a, tipo } = this.reto;
      const usadas = [...(figura?.teclas || []), ...(a.metas || [])];
      const [lo, hi] = [Math.min(...usadas), Math.max(...usadas)];
      const base = Math.max(0, Math.min(21, (Math.floor(lo / 12) - 3) * 7));
      const completo = (a.modo === 'teclas' && !a.libre && !figura?.teclas?.length) || tipo === 'nota_tecla' || hi >= 36 + ((base / 7) * 12) + 25;
      teclado.primera = base;
      teclado.ampliar(!completo);
      teclado.rotular(this.guiada && tipo !== 'nota_tecla' ? progreso.datos.ajustes.nombres || 'letra' : 'ninguno');
      figura?.teclas?.forEach((m) => teclado.marcar(m, 'marcada'));
    }

    _figura() {
      const caja = this.$('.e-figura');
      const f = this.reto?.figura;
      caja.replaceChildren();
      caja.hidden = !f?.hoja && !f?.texto;
      if (this.oculta && !this.resuelto) { caja.innerHTML = '<p class="tenue">La partitura está oculta.</p>'; return; }
      if (f?.texto) caja.innerHTML = `<p class="e-texto">${seguro(f.texto)}</p>`;
      if (f?.hoja) {
        const h = document.createElement('div');
        caja.append(h);
        const largo = f.hoja.notas.length;
        h.style.width = `${Math.min(caja.clientWidth, Math.max(300, 200 + largo * 62))}px`;
        new PS.Partitura(h).dibujar(f.hoja, { escala: 1.25, cursor: false });
      }
      this.raiz.querySelectorAll('.mini-hoja').forEach((d, k) => { d.replaceChildren(); new PS.Partitura(d).dibujar(this.reto.respuesta.hojas[k], { escala: 0.95, cursor: false }); });
    }

    _acciones() {
      const { reto } = this;
      const b = (t, fn, clase = '') => { const x = Object.assign(document.createElement('button'), { type: 'button', textContent: t, className: clase }); x.onclick = fn; return x; };
      const lista = [];
      const audio = reto.suena || (this.resuelto && reto.suenaDespues) || ((this.guiada || this.resuelto) && reto.suenaGuia);
      if (audio) lista.push(b(reto.suena ? 'Oír otra vez' : 'Oír cómo suena', () => this.oir()));
      if (!this.resuelto) {
        if (!this.pistaVista) lista.push(b(this.guiada ? 'Pista' : 'Pedir pista (cuenta como ayuda)', () => { this.ayuda = true; this._dice(reto.pista, 'pista'); }));
        lista.push(b('No lo sé', () => this._resolver(false, 'Está bien no saberlo.')));
      } else lista.push(b(this.i + 1 < this.preguntas.length ? 'Siguiente' : 'Ver resultado', () => this.siguiente(), 'principal sigue'));
      this.$('.e-acciones').replaceChildren(...lista);
      if (this.resuelto) this.$('.sigue').focus({ preventScroll: true });
    }

    oir() {
      const { reto } = this;
      const s = reto.suena || (this.resuelto && reto.suenaDespues) || reto.suenaGuia;
      // En los retos de oído las teclas no se encienden hasta haber respondido.
      if (s) this.motor.sonar(s, { luz: this.resuelto && this.raiz.classList.contains('con-teclado') });
    }

    _dice(t, clase = '') {
      const d = this.$('.e-dice');
      d.textContent = t;
      d.dataset.clase = clase;
    }

    _elegir(k) {
      if (this.resuelto) return;
      const { respuesta: a } = this.reto;
      const b = this.$(`[data-op="${k}"]`);
      if (k === a.correcta) return this._resolver(true);
      b.classList.add('mal');
      if (this.guiada && !this.fallos) {
        b.disabled = true;
        return this._fallar();
      }
      return this._resolver(false);
    }

    // Primer error con ayuda: se anota, se da la pista y se intenta de nuevo.
    _fallar() {
      this.fallos++;
      this._anotar(false);
      this._dice(`Todavía no. ${this.reto.pista}`, 'mal');
    }

    _tecla(midi) {
      const { respuesta: a } = this.reto || {};
      if (this.resuelto || a?.modo !== 'teclas') return;
      const { teclado } = this.motor;
      const igual = (x, y) => (a.libre ? x % 12 === y % 12 : x === y);
      const pendientes = a.orden ? [a.metas[this.dadas.length]] : a.metas.filter((m) => !this.dadas.some((d) => igual(d, m)));
      if (pendientes.some((m) => igual(m, midi))) {
        this.dadas.push(midi);
        teclado.marcar(midi, 'respuesta');
        if (this.dadas.length === a.metas.length) this._resolver(true);
        return;
      }
      if (!a.orden && this.dadas.some((d) => igual(d, midi))) return; // tecla correcta repetida
      if (a.orden && !this.dadas.length && this.reto.figura?.teclas?.includes(midi)) return;
      teclado.marcar(midi, 'fallo');
      setTimeout(() => teclado.desmarcar(midi, 'fallo'), 700);
      if (this.guiada && this.fallos < 2) {
        if (!this.fallos) this._fallar();
        else { this.fallos++; this._dice(`Esa no era. ${this.reto.pista}`, 'mal'); }
        if (a.orden) { this.dadas = []; for (const m of a.metas) teclado.desmarcar(m, 'respuesta'); }
        return;
      }
      this._resolver(false);
    }

    // --- Ritmo: el botón se compara con el reloj del audio. ---
    async _contarRitmo() {
      const { bpm, cuenta, total } = this.reto.respuesta;
      const turno = this.i;
      const { t0 } = (await this.motor.sonar({ bpm, clics: Array.from({ length: cuenta + total }, (_, i) => ({ pos: i, fuerte: i % cuenta === 0 })) })) || {};
      if (!t0 || turno !== this.i || !this.activa) return;
      const b = this.$('.golpe');
      this.golpes = [];
      this.inicioRitmo = t0 + (cuenta * 60) / bpm;
      b.textContent = 'Cuenta…';
      const s = 60 / bpm;
      const cuadro = () => {
        if (!this.golpes || turno !== this.i) return;
        const p = Math.floor((this.motor.audio.ahora() - t0) / s);
        const texto = p < 0 ? 'Prepárate' : p < cuenta ? `Prepárate: ${p + 1}` : `Toca aquí · ${((p - cuenta) % cuenta) + 1}`;
        if (b.textContent !== texto) b.textContent = texto;
        if (this.motor.audio.ahora() > this.inicioRitmo + (total + 0.3) * s) return this._finRitmo();
        requestAnimationFrame(cuadro);
      };
      cuadro();
    }

    _golpe() {
      const { audio } = this.motor;
      this.golpes.push(audio.ahora() - (audio.ctx.outputLatency || 0) - this.inicioRitmo);
      audio.tocar(71, 0.5, audio.ahora(), 0.15);
      const b = this.$('.golpe');
      b.classList.add('pulsado');
      setTimeout(() => b.classList.remove('pulsado'), 90);
    }

    _finRitmo() {
      const { tiempos, bpm } = this.reto.respuesta;
      const golpes = this.golpes.filter((x) => x > -0.3);
      this.golpes = null;
      this.motor.detener();
      const j = PS.juzgarRitmo(golpes, tiempos.map((t) => (t * 60) / bpm));
      const ms = Math.round(Math.abs(j.media) * 1000);
      const texto = `${j.bien} de ${j.pedidos} golpes a tiempo${j.deMas ? `, ${j.deMas} de más` : ''}.${j.bien > 1 ? (ms < 25 ? ' Vas clavado con el pulso.' : ` En promedio vas ${ms} ms ${j.media > 0 ? 'tarde' : 'adelantado'}.`) : ''}`;
      if (!j.ok && this.guiada && !this.fallos) {
        this._fallar();
        this._dice(`${texto} Óyelo una vez y repite.`, 'mal');
        this.$('.golpe').textContent = 'Empezar otra vez';
        return;
      }
      this.$('.golpe').disabled = true;
      this._resolver(j.ok, texto);
    }

    _anotar(ok) {
      const { reto, comp } = this;
      this.motor.aprendizaje.responder(comp, { ok, ayuda: this.ayuda, tipo: reto.tipo, item: reto.item, error: reto.error });
      this.motor._contar(0);
      if (this.ayuda && !this.guiada) return; // con pista cuenta como práctica, no como prueba
      const c = (this.cuentas[comp] = this.cuentas[comp] || { ok: 0, n: 0 });
      c.n++;
      if (ok) c.ok++;
    }

    _resolver(ok, texto = '') {
      if (this.resuelto) return;
      this.resuelto = true;
      clearTimeout(this.reloj);
      const { reto } = this;
      const { respuesta: a } = reto;
      if (!(this.fallos && !ok)) this._anotar(ok);
      this.historial[this.i] = ok && !this.fallos;
      (this.detalle = this.detalle || []).push({ comp: this.comp, ok: ok && !this.fallos, ayuda: this.ayuda, error: reto.error });
      if (a.modo === 'opciones') this.raiz.querySelectorAll('[data-op]').forEach((b) => { b.disabled = true; if (+b.dataset.op === a.correcta) b.classList.add('bien'); });
      if (a.modo === 'teclas') a.metas.forEach((m) => { if (ok) return; if (!a.libre || !this.dadas.some((d) => d % 12 === m % 12)) this.motor.teclado.marcar(m, 'respuesta'); });
      this._figura();
      this._dice([ok ? (this.fallos ? 'Ahora sí.' : '¡Correcto!') : 'No era esa.', texto, reto.porque].filter(Boolean).join(' '), ok ? 'bien' : 'mal');
      this._acciones();
      if (reto.suenaDespues && !reto.suena) this.oir();
    }

    _fin() {
      const bien = this.historial.filter(Boolean).length;
      const n = this.preguntas.length;
      const errores = {};
      for (const d of this.detalle || []) if (!d.ok) errores[d.error] = (errores[d.error] || 0) + 1;
      const peor = Object.entries(errores).sort((a, b) => b[1] - a[1])[0];
      const detalle = this.detalle || [];
      this.detalle = [];
      this.desactivar();
      this.alTerminar({ bien, n, detalle, peor: peor && peor[1] > 1 ? peor[0] : null });
    }
  }

  // Arma una sesión con casos nuevos: alterna competencias y, dentro de cada una, sus tipos. Prefiere los tipos menos demostrados.
  PS.armarSesion = (aprendizaje, ids, porCada, r = Math.random) => {
    const salida = [];
    for (let k = 0; k < porCada; k++) for (const id of ids) {
      const { retos } = aprendizaje.catalogo.get(id);
      const hechos = aprendizaje.ficha(id)?.tipos || {};
      const orden = retos.map((x, i) => [x, i]).sort((a, b) => (hechos[a[0][0]] || 0) - (hechos[b[0][0]] || 0) || a[1] - b[1]).map((x) => x[0]);
      let reto = orden[k % orden.length];
      if (reto[0] === 'concepto') reto = PS.preguntaDe(id, r) || orden.find((x) => x[0] !== 'concepto');
      if (reto) salida.push({ comp: id, reto });
    }
    // Sin preguntas conceptuales repetidas en la misma sesión.
    const vistas = new Set();
    return salida.filter(({ reto }) => !reto.item || (!vistas.has(reto.item) && vistas.add(reto.item)));
  };
  // Una pregunta escrita de las lecciones que trabajan esa competencia.
  PS.preguntaDe = (id, r = Math.random) => {
    const banco = PS.preguntasDe(id);
    return banco.length ? PS.retoConcepto(...banco[Math.floor(r() * banco.length)], r) : null;
  };

  PS.Entrenador = Entrenador;
})(globalThis);
