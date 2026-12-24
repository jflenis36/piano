// Cinco notas seguidas, un dedo por tecla. Ejercicio genérico, no es una canción.
PianoStudio.registrar({
  id: 'ejercicio_cinco_dedos',
  tipo: 'ejercicio',
  titulo: 'Postura y 5 dedos Do-Sol',
  descripcion: 'Un dedo por tecla, sin mover la mano. Yemas sobre la tecla y muñeca suelta.',
  nivel: 0,
  orden: 1,
  bpm: 60,
  compas: [4, 4],
  compases: 4,
  notas: [
    ...PianoStudio.porDedos('L', '5:1 4:1 3:1 2:1 1:1 2:1 3:1 4:1 5:1 3:1 1:1 3:1 5:4'),
    ...PianoStudio.porDedos('R', '1:1 2:1 3:1 4:1 5:1 4:1 3:1 2:1 1:1 3:1 5:1 3:1 1:4'),
  ],
});
