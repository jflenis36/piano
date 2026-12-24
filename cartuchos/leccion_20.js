// Día 20 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_20',
  tipo: 'leccion',
  dia: 20,
  nivel: 3,
  titulo: 'La tríada mayor: 4 + 3',
  objetivo: 'Construir un acorde mayor desde cualquier tecla contando semitonos.',
  minutos: [1, 10, 10, 9, 12],
  setup: ['piano', 'dual'],
  calentamiento: [
    { ejercicio: 'ejercicio_triadas', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_escala_re', bpm: 56, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Tres notas a la vez',
      texto: 'Un [[acorde]] son varias notas juntas. El más básico es la [[triada]]: tres notas, tomando una tecla de la escala sí y otra no.',
    },
    {
      titulo: 'El patrón: contar 4 y 3',
      texto: 'Tríada **mayor**: desde la nota base sube 4 [[semitono|semitonos]] y luego 3. Do: C, E, G. Fa: F, A, C. Sol: G, B, D. Esos tres acordes sostienen miles de canciones.',
    },
    {
      titulo: 'Los nombres',
      texto: 'La nota de abajo es la **fundamental** y da nombre al acorde. La del medio es la [[tercera]] y la de arriba, la [[quinta]]. En cifrado, una letra sola significa mayor: C, F, G.',
    },
    {
      titulo: 'La excepción: no siempre son blancas',
      texto: 'La forma de la mano parece igual, pero la fórmula manda. Re mayor es D, **F♯**, A. Si tocas solo blancas desde Re, sale otro acorde: el de mañana.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 64, 67],
    arcos: ['4', '3'],
    junto: true,
    foco: [55, 77],
    titulo: 'Do mayor: C E G',
    texto: 'Cuatro semitonos y después tres.',
  },
  pruebas: [
    { rotulo: 'Do mayor', marcas: [60, 64, 67], arcos: ['4', '3'] },
    {
      rotulo: 'Fa mayor',
      marcas: [65, 69, 72],
      titulo: 'Fa mayor: F A C',
      texto: 'La misma cuenta desde Fa.',
    },
    {
      rotulo: 'Sol mayor',
      marcas: [67, 71, 74],
      titulo: 'Sol mayor: G B D',
      texto: 'La misma cuenta desde Sol.',
    },
    {
      rotulo: 'Re mayor, con negra',
      marcas: [62, 66, 69],
      titulo: 'Re mayor: D F♯ A',
      texto: 'La fórmula pide Fa♯.',
    },
  ],
  preguntas: [
    {
      texto: '¿Cómo se construye un acorde mayor?',
      opciones: ['3 + 4 semitonos', '4 + 3 semitonos', '4 + 4 semitonos'],
      correcta: 1,
      porque: 'Primero la distancia grande, después la pequeña.',
    },
    {
      texto: '¿Qué notas forman Sol mayor?',
      opciones: ['G B D', 'G C D', 'G A♯ D'],
      correcta: 0,
      porque: 'De Sol a Si hay 4 semitonos y de Si a Re, 3.',
    },
    {
      texto: '¿Qué nota da nombre al acorde?',
      opciones: ['La más aguda', 'La del medio', 'La fundamental'],
      correcta: 2,
      porque: 'Es la nota desde la que se construye.',
    },
  ],
  gimnasio: [{ tipo: 'oido', meta: 2, dif: 1 }, { tipo: 'sniper', meta: 8, teclas: 't', zona: 1, ver: 'ciego' }],
  pieza: { obra: 'estudio_cuatro_acordes', version: 1, tramos: [[1, 4]], ritmo: 70, reps: 2 },
});
