// Día 22 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_22',
  tipo: 'leccion',
  dia: 22,
  nivel: 3,
  titulo: 'Inversiones',
  objetivo: 'Cambiar de acorde moviendo la mano lo menos posible.',
  minutos: [1, 11, 10, 10, 12],
  setup: ['piano', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_inversiones', bpm: 46, reps: 3 },
    { ejercicio: 'ejercicio_mayor_menor', bpm: 58, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Las mismas notas, otro orden',
      texto: 'C-E-G sigue siendo Do mayor si lo tocas E-G-C o G-C-E. Cambia cuál va abajo, no el acorde. Esas posiciones son [[inversion|inversiones]].',
    },
    {
      titulo: 'El patrón',
      texto: '**Posición fundamental**: la base abajo. **Primera inversión**: la tercera abajo. **Segunda inversión**: la quinta abajo. Para pasar de una a otra, sube la nota más grave una octava.',
    },
    {
      titulo: 'Para qué sirven',
      texto: 'De C-E-G a F-A-C la mano entera salta. Pero de C-E-G a **C-F-A** el dedo de Do no se mueve y los otros dan un paso. Se llega antes y suena más unido.',
    },
    {
      titulo: 'La excepción: el bajo cambia el peso',
      texto: 'Son las mismas notas, pero no pesan igual. En segunda inversión, el acorde suena inestable, como a punto de resolver. Por eso las piezas terminan casi siempre en posición fundamental.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 64, 67],
    arcos: ['4', '3'],
    junto: true,
    foco: [55, 82],
    titulo: 'Posición fundamental: C E G',
    texto: 'Do abajo.',
  },
  pruebas: [
    {
      rotulo: 'Primera inversión',
      marcas: [64, 67, 72],
      arcos: ['3', '5'],
      titulo: 'E G C',
      texto: 'La tercera queda abajo.',
    },
    {
      rotulo: 'Segunda inversión',
      marcas: [67, 72, 76],
      arcos: ['5', '4'],
      titulo: 'G C E',
      texto: 'La quinta queda abajo.',
    },
    {
      rotulo: 'Fa mayor cerca de Do: C F A',
      marcas: [60, 65, 69],
      arcos: ['5', '4'],
      titulo: 'Fa mayor en segunda inversión',
      texto: 'El Do común no se mueve.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué acorde es G-C-E?',
      opciones: ['Sol mayor', 'Do mayor', 'Mi menor'],
      correcta: 1,
      porque: 'Son las notas de Do mayor con Sol abajo.',
    },
    {
      texto: 'En la primera inversión, ¿qué nota va abajo?',
      opciones: ['La fundamental', 'La tercera', 'La quinta'],
      correcta: 1,
      porque: 'La fundamental subió una octava.',
    },
    {
      texto: '¿Para qué sirven las inversiones?',
      opciones: ['Para tocar más fuerte', 'Para enlazar acordes con poco movimiento', 'Para cambiar de tonalidad'],
      correcta: 1,
      porque: 'La mano se mueve menos y el sonido queda unido.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 2, dif: 2, manos: 'R', bpm: 50 }, { tipo: 'oido', meta: 2, dif: 1 }],
  pieza: { obra: 'estudio_cuatro_acordes', version: 3, tramos: [[5, 9]], ritmo: 60, reps: 2 },
});
