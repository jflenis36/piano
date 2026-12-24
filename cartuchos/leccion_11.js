// Día 11 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_11',
  tipo: 'leccion',
  dia: 11,
  nivel: 1,
  titulo: 'Independencia de las dos manos',
  objetivo: 'Que cada mano lleve su propio ritmo sin arrastrar a la otra.',
  minutos: [1, 12, 10, 10, 12],
  setup: ['piano', ['tempo', 50]],
  calentamiento: [
    { ejercicio: 'ejercicio_independencia', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_independencia_corcheas', bpm: 42, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'El cerebro quiere copiar',
      texto: 'Al principio las dos manos quieren hacer lo mismo. No es torpeza: es cómo está cableado el cuerpo. Se entrena con ritmos distintos y mucha calma.',
    },
    {
      titulo: 'El patrón: encontrar los puntos de encuentro',
      texto: 'Si la izquierda toca blancas y la derecha negras, coinciden en los pulsos 1 y 3. No pienses en dos ritmos: piensa en **uno solo** que dice «juntas, derecha, juntas, derecha».',
    },
    {
      titulo: 'Cómo practicarlo',
      texto: 'Primero golpea el ritmo en la mesa. Después una mano toca y la otra golpea. Al final, las dos en el teclado. Siempre a una velocidad en la que **no** fallas.',
    },
    {
      titulo: 'La excepción: cuando no coinciden',
      texto: 'En la música real, a veces la derecha entra entre dos notas de la izquierda. Ahí el [[pulso]] es el árbitro: las dos manos le obedecen a él, no la una a la otra.',
    },
  ],
  escena: { tipo: 'ritmo', carriles: ['izquierda', 'derecha'] },
  pruebas: [
    {
      rotulo: 'Blancas contra negras',
      carriles: ['izquierda', 'derecha'],
      titulo: 'Juntas, derecha, juntas, derecha',
      texto: 'Coinciden en los pulsos 1 y 3.',
    },
    {
      rotulo: 'Blancas contra negras y corcheas',
      carriles: ['izquierda', 'derecha_corcheas'],
      titulo: 'La derecha se mueve más',
      texto: 'La izquierda sigue siendo el ancla.',
    },
  ],
  preguntas: [
    {
      texto: 'Izquierda en blancas y derecha en negras: ¿dónde coinciden en 4/4?',
      opciones: ['En los pulsos 1 y 3', 'En todos los pulsos', 'Solo en el 4'],
      correcta: 0,
      porque: 'Las blancas empiezan en 1 y en 3.',
    },
    {
      texto: 'Las manos se enredan. ¿Qué haces primero?',
      opciones: ['Subir la velocidad', 'Bajar la velocidad y separar manos', 'Repetir igual hasta que salga'],
      correcta: 1,
      porque: 'Repetir un error lo graba. Más lento, sale limpio.',
    },
    {
      texto: '¿Quién manda cuando las manos no coinciden?',
      opciones: ['La derecha', 'La izquierda', 'El pulso'],
      correcta: 2,
      porque: 'Las dos manos obedecen al mismo pulso.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 0, manos: 'LR', bpm: 50 }],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[9, 16]],
    ritmo: 55,
    reps: 2,
  },
});
