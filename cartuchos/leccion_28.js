// Día 28 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_28',
  tipo: 'leccion',
  dia: 28,
  nivel: 4,
  titulo: 'Dinámica: de piano a forte',
  objetivo: 'Usar la sensibilidad de tu Yamaha para que la música respire.',
  minutos: [3, 11, 10, 11, 20],
  setup: ['piano', 'comparar_tacto'],
  calentamiento: [
    { ejercicio: 'ejercicio_dinamica', bpm: 56, reps: 3 },
    { ejercicio: 'ejercicio_la_menor_armonica', bpm: 58, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'El volumen está en la velocidad',
      texto: 'Tu Yamaha mide **qué tan rápido** baja la tecla. No aprietes al final: ya sonó. Para tocar fuerte, deja caer el peso del brazo; para tocar suave, baja la tecla despacio pero hasta el fondo.',
    },
    {
      titulo: 'El patrón: las letras',
      texto: '**p** es *piano*, suave. **f** es *forte*, fuerte. **mp** y **mf** quedan en medio. Crescendo es ir creciendo; diminuendo, ir bajando. A todo eso se le llama [[dinamica]].',
    },
    {
      titulo: 'Dos manos, dos volúmenes',
      texto: 'La melodía va más fuerte que el [[acompanamiento]]. Practícalo exagerando: derecha *forte*, izquierda *piano*. Con [[touch_response]] en Medium, el teclado lo respeta.',
    },
    {
      titulo: 'La excepción: fuerte no es rápido',
      texto: 'Al crecer, las manos quieren correr; al bajar, frenar. El metrónomo te delata. Y a veces el momento más intenso de una pieza es el más callado.',
    },
  ],
  escena: { tipo: 'postura', mano: 'R', modo: 'dedos' },
  pruebas: [
    { rotulo: 'Cada dedo cae con peso propio', mano: 'R', modo: 'dedos' },
    { rotulo: 'La izquierda, más ligera', mano: 'L', modo: 'dedos' },
  ],
  preguntas: [
    {
      texto: '¿Qué mide tu Yamaha para decidir el volumen?',
      opciones: ['La velocidad con que baja la tecla', 'Cuánto aprietas después', 'El dedo que usas'],
      correcta: 0,
      porque: 'Apretar cuando ya sonó no cambia nada.',
    },
    {
      texto: '¿Qué significa mf?',
      opciones: ['Muy fuerte', 'Medio fuerte', 'Medio rápido'],
      correcta: 1,
      porque: 'Mezzo forte: entre suave y fuerte.',
    },
    {
      texto: 'En un crescendo, el pulso…',
      opciones: ['Se acelera', 'Se mantiene', 'Se frena'],
      correcta: 1,
      porque: 'Solo cambia el volumen.',
    },
  ],
  gimnasio: [{ tipo: 'oido', meta: 3, dif: 2 }, { tipo: 'sniper', meta: 8, teclas: 't', zona: 5, ver: 'ciego' }],
  pieza: { obra: 'cancion_gymnopedie_1', version: 3, tramos: [[1, 39]], ritmo: 50, reps: 1 },
});
