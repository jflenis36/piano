// Día 21 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_21',
  tipo: 'leccion',
  dia: 21,
  nivel: 3,
  titulo: 'La tríada menor: 3 + 4',
  objetivo: 'Oír y construir la diferencia entre mayor y menor.',
  minutos: [1, 10, 10, 10, 12],
  setup: ['piano', 'touch'],
  calentamiento: [
    { ejercicio: 'ejercicio_mayor_menor', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_triadas', bpm: 60, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Un semitono cambia el ánimo',
      texto: 'Baja la nota del medio un [[semitono]] y el acorde mayor se vuelve **menor**: 3 + 4. Do menor: C, **E♭**, G. La base y la [[quinta]] no se mueven.',
    },
    {
      titulo: 'El patrón: los acordes de Do mayor',
      texto: 'Si formas tríadas solo con blancas, salen en este orden: C mayor, D menor, E menor, F mayor, G mayor, A menor y uno especial en B. En cifrado, la «m» significa menor: Dm, Em, Am.',
    },
    {
      titulo: 'Mayor no es alegre por ley',
      texto: 'Se suele decir que mayor es alegre y menor, triste. Ayuda a empezar, pero la velocidad, el registro y la melodía pesan más. Hay danzas veloces en menor y despedidas en mayor.',
    },
    {
      titulo: 'La excepción: 3+3 y 4+4',
      texto: 'Si cuentas 3 y 3 sale un acorde **disminuido**, muy tenso: es el de B. Con 4 y 4 sale uno **aumentado**, que parece flotar. No tienen una quinta estable y casi siempre van de paso.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 63, 67],
    textos: ['C', 'E♭', 'G'],
    arcos: ['3', '4'],
    junto: true,
    foco: [55, 77],
    titulo: 'Do menor: C E♭ G',
    texto: 'Tres semitonos y después cuatro.',
  },
  pruebas: [
    {
      rotulo: 'Do mayor',
      marcas: [60, 64, 67],
      textos: ['C', 'E', 'G'],
      arcos: ['4', '3'],
      titulo: 'Do mayor',
      texto: '4 + 3',
    },
    { rotulo: 'Do menor', marcas: [60, 63, 67], arcos: ['3', '4'] },
    {
      rotulo: 'La menor, todo blancas',
      marcas: [57, 60, 64],
      textos: ['A', 'C', 'E'],
      arcos: ['3', '4'],
      foco: [52, 72],
      titulo: 'La menor: A C E',
      texto: '3 + 4 sin tocar ninguna negra.',
    },
    {
      rotulo: 'Disminuido: 3 + 3',
      marcas: [59, 62, 65],
      textos: ['B', 'D', 'F'],
      arcos: ['3', '3'],
      foco: [52, 72],
      titulo: 'Si disminuido: B D F',
      texto: 'Pide moverse.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué nota cambia de Do mayor a Do menor?',
      opciones: ['La fundamental', 'La tercera', 'La quinta'],
      correcta: 1,
      porque: 'Mi baja a Mi♭.',
    },
    {
      texto: '¿Qué acorde es A C E?',
      opciones: ['La mayor', 'La menor', 'La disminuido'],
      correcta: 1,
      porque: 'De La a Do hay 3 semitonos y de Do a Mi, 4.',
    },
    {
      texto: 'En cifrado, ¿qué significa Em?',
      opciones: ['Mi mayor', 'Mi menor', 'Mi bemol'],
      correcta: 1,
      porque: 'La «m» minúscula es menor.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 1, manos: 'R', bpm: 60 }],
  pieza: { obra: 'estudio_cuatro_acordes', version: 3, tramos: [[1, 4]], ritmo: 60, reps: 2 },
});
