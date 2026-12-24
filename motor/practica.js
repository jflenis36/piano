// Escenario de práctica de las fases 2 y 5: controles, pentagrama, cascada y teclado.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const ICONO = {
    tocar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    inicio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h3v14H5zM20 5v14L9 12z"/></svg>',
  };
  const VISTAS = [['ambas', 'Cascada + Pentagrama'], ['cascada', 'Solo Cascada'], ['partitura', 'Solo Partitura']];

  class Practica {
    // extremo: elemento propio de la fase (selector de rutina o de pieza) que va al inicio de los controles.
    constructor(motor, { marcoTeclado, conVistas, extremo, bpm: [min, max] }) {
      this.motor = motor;
      this.marcoTeclado = marcoTeclado;
      this.vista = 'ambas';
      this.hechas = new Set();
      const raiz = (this.raiz = document.createElement('div'));
      raiz.className = 'practica';
      raiz.innerHTML = `
        <div class="controles">
          <div class="grupo extremo"></div>
          <div class="segmentos manos" role="group" aria-label="Mano">
            <button type="button" data-mano="L">Mano Izquierda (L)</button>
            <button type="button" data-mano="R">Mano Derecha (R)</button>
            <button type="button" data-mano="LR">${conVistas ? 'Juntas' : 'Ambas Juntas'} (L+R)</button>
          </div>
          ${conVistas ? `<select class="vista" aria-label="Vista">${VISTAS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>` : ''}
          <div class="grupo transporte">
            <button type="button" class="icono volver" aria-label="Volver al inicio">${ICONO.inicio}</button>
            <button type="button" class="tocar">${ICONO.tocar}<span>Play</span></button>
          </div>
          <label class="tempo"><output></output><input type="range" min="${min}" max="${max}" aria-label="Velocidad en BPM"><span>BPM</span></label>
          <div class="grupo bucle">
            <label class="llave"><input type="checkbox" class="repetir"><span>Bucle</span></label>
            <label>del <select class="desde" aria-label="Desde el compás"></select></label>
            <label>al <select class="hasta" aria-label="Hasta el compás"></select></label>
          </div>
          <label class="llave"><input type="checkbox" class="clic" checked><span>Metrónomo</span></label>
          <label class="llave"><input type="checkbox" class="guia" checked><span>Sonido guía</span></label>
          <i class="corte"></i>
          <button type="button" class="ampliar">Ampliar teclas</button>
        </div>
        <div class="hoja"></div>
        <div class="canal"><canvas></canvas><p class="letrero" role="status"></p></div>
        <div class="sitio-teclado"></div>
        <div class="resultado" hidden></div>`;
      const $ = (s) => raiz.querySelector(s);
      this.$ = $;
      $('.extremo').append(extremo);
      this.partitura = new PS.Partitura($('.hoja'));
      this.cascada = new PS.Cascada($('canvas'), motor.teclado);

      raiz.querySelectorAll('[data-mano]').forEach((b) => { b.onclick = () => this.elegirMano(b.dataset.mano); });
      $('.tocar').onclick = () => (motor.modo === 'guia' ? motor.pausar() : motor.iniciar('guia'));
      $('.volver').onclick = () => { motor.detener(); this._soltarPausa(); };
      $('.tempo input').oninput = (e) => { motor.transporte.cambiarBpm(+e.target.value); $('.tempo output').value = e.target.value; };
      $('.clic').onchange = (e) => { motor.metronomo = e.target.checked; };
      $('.guia').onchange = (e) => { motor.sonarGuia = e.target.checked; };
      $('.repetir').onchange = $('.desde').onchange = $('.hasta').onchange = (e) => this._bucle(e.target);
      $('.ampliar').onclick = () => { motor.teclado.ampliar(!motor.teclado.ampliado); this._rotuloAmpliar(); };
      if (conVistas) $('.vista').onchange = (e) => { this.vista = e.target.value; this._acomodar(); };

      const si = (fn) => (e) => this.activa && fn(e.detail);
      motor.addEventListener('estado', si(() => this._estado()));
      motor.addEventListener('pulso', si((p) => this._letrero(p.previa ? String(p.pulso) : '')));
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
      if (this.cartucho) this.cargar(this.cartucho, true);
      const cuadro = () => {
        if (!this.activa) return;
        this._pintar();
        requestAnimationFrame(cuadro);
      };
      requestAnimationFrame(cuadro);
    }

    desactivar() {
      this.activa = false;
      this.motor.detener();
    }

    cargar(cartucho, mismo = false) {
      const { motor, $ } = this;
      if (!mismo || this.cartucho !== cartucho) this.hechas.clear();
      this.cartucho = cartucho;
      this.raiz.classList.toggle('sin-pieza', !cartucho);
      motor.detener();
      if (!cartucho || !this.activa) return;
      const bpm = mismo ? motor.transporte.bpm : cartucho.bpm;
      motor.insertar(cartucho);
      const barra = $('.tempo input');
      motor.transporte.cambiarBpm(Math.max(+barra.min, Math.min(+barra.max, mismo ? +barra.value || bpm : bpm)));
      barra.value = $('.tempo output').value = motor.transporte.bpm;
      for (const s of ['.desde', '.hasta']) $(s).replaceChildren(...motor.mapa.map((c) => new Option(c.numero)));
      $('.hasta').value = Math.min(4, motor.mapa.length);
      $('.repetir').checked = false;
      this._bucle($('.repetir'));
      this.cascada.preparar(motor.cartucho, motor.mapa);
      const hay = { L: cartucho.notas.some((n) => n.mano === 'L'), R: cartucho.notas.some((n) => n.mano === 'R') };
      this.raiz.querySelectorAll('[data-mano]').forEach((b) => { b.disabled = [...b.dataset.mano].some((m) => !hay[m]); });
      this.elegirMano(hay.L ? 'L' : 'R');
      this._acomodar();
    }

    elegirMano(cual) {
      this.mano = cual;
      this.motor.detener();
      this.motor.manos = { L: cual.includes('L'), R: cual.includes('R') };
      this.raiz.querySelectorAll('[data-mano]').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.mano === cual);
        b.classList.toggle('hecha', this.hechas.has(b.dataset.mano));
      });
      this.$('.resultado').hidden = true;
      this._soltarPausa();
      this._partitura();
    }

    _acomodar() {
      this.raiz.dataset.vista = this.vista;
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
      this.cascada.repite = !!this.motor.bucle;
      if (this.vista !== 'partitura') this.cascada.dibujar(p, this.motor.manos);
      if (this.vista !== 'cascada') this.partitura.mover(Math.max(p.a, p.pieza));
      const ev = this.motor.evaluador;
      if (ev?.tocado && p.lineal > 0) this._letrero(`${ev.total.acertadas} de ${ev.total.pedidas}`, true);
    }

    _bucle(quien) {
      const { $, motor } = this;
      const si = $('.repetir').checked;
      const [d, h] = [$('.desde'), $('.hasta')];
      if (quien !== $('.repetir') && !si) $('.repetir').checked = true;
      if (+d.value > +h.value) (quien === d ? h : d).value = quien.value;
      if ($('.repetir').checked) motor.fijarBucle(+d.value, +h.value);
      else motor.fijarBucle();
      motor.pausa = null;
    }

    // Ficha breve sobre la pieza, en la misma tarjeta que los resultados.
    informar(titulo, texto) {
      const caja = this.$('.resultado');
      caja.innerHTML = '<h3></h3><p></p><div class="fila"><button type="button" class="principal">Cerrar</button></div>';
      caja.querySelector('h3').textContent = titulo;
      caja.querySelector('p').textContent = texto;
      caja.querySelector('button').onclick = () => { caja.hidden = true; };
      caja.hidden = false;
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
      const caja = this.$('.resultado');
      if (completa) this.hechas.add(this.mano);
      this.raiz.querySelectorAll('[data-mano]').forEach((b) => b.classList.toggle('hecha', this.hechas.has(b.dataset.mano)));
      const sigue = { L: ['R', 'Seguir con la derecha'], R: ['LR', 'Seguir con las dos manos'] }[this.mano];
      const puede = sigue && !this.raiz.querySelector(`[data-mano=${sigue[0]}]`).disabled;
      const id = this.cartucho.id;
      caja.innerHTML = resultado
        ? `<h3>${Math.round(resultado.precision * 100)} % de precisión</h3>
           <p>${resultado.acertadas} de ${resultado.pedidas} notas · ${resultado.aTiempo} a tiempo · ${resultado.duracionBien} con buena duración · ${resultado.deMas} de más · fuerza media ${Math.round(resultado.fuerza * 100)} %</p><div class="fila"></div>`
        : `<h3>¿Cómo te salió?</h3><p>En Modo Atril la app no oye tu Yamaha, así que tú decides.</p>
           <div class="fila"><button type="button" data-auto="bien">Me salió fluido</button><button type="button" data-auto="a medias">Con algún tropiezo</button><button type="button" data-auto="repetir">Necesito repetir</button></div>`;
      const fila = caja.querySelector('.fila');
      const seguir = () => {
        fila.replaceChildren();
        const b = (t, fn, clase = '') => { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.className = clase; x.onclick = fn; fila.append(x); };
        b('Repetir', () => { caja.hidden = true; this.motor.iniciar('guia'); });
        if (puede) b(sigue[1], () => this.elegirMano(sigue[0]), 'principal');
        else b('Cerrar', () => { caja.hidden = true; }, 'principal');
      };
      if (resultado) seguir();
      caja.querySelectorAll('[data-auto]').forEach((x) => {
        x.onclick = () => {
          this.motor.progreso.autoevaluar(id, x.dataset.auto);
          caja.querySelector('h3').textContent = x.dataset.auto === 'bien' ? 'Bien. Un paso más' : 'Baja la velocidad y repite por partes';
          caja.querySelector('p').textContent = x.dataset.auto === 'bien' ? 'Sigue el orden: izquierda, derecha y juntas.' : 'Marca el bucle en los compases difíciles y vuelve con 10 BPM menos.';
          seguir();
        };
      });
      caja.hidden = false;
    }
  }

  PS.Practica = Practica;
})(globalThis);
