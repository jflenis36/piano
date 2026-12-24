// Día 4 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_4',
  tipo: 'leccion',
  dia: 4,
  nivel: 0,
  titulo: 'Postura de la mano y dedos 1 a 5',
  objetivo: 'Tocar con dedos curvos y muñeca suelta, sabiendo qué número tiene cada dedo.',
  minutos: [2, 9, 10, 7, 8],
  setup: ['piano', 'touch'],
  calentamiento: [
    { ejercicio: 'ejercicio_cinco_dedos', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_terceras', bpm: 50, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Siéntate así',
      texto: 'Siéntate en la mitad delantera de la silla, con los pies apoyados. Los codos quedan a la altura de las teclas o apenas más arriba. Si levantas los hombros, la silla está baja.',
    },
    {
      titulo: 'El patrón: del 1 al 5',
      texto: 'El pulgar es **1** y el meñique **5**, en las dos manos. Esa numeración se llama [[digitacion]]. En posición de Do, la derecha pone el 1 en Do y el 5 en Sol; la izquierda, al revés: el 5 en Do y el 1 en Sol.',
    },
    {
      titulo: 'La forma',
      texto: 'Deja colgar el brazo y mira tu mano: esa curva natural es la que quieres sobre las teclas. Se toca con la yema, cerca de la punta. El pulgar se apoya de lado.',
    },
    {
      titulo: 'La excepción: el 4 y el 5 se resisten',
      texto: 'El anular y el meñique comparten tendones, así que no se mueven tan libres. Es normal. Se trabaja despacio y sin fuerza. **Si algo duele, para**: el dolor nunca es parte del ejercicio.',
    },
  ],
  escena: { tipo: 'postura', mano: 'R', modo: 'quieta' },
  pruebas: [
    { rotulo: 'Mano derecha, dedo por dedo', mano: 'R', modo: 'dedos' },
    { rotulo: 'Mano izquierda, dedo por dedo', mano: 'L', modo: 'dedos' },
    { rotulo: 'Mano en reposo', mano: 'R', modo: 'quieta' },
  ],
  preguntas: [
    {
      texto: '¿Qué número tiene el pulgar de la mano izquierda?',
      opciones: ['1', '5', 'Depende de la mano'],
      correcta: 0,
      porque: 'El pulgar es 1 en las dos manos.',
    },
    {
      texto: 'En posición de Do, ¿qué dedo de la mano izquierda toca Do?',
      opciones: ['El 1', 'El 3', 'El 5'],
      correcta: 2,
      porque: 'El meñique izquierdo queda en Do y el pulgar en Sol.',
    },
    {
      texto: 'Te duele la muñeca al practicar. ¿Qué haces?',
      opciones: ['Sigo hasta acostumbrarme', 'Paro y reviso la postura', 'Toco más fuerte'],
      correcta: 1,
      porque: 'El dolor avisa de tensión. Se corrige antes de seguir.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 12, teclas: 'b', zona: 3, ver: 'sin' }],
  pieza: { obra: 'estudio_marea', version: 3, tramos: [[5, 8]], ritmo: 60, reps: 2 },
});
