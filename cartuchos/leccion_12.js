// Día 12 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_12',
  tipo: 'leccion',
  dia: 12,
  nivel: 1,
  titulo: 'Tres por cuatro y ligaduras',
  objetivo: 'Sentir el compás de 3/4 y sostener notas más allá de la barra.',
  minutos: [1, 9, 10, 10, 15],
  setup: ['piano', 'metronomo'],
  calentamiento: [
    { ejercicio: 'ejercicio_vals', bpm: 66, reps: 3 },
    { ejercicio: 'ejercicio_independencia', bpm: 60, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'UNO, dos, tres',
      texto: 'En 3/4 cada [[compas]] tiene tres negras. El primer pulso pesa y los otros dos flotan. Es el compás del vals y de la Gymnopédie de Satie que tocarás más adelante.',
    },
    {
      titulo: 'El patrón: bajo y respuesta',
      texto: 'La izquierda suele tocar una nota grave en el UNO y algo más ligero en el dos y el tres. Ese reparto se llama [[acompanamiento]].',
    },
    {
      titulo: 'La ligadura',
      texto: 'Una curva entre dos notas **iguales** es una [[ligadura]]: se toca una vez y se sostiene la suma de las dos. Así una nota puede cruzar la barra de compás.',
    },
    {
      titulo: 'La excepción: la misma curva, otro sentido',
      texto: 'Si la curva une notas **distintas**, no se suman: pide tocarlas unidas, en [[legato]]. Mira si las notas están a la misma altura antes de decidir.',
    },
  ],
  escena: {
    tipo: 'ritmo',
    carriles: ['blanca_puntillo', 'negra', 'corchea'],
    pulsos: 3,
    titulo: '3/4: UNO, dos, tres',
    texto: 'Siente el peso en el primer pulso.',
  },
  pruebas: [
    {
      rotulo: '3/4 con blanca con puntillo',
      carriles: ['blanca_puntillo', 'negra'],
      pulsos: 3,
      titulo: 'La blanca con puntillo llena el compás',
      texto: 'Tres pulsos justos.',
    },
    {
      rotulo: 'Compara con 4/4',
      carriles: ['redonda', 'negra'],
      pulsos: 4,
      titulo: '4/4: UNO, dos, tres, cuatro',
      texto: 'Aquí la que llena el compás es la redonda.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué figura llena un compás de 3/4?',
      opciones: ['Redonda', 'Blanca con puntillo', 'Blanca'],
      correcta: 1,
      porque: 'Dura tres pulsos.',
    },
    {
      texto: 'Dos Sol unidos por una curva se tocan…',
      opciones: ['Dos veces', 'Una vez, sumando su duración', 'Muy cortos'],
      correcta: 1,
      porque: 'Es una ligadura: la segunda no se vuelve a pulsar.',
    },
    {
      texto: 'En 3/4, ¿qué pulso pesa más?',
      opciones: ['El primero', 'El segundo', 'El tercero'],
      correcta: 0,
      porque: 'UNO, dos, tres.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 2, dif: 1, manos: 'L', bpm: 50 }, { tipo: 'oido', meta: 2, dif: 1 }],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[1, 16]],
    ritmo: 60,
    reps: 2,
  },
});
