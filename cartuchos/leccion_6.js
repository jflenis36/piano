// Día 6 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_6',
  tipo: 'leccion',
  dia: 6,
  nivel: 1,
  titulo: 'El pentagrama y la clave de Sol',
  objetivo: 'Leer las notas de Do a Sol en el papel y tocarlas con la derecha sin mirar letras.',
  minutos: [1, 8, 12, 10, 12],
  setup: ['piano', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_figuras', bpm: 66, reps: 3 },
    { ejercicio: 'ejercicio_terceras', bpm: 60, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Un dibujo de la altura',
      texto: 'El [[pentagrama]] son cinco líneas. Cuanto más arriba está la nota, más [[agudo|aguda]] es. Cada línea y cada espacio es **una sola tecla blanca**, y la siguiente posición es la tecla blanca de al lado.',
    },
    {
      titulo: 'El patrón: la clave de Sol',
      texto: 'La [[clave]] de Sol se enrosca en la segunda línea, contando desde abajo: esa línea es Sol. Desde ahí se cuenta todo. Es la clave de la mano derecha.',
    },
    {
      titulo: 'Tus tres faros',
      texto: 'Memoriza solo tres: el [[do_central]], en una [[linea_adicional]] debajo del pentagrama; **Sol**, en la segunda línea; y **Do5**, en el tercer espacio. Las demás se leen por cercanía.',
    },
    {
      titulo: 'La excepción: líneas que no están',
      texto: 'El Do central no cabe en las cinco líneas, así que lleva su propia rayita. Cuando la música sube o baja mucho, aparecen más rayitas.',
    },
  ],
  escena: { tipo: 'pentagrama', manos: 'R' },
  pruebas: [
    { rotulo: 'Do a Sol: tus cinco dedos', manos: 'R', notas: [60, 62, 64, 65, 67] },
    {
      rotulo: 'Los tres faros',
      manos: 'R',
      notas: [60, 67, 72],
      titulo: 'Do4, Sol4 y Do5',
      texto: 'Tres puntos fijos desde los que se lee lo demás.',
    },
    {
      rotulo: 'Solo las cinco líneas',
      manos: 'R',
      notas: [64, 67, 71, 74, 77],
      titulo: 'E G B D F',
      texto: 'Mi, Sol, Si, Re, Fa: una tecla sí y otra no.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué nota va en la segunda línea en clave de Sol?',
      opciones: ['Mi', 'Sol', 'Si'],
      correcta: 1,
      porque: 'La clave se enrosca justo ahí.',
    },
    {
      texto: 'Una nota está más arriba que otra en el papel. En el piano está…',
      opciones: ['Más a la derecha', 'Más a la izquierda', 'En la misma tecla'],
      correcta: 0,
      porque: 'Arriba en el papel es a la derecha en el piano.',
    },
    {
      texto: '¿Dónde se escribe el Do central en clave de Sol?',
      opciones: ['En la primera línea', 'En una rayita propia debajo', 'En el tercer espacio'],
      correcta: 1,
      porque: 'Usa una línea adicional debajo del pentagrama.',
    },
  ],
  gimnasio: [
    { tipo: 'lectura', meta: 3, dif: 0, manos: 'R', bpm: 50 },
    { tipo: 'sniper', meta: 8, teclas: 'b', zona: 3, ver: 'sin' },
  ],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[1, 4]],
    ritmo: 50,
    reps: 2,
  },
});
