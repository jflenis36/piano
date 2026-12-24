// Notas y compases: funciones puras, sin navegador.
// Convención: Do central = C4 = MIDI 60 (el manual de Yamaha lo llama C3).
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  const LATINO = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  const LETRA = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const NEGRAS = new Set([1, 3, 6, 8, 10]);
  const PRIMERA = 36; // C2
  const ULTIMA = 96; // C7

  const esNegra = (midi) => NEGRAS.has(midi % 12);
  const octava = (midi) => Math.floor(midi / 12) - 1;
  const nombre = (midi, sistema = 'letra') =>
    (sistema === 'latino' ? LATINO : LETRA)[midi % 12] + octava(midi);
  const frecuencia = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  const enTeclado = (midi) => Number.isInteger(midi) && midi >= PRIMERA && midi <= ULTIMA;

  // Desplazamiento del centro de cada negra respecto a la unión de sus dos blancas,
  // en anchos de tecla blanca.
  const DESVIO = { 1: -0.1, 3: 0.1, 6: -0.13, 8: 0, 10: 0.13 };
  const ANCHO_NEGRA = 0.58;

  // Las 61 teclas con posición horizontal medida en anchos de tecla blanca (0 a 36).
  function geometria() {
    const teclas = [];
    let blancas = 0;
    for (let midi = PRIMERA; midi <= ULTIMA; midi++) {
      if (esNegra(midi)) {
        teclas.push({ midi, negra: true, x: blancas + DESVIO[midi % 12] - ANCHO_NEGRA / 2, ancho: ANCHO_NEGRA });
      } else {
        teclas.push({ midi, negra: false, x: blancas, ancho: 1 });
        blancas++;
      }
    }
    return teclas;
  }

  // Lista de compases con su inicio y duración en negras (pulsos de negra).
  // cambios: [{ compas: 5, tipo: [3, 4] }] cambia el tipo desde ese compás (el primero es el 1).
  function mapaCompases(tipo, cantidad, cambios = []) {
    const mapa = [];
    let inicio = 0;
    let actual = tipo;
    for (let n = 1; n <= cantidad; n++) {
      const cambio = cambios.find((c) => c.compas === n);
      if (cambio) actual = cambio.tipo;
      const duracion = (actual[0] * 4) / actual[1];
      mapa.push({ numero: n, inicio, duracion, tipo: actual });
      inicio += duracion;
    }
    return mapa;
  }

  PS.notas = { PRIMERA, ULTIMA, esNegra, octava, nombre, frecuencia, enTeclado, geometria, mapaCompases };
})(globalThis);
