// Gimnasio de conservatorio: Sniper Táctil, lectura a primera vista, audiación e improvisación.
// Libre, o con una tarea y una meta de aciertos cuando lo usa la Ruta.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const LATINO = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const ZONA = { 2: 'primera zona, la más grave', 3: 'segunda zona', 4: 'zona central', 5: 'cuarta zona', 6: 'quinta zona, la más aguda' };
  const boton = (t, clase = '') => `<button type="button" class="${clase}">${t}</button>`;

  class Marcador {
    constructor(el) {
      this.el = el;
      this.cero();
    }

    cero() {
      Object.assign(this, { bien: 0, total: 0, racha: 0, mejor: 0 });
      this.pintar();
    }

    anotar(ok) {
      this.total++;
      if (ok) this.bien++;
      this.racha = ok ? this.racha + 1 : 0;
      this.mejor = Math.max(this.mejor, this.racha);
      this.pintar();
    }

    pintar() {
      const pct = this.total ? Math.round((this.bien / this.total) * 100) + ' %' : '–';
      this.el.innerHTML = [['Aciertos', `${this.bien} de ${this.total}`], ['Precisión', pct], ['Racha', this.racha], ['Mejor racha', this.mejor]]
        .map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('');
    }
  }

  class Gimnasio {
    constructor(raiz, motor, marcoTeclado) {
      Object.assign(this, { raiz, motor, marcoTeclado, pestana: 'sniper' });
      raiz.innerHTML = `
        <div class="fila cabeza-gim">
          <div class="segmentos pestanas" role="tablist" aria-label="Entrenadores">
            <button type="button" role="tab" data-g="sniper">Sniper Táctil</button>
            <button type="button" role="tab" data-g="lectura">Lectura a Primera Vista</button>
            <button type="button" role="tab" data-g="oido">Oído Interno (Audiación)</button>
            <button type="button" role="tab" data-g="improvisa">Improvisación</button>
          </div>
          <div class="marcador" aria-label="Puntuación en vivo"></div>
        </div>
        <section class="tarjeta" data-panel="sniper">
          <div class="fila">
            <div class="segmentos" role="group" aria-label="Dificultad visual">
              <button type="button" data-ver="nombres" aria-pressed="true">Mostrar nombres</button>
              <button type="button" data-ver="sin">Ocultar nombres</button>
              <button type="button" data-ver="ciego">Modo Ojos Cerrados</button>
            </div>
            <label>Teclas <select class="s-teclas"><option value="b">Solo blancas</option><option value="t">Blancas y negras</option></select></label>
            <label>Zona <select class="s-zona"><option value="1">Do central</option><option value="3">Tres octavas</option><option value="5">Todo el teclado</option></select></label>
            <label class="llave"><input type="checkbox" class="s-voz"><span>Decir la nota en voz alta</span></label>
          </div>
          <div class="blanco"><p class="tenue">Encuentra</p><p class="objetivo"></p><p class="pista"></p></div>
          <p class="aviso-gim" role="status"></p>
          <div class="fila acciones">${boton('Ver y oír la respuesta', 's-ver principal')}<span class="s-juicio" hidden>${boton('La encontré', 's-si verde')}${boton('Me equivoqué', 's-no')}</span>${boton('Otra nota', 's-otra')}</div>
        </section>
        <section class="tarjeta" data-panel="lectura" hidden>
          <div class="fila">
            <label>Dificultad <select class="l-dif"><option value="0">0. Cinco dedos en Do</option><option value="1">1. Pasos y un salto</option><option value="2">2. Corcheas</option><option value="3">3. Síncopas</option></select></label>
            <label>Manos <select class="l-manos"><option value="R">Derecha</option><option value="L">Izquierda</option><option value="LR">Juntas</option></select></label>
            <label class="tempo"><output class="l-bpm-v">50</output><input type="range" class="l-bpm" min="30" max="120" value="50" aria-label="Velocidad en BPM"><span>BPM</span></label>
            ${boton('Nuevo fragmento', 'l-nuevo')}${boton('Tocar con metrónomo', 'l-tocar principal')}${boton('Oír cómo suena', 'l-oir')}
          </div>
          <p class="aviso-gim" role="status"></p>
          <div class="hoja-gim l-hoja"></div>
          <div class="fila acciones l-juicio" hidden><span>¿Cómo te salió?</span>${boton('Sin parar', 'l-si verde')}${boton('Me detuve o fallé', 'l-no')}</div>
        </section>
        <section class="tarjeta" data-panel="oido" hidden>
          <div class="fila">
            <label>Dificultad <select class="o-dif"><option value="0">0. Cinco dedos en Do</option><option value="1">1. Pasos y un salto</option><option value="2">2. Corcheas</option><option value="3">3. Síncopas</option></select></label>
            ${boton('Nueva frase', 'o-nueva')}${boton('Oír solo la primera nota', 'o-primera')}${boton('Imaginar 5 segundos', 'o-imaginar principal')}${boton('Oír la frase', 'o-oir')}
          </div>
          <p class="aviso-gim" role="status"></p>
          <div class="hoja-gim o-hoja"></div>
          <div class="fila acciones o-juicio" hidden><span>¿Sonó como la imaginaste?</span>${boton('Sí, igual', 'o-si verde')}${boton('Distinta', 'o-no')}</div>
        </section>
        <section class="tarjeta" data-panel="improvisa" hidden>
          <div class="fila">
            <label>Progresión <select class="i-base"></select></label>
            <label class="tempo"><output class="i-bpm-v">60</output><input type="range" class="i-bpm" min="40" max="100" value="60" aria-label="Velocidad en BPM"><span>BPM</span></label>
            ${boton('Empezar', 'i-tocar principal')}
          </div>
          <p class="aviso-gim" role="status"></p>
          <div class="i-acordes"></div>
          <p class="i-reglas"></p>
          <div class="fila acciones i-juicio" hidden><span>¿Improvisaste sin parar en esta vuelta?</span>${boton('Sí, sin parar', 'i-si verde')}${boton('Me detuve', 'i-no')}</div>
        </section>
        <div class="sitio-teclado"></div>`;
      this.$ = (s) => raiz.querySelector(s);
      const { $ } = this;
      this.marcador = new Marcador($('.marcador'));
      this.puntos = {};
      this.lectura = new PS.Partitura($('.l-hoja'));
      this.oido = new PS.Partitura($('.o-hoja'));
      raiz.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => this.abrir(b.dataset.g); });

      // Sniper
      this.ver = 'nombres';
      raiz.querySelectorAll('[data-ver]').forEach((b) => {
        b.onclick = () => {
          this.ver = b.dataset.ver;
          raiz.querySelectorAll('[data-ver]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          if (this.ver === 'ciego') $('.s-voz').checked = true;
          this._verTeclado();
          this.otra();
        };
      });
      $('.s-teclas').onchange = $('.s-zona').onchange = () => this.otra();
      $('.s-voz').onchange = () => this._decir();
      $('.s-otra').onclick = () => this.otra();
      $('.s-ver').onclick = () => this._revelar();
      $('.s-si').onclick = () => this._juzgar(true);
      $('.s-no').onclick = () => this._juzgar(false);

      // Lectura
      $('.l-nuevo').onclick = $('.l-dif').onchange = $('.l-manos').onchange = () => this.nuevaLectura();
      $('.l-bpm').oninput = (e) => { $('.l-bpm-v').value = e.target.value; motor.transporte.cambiarBpm(+e.target.value); };
      $('.l-tocar').onclick = () => this._sonar('lectura', false);
      $('.l-oir').onclick = () => this._sonar('lectura', true);
      $('.l-si').onclick = () => { this._punto(true); if (!this.cumplida) this.nuevaLectura(); };
      $('.l-no').onclick = () => { this._punto(false); $('.l-juicio').hidden = true; this._aviso('Repite el mismo fragmento más lento, o pide uno nuevo.'); };

      // Audiación
      $('.o-nueva').onclick = $('.o-dif').onchange = () => this.nuevaFrase();
      $('.o-primera').onclick = async () => {
        motor.detener();
        await motor.audio.despertar();
        motor.audio.tocar(this.frase.notas[0].midi, 0.6, motor.audio.ahora() + 0.02, 1.5);
      };
      $('.o-imaginar').onclick = () => this._imaginar();
      $('.o-oir').onclick = () => { this._pararCuenta(); this._sonar('oido', true); };
      $('.o-si').onclick = () => { this._punto(true); if (!this.cumplida) this.nuevaFrase(); };
      $('.o-no').onclick = () => { this._punto(false); $('.o-juicio').hidden = true; this._aviso('Óyela otra vez siguiendo el cursor y vuelve a imaginarla.'); };

      // Improvisación: la app toca los acordes y tú inventas encima.
      this.bases = (PS.todos || []).filter((c) => c.improvisa);
      $('.i-base').replaceChildren(...this.bases.map((c) => new Option(c.titulo, c.id)));
      $('.i-base').onchange = () => this.ponerBase();
      $('.i-bpm').oninput = (e) => { $('.i-bpm-v').value = e.target.value; motor.transporte.cambiarBpm(+e.target.value); };
      $('.i-tocar').onclick = () => this._sonarBase();
      $('.i-si').onclick = () => { $('.i-juicio').hidden = true; this._punto(true); if (this.activa && !this.cumplida) this._sonarBase(); };
      $('.i-no').onclick = () => { $('.i-juicio').hidden = true; this._punto(false); this._aviso('Usa menos notas: una por compás basta. Lo importante es no soltar el pulso.'); };

      motor.addEventListener('nota', ({ detail }) => this.activa && this.pestana === 'sniper' && this._tocada(detail.midi, detail.origen));
      motor.addEventListener('fin', ({ detail }) => this.activa && this._fin(detail));
      motor.addEventListener('estado', () => this.activa && this._botones());
      motor.addEventListener('pulso', ({ detail: p }) => {
        if (!this.activa || this.pestana === 'sniper') return;
        if (this.pestana === 'improvisa' && !p.previa) this._acorde(p.compas);
        this._aviso(p.previa ? `Prepárate: ${p.pulso}` : `Compás ${p.compas}`);
      });
      let espera;
      new ResizeObserver(() => { clearTimeout(espera); espera = setTimeout(() => this.activa && this._dibujar(), 120); }).observe(raiz);
    }

    activar() {
      this.activa = true;
      this.$('.sitio-teclado').append(this.marcoTeclado);
      this.motor.teclado.ampliar(false);
      this.abrir(this.pestana);
      const cuadro = () => {
        if (!this.activa) return;
        const p = this.pestana !== 'improvisa' && this.motor.modo === 'guia' && this.motor.posicion();
        if (p) (this.pestana === 'oido' ? this.oido : this.lectura).mover(Math.max(0, p.pieza));
        requestAnimationFrame(cuadro);
      };
      requestAnimationFrame(cuadro);
    }

    desactivar() {
      this.activa = false;
      this._pararCuenta();
      clearTimeout(this.sigue);
      g.speechSynthesis?.cancel();
      this.motor.detener();
      this.motor.tecladoMudo = false;
      this._limpiarTeclado();
    }

    abrir(cual) {
      this.puntos[this.pestana] = { ...this.marcador, el: undefined };
      this.pestana = cual;
      this.motor.detener();
      this._pararCuenta();
      clearTimeout(this.sigue);
      this.raiz.dataset.pestana = cual;
      this.raiz.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-selected', b.dataset.g === cual));
      this.raiz.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== cual; });
      const { bien = 0, total = 0, racha = 0, mejor = 0 } = this.puntos[cual] || {};
      Object.assign(this.marcador, { bien, total, racha, mejor });
      this.marcador.pintar();
      this._verTeclado();
      if (cual === 'sniper') this.otra();
      else if (cual === 'lectura') { if (this.fragmento) this._dibujar(); else this.nuevaLectura(); }
      else if (cual === 'improvisa') this.ponerBase();
      else if (this.frase) this._dibujar();
      else this.nuevaFrase();
    }

    // tarea: { tipo: 'sniper' | 'lectura' | 'oido' | 'improvisa', meta, …ajustes }. van: aciertos ya logrados.
    fijarTarea(tarea, van, alAcertar) {
      const { $ } = this;
      this.tarea = tarea;
      this.van = van;
      this.alAcertar = alAcertar;
      this.cumplida = false;
      this.raiz.classList.toggle('guiada', !!tarea);
      if (!tarea) return;
      const t = { ver: 'nombres', teclas: 'b', zona: 1, dif: 0, manos: 'R', bpm: 50, ...tarea };
      this.clases = t.clases;
      this.ver = t.ver;
      this.raiz.querySelectorAll('[data-ver]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.ver === t.ver));
      $('.s-teclas').value = t.teclas;
      $('.s-zona').value = t.zona;
      $('.s-voz').checked = t.ver === 'ciego';
      $('.l-dif').value = $('.o-dif').value = t.dif;
      $('.l-manos').value = t.manos;
      $('.l-bpm').value = $('.l-bpm-v').value = t.bpm;
      $('.i-bpm').value = $('.i-bpm-v').value = t.bpm;
      if (t.base) $('.i-base').value = t.base;
      this.fragmento = this.frase = null;
      this.puntos = {};
      this.marcador.cero();
      this.pestana = t.tipo;
      if (this.activa) this.abrir(t.tipo);
    }

    _aviso(t, clase = '') {
      const a = this.$(`[data-panel=${this.pestana}] .aviso-gim`);
      if (a.textContent !== t) a.textContent = t;
      a.dataset.clase = clase;
    }

    // visto: la app comprobó la respuesta (tecla tocada en pantalla o por USB-MIDI). Si no, es tu valoración.
    _evidencia(ok, { visto = false, valor = ok ? 1 : 0.5, origen } = {}) {
      const { aprendizaje } = this.motor;
      const fuente = !visto ? 'propia' : origen === 'midi' ? 'midi' : 'pantalla';
      if (this.pestana === 'sniper') {
        const id = this.ver === 'nombres' ? 'notas_teclado' : 'orientacion';
        if (visto) { aprendizaje.responder(id, { ok, ayuda: this.ver === 'nombres', tipo: 'encontrar', item: `sniper${this.meta}`, error: 'visual' }); this.motor.progreso.guardar(); }
        else aprendizaje.explorar([id]);
      } else if (this.pestana === 'lectura') aprendizaje.tocar(['primera_vista'], { valor, fuente, obra: `lectura_${this.$('.l-dif').value}${this.$('.l-manos').value}` });
      else if (this.pestana === 'improvisa') aprendizaje.tocar(['improvisacion'], { valor, fuente: 'propia', obra: this.base?.id });
      else aprendizaje.explorar(['melodia_oido']);
    }

    _punto(ok, evidencia) {
      this._evidencia(ok, evidencia);
      this.marcador.anotar(ok);
      if (!ok || !this.tarea) return;
      this.van++;
      this.cumplida = this.van >= this.tarea.meta;
      this.alAcertar(this.van);
    }

    // --- Improvisación ---
    ponerBase() {
      this.motor.detener();
      this._limpiarTeclado();
      const base = this.bases.find((c) => c.id === this.$('.i-base').value);
      if (!base) return;
      this.base = base;
      const { acordes, escala, consejo } = base.improvisa;
      this.$('.i-acordes').innerHTML = acordes.map((a, i) => `<div data-a="${i}"><small>${a.grado}</small><strong>${a.nombre}</strong><span>${a.notas.map((n) => PS.notas.nombre(60 + n).replace(/\d/, '')).join(' ')}</span></div>`).join('');
      this.$('.i-reglas').textContent = consejo;
      this.$('.i-juicio').hidden = true;
      for (let m = 60; m <= 84; m++) if (escala.includes(m % 12)) this.motor.teclado.marcar(m, 'segura');
      this._aviso('Teclas en ámbar suave: todas suenan bien. Las que se encienden son las del acorde del momento.');
    }

    _acorde(compas) {
      const i = (compas - 1) % this.base.improvisa.acordes.length;
      this.raiz.querySelectorAll('[data-a]').forEach((d) => d.classList.toggle('ahora', +d.dataset.a === i));
      const { notas } = this.base.improvisa.acordes[i];
      for (let m = 60; m <= 84; m++) this.motor.teclado[notas.includes(m % 12) ? 'marcar' : 'desmarcar'](m, 'fuerte');
    }

    _sonarBase() {
      const { motor } = this;
      if (motor.modo) return motor.detener();
      motor.insertar(this.base);
      Object.assign(motor, { manos: { L: true, R: true }, metronomo: true, sonarGuia: true });
      motor.transporte.cambiarBpm(+this.$('.i-bpm').value);
      this.$('.i-juicio').hidden = true;
      this.queSuena = { cual: 'improvisa', conSonido: true };
      return motor.iniciar('guia');
    }

    // --- Sniper Táctil ---
    _verTeclado() {
      const { teclado } = this.motor;
      const sniper = this.pestana === 'sniper';
      this._limpiarTeclado();
      if (sniper) {
        teclado.rotular(this.ver === 'nombres' ? 'letra' : 'ninguno');
        this.marcoTeclado.classList.toggle('oscuro', this.ver === 'ciego');
      }
    }

    _limpiarTeclado() {
      const { teclado, progreso } = this.motor;
      this.marcoTeclado.classList.remove('oscuro');
      teclado.rotular(progreso.datos.ajustes.nombres || 'letra');
      for (const m of teclado.teclas.keys()) teclado.desmarcar(m, 'respuesta', 'fallo', 'segura', 'fuerte');
    }

    otra() {
      clearTimeout(this.sigue);
      const { teclado } = this.motor;
      for (const m of teclado.teclas.keys()) teclado.desmarcar(m, 'respuesta', 'fallo');
      this.marcoTeclado.classList.toggle('oscuro', this.ver === 'ciego');
      const [a, b] = { 1: [60, 71], 3: [48, 83], 5: [36, 96] }[this.$('.s-zona').value];
      const lista = Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((m) => m !== this.meta && (this.clases ? this.clases.includes(m % 12) : this.$('.s-teclas').value === 't' || !PS.notas.esNegra(m)));
      this.meta = lista[Math.floor(Math.random() * lista.length)];
      this.resuelta = false;
      const o = PS.notas.octava(this.meta);
      this.$('.objetivo').textContent = `${PS.notas.nombre(this.meta)} · ${LATINO[this.meta % 12]}`;
      this.$('.pista').textContent = this.meta === 96 ? PS.pistaTecla(96) : `${PS.pistaTecla(this.meta)}, ${ZONA[o]}`;
      this.$('.s-juicio').hidden = true;
      this.$('.s-ver').hidden = false;
      this._aviso(this.ver === 'ciego' ? 'Cierra los ojos, busca las negras con los dedos y toca. Después pulsa Ver y oír.' : 'Búscala en tu Yamaha y pulsa Ver y oír, o tócala aquí abajo.');
      this._decir();
    }

    _decir() {
      const voz = g.speechSynthesis;
      if (!voz || !this.$('.s-voz').checked || this.pestana !== 'sniper') return;
      voz.cancel();
      const f = new SpeechSynthesisUtterance(`${LATINO[this.meta % 12].replace('♯', ' sostenido')}. ${this.$('.pista').textContent}`);
      f.lang = 'es';
      f.rate = 0.95;
      voz.speak(f);
    }

    async _revelar() {
      if (this.resuelta) return;
      this.marcoTeclado.classList.remove('oscuro');
      this.motor.teclado.marcar(this.meta, 'respuesta');
      this.$('.s-ver').hidden = true;
      this.$('.s-juicio').hidden = false;
      this._aviso('Esta era. ¿Coincide con la que tocaste?');
      await this.motor.audio.despertar();
      this.motor.audio.tocar(this.meta, 0.6, this.motor.audio.ahora() + 0.02, 1.4);
    }

    _tocada(midi, origen) {
      if (this.resuelta || !this.$('.s-juicio').hidden) return;
      const ok = midi === this.meta;
      if (ok) return this._juzgar(true, { visto: true, origen });
      this._punto(false, { visto: true, origen });
      this.motor.teclado.marcar(midi, 'fallo');
      setTimeout(() => this.motor.teclado.desmarcar(midi, 'fallo'), 500);
      const igual = midi % 12 === this.meta % 12;
      this._aviso(igual ? `Es la nota correcta en otra octava. Busca la ${this.$('.pista').textContent.split(', ').at(-1)}.` : `Esa es ${PS.notas.nombre(midi)}. ${midi < this.meta ? 'Está más a la derecha.' : 'Está más a la izquierda.'}`, 'mal');
      return undefined;
    }

    _juzgar(ok, evidencia) {
      if (this.resuelta) return;
      this.resuelta = true;
      this._punto(ok, evidencia);
      this.marcoTeclado.classList.remove('oscuro');
      this.motor.teclado.marcar(this.meta, 'respuesta');
      this._aviso(ok ? '¡Exacto!' : 'Bien visto. Fíjate en la pista y sigue.', ok ? 'bien' : 'mal');
      this.sigue = setTimeout(() => this.activa && !this.cumplida && this.otra(), 1100);
    }

    // --- Partituras inéditas ---
    nuevaLectura() {
      this.motor.detener();
      this.fragmento = PS.generarFragmento({ dificultad: +this.$('.l-dif').value, manos: this.$('.l-manos').value });
      this.$('.l-juicio').hidden = true;
      this._dibujar();
      this._aviso('Mira primero la clave, los signos junto a ella y los saltos. Luego toca sin detenerte.');
    }

    nuevaFrase() {
      this.motor.detener();
      this._pararCuenta();
      this.frase = PS.generarFragmento({ dificultad: +this.$('.o-dif').value, compases: 2 });
      this.$('.o-juicio').hidden = true;
      this._dibujar();
      this._aviso('Todavía no suena nada. Oye la primera nota si la necesitas, y pulsa Imaginar.');
    }

    _dibujar() {
      const [p, c, hoja] = this.pestana === 'oido' ? [this.oido, this.frase, this.$('.o-hoja')] : [this.lectura, this.fragmento, this.$('.l-hoja')];
      if (!c || !['lectura', 'oido'].includes(this.pestana) || !hoja.clientHeight) return;
      const ancho = hoja.clientWidth;
      p.dibujar(c, { escala: Math.max(0.85, Math.min(1.5, hoja.clientHeight / 235, ancho / 620)) });
    }

    _sonar(cual, conSonido) {
      const { motor } = this;
      if (motor.modo) return motor.detener();
      const c = cual === 'oido' ? this.frase : this.fragmento;
      motor.insertar({ ...c, id: cual === 'oido' ? 'gimnasio_audiacion' : 'gimnasio_lectura', notas: c.notas.map((n) => ({ ...n })) });
      motor.manos = { L: true, R: true };
      motor.metronomo = !conSonido || cual === 'lectura';
      motor.sonarGuia = conSonido;
      motor.transporte.cambiarBpm(cual === 'lectura' ? +this.$('.l-bpm').value : 60);
      this.queSuena = { cual, conSonido };
      return motor.iniciar('guia');
    }

    _botones() {
      const suena = this.motor.modo === 'guia' && this.queSuena;
      this.$('.l-tocar').textContent = suena && !suena.conSonido ? 'Detener' : 'Tocar con metrónomo';
      this.$('.l-oir').textContent = suena && suena.cual === 'lectura' && suena.conSonido ? 'Detener' : 'Oír cómo suena';
      this.$('.i-tocar').textContent = suena && suena.cual === 'improvisa' ? 'Detener' : 'Empezar';
      this.$('.o-oir').textContent = suena && suena.cual === 'oido' ? 'Detener' : 'Oír la frase';
    }

    _fin({ completa, resultado }) {
      if (this.pestana === 'sniper') return;
      const { cual, conSonido } = this.queSuena || {};
      if (cual === 'improvisa') {
        if (!completa) return;
        this._aviso('Vuelta completa.');
        this.$('.i-juicio').hidden = false;
        return;
      }
      if (resultado && !conSonido) {
        const ok = resultado.precision >= 0.8;
        this._punto(ok, { visto: true, valor: resultado.precision, origen: resultado.origen });
        this._aviso(`${resultado.acertadas} de ${resultado.pedidas} notas, ${resultado.aTiempo} a tiempo.`, ok ? 'bien' : 'mal');
        if (ok && !this.cumplida) setTimeout(() => this.activa && !this.motor.modo && this.nuevaLectura(), 2200);
        return;
      }
      if (!completa) return;
      this._aviso(cual === 'oido' ? 'Compara con lo que imaginaste. También puedes tocarla en tu Yamaha.' : conSonido ? 'Así suena. ¿Lo intentas ahora sin oírlo?' : 'Terminaste. Pulsa Oír cómo suena si quieres comprobarlo.');
      if (cual === 'oido') this.$('.o-juicio').hidden = false;
      else if (!conSonido) this.$('.l-juicio').hidden = false;
    }

    // --- Audiación ---
    _imaginar() {
      this.motor.detener();
      this._pararCuenta();
      this.motor.audio.despertar(); // el toque autoriza el sonido que llega cinco segundos después
      let faltan = 5;
      const paso = () => {
        if (!faltan) {
          this._pararCuenta();
          this._sonar('oido', true);
          return;
        }
        this._aviso(`En silencio, óyela dentro de tu cabeza: ${faltan}`);
        faltan--;
      };
      paso();
      this.cuenta = setInterval(paso, 1000);
    }

    _pararCuenta() {
      clearInterval(this.cuenta);
    }
  }

  PS.Gimnasio = Gimnasio;
})(globalThis);
