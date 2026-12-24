// Ruta guiada: pantalla principal con los días y recorrido de cinco bloques en orden estricto.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const BLOQUES = ['Preparar el Yamaha', 'Calentamiento', 'Cápsula teórica', 'Gimnasio', 'Pieza aplicada'];
  const CORTOS = ['Setup', 'Dedos', 'Teoría', 'Gimnasio', 'Pieza'];
  const NIVELES = ['Fundamentos y Mapa Espacial', 'Lectura y Coordinación', 'Escalas, Tonos y Teclas Negras', 'Acordes, Armonía e Improvisación', 'Excepciones, Expresión y Dominio',
    'Arreglos completos', 'Armonía avanzada', 'Expresión y pedal', 'Audiación avanzada', 'Improvisación avanzada', 'Dominio profesional'];
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  class Ruta {
    // tareas(): lo que toca hoy además del día (repasos, siguiente lección, refuerzo): [{ titulo, texto, boton, hacer, clase }]
    // obra(id): cartucho actual de una canción, con el .mid del usuario si lo cargó.
    constructor({ inicio, dia, motor, marcoTeclado, aula, dias, ejercicios, obra, cargarMid, alCambiar, tareas }) {
      Object.assign(this, { inicio, sitio: dia, motor, aula, dias, ejercicios, obra, cargarMid, alCambiar, tareas });
      this.progreso = motor.progreso;
      this.elegido = this.abierto;
      dia.innerHTML = `
        <div class="meta"><div><strong class="meta-titulo"></strong><span class="meta-texto"></span></div><div class="meta-barra" role="progressbar" aria-label="Avance de la meta" aria-valuemin="0"><i></i></div><b class="meta-cuenta"></b><span class="meta-reloj"></span><button type="button" class="posponer">Dejar pendiente</button></div>
        <div class="bloque setup" data-bloque="1"></div>
        <div class="bloque" data-bloque="2-5"></div>
        <div class="bloque" data-bloque="3"></div>
        <div class="bloque gimnasio" data-bloque="4"></div>
        <div class="logro" hidden role="status"></div>`;
      this.$ = (s) => dia.querySelector(s);
      this.extremo = document.createElement('div');
      this.extremo.className = 'que-toca';
      this.practica = new PS.Practica(motor, { marcoTeclado, extremo: this.extremo, secuencia: true });
      this.$('[data-bloque="2-5"]').append(this.practica.raiz);
      this.gimnasio = new PS.Gimnasio(this.$('[data-bloque="4"]'), motor, marcoTeclado);
      this.$('.posponer').onclick = () => this._posponer();
      this.minutero = 0;
      setInterval(() => { if (this.bloque && !document.hidden) { this.minutero++; this._reloj(); } }, 1000);
    }

    get abierto() {
      return this.progreso.diaAbierto(this.dias.length);
    }

    plan(n) {
      return this.dias[n - 1];
    }

    // La cápsula abre la lección completa del currículo, que pide más tiempo que el texto breve del día.
    minutos(d) {
      return d.minutos.map((m, i) => (i === 2 ? Math.max(20, m) : m));
    }

    // --- Pantalla principal ---
    pintarInicio() {
      const abierto = this.abierto;
      const todos = this.dias.every((d) => this.progreso.diaCompleto(d.dia));
      const n = Math.min(this.elegido, this.dias.length);
      const d = this.plan(n);
      const { hechos, pospuestos = [] } = this.progreso.datos.ruta.dias[n] || { hechos: [] };
      const cerrado = n > abierto;
      const completo = hechos.length === 5;
      const metas = this.metas(d);
      const niveles = [...new Set(this.dias.map((x) => x.nivel))];
      const hechosDias = this.dias.filter((x) => this.progreso.diaCompleto(x.dia)).length;
      const boton = cerrado ? `Termina el Día ${abierto} para abrirlo` : completo ? (pospuestos.length ? `Retomar: ${BLOQUES[pospuestos[0] - 1]}` : `Repasar el Día ${n}`) : hechos.length ? `Continuar: ${BLOQUES[hechos.length]}` : `Empezar el Día ${n}`;
      const tareas = this.tareas();
      const min = this.minutos(d);
      this.inicio.innerHTML = `
        <section class="tarjeta hoy">
          ${tareas.map((t, i) => `<div class="tarea ${t.clase || ''}"><div><strong>${seguro(t.titulo)}</strong><span>${seguro(t.texto)}</span></div><button type="button" data-tarea="${i}">${seguro(t.boton)}</button></div>`).join('')}
          <p class="tenue">Nivel ${d.nivel}: ${NIVELES[d.nivel]}</p>
          <h2>Día ${n}. ${seguro(d.titulo)}</h2>
          <p>${seguro(d.objetivo)}</p>
          <ol>${BLOQUES.map((b, i) => `<li class="${pospuestos.includes(i + 1) ? 'pendiente' : i < hechos.length ? 'hecho' : i === hechos.length && !cerrado ? 'toca' : ''}"><i>${pospuestos.includes(i + 1) ? '…' : i < hechos.length ? '✓' : i + 1}</i><div><strong>${b}</strong><span>${seguro(metas[i])}</span></div><small>${pospuestos.includes(i + 1) ? 'pendiente' : `${min[i]} min`}</small></li>`).join('')}</ol>
          <button type="button" class="empezar ${cerrado ? '' : 'verde'}" ${cerrado ? 'disabled' : ''}>${boton}</button>
        </section>
        <section class="tarjeta mapa">
          <div class="cabeza"><h2>Iniciación: Día 1 al Día ${this.dias.length}</h2><p class="tenue">${todos ? 'Iniciación completa. Tu formación sigue en Currículo.' : `${hechosDias} de ${this.dias.length} días completos`}</p></div>
          ${niveles.map((v) => `<h3>Nivel ${v}: ${NIVELES[v]}</h3><div class="dias">${this.dias.filter((x) => x.nivel === v).map((x) => {
    const fin = this.progreso.diaCompleto(x.dia);
    const falta = fin && this.progreso.datos.ruta.dias[x.dia].pospuestos?.length;
    const estado = falta ? 'pendiente' : fin ? 'hecho' : x.dia === abierto ? 'toca' : 'cerrado';
    return `<button type="button" data-dia="${x.dia}" class="${estado}" aria-pressed="${x.dia === n}" aria-label="Día ${x.dia}, ${seguro(x.titulo)}, ${{ hecho: 'completo', pendiente: 'con bloques pendientes', toca: 'abierto', cerrado: 'cerrado' }[estado]}"><b>${x.dia}</b><span>${falta ? 'falta' : fin ? '✓' : estado === 'cerrado' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1v10H6V10zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>' : 'hoy'}</span></button>`;
  }).join('')}</div>`).join('')}
        </section>`;
      this.inicio.querySelectorAll('[data-tarea]').forEach((b) => { b.onclick = tareas[b.dataset.tarea].hacer; });
      this.inicio.querySelector('.empezar').onclick = () => this.entrarDia(n);
      this.inicio.querySelectorAll('[data-dia]').forEach((b) => {
        b.onclick = () => {
          this.elegido = +b.dataset.dia;
          this.pintarInicio();
          this.inicio.querySelector(`[data-dia="${this.elegido}"]`).focus({ preventScroll: true });
        };
      });
    }

    // La obra del día: la elegida si ya tiene notas; si espera su .mid, la suplente.
    pieza(d) {
      const p = d.pieza;
      const elegida = this.obra(p.obra);
      const falta = !elegida || elegida.pendiente;
      const base = falta ? this.obra(p.suplente) : elegida;
      const cartucho = PS.conVersion(base, p.version);
      let tramos = ((falta && p.tramosSuplente) || p.tramos).map(([a, b]) => (a === 'todo' ? [1, cartucho.compases] : [a, Math.min(b, cartucho.compases)]));
      tramos = tramos.filter(([a, b]) => a <= b && PS.manosDe(cartucho, [a, b]).length);
      // Un .mid más corto que lo previsto se recorre desde el principio.
      if (!tramos.length) tramos = PS.tramos(cartucho.compases).filter((t) => PS.manosDe(cartucho, t).length).slice(0, 1);
      return { cartucho, base, elegida, falta: falta && elegida, tramos, version: p.version };
    }

    // Obras del recital que ya tienen notas, enteras y a dos manos.
    recital(d) {
      return (d.pieza.recital || []).map(([id, v]) => ({ base: this.obra(id), v })).filter(({ base }) => base && !base.pendiente)
        .map(({ base, v }) => ({ base, version: v, cartucho: PS.conVersion(base, v) }));
    }

    // Texto de la meta de cada bloque.
    metas(d) {
      const p = this.pieza(d);
      const gim = d.gimnasio.map((t) => ({
        sniper: () => `${plural(t.meta, 'acierto', 'aciertos')} en Sniper Táctil${{ sin: ' sin nombres', ciego: ' a ojos cerrados' }[t.ver] || ''}`,
        lectura: () => `leer ${plural(t.meta, 'fragmento inédito', 'fragmentos inéditos')} sin parar`,
        oido: () => `imaginar bien ${plural(t.meta, 'frase', 'frases')}`,
        improvisa: () => `improvisar ${plural(t.meta, 'vuelta', 'vueltas')} sin parar`,
      })[t.tipo]()).join(' y ');
      return [
        `Completar ${plural(d.setup.length, 'ajuste', 'ajustes')} en el panel real`,
        d.calentamiento.map((c) => `${this.ejercicios.get(c.ejercicio).titulo}: ${c.reps} sin error por mano a ${c.bpm} BPM`).join('. '),
        'Comprender la lección, practicarla y completar la comprobación',
        gim[0].toUpperCase() + gim.slice(1),
        d.pieza.recital ? `Tocar completas, con las dos manos y al ${d.pieza.ritmo} %: ${this.recital(d).map((x) => x.base.titulo).join(' y ')}` : `${p.base.titulo}, ${p.tramos.map(([a, b]) => (a === 1 && b === p.cartucho.compases ? 'completa' : `compases ${a}-${b}`)).join(' y ')}: ${d.pieza.reps} sin error por mano${d.pieza.ritmo < 100 ? ` al ${d.pieza.ritmo} %` : ''}`,
      ];
    }

    // --- Recorrido de un día ---
    entrarDia(n) {
      if (n > this.abierto) return;
      this.dia = n;
      this.elegido = n;
      const { hechos, pospuestos = [] } = this.progreso.diaRuta(n);
      this.repaso = hechos.length === 5;
      this.abrirBloque(this.repaso ? pospuestos[0] || 1 : hechos.length + 1);
    }

    // Bloques del día abierto que se pueden visitar: los hechos y el siguiente.
    alcanza(b) {
      return b <= this.progreso.diaRuta(this.dia).hechos.length + 1;
    }

    abrirBloque(b) {
      if (!this.alcanza(b)) return;
      this._cerrar();
      this.bloque = b;
      const d = this.plan(this.dia);
      const ruta = this.progreso.diaRuta(this.dia);
      // Un bloque ya hecho se repasa con el contador en cero y sin tocar lo logrado.
      const hecho = ruta.hechos.includes(b);
      const avance = (this.avance = hecho && !ruta.pospuestos?.includes(b) ? {} : (ruta.avance[b] = ruta.avance[b] || {}));
      this.minutero = avance.segundos || 0;
      this.sitio.querySelectorAll('.bloque').forEach((x) => { x.hidden = !x.dataset.bloque.split('-').includes(String(b)); });
      this.$('.posponer').hidden = hecho;
      this.$('.meta-titulo').textContent = `${b}. ${BLOQUES[b - 1]}`;
      this.$('.meta-texto').textContent = `Meta: ${this.metas(d)[b - 1]}`;
      this.alCambiar();
      [this._setup, this._dedos, this._teoria, this._gimnasio, this._pieza][b - 1].call(this, d, avance);
      this._reloj();
    }

    _meta(van, total) {
      const barra = this.$('.meta-barra');
      barra.setAttribute('aria-valuemax', total);
      barra.setAttribute('aria-valuenow', van);
      barra.firstElementChild.style.width = `${(100 * van) / total}%`;
      this.$('.meta-cuenta').textContent = `${van} de ${total}`;
    }

    _reloj() {
      const m = this.minutos(this.plan(this.dia))[this.bloque - 1];
      if (this.avance) this.avance.segundos = this.minutero;
      this.$('.meta-reloj').textContent = `${Math.floor(this.minutero / 60)}:${String(this.minutero % 60).padStart(2, '0')} de unos ${m} min`;
    }

    _setup(d, a) {
      const caja = this.$('[data-bloque="1"]');
      PS.montarPanel(caja, { pasos: d.setup, obligatorio: true, rotulo: 'Mi Yamaha está listo →', alTerminar: () => this._lograr() });
      const casillas = [...caja.querySelectorAll('.subpaso input')];
      const contar = () => this._meta(casillas.filter((x) => x.checked).length, casillas.length);
      caja.onchange = contar;
      contar();
      a.visto = true;
    }

    // Avance de repeticiones guardado dentro del bloque.
    _practicar(tareas, a) {
      a.reps = a.reps || {};
      const contar = () => {
        const { van, total } = this.practica.cuenta();
        this._meta(van, total);
      };
      const elegir = (i) => {
        const t = tareas[i];
        this.extremo.innerHTML = `<strong>${seguro(t.titulo)}</strong><span>${seguro(t.nota || '')}</span>`;
        this.practica.planear(plan, i);
      };
      const plan = {
        tareas,
        avance: (k) => (a.reps[k] = a.reps[k] || { L: 0, R: 0, LR: 0 }),
        alSumar: () => { this.progreso.guardar(); contar(); },
        alElegir: elegir,
        alCompletar: () => this._lograr(),
      };
      this.practica.activar();
      this.practica.plan = plan;
      const k = tareas.findIndex((t) => !this.practica.lista(t));
      elegir(Math.max(0, k));
      contar();
      if (k < 0) this._lograr();
    }

    _dedos(d, a) {
      this._practicar(d.calentamiento.map((c) => {
        const e = this.ejercicios.get(c.ejercicio);
        return { clave: e.id, titulo: e.titulo, nota: e.descripcion, cartucho: { ...e, bpm: c.bpm }, tramo: [1, e.compases], bpm: c.bpm, meta: 100, reps: c.reps };
      }), a);
    }

    _pieza(d, a) {
      if (d.pieza.recital) {
        this._practicar(this.recital(d).map(({ base, version, cartucho }) => ({
          clave: cartucho.id, titulo: base.titulo, nota: `Recital. Versión ${version}, completa`, manos: ['LR'],
          cartucho, tramo: [1, cartucho.compases], bpm: cartucho.bpm, meta: d.pieza.ritmo, reps: 1,
        })), a);
        return;
      }
      const p = this.pieza(d);
      this._practicar(p.tramos.map(([x, y]) => ({
        clave: `${p.cartucho.id}:${x}-${y}`,
        titulo: `${p.base.titulo}`,
        nota: `${PS.versiones(p.base).length > 1 ? `Versión ${p.version}: ${PS.nombresVersion[p.version]}. ` : ''}${x === 1 && y === p.cartucho.compases ? 'Completa' : `Compases ${x}-${y}`}`,
        cartucho: p.cartucho, tramo: [x, y], bpm: p.cartucho.bpm, meta: d.pieza.ritmo, reps: d.pieza.reps,
      })), a);
      if (p.falta) {
        this.practica._tarjeta(`Aquí va ${p.elegida.titulo}`, `No tengo una partitura verificada de esta obra, así que no inventé sus notas. Carga tu archivo .mid y entrará en su lugar. Mientras tanto, hoy practicas ${p.base.titulo}, de ${p.base.autor}.`, [
          ['Cargar mi .mid', () => this.cargarMid(p.elegida)], ['Practicar hoy con esta', null, 'principal'],
        ]);
      }
    }

    // La lección del currículo que corresponde al día, entera, con sus seis pasos.
    _teoria(d) {
      const l = PS.leccionDelDia(d.dia);
      const contar = () => this._meta(this.motor.aprendizaje.verLeccion(l.id).pasos.length, PS.pasosLeccion.length);
      this.$('[data-bloque="3"]').append(this.aula.raiz);
      this.contarPasos = setInterval(contar, 1000);
      contar();
      this.aula.abrir(l, { cierre: 'Seguir con el día', alCerrar: () => this._lograr() });
    }

    _gimnasio(d, a) {
      a.van = a.van || d.gimnasio.map(() => 0);
      const total = d.gimnasio.reduce((s, t) => s + t.meta, 0);
      const contar = () => this._meta(a.van.reduce((s, x) => s + x, 0), total);
      const abrir = () => {
        const i = d.gimnasio.findIndex((t, k) => a.van[k] < t.meta);
        if (i < 0) return this._lograr();
        return this.gimnasio.fijarTarea(d.gimnasio[i], a.van[i], (v) => {
          a.van[i] = v;
          this.progreso.guardar();
          contar();
          if (v >= d.gimnasio[i].meta) this.paso = setTimeout(abrir, 1300);
        });
      };
      contar();
      abrir();
      if (d.gimnasio.some((t, k) => a.van[k] < t.meta)) this.gimnasio.activar();
    }

    // Un bloque difícil no detiene el día: se anota y se puede retomar.
    _posponer() {
      const { dia, bloque } = this;
      if (!this.progreso.terminarBloque(dia, bloque, true)) return;
      this.progreso.fijarNivel(this.plan(this.abierto).nivel);
      if (bloque < 5) this.abrirBloque(bloque + 1);
      else { this.elegido = dia; this.alSalir(); }
    }

    _lograr() {
      const { dia, bloque } = this;
      const nuevo = this.progreso.terminarBloque(dia, bloque);
      if (nuevo) this.progreso.fijarNivel(this.plan(this.abierto).nivel);
      this.motor.detener();
      this.alCambiar();
      const caja = this.$('.logro');
      const fin = bloque === 5;
      const ultimo = dia === this.dias.length;
      caja.innerHTML = `<div class="tarjeta"><b class="sello">✓</b><h2>${fin ? `Día ${dia} completo` : `${BLOQUES[bloque - 1]}: meta cumplida`}</h2>
        <p>${fin ? (ultimo ? 'Terminaste la iniciación. Tu formación sigue en Currículo, y los repasos te esperan en Hoy.' : `Se abrió el Día ${dia + 1}: ${seguro(this.plan(dia + 1).titulo)}. Descansa y vuelve mañana; el cerebro fija lo aprendido al dormir.`) : `Sigue: ${BLOQUES[bloque]}.`}</p>
        <div class="fila"><button type="button" class="verde seguir">${fin ? 'Volver a Hoy' : 'Continuar'}</button></div></div>`;
      caja.hidden = false;
      const seguir = () => {
        clearTimeout(this.espera);
        if (caja.hidden) return;
        caja.hidden = true;
        if (fin) {
          this.elegido = this.repaso ? dia : this.abierto;
          this.alSalir();
        } else this.abrirBloque(bloque + 1);
      };
      caja.querySelector('.seguir').onclick = seguir;
      caja.querySelector('.seguir').focus({ preventScroll: true });
      if (!fin) this.espera = setTimeout(seguir, 3500);
    }

    // Vuelve a pintar la pieza de hoy al llegar un .mid nuevo.
    refrescar() {
      if (this.bloque === 5) this.abrirBloque(5);
    }

    _cerrar() {
      clearTimeout(this.espera);
      clearTimeout(this.paso);
      this.$('.logro').hidden = true;
      if (this.bloque === 2 || this.bloque === 5) this.practica.desactivar();
      clearInterval(this.contarPasos);
      if (this.bloque === 3) this.aula.salir();
      if (this.bloque === 4) this.gimnasio.desactivar();
      this.motor.detener();
      this.progreso.guardar();
    }

    salir() {
      if (!this.bloque) return;
      this._cerrar();
      this.bloque = 0;
    }
  }

  PS.niveles = NIVELES;
  PS.bloques = CORTOS;
  PS.Ruta = Ruta;
})(globalThis);
