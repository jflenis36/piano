// Día 2 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_2',
  tipo: 'leccion',
  dia: 2,
  nivel: 0,
  titulo: 'Las 61 teclas y sus 12 nombres',
  objetivo: 'Saber por qué el teclado se repite y nombrar cualquier tecla blanca del grupo de 2 negras.',
  minutos: [2, 8, 10, 6, 8],
  setup: ['piano', 'limpio', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_notas_largas', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_cinco_dedos', bpm: 50, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Solo hay 12 notas',
      texto: 'Entre un Do y el siguiente hay 12 teclas: 7 blancas y 5 negras. Después el dibujo empieza otra vez, más [[agudo]]. Aprendes 12 y ya conoces las 61.',
    },
    {
      titulo: 'El patrón: 12 × 5 + 1',
      texto: 'Tu Yamaha tiene cinco [[octava|octavas]] completas, de C2 a C7, y un Do final para cerrar. Son 36 blancas y 25 negras.',
    },
    {
      titulo: 'Los nombres',
      texto: 'Las blancas se llaman Do, Re, Mi, Fa, Sol, La, Si. En las partituras internacionales y en esta app verás letras: **C D E F G A B**, en el mismo orden. El número que sigue dice en qué octava está cada [[nota]].',
    },
    {
      titulo: 'La excepción: el número no es universal',
      texto: 'Aquí el [[do_central]] se llama C4. El manual de tu Yamaha llama C3 a esa misma tecla. No está desafinado: son dos formas de contar.',
    },
  ],
  escena: {
    tipo: 'teclado',
    grupos: true,
    nombres: true,
    titulo: 'Cinco octavas y un Do',
    texto: 'Busca cómo se repite el dibujo de 2 y 3 negras.',
  },
  pruebas: [
    {
      rotulo: 'Todos los Do',
      marcas: [36, 48, 60, 72, 84, 96],
      titulo: 'Seis Do',
      texto: 'Siempre a la izquierda del grupo de 2 negras.',
    },
    {
      rotulo: 'Las 7 blancas de una octava',
      grupos: true,
      nombres: false,
      marcas: [60, 62, 64, 65, 67, 69, 71],
      titulo: 'C D E F G A B',
      texto: 'Do, Re, Mi, Fa, Sol, La, Si. La siguiente vuelve a ser Do.',
    },
    {
      rotulo: 'Las 12 notas seguidas',
      grupos: false,
      nombres: false,
      marcas: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71],
      textos: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      titulo: 'Doce notas distintas',
      texto: 'Siete blancas y cinco negras. La número 13 ya es otro Do.',
    },
  ],
  preguntas: [
    {
      texto: '¿Cuántas notas distintas hay antes de que todo se repita?',
      opciones: ['7', '12', '61'],
      correcta: 1,
      porque: 'Siete blancas y cinco negras.',
    },
    {
      texto: '¿Qué letra corresponde a Sol?',
      opciones: ['S', 'F', 'G'],
      correcta: 2,
      porque: 'En orden: C Do, D Re, E Mi, F Fa, G Sol, A La, B Si.',
    },
    {
      texto: '¿Qué distancia hay entre C4 y C5?',
      opciones: ['Una octava', 'Un compás', 'Un hertz'],
      correcta: 0,
      porque: 'De un Do al siguiente siempre hay una octava.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, clases: [0, 2, 4], zona: 5, ver: 'nombres' }],
  pieza: { obra: 'estudio_amanecer', version: 3, tramos: [[5, 8]], ritmo: 70, reps: 2 },
});
