// Gimnasia de dedos, nivel 4: modo menor, síncopa y dinámica. Ejercicios genéricos, no son canciones.
(function () {
  const PS = PianoStudio;
  const ejercicio = (id, titulo, descripcion, bpm, notas, mas = {}) => PS.registrar({
    id: `ejercicio_${id}`, tipo: 'ejercicio', titulo, descripcion, nivel: 4, bpm, compas: [4, 4], compases: 4, notas, ...mas,
  });
  const escala = (mano, notas, dedos) => {
    const n = notas.split(' ').map((x, i) => `1:${x}:${dedos[i]}`);
    return PS.leerNotas([...n, ...n.slice().reverse()].map((x, i) => `${i}:${x}`).join(' '), mano);
  };
  const D = [1, 2, 3, 1, 2, 3, 4, 5];
  const I = [5, 4, 3, 2, 1, 3, 2, 1];

  ejercicio('la_menor', 'La menor natural', 'Solo blancas, como Do mayor, pero la casa es La.', 56, [
    ...escala('L', 'A2 B2 C3 D3 E3 F3 G3 A3', I), ...escala('R', 'A4 B4 C5 D5 E5 F5 G5 A5', D),
  ]);
  ejercicio('la_menor_armonica', 'La menor armónica', 'Sol♯ en el séptimo lugar. Oye el salto entre Fa y Sol♯.', 52, [
    ...escala('L', 'A2 B2 C3 D3 E3 F3 G#3 A3', I), ...escala('R', 'A4 B4 C5 D5 E5 F5 G#5 A5', D),
  ]);
  ejercicio('sincopa', 'Síncopa y cambio de compás', 'Los compases 1 y 2 tienen notas entre pulsos. El 3 dura tres pulsos en vez de cuatro.', 50, [
    ...PS.porDedos('L', '5:0.5 3:1 3:0.5 1:1 3:1 5:0.5 4:1 3:1 2:0.5 1:1 1:1 3:1 2:1 5:4'),
    ...PS.porDedos('R', '1:0.5 3:1 3:0.5 5:1 3:1 1:0.5 2:1 3:1 4:0.5 5:1 5:1 3:1 4:1 1:4'),
  ], { cambiosDeCompas: [{ compas: 3, tipo: [3, 4] }, { compas: 4, tipo: [4, 4] }] });
  ejercicio('contratiempo', 'Contratiempo en La menor', 'La derecha entra en las «y» y la izquierda sostiene el pulso.', 52, [
    ...PS.leerNotas('0:2:A2:5 2:2:E3:1 4:2:D3:2 6:2:A3:1 8:2:E3:1 10:2:B2:4 12:4:A2:5', 'L'),
    ...PS.leerNotas('0:0.5:A4:1 0.5:1:C5:3 1.5:0.5:B4:2 2:1:C5:3 3:1:A4:1 4:0.5:D5:4 4.5:1:F5:5 5.5:0.5:D5:3 6:2:A4:1 8:0.5:B4:3 8.5:1:G#4:1 9.5:0.5:B4:3 10:1:D5:5 11:1:B4:3 12:4:A4:2', 'R'),
  ]);
  // Compás 1 suave, 2 creciendo, 3 fuerte y 4 bajando.
  const volumen = (t) => (t < 4 ? 0.3 : t < 8 ? 0.35 + (t - 4) * 0.13 : t < 12 ? 0.9 : 0.35);
  const frase = '1:1 2:1 3:1 2:1 3:1 4:1 5:1 4:1 5:1 3:1 5:1 3:1 1:4';
  ejercicio('dinamica', 'De suave a fuerte', 'Compás 1 piano, 2 creciendo, 3 forte y 4 piano. El pulso no cambia.', 60, [
    ...PS.porDedos('L', frase.replace(/(\d)(?=:)/g, (d) => 6 - d)), ...PS.porDedos('R', frase),
  ].map((n) => ({ ...n, fuerza: volumen(n.inicio) })));
  // Las manos se alejan: los dedos son iguales aunque las notas no.
  ejercicio('contrario', 'Movimiento contrario', 'Las dos manos salen de Do y se alejan con los mismos dedos. Luego regresan.', 56, [
    ...escala('L', 'C3 B2 A2 G2 F2 E2 D2 C2', D), ...escala('R', 'C4 D4 E4 F4 G4 A4 B4 C5', D),
  ]);
})();
