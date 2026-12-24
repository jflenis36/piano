// Día 25 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_25',
  tipo: 'leccion',
  dia: 25,
  nivel: 3,
  titulo: 'Improvisar con lógica',
  objetivo: 'Inventar una melodía propia sobre cuatro acordes sin notas equivocadas.',
  minutos: [1, 10, 10, 14, 14],
  setup: ['piano', 'touch'],
  calentamiento: [
    { ejercicio: 'ejercicio_pentatonica', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_arpegio', bpm: 58, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Improvisar es hablar',
      texto: 'No es magia: es combinar palabras que ya conoces. La [[improvisacion]] usa las mismas notas que has practicado, en un orden que decides en el momento.',
    },
    {
      titulo: 'El patrón: cinco notas seguras',
      texto: 'La [[pentatonica]] de Do es **C D E G A**. No tiene los semitonos de la escala, así que ninguna choca fuerte con C, G, Am o F. Son un punto de partida seguro, no una garantía: también importan el ritmo y dónde descansas.',
    },
    {
      titulo: 'Notas de apoyo',
      texto: 'En el UNO de cada compás, cae en una nota del [[acorde]] que suena. En los demás pulsos, pasea. Eso convierte notas sueltas en una frase con sentido.',
    },
    {
      titulo: 'Pregunta y respuesta',
      texto: 'Toca dos compases que terminen «en el aire» y dos que vuelvan a Do o a La. Repite una idea y cámbiale solo el final.',
    },
    {
      titulo: 'La excepción: el silencio y la nota rara',
      texto: 'Los buenos improvisadores callan mucho. Y si tocas una nota de fuera, no pares: sigue hasta la nota vecina del acorde y sonará a propósito.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [60, 62, 64, 67, 69, 72],
    color: 'R',
    foco: [55, 80],
    titulo: 'Pentatónica de Do',
    texto: 'C D E G A: cinco notas que siempre funcionan aquí.',
  },
  pruebas: [
    { rotulo: 'La pentatónica', marcas: [60, 62, 64, 67, 69, 72] },
    {
      rotulo: 'Una pregunta',
      marcas: [64, 67, 69, 67, 62],
      textos: ['1', '2', '3', '4', '5'],
      titulo: 'E G A G D',
      texto: 'Termina en Re: queda en el aire.',
    },
    {
      rotulo: 'Una respuesta',
      marcas: [64, 67, 64, 62, 60],
      textos: ['1', '2', '3', '4', '5'],
      titulo: 'E G E D C',
      texto: 'El mismo comienzo y termina en casa.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué notas forman la pentatónica de Do?',
      opciones: ['C D E G A', 'C E G B D', 'C D E F G'],
      correcta: 0,
      porque: 'Son las de la escala mayor sin Fa ni Si.',
    },
    {
      texto: '¿Dónde conviene caer en una nota del acorde?',
      opciones: ['En el primer pulso', 'En la última corchea', 'En ningún lugar fijo'],
      correcta: 0,
      porque: 'El pulso fuerte es donde más se nota.',
    },
    {
      texto: 'Tocaste una nota de fuera. ¿Qué haces?',
      opciones: ['Paro y empiezo de nuevo', 'Me muevo un semitono y sigo', 'Toco más fuerte'],
      correcta: 1,
      porque: 'La tensión que resuelve suena a propósito.',
    },
  ],
  gimnasio: [{ tipo: 'improvisa', meta: 4, base: 'base_luz_de_noche', bpm: 66 }],
  pieza: { obra: 'estudio_luz_de_noche', version: 3, tramos: [[1, 9]], ritmo: 70, reps: 2 },
});
