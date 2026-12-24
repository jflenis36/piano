// Día 5 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_5',
  tipo: 'leccion',
  dia: 5,
  nivel: 0,
  titulo: 'Pulso y primeras figuras',
  objetivo: 'Contar un compás de 4/4 y distinguir redonda, blanca y negra.',
  minutos: [3, 9, 10, 9, 8],
  setup: ['piano', 'metronomo', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_figuras', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_terceras', bpm: 60, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'El latido',
      texto: 'El [[pulso]] es el latido regular de la música. Su velocidad se mide en [[bpm]]: a 60, cada pulso dura un segundo.',
    },
    {
      titulo: 'El patrón: mitades',
      texto: 'Una [[redonda]] dura cuatro pulsos. La [[blanca]], la mitad: dos. La [[negra]], la mitad de la blanca: uno. El dibujo dice **cuánto dura** la nota; su altura en el papel dice **cuál es**.',
    },
    {
      titulo: 'El compás',
      texto: 'Los pulsos se agrupan. En un [[compas]] de 4/4 cuentas «UNO, dos, tres, cuatro», con el primero un poco más fuerte. En el papel, una línea vertical separa cada compás.',
    },
    {
      titulo: 'La excepción: no todo va de cuatro en cuatro',
      texto: 'Un vals va en 3/4 y se cuenta «UNO, dos, tres». Además, algunas piezas cambian de compás a mitad de camino. Por eso se cuenta siempre, aunque parezca obvio.',
    },
  ],
  escena: { tipo: 'ritmo', carriles: ['redonda', 'blanca', 'negra'] },
  pruebas: [
    { rotulo: 'Redonda, blanca y negra juntas', carriles: ['redonda', 'blanca', 'negra'] },
    {
      rotulo: 'Solo negras: el pulso',
      carriles: ['negra'],
      titulo: 'Una nota por pulso',
      texto: 'Cuenta en voz alta: uno, dos, tres, cuatro.',
    },
    {
      rotulo: 'La excepción: compás de 3',
      carriles: ['blanca_puntillo', 'negra'],
      pulsos: 3,
      titulo: '3/4: UNO, dos, tres',
      texto: 'El péndulo es el mismo; cambia cada cuánto cae el acento.',
    },
  ],
  preguntas: [
    {
      texto: 'En 4/4, ¿cuánto dura una blanca?',
      opciones: ['Un pulso', 'Dos pulsos', 'Cuatro pulsos'],
      correcta: 1,
      porque: 'La blanca vale dos negras.',
    },
    {
      texto: '¿Cuántas negras caben en una redonda?',
      opciones: ['Dos', 'Tres', 'Cuatro'],
      correcta: 2,
      porque: 'La redonda llena un compás entero de 4/4.',
    },
    {
      texto: 'A 60 BPM, ¿cuánto dura una redonda?',
      opciones: ['Un segundo', 'Cuatro segundos', 'Sesenta segundos'],
      correcta: 1,
      porque: 'Cada pulso dura un segundo y la redonda tiene cuatro.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, teclas: 'b', zona: 5, ver: 'sin' }, { tipo: 'oido', meta: 1, dif: 0 }],
  pieza: { obra: 'estudio_marea', version: 3, tramos: [[1, 8]], ritmo: 70, reps: 2 },
});
