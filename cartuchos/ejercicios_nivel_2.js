// Gimnasia de dedos, nivel 2: semitonos, paso del pulgar y escalas mayores. Digitación estándar.
(function () {
  const PS = PianoStudio;
  const ejercicio = (id, titulo, descripcion, bpm, notas, mas = {}) => PS.registrar({
    id: `ejercicio_${id}`, tipo: 'ejercicio', titulo, descripcion, nivel: 2, bpm, compas: [4, 4], compases: 4, notas, ...mas,
  });
  // Notas seguidas de igual duración: 'C4:1 D4:2 …' (nota:dedo).
  const seguidas = (mano, texto, duracion = 1) =>
    PS.leerNotas(texto.trim().split(/\s+/).map((t, i) => `${i * duracion}:${duracion}:${t}`).join(' '), mano);
  // Una octava subiendo y bajando, a una nota por pulso.
  const escala = (mano, notas, dedos) => {
    const n = notas.split(' ').map((x, i) => `${x}:${dedos[i]}`);
    return seguidas(mano, [...n, ...n.slice().reverse()].join(' '));
  };
  const D = [1, 2, 3, 1, 2, 3, 4, 5];
  const I = [5, 4, 3, 2, 1, 3, 2, 1];

  ejercicio('cromatico', 'Semitono a semitono', 'Todas las teclas, sin brincar ninguna. El 3 toca siempre las negras.', 50, [
    ...escala('L', 'C3 C#3 D3 D#3 E3 F3 F#3 G3', [1, 3, 1, 3, 2, 1, 3, 1]),
    ...escala('R', 'C4 C#4 D4 D#4 E4 F4 F#4 G4', [1, 3, 1, 3, 1, 2, 3, 1]),
  ]);
  ejercicio('fuera_de_patron', 'Notas fuera de patrón', 'La mano sigue en su sitio y un dedo se estira a la negra. Mira los signos.', 54, [
    ...seguidas('L', 'C3:5 D#3:4 E3:3 F3:2 G3:1 F#3:2 G3:1 E3:3 F3:2 E3:3 D#3:4 E3:3').concat(PS.leerNotas('12:4:C3:5', 'L')),
    ...seguidas('R', 'C4:1 D#4:2 E4:3 F4:4 G4:5 F#4:4 G4:5 E4:3 F4:4 E4:3 D#4:2 E4:3').concat(PS.leerNotas('12:4:C4:1', 'R')),
  ]);
  ejercicio('pulgar_corto', 'El pulgar viaja', 'Solo el cambio 3-1. El pulgar sale en cuanto suena el dedo 2.', 54, [
    ...seguidas('L', 'C4:1 B3:2 A3:3 G3:1 A3:3 B3:2 C4:1 B3:2 A3:3 G3:1 F3:2 G3:1').concat(PS.leerNotas('12:4:A3:3', 'L')),
    ...seguidas('R', 'C4:1 D4:2 E4:3 F4:1 E4:3 D4:2 C4:1 D4:2 E4:3 F4:1 G4:2 F4:1').concat(PS.leerNotas('12:4:E4:3', 'R')),
  ]);
  ejercicio('paso_pulgar', 'Escala de Do mayor', 'El pulgar viaja bajo la palma mientras suena el dedo 3.', 50, [
    ...escala('L', 'C3 D3 E3 F3 G3 A3 B3 C4', I), ...escala('R', 'C4 D4 E4 F4 G4 A4 B4 C5', D),
  ]);
  ejercicio('escala_sol', 'Escala de Sol mayor', 'La digitación de Do, con Fa♯ en el séptimo lugar.', 50, [
    ...escala('L', 'G2 A2 B2 C3 D3 E3 F#3 G3', I), ...escala('R', 'G4 A4 B4 C5 D5 E5 F#5 G5', D),
  ], { tonalidad: 'G' });
  ejercicio('escala_fa', 'Escala de Fa mayor', 'La derecha cambia: 1-2-3-4-1-2-3-4. El cuarto dedo toca Si♭.', 48, [
    ...escala('L', 'F2 G2 A2 Bb2 C3 D3 E3 F3', I), ...escala('R', 'F4 G4 A4 Bb4 C5 D5 E5 F5', [1, 2, 3, 4, 1, 2, 3, 4]),
  ], { tonalidad: 'F' });
  ejercicio('escala_re', 'Escala de Re mayor', 'Dos negras: Fa♯ y Do♯. El dedo 3 abre el camino al pulgar.', 50, [
    ...escala('L', 'D3 E3 F#3 G3 A3 B3 C#4 D4', I), ...escala('R', 'D4 E4 F#4 G4 A4 B4 C#5 D5', D),
  ], { tonalidad: 'D' });
})();
