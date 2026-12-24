// Reloj musical único. Convierte posiciones (en negras) a tiempo de audio y reparte,
// con unos milisegundos de adelanto, los eventos del metrónomo y de los cartuchos.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const ADELANTO = 0.12; // segundos programados por anticipado
  const INTERVALO = 25; // milisegundos entre revisiones
  const E = 1e-9;

  class Transporte {
    // ahora(): segundos del reloj de audio. alProgramar(desde, hasta, tiempoDe): programa ese tramo.
    constructor({ ahora, alProgramar, bpm = 60 }) {
      this.ahora = ahora;
      this.alProgramar = alProgramar;
      this.bpm = bpm;
      this.activo = false;
    }

    iniciar(posicion = 0) {
      this.detener();
      this.refPos = this.hasta = posicion;
      this.refTiempo = this.ahora() + 0.1;
      this.activo = true;
      this._id = setInterval(() => this.revisar(), INTERVALO);
      this.revisar();
    }

    detener() {
      clearInterval(this._id);
      this.activo = false;
    }

    tiempoDe(pos) {
      return this.refTiempo + ((pos - this.refPos) * 60) / this.bpm;
    }

    posicionEn(tiempo) {
      return this.refPos + ((tiempo - this.refTiempo) * this.bpm) / 60;
    }

    // El cambio rige desde lo que aún no se ha programado, así nada suena doble ni se pierde.
    cambiarBpm(bpm) {
      if (this.activo) {
        this.refTiempo = this.tiempoDe(this.hasta);
        this.refPos = this.hasta;
      }
      this.bpm = bpm;
    }

    revisar() {
      if (!this.activo) return;
      const limite = this.posicionEn(this.ahora() + ADELANTO);
      if (limite <= this.hasta) return;
      const desde = this.hasta;
      this.hasta = limite;
      this.alProgramar(desde, limite, (p) => this.tiempoDe(p));
    }
  }

  // Pulsos del metrónomo dentro de [desde, hasta). Antes de 0 usa el primer compás (cuenta previa).
  // Con mapa nulo repite siempre el mismo tipo de compás.
  function pulsosEntre(desde, hasta, tipo, mapa) {
    const pulsos = [];
    const agregar = (inicio, [num, den], numero) => {
      for (let i = 0; i < num; i++) {
        const pos = inicio + (i * 4) / den;
        if (pos >= desde - E && pos < hasta - E) pulsos.push({ pos, pulso: i + 1, fuerte: i === 0, compas: numero });
      }
    };
    if (mapa) {
      for (const c of mapa) if (c.inicio < hasta && c.inicio + c.duracion > desde) agregar(c.inicio, c.tipo, c.numero);
      if (desde >= 0) return pulsos;
      hasta = Math.min(hasta, 0);
    }
    const largo = (tipo[0] * 4) / tipo[1];
    for (let n = Math.floor(desde / largo + E); n * largo < hasta; n++) agregar(n * largo, tipo, n + 1);
    return pulsos.sort((a, b) => a.pos - b.pos);
  }

  // Parte un tramo lineal en tramos dentro del bucle [a, b).
  // Devuelve [{ desde, hasta, suma }] donde posición lineal = posición en la pieza + suma.
  function tramosDeBucle(desde, hasta, a, b) {
    const largo = b - a;
    const tramos = [];
    let p = Math.max(desde, 0);
    while (p < hasta - E) {
      const vuelta = Math.floor(p / largo + E);
      const fin = Math.min(hasta, (vuelta + 1) * largo);
      const suma = vuelta * largo - a;
      tramos.push({ desde: p - suma, hasta: fin - suma, suma });
      p = fin;
    }
    return tramos;
  }

  PS.Transporte = Transporte;
  PS.pulsosEntre = pulsosEntre;
  PS.tramosDeBucle = tramosDeBucle;
})(globalThis);
