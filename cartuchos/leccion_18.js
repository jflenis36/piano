// Día 18 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_18',
  tipo: 'leccion',
  dia: 18,
  nivel: 2,
  titulo: 'Fa mayor y el Si♭',
  objetivo: 'Tocar en una tonalidad con bemol y cambiar de digitación.',
  minutos: [1, 10, 10, 11, 14],
  setup: ['piano', ['tempo', 54]],
  calentamiento: [
    { ejercicio: 'ejercicio_escala_fa', bpm: 46, reps: 3 },
    { ejercicio: 'ejercicio_escala_sol', bpm: 56, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Ahora toca bajar',
      texto: 'Desde Fa, la fórmula da: F G A **B♭** C D E F. El tercer paso debe ser un [[semitono]], y de La a Si natural hay un tono. Por eso Si baja a Si♭.',
    },
    {
      titulo: 'El patrón: ¿sostenido o bemol?',
      texto: 'La regla es usar cada letra **una sola vez**. Si escribieras La♯, tendrías La y La♯, y ningún Si. Con Si♭ aparecen las siete letras.',
    },
    {
      titulo: 'Otra digitación',
      texto: 'La derecha sube 1-2-3-4-1-2-3-4: el pulgar pasa a Do, no a Si♭. La izquierda usa 5-4-3-2-1-3-2-1, como en Do.',
    },
    {
      titulo: 'La excepción: el sexto grado también es casa',
      texto: 'Fa mayor y Re menor usan las mismas siete notas. Comparten [[armadura]] y se llaman relativas. Lo que cambia es en cuál descansas.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [65, 67, 69, 70, 72, 74, 76, 77],
    textos: ['F', 'G', 'A', 'B♭', 'C', 'D', 'E', 'F'],
    arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
    color: 'R',
    titulo: 'Fa mayor',
    texto: 'Una negra, y se llama Si♭.',
  },
  pruebas: [
    { rotulo: 'Fa mayor', marcas: [65, 67, 69, 70, 72, 74, 76, 77] },
    {
      rotulo: 'Dedos de la derecha',
      marcas: [65, 67, 69, 70, 72, 74, 76, 77],
      textos: ['1', '2', '3', '4', '1', '2', '3', '4'],
      arcos: [],
      titulo: '1-2-3-4-1-2-3-4',
      texto: 'El pulgar toca Fa y Do.',
    },
    {
      rotulo: 'Dedos de la izquierda',
      marcas: [41, 43, 45, 46, 48, 50, 52, 53],
      textos: ['5', '4', '3', '2', '1', '3', '2', '1'],
      arcos: [],
      color: 'L',
      titulo: '5-4-3-2-1-3-2-1',
      texto: 'El 3 pasa por encima del pulgar.',
    },
  ],
  preguntas: [
    {
      texto: '¿Por qué se escribe Si♭ y no La♯ en Fa mayor?',
      opciones: ['Suenan distinto', 'Para usar cada letra una vez', 'Por tradición'],
      correcta: 1,
      porque: 'Así la escala tiene las siete letras.',
    },
    {
      texto: '¿En qué nota pasa el pulgar derecho al subir Fa mayor?',
      opciones: ['Si♭', 'Do', 'Re'],
      correcta: 1,
      porque: 'Después de 1-2-3-4, el 1 cae en Do.',
    },
    {
      texto: '¿Qué tonalidad tiene un solo bemol y suena mayor?',
      opciones: ['Sol mayor', 'Fa mayor', 'Do mayor'],
      correcta: 1,
      porque: 'Su bemol es siempre Si♭.',
    },
  ],
  gimnasio: [
    { tipo: 'lectura', meta: 3, dif: 1, manos: 'L', bpm: 50 },
    { tipo: 'sniper', meta: 8, teclas: 't', zona: 1, ver: 'ciego' },
  ],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[9, 16]],
    tramosSuplente: [[13, 20]],
    ritmo: 60,
    reps: 2,
  },
});
