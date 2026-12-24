PianoStudio.registrar({
  id: 'leccion_1',
  tipo: 'leccion',
  titulo: 'Física del sonido y Hertz',
  nivel: 0,
  laboratorio: [60, 72],
  secciones: [
    {
      titulo: 'Todo sonido es movimiento',
      texto: 'Cuando pulsas una tecla, el altavoz de tu Yamaha empuja el aire y lo hace temblar. Ese temblor es el [[sonido]], y su dibujo en el tiempo es una [[onda]].',
    },
    {
      titulo: 'El patrón: más rápido, más agudo',
      texto: 'Contamos las vibraciones por segundo en [[hertz]]. A esa cuenta la llamamos [[frecuencia]]. El [[do_central]] vibra 261,6 veces por segundo. El Do siguiente a la derecha, 523,3: justo el doble.',
    },
    {
      titulo: 'La excepción: misma nota, distinto sonido',
      texto: 'Un saxofón y un piano pueden dar 440 Hz los dos y nadie los confunde. La frecuencia dice **qué nota** es; el [[timbre]] dice **quién** la toca. Activa «Tono puro» en el laboratorio y compara.',
    },
    {
      titulo: 'Sirve para cualquier instrumento',
      texto: 'El La4 de 440 Hz es la referencia con la que se afinan casi todas las orquestas. Lo que aprendes aquí vale igual para un saxofón.',
    },
  ],
  pruebas: [
    { rotulo: 'Do4 y Do5: el doble exacto', notas: [60, 72] },
    { rotulo: 'La4: los 440 Hz', notas: [69, 57] },
  ],
  pregunta: {
    texto: 'Si una nota vibra a 200 Hz, ¿a cuánto vibra la misma nota una octava más arriba?',
    opciones: ['300 Hz', '201 Hz', '400 Hz'],
    correcta: 2,
    porque: 'Subir una octava siempre es multiplicar por dos.',
  },
});
