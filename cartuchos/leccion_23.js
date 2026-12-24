// Día 23 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_23',
  tipo: 'leccion',
  dia: 23,
  nivel: 3,
  titulo: 'La progresión I–V–vi–IV',
  objetivo: 'Entender los números romanos y tocar el viaje de acordes más usado del pop.',
  minutos: [1, 11, 10, 10, 12],
  setup: ['piano', 'dual'],
  calentamiento: [
    { ejercicio: 'ejercicio_bajo_acorde', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_inversiones', bpm: 52, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Acordes con número',
      texto: 'Numera los acordes de la [[escala]] según la nota donde nacen. En Do mayor: I es C, IV es F, V es G y vi es Am. Mayúscula es mayor; minúscula, menor. Cada número es un [[grado]].',
    },
    {
      titulo: 'El patrón: tensión y descanso',
      texto: 'El **I** es la casa. El **V** tiene la [[sensible]] y empuja hacia I. El **IV** sale de paseo. El **vi** se parece al I, pero más oscuro. Una [[progresion]] es ese viaje.',
    },
    {
      titulo: 'I–V–vi–IV',
      texto: 'En Do: **C, G, Am, F**. En Sol: G, D, Em, C. Con los números, sabes la progresión en las doce tonalidades: solo cambias la casa.',
    },
    {
      titulo: 'La excepción: el final que no llega',
      texto: 'Esta progresión termina en IV, no en I. Por eso puede girar sin fin: nunca cierra del todo. Para acabar la canción, hay que volver a I a propósito.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 64, 67],
    junto: true,
    foco: [52, 77],
    titulo: 'I: C, la casa',
    texto: 'Do, Mi, Sol.',
  },
  pruebas: [
    { rotulo: 'I: C', marcas: [60, 64, 67], titulo: 'I: C, la casa', texto: 'Do, Mi, Sol.' },
    {
      rotulo: 'V: G',
      marcas: [59, 62, 67],
      titulo: 'V: G, la tensión',
      texto: 'Si, Re, Sol: en inversión, con un paso corto desde C.',
    },
    {
      rotulo: 'vi: Am',
      marcas: [60, 64, 69],
      titulo: 'vi: Am, la sombra de la casa',
      texto: 'Do, Mi, La: comparte dos notas con C.',
    },
    { rotulo: 'IV: F', marcas: [60, 65, 69], titulo: 'IV: F, el paseo', texto: 'Do, Fa, La.' },
  ],
  preguntas: [
    {
      texto: 'En Do mayor, ¿qué acorde es el V?',
      opciones: ['F', 'G', 'Am'],
      correcta: 1,
      porque: 'Es el que nace en la quinta nota: Sol.',
    },
    {
      texto: '¿Qué indica un número romano en minúscula?',
      opciones: ['Un acorde menor', 'Un acorde más suave', 'Una inversión'],
      correcta: 0,
      porque: 'vi es el acorde menor de la sexta nota.',
    },
    {
      texto: 'En Sol mayor, I–V–vi–IV es…',
      opciones: ['G D Em C', 'C G Am F', 'G C D Em'],
      correcta: 0,
      porque: 'Quinta de Sol: Re. Sexta: Mi menor. Cuarta: Do.',
    },
  ],
  gimnasio: [{ tipo: 'improvisa', meta: 2, base: 'base_cuatro_acordes', bpm: 56 }],
  pieza: { obra: 'estudio_luz_de_noche', version: 1, tramos: [[1, 4]], ritmo: 70, reps: 2 },
});
