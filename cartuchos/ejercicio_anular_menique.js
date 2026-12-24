// Independencia de los dedos débiles. Ejercicio genérico, no es una canción.
(function () {
  const dedos = '5:1 4:1 5:1 4:1 3:1 4:1 5:1 4:1 5:0.5 4:0.5 5:0.5 4:0.5 3:0.5 4:0.5 5:0.5 4:0.5 3:4';
  PianoStudio.registrar({
    id: 'ejercicio_anular_menique',
    tipo: 'ejercicio',
    titulo: 'Independencia de Anular y Meñique',
    descripcion: 'Los dedos 4 y 5 comparten tendones y tienden a moverse juntos. Despacio y sin tensar.',
    nivel: 0,
    orden: 2,
    bpm: 50,
    compas: [4, 4],
    compases: 4,
    notas: [...PianoStudio.porDedos('L', dedos), ...PianoStudio.porDedos('R', dedos)],
  });
})();
