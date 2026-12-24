// Día 1 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_1',
  tipo: 'leccion',
  dia: 1,
  nivel: 0,
  titulo: 'Qué es un sonido',
  objetivo: 'Dejar listo tu Yamaha, entender qué son los hertz y tocar tus primeras notas largas.',
  minutos: [3, 8, 10, 6, 8],
  setup: ['volumen', 'piano', 'touch', ['tempo', 60]],
  calentamiento: [{ ejercicio: 'ejercicio_notas_largas', bpm: 50, reps: 3 }],
  secciones: [
    {
      titulo: 'Todo sonido es movimiento',
      texto: 'Cuando pulsas una tecla, el altavoz de tu Yamaha empuja el aire y lo hace temblar. Ese temblor es el [[sonido]], y su dibujo en el tiempo es una [[onda]].',
    },
    {
      titulo: 'El patrón: más rápido, más agudo',
      texto: 'Contamos las vibraciones por segundo en [[hertz]]. A esa cuenta la llamamos [[frecuencia]]. El [[do_central]] vibra 261,6 veces por segundo. El Do siguiente a la derecha, 523,3: justo el doble. Por eso en la escena verás **el doble de crestas** en el mismo espacio. Esa distancia se llama [[octava]].',
    },
    {
      titulo: 'La excepción: misma nota, distinto sonido',
      texto: 'Un saxofón y un piano pueden dar 440 Hz los dos y nadie los confunde. La frecuencia dice **qué nota** es; el [[timbre]] dice **quién** la toca. Activa «Tono puro» y compara el mismo Do sin timbre de piano.',
    },
    {
      titulo: 'Para cualquier instrumento',
      texto: 'El La4 de 440 Hz es la referencia con la que se afinan casi todas las orquestas. A la izquierda del piano los sonidos son [[grave|graves]]; a la derecha, [[agudo|agudos]].',
    },
  ],
  escena: { tipo: 'ondas', notas: [60, 72] },
  pruebas: [
    { rotulo: 'Do4 y Do5: el doble exacto', notas: [60, 72] },
    { rotulo: 'Do3 y Do5: cuatro veces más', notas: [48, 72] },
    { rotulo: 'La4: los 440 Hz', notas: [69, 69] },
  ],
  preguntas: [
    {
      texto: 'Si una nota vibra a 200 Hz, ¿a cuánto vibra la misma nota una octava más arriba?',
      opciones: ['300 Hz', '201 Hz', '400 Hz'],
      correcta: 2,
      porque: 'Subir una octava siempre es multiplicar por dos.',
    },
    {
      texto: '¿Qué cambia cuando un sonido es más agudo?',
      opciones: ['Vibra más rápido', 'Suena más fuerte', 'Dura más'],
      correcta: 0,
      porque: 'La altura depende solo de la frecuencia.',
    },
    {
      texto: 'Un piano y un saxofón tocan la misma nota. ¿Qué los distingue?',
      opciones: ['La frecuencia', 'El timbre', 'La octava'],
      correcta: 1,
      porque: 'La frecuencia es igual; el timbre es el color de cada instrumento.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, clases: [0], zona: 5, ver: 'nombres' }],
  pieza: { obra: 'estudio_amanecer', version: 3, tramos: [[1, 4]], ritmo: 70, reps: 2 },
});
