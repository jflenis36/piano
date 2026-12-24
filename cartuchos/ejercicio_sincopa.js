// La excepción al patrón: notas entre pulsos y un cambio de compás. Ejercicio genérico, no es una canción.
PianoStudio.registrar({
  id: 'ejercicio_sincopa',
  tipo: 'ejercicio',
  titulo: 'Excepción: síncopa y cambio de compás',
  descripcion: 'Los compases 1 y 2 tienen notas entre pulsos. El 3 dura tres pulsos en vez de cuatro.',
  nivel: 0,
  orden: 4,
  bpm: 50,
  compas: [4, 4],
  compases: 4,
  cambiosDeCompas: [{ compas: 3, tipo: [3, 4] }, { compas: 4, tipo: [4, 4] }],
  notas: [
    ...PianoStudio.porDedos('L', '5:0.5 3:1 3:0.5 1:1 3:1 5:0.5 4:1 3:1 2:0.5 1:1 1:1 3:1 2:1 5:4'),
    ...PianoStudio.porDedos('R', '1:0.5 3:1 3:0.5 5:1 3:1 1:0.5 2:1 3:1 4:0.5 5:1 5:1 3:1 4:1 1:4'),
  ],
});
