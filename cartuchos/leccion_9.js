PianoStudio.registrar({
  id: 'leccion_9',
  tipo: 'leccion',
  titulo: 'Acordes básicos: 4+3 y 3+4',
  nivel: 1,
  laboratorio: [60, 64],
  secciones: [
    {
      titulo: 'Tres notas a la vez',
      texto: 'Un [[acorde]] son tres o más notas juntas. El más simple es la [[triada]]: una nota base, su tercera y su quinta.',
    },
    {
      titulo: 'El patrón: contar semitonos',
      texto: 'Mayor es 4 + 3: desde Do, cuatro semitonos hasta Mi y tres más hasta Sol. Menor es 3 + 4: Do, Mi♭, Sol. Solo se mueve la nota del centro y cambia todo el ánimo.',
    },
    {
      titulo: 'La excepción: 3+3 y 4+4',
      texto: 'Con 3 + 3 obtienes un acorde disminuido, muy tenso: Do, Mi♭, Sol♭. Con 4 + 4, uno aumentado, que flota sin resolver: Do, Mi, Sol♯. El cine los usa para la incertidumbre.',
    },
    {
      titulo: 'En cualquier instrumento',
      texto: 'Un saxofón solo da una nota a la vez, pero sus melodías se apoyan en estos mismos acordes, tocados nota por nota.',
    },
  ],
  pruebas: [
    { rotulo: 'Tercera mayor: Do4 y Mi4', notas: [60, 64] },
    { rotulo: 'Tercera menor: Do4 y Mi♭4', notas: [60, 63] },
    { rotulo: 'Quinta: Do4 y Sol4', notas: [60, 67] },
  ],
  pregunta: {
    texto: '¿Cómo se arma una tríada menor?',
    opciones: ['3 + 4 semitonos', '4 + 3 semitonos', '5 + 2 semitonos'],
    correcta: 0,
    porque: 'Primero la tercera menor, de tres semitonos; luego cuatro.',
  },
});
