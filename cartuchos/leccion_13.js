// Día 13 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_13',
  tipo: 'leccion',
  dia: 13,
  nivel: 2,
  titulo: 'Semitonos y tonos',
  objetivo: 'Medir cualquier distancia del teclado con la regla más pequeña.',
  minutos: [1, 9, 10, 8, 12],
  setup: ['piano', 'transpose'],
  calentamiento: [
    { ejercicio: 'ejercicio_cromatico', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_independencia', bpm: 66, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'El paso más pequeño',
      texto: 'Un [[semitono]] es ir a la tecla que está **pegada**, sea blanca o negra. Dos semitonos hacen un [[tono]]: queda una tecla en medio.',
    },
    {
      titulo: 'El patrón',
      texto: 'De Do a Do♯, un semitono. De Do a Re, un tono. Entre un Do y el siguiente hay siempre 12 semitonos, empieces donde empieces.',
    },
    {
      titulo: 'La excepción: dos blancas también pueden estar pegadas',
      texto: 'Mi-Fa y Si-Do son semitonos aunque las dos sean blancas. No te fíes del color: fíate de si queda una tecla en medio.',
    },
    {
      titulo: 'En hertz',
      texto: 'Cada semitono multiplica la [[frecuencia]] por 1,0595. Doce veces seguidas dan justo 2: la [[octava]]. Por eso el sistema cierra perfecto.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 61, 62],
    arcos: ['S', 'S'],
    foco: [55, 77],
    titulo: 'Dos semitonos, un tono',
    texto: 'De Do a Do♯ y de Do♯ a Re.',
  },
  pruebas: [
    {
      rotulo: 'Tonos: Do, Re, Mi',
      marcas: [60, 62, 64],
      arcos: ['T', 'T'],
      titulo: 'Tonos',
      texto: 'Queda una tecla negra en medio.',
    },
    {
      rotulo: 'Los semitonos entre blancas',
      marcas: [64, 65],
      arcos: ['S'],
      titulo: 'Mi-Fa',
      texto: 'No hay ninguna tecla en medio.',
    },
    {
      rotulo: 'Los 12 semitonos de una octava',
      marcas: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72],
      textos: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      arcos: [],
      titulo: 'Doce pasos iguales',
      texto: 'El paso 12 es otra vez Do.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué hay entre Mi y Fa?',
      opciones: ['Un tono', 'Un semitono', 'Una octava'],
      correcta: 1,
      porque: 'No hay ninguna tecla en medio.',
    },
    {
      texto: '¿Cuántos semitonos hay en una octava?',
      opciones: ['7', '8', '12'],
      correcta: 2,
      porque: 'Uno por cada nota distinta.',
    },
    {
      texto: 'De Sol a La hay…',
      opciones: ['Un semitono', 'Un tono', 'Tres semitonos'],
      correcta: 1,
      porque: 'Queda Sol♯ en medio.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 12, teclas: 't', zona: 1, ver: 'nombres' }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[1, 4]],
    tramosSuplente: [[5, 8]],
    ritmo: 55,
    reps: 2,
  },
});
