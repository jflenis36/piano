// Progreso en localStorage: práctica por día, precisión por cartucho y niveles desbloqueados.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const CLAVE = 'pianoStudio.progreso';
  const VERSION = 1;

  const vacio = () => ({ version: VERSION, nivel: 0, dias: {}, cartuchos: {}, ajustes: {}, ruta: { dias: {} }, secciones: {} });
  const esObjeto = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const valido = (d) =>
    esObjeto(d) && d.version === VERSION &&
    Number.isInteger(d.nivel) && d.nivel >= 0 && d.nivel <= 10 &&
    ['dias', 'cartuchos', 'ajustes'].every((k) => esObjeto(d[k])) &&
    Object.values(d.dias).every((x) => esObjeto(x) && Number.isFinite(x.segundos) && Number.isFinite(x.notas)) &&
    Object.values(d.cartuchos).every(esObjeto) &&
    (d.secciones === undefined || esObjeto(d.secciones)) &&
    (d.ruta === undefined || (esObjeto(d.ruta) && esObjeto(d.ruta.dias) && Object.values(d.ruta.dias).every((x) => esObjeto(x) && Array.isArray(x.hechos))));

  // Fecha local, no UTC: practicar de noche cuenta para el día correcto.
  const claveDia = (f) =>
    `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;

  class Progreso {
    constructor(almacen, hoy = () => new Date()) {
      this.almacen = almacen;
      this.hoy = hoy;
      this.persistente = true;
      this.datos = vacio();
      try {
        const texto = almacen.getItem(CLAVE);
        if (texto) {
          let leido = null;
          try { leido = JSON.parse(texto); } catch { /* se respalda abajo */ }
          if (valido(leido)) this.datos = { ...vacio(), ...leido };
          else almacen.setItem(CLAVE + '.ilegible', texto); // nunca se pisa sin copia
        }
        this.guardar();
      } catch {
        this.persistente = false;
      }
    }

    guardar() {
      try {
        this.almacen.setItem(CLAVE, JSON.stringify(this.datos));
        this.persistente = true;
      } catch {
        this.persistente = false;
      }
    }

    _dia() {
      const k = claveDia(this.hoy());
      return (this.datos.dias[k] = this.datos.dias[k] || { segundos: 0, notas: 0 });
    }

    sumarPractica(segundos, notas) {
      const dia = this._dia();
      dia.segundos += segundos;
      dia.notas += notas;
      this.guardar();
    }

    // --- Ruta guiada ---
    // Avance de un día de la ruta: bloques hechos (1 a 5) y cuánto va de cada meta.
    diaRuta(n) {
      const { dias } = this.datos.ruta;
      return (dias[n] = dias[n] || { hechos: [], avance: {} });
    }

    diaCompleto(n) {
      return (this.datos.ruta.dias[n]?.hechos.length || 0) === 5;
    }

    // Último día abierto: el primero sin completar.
    diaAbierto(total) {
      let n = 1;
      while (n < total && this.diaCompleto(n)) n++;
      return n;
    }

    // Los bloques van en orden: solo se puede cerrar el primero que falta.
    terminarBloque(dia, bloque) {
      const d = this.diaRuta(dia);
      if (d.hechos.length !== bloque - 1) return false;
      d.hechos.push(bloque);
      if (d.hechos.length === 5) d.fin = claveDia(this.hoy());
      this.guardar();
      return true;
    }

    // Repeticiones logradas de una sección con cada mano.
    seccion(clave) {
      const s = this.datos.secciones;
      return (s[clave] = s[clave] || { L: 0, R: 0, LR: 0 });
    }

    // Lo que tú dices de tu ejecución en Modo Atril. Va aparte de la precisión medida.
    autoevaluar(id, valor) {
      const c = (this.datos.cartuchos[id] = this.datos.cartuchos[id] || { veces: 0, mejor: 0 });
      c.auto = valor;
      this.guardar();
    }

    // Para lecciones y canciones: precisión de 0 a 1.
    registrarResultado(id, precision) {
      const c = (this.datos.cartuchos[id] = this.datos.cartuchos[id] || { veces: 0, mejor: 0 });
      c.veces++;
      c.ultima = precision;
      c.mejor = Math.max(c.mejor, precision);
      this.guardar();
    }

    fijarNivel(nivel) {
      if (this.datos.nivel === nivel) return;
      this.datos.nivel = nivel;
      this.guardar();
    }

    ajustar(nombre, valor) {
      this.datos.ajustes[nombre] = valor;
      this.guardar();
    }

    // Días seguidos con práctica. Si hoy aún no hay, la racha de ayer sigue viva.
    racha() {
      const f = this.hoy();
      const hay = () => (this.datos.dias[claveDia(f)]?.segundos || 0) > 0;
      if (!hay()) f.setDate(f.getDate() - 1);
      let n = 0;
      while (hay()) {
        n++;
        f.setDate(f.getDate() - 1);
      }
      return n;
    }

    exportar() {
      return JSON.stringify(this.datos, null, 2);
    }

    importar(texto) {
      let d;
      try { d = JSON.parse(texto); } catch { d = null; }
      if (!valido(d)) throw new Error('El archivo no es una copia de progreso válida.');
      this.datos = { ...vacio(), ...d };
      this.guardar();
    }
  }

  PS.Progreso = Progreso;
})(globalThis);
