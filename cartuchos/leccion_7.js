// Día 7 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_7',
  tipo: 'leccion',
  dia: 7,
  nivel: 1,
  titulo: 'La clave de Fa',
  objetivo: 'Leer con la mano izquierda y unir las dos claves en el gran pentagrama.',
  minutos: [1, 8, 12, 10, 12],
  setup: ['piano', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_cinco_dedos', bpm: 70, reps: 3 },
    { ejercicio: 'ejercicio_anular_menique', bpm: 50, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Otra clave, el mismo sistema',
      texto: 'La izquierda toca notas [[grave|graves]] que en clave de Sol necesitarían muchas rayitas. Para eso existe la [[clave]] de Fa: sus dos puntos abrazan la cuarta línea, y esa línea es **Fa**.',
    },
    {
      titulo: 'El patrón: el espejo del Do central',
      texto: 'Las dos claves se escriben una sobre otra y forman el [[gran_pentagrama]]. El [[do_central]] queda justo en medio: una rayita debajo de la clave de Sol y una rayita encima de la clave de Fa. **Es la misma tecla.**',
    },
    {
      titulo: 'Tus faros de la izquierda',
      texto: '**Fa3** en la cuarta línea, **Do3** en el segundo espacio y el **Do central** en la rayita de arriba.',
    },
    {
      titulo: 'La excepción: no se lee igual',
      texto: 'Una nota en la segunda línea es Sol en clave de Sol, pero Si en clave de Fa. Mira siempre la clave antes que la nota.',
    },
  ],
  escena: { tipo: 'pentagrama', manos: 'L' },
  pruebas: [
    { rotulo: 'Do a Sol con la izquierda', manos: 'L', notas: [48, 50, 52, 53, 55] },
    {
      rotulo: 'Los tres faros graves',
      manos: 'L',
      notas: [48, 53, 60],
      titulo: 'Do3, Fa3 y Do central',
      texto: 'Desde aquí se leen las demás.',
    },
    { rotulo: 'Las dos claves juntas', manos: 'LR' },
  ],
  preguntas: [
    {
      texto: '¿Qué nota señala la clave de Fa?',
      opciones: ['La cuarta línea es Fa', 'La segunda línea es Fa', 'El segundo espacio es Fa'],
      correcta: 0,
      porque: 'Los dos puntos abrazan la cuarta línea.',
    },
    {
      texto: 'El Do central escrito en clave de Fa y en clave de Sol…',
      opciones: ['Son teclas distintas', 'Es la misma tecla', 'Están a una octava'],
      correcta: 1,
      porque: 'Está en medio de las dos claves.',
    },
    {
      texto: '¿En qué orden miras?',
      opciones: ['Primero la nota, luego la clave', 'Primero la clave, luego la nota', 'Da igual'],
      correcta: 1,
      porque: 'Sin la clave, la nota no tiene nombre.',
    },
  ],
  gimnasio: [
    { tipo: 'lectura', meta: 3, dif: 0, manos: 'L', bpm: 50 },
    { tipo: 'sniper', meta: 8, teclas: 'b', zona: 3, ver: 'sin' },
  ],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[5, 8]],
    ritmo: 50,
    reps: 2,
  },
});
