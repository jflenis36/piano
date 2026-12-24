// Día 15 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_15',
  tipo: 'leccion',
  dia: 15,
  nivel: 2,
  titulo: 'La fórmula de la escala mayor',
  objetivo: 'Construir la escala mayor con T-T-S-T-T-T-S, sin memorizar notas.',
  minutos: [1, 10, 10, 9, 14],
  setup: ['piano', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_pulgar_corto', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_paso_pulgar', bpm: 44, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Elegir siete de doce',
      texto: 'Una [[escala]] es una selección ordenada de notas. La mayor usa 7 de las 12 y suena luminosa y estable.',
    },
    {
      titulo: 'El patrón',
      texto: 'Desde cualquier tecla, sube así: **Tono, Tono, Semitono, Tono, Tono, Tono, Semitono**. Si empiezas en Do, caes solo en blancas: C D E F G A B C. Los semitonos quedan entre 3-4 y entre 7-8.',
    },
    {
      titulo: 'Cada nota tiene un papel',
      texto: 'La primera es la [[tonica]], la casa. La séptima es la [[sensible]]: está a un semitono de la casa y empuja hacia ella. Toca C D E F G A B y detente: sentirás que falta algo.',
    },
    {
      titulo: 'La excepción: la escala no es una jaula',
      texto: 'Las melodías reales usan notas de fuera para sorprender. La escala dice cuáles son de la familia; una [[alteracion]] es una visita.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 62, 64, 65, 67, 69, 71, 72],
    arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
    textos: ['1', '2', '3', '4', '5', '6', '7', '8'],
    titulo: 'Do mayor',
    texto: 'T-T-S-T-T-T-S. Los semitonos, en rosa.',
  },
  pruebas: [
    {
      rotulo: 'Do mayor completa',
      marcas: [60, 62, 64, 65, 67, 69, 71, 72],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
      textos: ['1', '2', '3', '4', '5', '6', '7', '8'],
    },
    {
      rotulo: 'Se queda en la sensible',
      marcas: [60, 62, 64, 65, 67, 69, 71],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T'],
      textos: ['1', '2', '3', '4', '5', '6', '7'],
      titulo: 'Falta llegar a casa',
      texto: 'La séptima nota pide subir a Do.',
    },
    {
      rotulo: 'La misma fórmula desde Sol',
      marcas: [67, 69, 71, 72, 74, 76, 78, 79],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
      textos: ['1', '2', '3', '4', '5', '6', '7', '8'],
      titulo: 'Sol mayor',
      texto: 'La fórmula obliga a usar una negra: Fa♯.',
    },
  ],
  preguntas: [
    {
      texto: '¿Cuál es la fórmula de la escala mayor?',
      opciones: ['T-S-T-T-S-T-T', 'T-T-S-T-T-T-S', 'T-T-T-S-T-T-S'],
      correcta: 1,
      porque: 'Los semitonos van entre 3-4 y 7-8.',
    },
    {
      texto: 'En Do mayor, ¿entre qué notas están los semitonos?',
      opciones: ['Mi-Fa y Si-Do', 'Re-Mi y La-Si', 'Do-Re y Sol-La'],
      correcta: 0,
      porque: 'Son los dos huecos sin tecla negra.',
    },
    {
      texto: '¿Qué hace la nota sensible?',
      opciones: ['Descansa', 'Empuja hacia la tónica', 'Baja el volumen'],
      correcta: 1,
      porque: 'Está a un semitono de la casa.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, teclas: 'b', zona: 3, ver: 'ciego' }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[1, 8]],
    tramosSuplente: [[5, 12]],
    ritmo: 60,
    reps: 2,
  },
});
