// Día 9 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_9',
  tipo: 'leccion',
  dia: 9,
  nivel: 1,
  titulo: 'Leer por pasos y saltos',
  objetivo: 'Leer la forma de la melodía en lugar de nombrar nota por nota.',
  minutos: [1, 8, 10, 10, 12],
  setup: ['piano', 'touch'],
  calentamiento: [
    { ejercicio: 'ejercicio_pasos_saltos', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_corcheas', bpm: 56, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Nadie lee letra por letra',
      texto: 'Al leer un libro no deletreas. En música tampoco: miras si la nota siguiente **sube, baja o se repite**, y cuánto. Esa distancia es un [[intervalo]].',
    },
    {
      titulo: 'El patrón: línea y espacio',
      texto: 'De línea a espacio vecino es un **paso**: la tecla blanca de al lado y el dedo de al lado. De línea a línea, o de espacio a espacio, es un **salto** de [[tercera]]: te brincas una tecla y un dedo.',
    },
    {
      titulo: 'Saltos más grandes',
      texto: 'Si te brincas dos posiciones es una cuarta; si te brincas tres, una [[quinta]]. En posición de cinco dedos, la quinta es del pulgar al meñique.',
    },
    {
      titulo: 'La excepción: la melodía rompe el camino',
      texto: 'Después de tres pasos seguidos esperas otro paso, y ahí suele aparecer un salto. Por eso los ojos van siempre un poco por delante de los dedos.',
    },
  ],
  escena: { tipo: 'pentagrama', manos: 'R', notas: [60, 62, 64, 65, 67] },
  pruebas: [
    {
      rotulo: 'Pasos: línea, espacio, línea',
      notas: [64, 65, 67],
      titulo: 'Pasos',
      texto: 'Tecla de al lado, dedo de al lado.',
    },
    {
      rotulo: 'Saltos de tercera: línea a línea',
      notas: [64, 67, 71],
      titulo: 'Terceras',
      texto: 'De línea a línea: una tecla sí y una no.',
    },
    {
      rotulo: 'Quinta: del 1 al 5',
      notas: [60, 67],
      titulo: 'Quinta',
      texto: 'Cinco letras de distancia: C D E F G.',
    },
  ],
  preguntas: [
    {
      texto: 'De una línea a la línea siguiente hay…',
      opciones: ['Un paso', 'Un salto de tercera', 'Una octava'],
      correcta: 1,
      porque: 'Te brincas el espacio que hay en medio.',
    },
    {
      texto: '¿Qué intervalo va de Do a Sol?',
      opciones: ['Tercera', 'Cuarta', 'Quinta'],
      correcta: 2,
      porque: 'Se cuentan las letras: C, D, E, F, G.',
    },
    {
      texto: '¿Dónde deben ir los ojos?',
      opciones: ['En la nota que suena', 'Un poco por delante', 'En las manos'],
      correcta: 1,
      porque: 'Así los dedos ya saben qué viene.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 1, manos: 'R', bpm: 50 }],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[9, 12]],
    ritmo: 50,
    reps: 2,
  },
});
