// Día 16 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_16',
  tipo: 'leccion',
  dia: 16,
  nivel: 2,
  titulo: 'El paso del pulgar',
  objetivo: 'Tocar ocho notas con cinco dedos sin que se note el cambio.',
  minutos: [1, 11, 10, 9, 12],
  setup: ['piano', ['tempo', 50]],
  calentamiento: [
    { ejercicio: 'ejercicio_pulgar_corto', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_paso_pulgar', bpm: 50, reps: 3 },
  ],
  secciones: [
    {
      titulo: 'Ocho notas, cinco dedos',
      texto: 'Una [[escala]] tiene ocho notas y tu mano, cinco dedos. La solución es que el pulgar **pase por debajo** de la palma y la mano siga de largo.',
    },
    {
      titulo: 'El patrón: 1-2-3-1-2-3-4-5',
      texto: 'La derecha sube Do mayor así: 1 en Do, 2 en Re, 3 en Mi, y el **1 pasa a Fa**. Sigue 2, 3, 4, 5 hasta Do. La izquierda sube 5-4-3-2-1 y luego el **3 pasa por encima** hacia La: 3-2-1.',
    },
    {
      titulo: 'El secreto está antes',
      texto: 'El pulgar no salta en el último momento: empieza a viajar en cuanto suena el dedo 2. Cuando le toca, ya está sobre su tecla. El codo no se levanta.',
    },
    {
      titulo: 'La excepción: Fa mayor',
      texto: 'En Fa mayor la derecha usa 1-2-3-**4**-1-2-3-4, porque el cuarto dedo cae en Si♭ y el pulgar evita la negra. La digitación sirve a la mano, no al revés.',
    },
  ],
  escena: { tipo: 'postura', mano: 'R', modo: 'pulgar' },
  pruebas: [
    { rotulo: 'El pulgar derecho pasa por debajo', mano: 'R', modo: 'pulgar' },
    { rotulo: 'La mano izquierda', mano: 'L', modo: 'pulgar' },
    {
      rotulo: 'Las notas y sus dedos',
      tipo: 'teclado',
      marcas: [60, 62, 64, 65, 67, 69, 71, 72],
      textos: ['1', '2', '3', '1', '2', '3', '4', '5'],
      color: 'R',
      titulo: 'Do mayor, mano derecha',
      texto: 'El pulgar toca Do y Fa.',
    },
  ],
  preguntas: [
    {
      texto: 'En Do mayor subiendo con la derecha, ¿en qué nota pasa el pulgar?',
      opciones: ['Mi', 'Fa', 'Sol'],
      correcta: 1,
      porque: 'Después del 3 en Mi, el 1 va a Fa.',
    },
    {
      texto: '¿Cuándo empieza a moverse el pulgar?',
      opciones: ['Cuando ya le toca', 'En cuanto suena el dedo 2', 'Al terminar la escala'],
      correcta: 1,
      porque: 'Así llega a tiempo y sin tirón.',
    },
    {
      texto: '¿Por qué Fa mayor usa 1-2-3-4 al empezar?',
      opciones: ['Por costumbre', 'Para no poner el pulgar en Si♭', 'Porque es más rápida'],
      correcta: 1,
      porque: 'El pulgar es corto y prefiere las blancas.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, teclas: 't', zona: 1, ver: 'ciego' }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[9, 12]],
    tramosSuplente: [[13, 16]],
    ritmo: 55,
    reps: 2,
  },
});
