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

  // 'F#4' -> 66. Acepta # y b, también dobles.
  function midiDe(texto) {
    const m = /^([A-G])(#{0,2}|b{0,2})(-?\d)$/.exec(texto);
    if (!m) throw new Error(`Nota ilegible: ${texto}`);
    const alteracion = m[2].length * (m[2][0] === 'b' ? -1 : 1);
    return { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + alteracion + (Number(m[3]) + 1) * 12;
  }

  // Lista compacta 'inicio:duración:nota[:dedo]' separada por espacios. Conserva cómo se escribe cada nota.
  PS.leerNotas = (texto, mano) => texto.trim().split(/\s+/).map((t) => {
    const [inicio, duracion, nota, dedo] = t.split(':');
    const n = { midi: midiDe(nota), inicio: +inicio, duracion: +duracion, mano, escrita: nota };
    if (dedo) n.dedo = +dedo;
    return n;
  });

  // Notas de una posición de cinco dedos a partir de 'dedo:duración'; '0' es silencio y '1+3+5' un acorde.
  // forma: semitonos desde la nota más grave de la mano. raiz: esa nota (por defecto C4 y C3).
  PS.porDedos = (mano, texto, inicio = 0, { forma = [0, 2, 4, 5, 7], raiz = mano === 'R' ? 60 : 48 } = {}) => {
    const notas = [];
    for (const t of texto.trim().split(/\s+/)) {
      const [dedos, duracion] = t.split(':');
      for (const dedo of dedos.split('+').map(Number)) if (dedo) notas.push({ midi: raiz + forma[mano === 'R' ? dedo - 1 : 5 - dedo], inicio, duracion: +duracion, mano, dedo });
      inicio += +duracion;
    }
    return notas;
  };

  // Cómo encontrar una tecla a partir de los grupos de negras.
  const PISTA = [
    'A la izquierda del grupo de 2 negras', 'La primera del grupo de 2 negras', 'Entre las 2 negras', 'La segunda del grupo de 2 negras',
    'A la derecha del grupo de 2 negras', 'A la izquierda del grupo de 3 negras', 'La primera del grupo de 3 negras',
    'Entre la primera y la segunda del grupo de 3', 'La del centro del grupo de 3 negras', 'Entre la segunda y la tercera del grupo de 3',
    'La última del grupo de 3 negras', 'A la derecha del grupo de 3 negras',
  ];
  PS.pistaTecla = (midi) => (midi === ULTIMA ? 'El último Do, en el extremo derecho' : PISTA[midi % 12]);

  PS.notas = { midiDe, PRIMERA, ULTIMA, esNegra, octava, nombre, frecuencia, enTeclado, geometria, mapaCompases };
})(globalThis);
