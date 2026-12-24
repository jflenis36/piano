// Progreso en localStorage: práctica por día, precisión por cartucho, ruta de iniciación y aprendizaje.
// Esquema 2. El 1 se migra solo y queda copiado en 'pianoStudio.progreso.v1'.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const CLAVE = 'pianoStudio.progreso';
  const VERSION = 2;

  const vacio = () => ({ version: VERSION, nivel: 0, dias: {}, cartuchos: {}, ajustes: {}, ruta: { dias: {} }, secciones: {}, aprendizaje: { competencias: {}, lecciones: {} }, cuaderno: [] });
  const esObjeto = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const valido = (d) =>
    esObjeto(d) && (d.version === 1 || d.version === VERSION) &&
    Number.isInteger(d.nivel) && d.nivel >= 0 && d.nivel <= 10 &&
    ['dias', 'cartuchos', 'ajustes'].every((k) => esObjeto(d[k])) &&
    Object.values(d.dias).every((x) => esObjeto(x) && Number.isFinite(x.segundos) && Number.isFinite(x.notas)) &&
    Object.values(d.cartuchos).every(esObjeto) &&
    (d.secciones === undefined || esObjeto(d.secciones)) &&
    (d.ruta === undefined || (esObjeto(d.ruta) && esObjeto(d.ruta.dias) && Object.values(d.ruta.dias).every((x) => esObjeto(x) && Array.isArray(x.hechos)))) &&
    (d.cuaderno === undefined || Array.isArray(d.cuaderno)) &&
    (d.version === 1 || (esObjeto(d.aprendizaje) && esObjeto(d.aprendizaje.lecciones) && esObjeto(d.aprendizaje.competencias) &&
      Object.values(d.aprendizaje.lecciones).every((x) => esObjeto(x) && Array.isArray(x.pasos)) &&
      Object.values(d.aprendizaje.competencias).every((x) => esObjeto(x) && ['r', 'dias', 'items', 'tocadas'].every((k) => Array.isArray(x[k])) && esObjeto(x.tipos) && esObjeto(x.err))));

  // Del esquema 1 al 2: no se pierde nada. Las cápsulas de teoría ya vistas quedan anotadas en `porMigrar`
  // para marcarlas como introducidas, no como dominadas, cuando el currículo esté cargado.
  function migrar(d) {
    const nuevo = { ...vacio(), ...d, version: VERSION };
    if (d.version === 1) {
      nuevo.aprendizaje = vacio().aprendizaje;
      nuevo.porMigrar = Object.entries(nuevo.ruta.dias).filter(([, x]) => x.hechos.includes(3)).map(([n]) => +n);
    }
    return nuevo;
  }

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
          if (valido(leido)) {
            this.datos = migrar(leido);
            // La migración conserva todo: si no cabe la copia de seguridad, el progreso sigue vivo.
            try { if (leido.version === 1 && !almacen.getItem(CLAVE + '.v1')) almacen.setItem(CLAVE + '.v1', texto); } catch { /* sin espacio */ }
          } else {
            this.intocable = true; // nunca se pisa sin copia
            almacen.setItem(CLAVE + '.ilegible', texto);
            this.intocable = false;
          }
        }
        this.guardar();
      } catch {
        this.persistente = false;
      }
    }

    guardar() {
      if (this.intocable) return;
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
    // pospuesto: sigues adelante y queda anotado para volver.
    terminarBloque(dia, bloque, pospuesto = false) {
      const d = this.diaRuta(dia);
      if (!pospuesto && d.pospuestos?.includes(bloque)) {
        d.pospuestos = d.pospuestos.filter((x) => x !== bloque);
        this.guardar();
      }
      if (d.hechos.length !== bloque - 1) return false;
      d.hechos.push(bloque);
      if (pospuesto) d.pospuestos = [...(d.pospuestos || []), bloque];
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

    // La copia lleva el progreso y las obras que importaste.
    exportar(importados = []) {
      return JSON.stringify({ respaldo: 'conservatorio', fecha: claveDia(this.hoy()), progreso: this.datos, importados });
    }

    // Acepta copias nuevas y las antiguas, que traían solo el progreso. Antes de reemplazar guarda lo que había.
    // Devuelve las obras importadas que venían en la copia, o null si era antigua.
    importar(texto) {
      let d;
      try { d = JSON.parse(texto); } catch { d = null; }
      const completa = esObjeto(d) && d.respaldo === 'conservatorio';
      const p = completa ? d.progreso : d;
      if (esObjeto(p) && p.version > VERSION) throw new Error('Esta copia se hizo con una versión más nueva de la app. Recarga la página e inténtalo otra vez.');
      if (!valido(p) || (completa && !Array.isArray(d.importados))) throw new Error('El archivo no es una copia de progreso válida.');
      try { this.almacen.setItem(CLAVE + '.anterior', JSON.stringify(this.datos)); } catch { /* sin espacio para la copia previa */ }
      this.datos = migrar(p);
      this.intocable = false;
      this.guardar();
      return completa ? d.importados : null;
    }
  }

  PS.Progreso = Progreso;
})(globalThis);
