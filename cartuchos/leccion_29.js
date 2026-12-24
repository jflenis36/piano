// Día 29 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_29',
  tipo: 'leccion',
  dia: 29,
  nivel: 4,
  titulo: 'Leer sin haber visto y oír sin tocar',
  objetivo: 'Unir lectura a primera vista y audiación: ver, oír por dentro y tocar.',
  minutos: [1, 10, 10, 16, 20],
  setup: ['piano', ['tempo', 50]],
  calentamiento: [
    { ejercicio: 'ejercicio_contrario', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_fuera_de_patron', bpm: 62, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Treinta segundos antes de tocar',
      texto: 'En la [[primera_vista|lectura a primera vista]], mira en este orden: clave, [[armadura]], compás, la nota más aguda y la más grave, y el ritmo más difícil. Solo entonces empieza.',
    },
    {
      titulo: 'El patrón: no parar nunca',
      texto: 'Una nota equivocada dura un instante; parar rompe la música. Elige una velocidad en la que puedas seguir pase lo que pase. Si te pierdes, cae en el siguiente UNO.',
    },
    {
      titulo: 'Oír con los ojos',
      texto: 'La [[audiacion]] es cantar por dentro lo que lees. Busca la primera nota, imagina el contorno y comprueba. Cuando lo que imaginas coincide con lo que suena, ya no copias: lees.',
    },
    {
      titulo: 'La excepción: los fragmentos tramposos',
      texto: 'El generador mete saltos y [[alteracion|alteraciones]] a propósito. Si algo suena raro, no supongas que fallaste: comprueba el papel.',
    },
  ],
  escena: { tipo: 'pentagrama', manos: 'LR' },
  pruebas: [
    {
      rotulo: 'Una frase para imaginar antes de oír',
      manos: 'R',
      notas: [67, 71, 69, 65, 64, 60],
      titulo: 'G B A F E C',
      texto: 'Sube un salto, baja por pasos y salta a casa.',
    },
    {
      rotulo: 'Una frase para la izquierda',
      manos: 'L',
      notas: [48, 52, 55, 53, 50, 48],
      titulo: 'C E G F D C',
      texto: 'Dos saltos hacia arriba y regreso.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué miras primero ante una partitura nueva?',
      opciones: ['La última nota', 'Clave, armadura y compás', 'Las notas más negras'],
      correcta: 1,
      porque: 'Son las reglas de toda la página.',
    },
    {
      texto: 'Te equivocas en medio de una lectura. ¿Qué haces?',
      opciones: ['Vuelvo a empezar', 'Sigo sin parar', 'Repito el compás'],
      correcta: 1,
      porque: 'Mantener el pulso es la habilidad que se entrena.',
    },
    {
      texto: '¿Qué es la audiación?',
      opciones: ['Oír la música por dentro sin que suene', 'Tocar de oído muy fuerte', 'Leer en voz alta las notas'],
      correcta: 0,
      porque: 'Es la imaginación del sonido.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 4, dif: 2, manos: 'R', bpm: 50 }, { tipo: 'oido', meta: 3, dif: 2 }],
  pieza: { obra: 'cancion_preludio_bach', version: 3, tramos: [[1, 35]], ritmo: 40, reps: 1 },
});
