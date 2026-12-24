// Piezas breves escritas para esta app. No provienen de ninguna obra existente.
(function () {
  const PS = PianoStudio;
  const FUENTE = 'Composición original de esta app';
  const AUTOR = 'Estudio original';

  PS.registrar({
    id: 'estudio_amanecer', tipo: 'cancion', titulo: 'Amanecer', autor: AUTOR, fuente: FUENTE, nivel: 0, unaVersion: true,
    descripcion: 'Notas largas en posición de Do. Las dos manos respiran juntas.',
    bpm: 60, compas: [4, 4], compases: 8,
    notas: [
      ...PS.porDedos('L', '5:4 2:4 5:4 1:4 5:4 2:4 1:4 5:4'),
      ...PS.porDedos('R', '3:2 5:2 4:2 1:2 3:2 1:2 2:4 3:2 5:2 4:2 1:2 2:2 5:2 1:4'),
    ],
  });
  PS.registrar({
    id: 'estudio_marea', tipo: 'cancion', titulo: 'Marea', autor: AUTOR, fuente: FUENTE, nivel: 0, unaVersion: true,
    descripcion: 'La derecha camina en negras sobre dos notas largas de la izquierda.',
    bpm: 66, compas: [4, 4], compases: 8,
    notas: [
      ...PS.porDedos('L', '5:2 3:2 5:2 1:2 4:2 1:2 5:2 3:2 5:2 1:2 4:2 2:2 1:4 5:4'),
      ...PS.porDedos('R', '1:1 2:1 3:2 5:1 4:1 3:2 2:1 3:1 4:2 3:2 1:2 3:1 4:1 5:2 4:1 3:1 2:2 2:1 4:1 3:1 2:1 1:4'),
    ],
  });
  // Bajo que se queda y dos notas ligeras encima.
  const bloque = (orden) => orden.flatMap(([x, y, z], c) => PS.leerNotas(
    [`${c * 4}:4:${x}:5`, `${c * 4 + 1}:1:${y}:2`, `${c * 4 + 1}:1:${z}:1`, `${c * 4 + 3}:1:${y}:2`, `${c * 4 + 3}:1:${z}:1`].join(' '), 'L'));
  const C = ['C3', 'E3', 'G3'];
  const G = ['G2', 'B2', 'D3'];
  const Am = ['A2', 'C3', 'E3'];
  const F = ['F2', 'A2', 'C3'];
  PS.registrar({
    id: 'estudio_cuatro_acordes', tipo: 'cancion', titulo: 'Cuatro acordes', autor: AUTOR, fuente: FUENTE, nivel: 3,
    descripcion: 'I–V–vi–IV con bajo y acorde. El último compás vuelve a casa.',
    bpm: 66, compas: [4, 4], compases: 9,
    notas: [
      ...bloque([C, G, Am, F, C, G, Am, F]), ...PS.leerNotas('32:4:C3:5 32:4:E3:3 32:4:G3:1', 'L'),
      ...PS.leerNotas('0:2:E4 2:2:G4 4:2:D4 6:2:G4 8:2:E4 10:2:A4 12:2:C5 14:2:A4 16:1:G4 17:1:E4 18:2:G4 20:1:B4 21:1:G4 22:2:D4 24:1:C5 25:1:B4 26:2:A4 28:2:A4 30:2:F4 32:4:E4 32:4:G4', 'R'),
    ],
  });
  const arpegio = (orden) => orden.flatMap(([x, y, z], c) => PS.leerNotas([`${x}:5`, `${y}:2`, `${z}:1`, `${y}:2`].map((n, i) => `${c * 4 + i}:1:${n}`).join(' '), 'L'));
  const am = ['A2', 'E3', 'A3'];
  const f = ['F2', 'C3', 'F3'];
  const c = ['C3', 'G3', 'C4'];
  const g = ['G2', 'D3', 'G3'];
  PS.registrar({
    id: 'estudio_luz_de_noche', tipo: 'cancion', titulo: 'Luz de noche', autor: AUTOR, fuente: FUENTE, nivel: 3,
    descripcion: 'vi–IV–I–V en arpegios suaves, con una melodía que canta despacio.',
    bpm: 66, compas: [4, 4], compases: 9,
    notas: [
      ...arpegio([am, f, c, g, am, f, c, g]), ...PS.leerNotas('32:4:A2:5 32:4:E3:2', 'L'),
      ...PS.leerNotas('0:3:C5 3:1:B4 4:4:A4 8:3:G4 11:1:E4 12:4:D4 16:1:E4 17:1:A4 18:2:C5 20:2:C5 22:2:A4 24:2:G4 26:2:E4 28:2:D4 30:2:B4 32:4:A4', 'R'),
    ],
  });
})();
