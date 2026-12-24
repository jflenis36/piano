// Gimnasia de dedos, nivel 3: tríadas, inversiones y acompañamientos. Ejercicios genéricos, no son canciones.
(function () {
  const PS = PianoStudio;
  const ejercicio = (id, titulo, descripcion, bpm, notas, mas = {}) => PS.registrar({
    id: `ejercicio_${id}`, tipo: 'ejercicio', titulo, descripcion, nivel: 3, bpm, compas: [4, 4], compases: 4, notas, ...mas,
  });
  // Acordes 'C4+E4+G4:dedos:duración' uno tras otro.
  const acordes = (mano, texto) => {
    let t = 0;
    return texto.trim().split(/\s+/).flatMap((x) => {
      const [notas, dedos, largo] = x.split(':');
      const salida = PS.leerNotas(notas.split('+').map((n, i) => `${t}:${largo}:${n}:${dedos[i]}`).join(' '), mano);
      t += +largo;
      return salida;
    });
  };

  ejercicio('triadas', 'Tríadas que caminan', 'La mano guarda la misma forma y se mueve en bloque. Las tres notas bajan juntas.', 50, [
    ...acordes('L', 'C3+E3+G3:531:2 D3+F3+A3:531:2 E3+G3+B3:531:2 F3+A3+C4:531:2 G3+B3+D4:531:2 F3+A3+C4:531:2 C3+E3+G3:531:4'),
    ...acordes('R', 'C4+E4+G4:135:2 D4+F4+A4:135:2 E4+G4+B4:135:2 F4+A4+C5:135:2 G4+B4+D5:135:2 F4+A4+C5:135:2 C4+E4+G4:135:4'),
  ]);
  ejercicio('mayor_menor', 'De mayor a menor', 'Solo se mueve el dedo del medio, un semitono. Oye cómo cambia el color.', 50, [
    ...acordes('L', 'C3+E3+G3:531:2 C3+Eb3+G3:531:2 F3+A3+C4:531:2 F3+Ab3+C4:531:2 G3+B3+D4:531:2 G3+Bb3+D4:531:2 C3+E3+G3:531:4'),
    ...acordes('R', 'C4+E4+G4:135:2 C4+Eb4+G4:135:2 F4+A4+C5:135:2 F4+Ab4+C5:135:2 G4+B4+D5:135:2 G4+Bb4+D5:135:2 C4+E4+G4:135:4'),
  ]);
  ejercicio('inversiones', 'Do mayor en tres posiciones', 'Fundamental, primera y segunda inversión. Es siempre el mismo acorde.', 46, [
    ...acordes('L', 'C3+E3+G3:531:2 E3+G3+C4:531:2 G3+C4+E4:521:2 E3+G3+C4:531:2 C3+E3+G3:531:2 E3+G3+C4:531:2 C3+E3+G3:531:4'),
    ...acordes('R', 'C4+E4+G4:135:2 E4+G4+C5:125:2 G4+C5+E5:135:2 E4+G4+C5:125:2 C4+E4+G4:135:2 E4+G4+C5:125:2 C4+E4+G4:135:4'),
  ]);

  const PROG = { C: ['C3', 'E3', 'G3'], G: ['G2', 'B2', 'D3'], Am: ['A2', 'C3', 'E3'], F: ['F2', 'A2', 'C3'] };
  // Bajo en el 1 y acorde ligero en el 2, el 3 y el 4.
  const bajoAcorde = (orden) => orden.flatMap((a, c) => {
    const [x, y, z] = PROG[a];
    return PS.leerNotas([`${c * 4}:1:${x}:5`, ...[1, 2, 3].flatMap((p) => [`${c * 4 + p}:1:${y}:3`, `${c * 4 + p}:1:${z}:1`])].join(' '), 'L');
  });
  ejercicio('bajo_acorde', 'Bajo y acorde: I–V–vi–IV', 'C, G, Am, F. El bajo pesa; las notas de arriba flotan.', 52, [
    ...bajoAcorde(['C', 'G', 'Am', 'F']),
    ...PS.leerNotas('0:2:E4:3 2:2:G4:5 4:2:D4:2 6:2:G4:5 8:2:E4:3 10:2:C4:1 12:4:F4:4', 'R'),
  ]);
  const ABIERTO = { Am: ['A2', 'E3', 'A3'], F: ['F2', 'C3', 'F3'], C: ['C3', 'G3', 'C4'], G: ['G2', 'D3', 'G3'] };
  ejercicio('arpegio', 'Arpegio suave: vi–IV–I–V', 'Am, F, C, G. Base, quinta, octava y quinta. La muñeca acompaña de lado.', 52, [
    ...['Am', 'F', 'C', 'G'].flatMap((a, c) => {
      const [x, y, z] = ABIERTO[a];
      return PS.leerNotas([`${x}:5`, `${y}:2`, `${z}:1`, `${y}:2`].map((n, i) => `${c * 4 + i}:1:${n}`).join(' '), 'L');
    }),
    ...PS.leerNotas('0:4:E4:3 4:4:F4:4 8:4:G4:5 12:2:G4:5 14:2:D4:2', 'R'),
  ]);
  const penta = (mano, o, dedos) => PS.leerNotas(['C', 'D', 'E', 'G', 'A', 'C+', 'A', 'G', 'E', 'D', 'E', 'G']
    .map((n, i) => `${i}:1:${n[0]}${o + (n[1] ? 1 : 0)}:${dedos[i]}`).concat(`12:4:C${o}:${mano === 'R' ? 1 : 5}`).join(' '), mano);
  ejercicio('pentatonica', 'Pentatónica de Do', 'C D E G A: las cinco notas seguras para improvisar. El pulgar pasa a Sol.', 60, [
    ...penta('L', 3, [5, 4, 3, 2, 1, 2, 1, 2, 3, 4, 3, 2]), ...penta('R', 4, [1, 2, 3, 1, 2, 3, 2, 1, 3, 2, 3, 1]),
  ]);

  // Bases para improvisar: la izquierda suena sola y la derecha la pones tú.
  const ACORDE = {
    C: { nombre: 'C', notas: [0, 4, 7] }, G: { nombre: 'G', notas: [7, 11, 2] }, Am: { nombre: 'Am', notas: [9, 0, 4] },
    F: { nombre: 'F', notas: [5, 9, 0] }, Dm: { nombre: 'Dm', notas: [2, 5, 9] }, E: { nombre: 'E', notas: [4, 8, 11] },
  };
  const base = (id, titulo, orden, grados, abierto, escala, consejo, nivel) => PS.registrar({
    id: `base_${id}`, tipo: 'ejercicio', titulo, nivel, bpm: 60, compas: [4, 4], compases: orden.length * 2,
    notas: [...orden, ...orden].flatMap((a, c) => {
      const [x, y, z] = abierto[a];
      return PS.leerNotas([x, y, z, y].map((n, i) => `${c * 4 + i}:1:${n}`).join(' '), 'L').map((n) => ({ ...n, fuerza: 0.42 }));
    }),
    improvisa: { acordes: orden.map((a, i) => ({ grado: grados[i], ...ACORDE[a] })), escala, consejo },
  });
  const PENTA = [0, 2, 4, 7, 9];
  base('cuatro_acordes', 'I–V–vi–IV en Do', ['C', 'G', 'Am', 'F'], ['I', 'V', 'vi', 'IV'], ABIERTO, PENTA,
    'Usa C D E G A con la mano derecha. En el UNO de cada compás, cae en una tecla encendida.', 3);
  base('luz_de_noche', 'vi–IV–I–V en Do', ['Am', 'F', 'C', 'G'], ['vi', 'IV', 'I', 'V'], ABIERTO, PENTA,
    'Dos compases de pregunta y dos de respuesta. Termina las respuestas en A o en C.', 3);
  base('la_menor', 'i–iv–V–i en La menor', ['Am', 'Dm', 'E', 'Am'], ['i', 'iv', 'V', 'i'], { ...ABIERTO, Dm: ['D3', 'A3', 'D4'], E: ['E2', 'B2', 'E3'] }, [9, 11, 0, 2, 4, 5, 8],
    'La menor armónica: A B C D E F G♯. Guarda el Sol♯ para el compás de E; ahí empuja hacia La.', 4);
})();
