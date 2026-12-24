// Dominio por competencias: evidencias, estados y repaso espaciado. Lógica pura, sin pantalla.
// Completar una lección es una actividad; dominar exige aciertos sin ayuda, en días distintos y con preguntas nuevas.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const ESTADOS = ['No iniciado', 'Introducido', 'En exploración', 'Practicado con ayuda', 'Practicado sin ayuda', 'En consolidación', 'Dominado', 'Requiere repaso'];
  const [NADA, INTRO, EXPLORA, CON_AYUDA, SIN_AYUDA, CONSOLIDA, DOMINADO, REPASO] = ESTADOS.keys();
  const INTERVALOS = [1, 3, 7, 16, 35, 90]; // días hasta el siguiente repaso
  const CRITERIO = { recientes: 20, precision: 0.85, dias: 3, retencion: 5, variedad: 12, porTipo: 3, tocadas: 6, obras: 2 };
  const RECUERDA = 40; // respuestas guardadas por competencia
  const ERRORES = { conceptual: 'de concepto', auditivo: 'de oído', visual: 'de lectura o vista', ritmico: 'de ritmo', ejecucion: 'de ejecución' };

  const diaDe = (f) => Math.round(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate()) / 864e5); // número de día local
  const nueva = () => ({ n: 0, r: [], dias: [], tipos: {}, items: [], err: {}, paso: -1, prox: 0, ult: 0, ret: 0, tocadas: [] });

  class Aprendizaje {
    // catalogo: Map id -> { id, area, titulo, requiere, retos: [[tipo, params]], ejecucion }
    constructor(progreso, catalogo, hoy = () => new Date()) {
      Object.assign(this, { progreso, catalogo, hoy });
    }

    get datos() { return this.progreso.datos.aprendizaje; }
    get dia() { return diaDe(this.hoy()); }

    ficha(id) { return this.datos.competencias[id]; }
    _ficha(id) {
      const c = this.datos.competencias;
      return (c[id] = c[id] || nueva());
    }

    introducir(ids) {
      for (const id of ids) this._ficha(id).intro = this._ficha(id).intro || this.dia;
      this.progreso.guardar();
    }

    explorar(ids) {
      for (const id of ids) this._ficha(id).explora = true;
      this.progreso.guardar();
    }

    // Una respuesta comprobada por la app en pantalla.
    // { ok, ayuda, tipo: generador, item: pregunta concreta, error: clase de error }
    responder(id, { ok, ayuda = false, tipo, item, error = 'conceptual' }) {
      const f = this._ficha(id);
      f.n++;
      f.r.push([this.dia, ok ? 1 : 0, ayuda ? 1 : 0, tipo]);
      if (f.r.length > RECUERDA) f.r.shift();
      if (ok && !ayuda) {
        f.tipos[tipo] = (f.tipos[tipo] || 0) + 1;
        if (item && !f.items.includes(item)) f.items = [...f.items, item].slice(-40);
      }
      if (!ok) f.err[error] = (f.err[error] || 0) + 1;
      f.ult = this.dia;
    }

    // Cierra una sesión sin ayuda y mueve el repaso: si salió bien y tocaba, se aleja; si falló, vuelve mañana.
    cerrarSesion(id, { ok, n }) {
      if (n < 3) return this.progreso.guardar();
      const f = this._ficha(id);
      const hoy = this.dia;
      if (ok / n >= 0.8) this._acierto(f, hoy);
      else {
        f.paso = Math.max(0, f.paso - 2);
        f.prox = hoy + 1;
      }
      return this.progreso.guardar();
    }

    _acierto(f, hoy) {
      const ultimo = f.dias.at(-1);
      if (ultimo !== undefined) f.ret = Math.max(f.ret, hoy - ultimo);
      if (ultimo !== hoy) f.dias = [...f.dias, hoy].slice(-12);
      if (f.paso < 0 || hoy >= f.prox) {
        f.paso = Math.min(INTERVALOS.length - 1, f.paso + 1);
        f.prox = hoy + INTERVALOS[f.paso];
      }
    }

    // Una ejecución en el teclado. fuente: 'midi' (medida en tu Yamaha), 'pantalla' (teclas de la app) o 'propia' (lo dices tú).
    tocar(ids, { valor, fuente, obra }) {
      if (!(valor >= 0 && valor <= 1)) throw new Error('El valor de una ejecución va de 0 a 1.');
      for (const id of ids) {
        const f = this._ficha(id);
        f.tocadas = [...f.tocadas, [this.dia, Math.round(valor * 100), { midi: 'm', pantalla: 'p', propia: 't' }[fuente], obra]].slice(-RECUERDA);
        f.ult = this.dia;
        if (valor < 0.9) f.err.ejecucion = (f.err.ejecucion || 0) + 1;
        else if (this.catalogo.get(id)?.ejecucion) this._acierto(f, this.dia);
        else f.explora = true;
      }
      this.progreso.guardar();
    }

    // --- Estado ---
    // Devuelve { estado, vencido, declarado, falta: [texto], precision, … } con las razones.
    ver(id) {
      const f = this.ficha(id);
      const c = this.catalogo.get(id);
      const base = { estado: NADA, vencido: false, declarado: false, falta: [], precision: null, sinAyuda: 0, dias: 0 };
      if (!f) return base;
      return c.ejecucion ? this._verEjecucion(f, c, base) : this._verPantalla(f, c, base);
    }

    _verPantalla(f, c, v) {
      const solas = f.r.filter((x) => !x[2]);
      const pct = (l) => (l.length ? l.reduce((s, x) => s + x[1], 0) / l.length : 0);
      const ultimas = solas.slice(-CRITERIO.recientes);
      const tipos = [...new Set((c.retos || []).map((x) => x[0]))];
      Object.assign(v, { precision: solas.length ? pct(ultimas) : null, sinAyuda: solas.length, dias: f.dias.length });
      const pide = (ok, texto) => { if (!ok) v.falta.push(texto); return ok; };
      const variedad = Math.min(CRITERIO.variedad, c.variedad || CRITERIO.variedad);
      const reglas = [
        pide(ultimas.length >= CRITERIO.recientes, `responder ${CRITERIO.recientes} preguntas sin ayuda (van ${ultimas.length})`),
        pide(pct(ultimas) >= CRITERIO.precision, `llegar al ${CRITERIO.precision * 100} % de aciertos sin ayuda`),
        pide(f.dias.length >= CRITERIO.dias, `lograrlo en ${CRITERIO.dias} días distintos (van ${f.dias.length})`),
        pide(f.ret >= CRITERIO.retencion, `recordarlo después de ${CRITERIO.retencion} días o más sin practicarlo`),
        pide(f.items.length >= variedad, `acertar ${variedad} casos diferentes (van ${f.items.length})`),
        pide(tipos.every((t) => (f.tipos[t] || 0) >= CRITERIO.porTipo), 'demostrarlo en todos sus tipos de ejercicio'),
      ];
      if (f.intro) v.estado = INTRO;
      if (f.n || f.explora) v.estado = EXPLORA;
      if (f.r.filter((x) => x[1]).length >= 3) v.estado = CON_AYUDA;
      const flojo = solas.length >= 6 && pct(solas.slice(-6)) < 0.6;
      if (solas.length >= 6 && pct(solas.slice(-8)) >= 0.75) v.estado = SIN_AYUDA;
      if (v.estado === SIN_AYUDA && f.dias.length >= 2) v.estado = CONSOLIDA;
      if (reglas.every(Boolean)) v.estado = DOMINADO;
      return this._vencer(f, v, flojo);
    }

    _verEjecucion(f, c, v) {
      const bien = f.tocadas.filter((x) => x[1] >= 90);
      const midi = bien.filter((x) => x[2] === 'm');
      const dias = (l) => new Set(l.map((x) => x[0])).size;
      const pide = (ok, texto) => { if (!ok) v.falta.push(texto); return ok; };
      const reglas = [
        pide(midi.length >= CRITERIO.tocadas, `${CRITERIO.tocadas} ejecuciones medidas por USB-MIDI con 90 % o más (van ${midi.length})`),
        pide(dias(midi) >= CRITERIO.dias, `lograrlo en ${CRITERIO.dias} días distintos`),
        pide(new Set(midi.map((x) => x[3])).size >= CRITERIO.obras, `lograrlo en ${CRITERIO.obras} piezas o ejercicios distintos`),
        pide(f.ret >= CRITERIO.retencion, `conservarlo después de ${CRITERIO.retencion} días`),
      ];
      // Crear no se mide contando notas: la app lo registra, pero no lo certifica.
      if (c.sinMedida) v.falta = ['una opinión externa: improvisar y componer no se pueden calificar automáticamente, así que aquí el máximo es «En consolidación»'];
      Object.assign(v, { dias: dias(bien), sinAyuda: bien.length, declarado: bien.length > 0 && !midi.length });
      if (midi.length) v.precision = midi.reduce((s, x) => s + x[1], 0) / midi.length / 100;
      if (f.intro) v.estado = INTRO;
      if (f.n || f.explora) v.estado = EXPLORA;
      if (f.tocadas.length) v.estado = CON_AYUDA;
      if (bien.length >= 2) v.estado = SIN_AYUDA;
      if (dias(bien) >= 3) v.estado = CONSOLIDA; // lo declarado por ti llega hasta aquí
      if (!c.sinMedida && reglas.every(Boolean)) v.estado = DOMINADO;
      return this._vencer(f, v, false);
    }

    _vencer(f, v, flojo) {
      v.logrado = v.estado;
      v.vencido = f.paso >= 0 && this.dia >= f.prox;
      v.prox = f.paso >= 0 ? f.prox - this.dia : null;
      if ((v.vencido && v.estado >= CONSOLIDA) || (flojo && f.dias.length)) v.estado = REPASO;
      return v;
    }

    // ¿Alcanza para apoyar otra cosa encima? Sirve para avisar de prerrequisitos, nunca para bloquear.
    listo(id) {
      const v = this.ver(id);
      return v.logrado >= SIN_AYUDA;
    }

    // Competencias que toca repasar hoy, primero las más atrasadas y las que más fallan.
    porRepasar(limite = 4) {
      return [...this.catalogo.values()].filter((c) => !c.ejecucion && c.retos?.length)
        .map((c) => ({ c, f: this.ficha(c.id) })).filter(({ f }) => f && f.paso >= 0 && this.dia >= f.prox)
        .sort((a, b) => a.f.prox - b.f.prox || a.f.paso - b.f.paso).slice(0, limite).map(({ c }) => c.id);
    }

    // Clase de error que más se repite; ayuda a elegir qué practicar.
    errorFrecuente(id) {
      const e = Object.entries(this.ficha(id)?.err || {}).sort((a, b) => b[1] - a[1])[0];
      return e && e[1] >= 3 ? e[0] : null;
    }

    // --- Lecciones: solo actividad ---
    leccion(id) {
      const l = this.datos.lecciones;
      return (l[id] = l[id] || { pasos: [] });
    }
    verLeccion(id) { return this.datos.lecciones[id] || { pasos: [] }; }
    completar(id, dato) {
      Object.assign(this.leccion(id), dato, { fin: this.leccion(id).fin || this.dia });
      this.progreso.guardar();
    }
    hecha(id) { return !!this.verLeccion(id).fin; }
  }

  Object.assign(PS, { Aprendizaje, estadosAprendizaje: ESTADOS, clasesDeError: ERRORES, intervalosRepaso: INTERVALOS, criterioDominio: CRITERIO });
})(globalThis);
