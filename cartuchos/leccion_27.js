// Día 27 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_27',
  tipo: 'leccion',
  dia: 27,
  nivel: 4,
  titulo: 'Síncopas y notas fuera de patrón',
  objetivo: 'Mantener el pulso cuando la música lo contradice.',
  minutos: [2, 12, 10, 11, 14],
  setup: ['piano', 'metronomo'],
  calentamiento: [
    { ejercicio: 'ejercicio_sincopa', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_contratiempo', bpm: 50, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Tocar donde no se espera',
      texto: 'Una [[sincopa]] empieza en un lugar débil y se queda sonando sobre el fuerte. El golpe que esperabas no llega, y tu cuerpo lo pone. Ahí nace el empuje.',
    },
    {
      titulo: 'El patrón dentro de la excepción',
      texto: 'Divide todo en [[corchea|corcheas]]: «uno y dos y tres y cuatro y». La síncopa típica cae en una «y» y cubre el número siguiente. Di las sílabas en voz alta mientras aplaudes.',
    },
    {
      titulo: 'Alteraciones accidentales',
      texto: 'Una [[alteracion]] que no está en la [[armadura]] suele ser una nota de paso hacia su vecina. Si ves un ♯, espera que suba; si ves un ♭, espera que baje. Acertarás casi siempre.',
    },
    {
      titulo: 'Cambios de compás',
      texto: 'A veces un compás dura menos que los demás. No aceleres: el pulso es igual, solo cambia dónde cae el UNO. El ejercicio de hoy trae uno.',
    },
  ],
  escena: {
    tipo: 'ritmo',
    carriles: ['negra', 'sincopa'],
    titulo: 'El pulso contra la síncopa',
    texto: 'Solo coinciden al empezar el compás.',
  },
  pruebas: [
    { rotulo: 'Pulso y síncopa', carriles: ['negra', 'sincopa'] },
    {
      rotulo: 'Con las corcheas de guía',
      carriles: ['corchea', 'sincopa'],
      titulo: 'Uno Y dos Y tres Y cuatro Y',
      texto: 'La síncopa cae en las «y».',
    },
    {
      rotulo: 'Solo la síncopa: tú pones el pulso',
      carriles: ['sincopa'],
      titulo: 'Marca el pulso con el pie',
      texto: 'Si te pierdes, vuelve a la primera.',
    },
  ],
  preguntas: [
    {
      texto: '¿Dónde empieza una síncopa?',
      opciones: ['En el pulso fuerte', 'En un lugar débil, y cubre el fuerte', 'Siempre en el cuarto pulso'],
      correcta: 1,
      porque: 'Por eso se siente el empuje.',
    },
    {
      texto: 'Aparece un Fa♯ fuera de la armadura. Lo más probable es que siga…',
      opciones: ['Sol', 'Mi', 'Do'],
      correcta: 0,
      porque: 'Un sostenido accidental suele subir a su vecina.',
    },
    {
      texto: 'Un compás pasa de 4/4 a 3/4. ¿Qué cambia?',
      opciones: ['La velocidad del pulso', 'Cuántos pulsos hay hasta el UNO', 'El volumen'],
      correcta: 1,
      porque: 'El pulso sigue igual.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 3, manos: 'R', bpm: 50 }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 2,
    tramos: [[1, 8]],
    tramosSuplente: [[5, 12]],
    ritmo: 50,
    reps: 2,
  },
});
