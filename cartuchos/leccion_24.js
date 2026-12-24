// Día 24 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_24',
  tipo: 'leccion',
  dia: 24,
  nivel: 3,
  titulo: 'vi–IV–I–V y formas de acompañar',
  objetivo: 'Convertir un acorde quieto en un acompañamiento con movimiento.',
  minutos: [1, 11, 10, 11, 12],
  setup: ['piano', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_arpegio', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_bajo_acorde', bpm: 58, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'El mismo viaje desde otro lugar',
      texto: 'Toma C, G, Am, F y empieza por Am: **Am, F, C, G**, o vi–IV–I–V. Son los mismos cuatro acordes, pero al salir desde el menor todo suena más nostálgico y épico.',
    },
    {
      titulo: 'El patrón: tres maneras de repartirlo',
      texto: '**Bloque**: las tres notas juntas. **Bajo y acorde**: la nota base sola y luego las demás. **[[arpegio|Arpegio]]**: una nota detrás de otra. Las notas son las mismas; cambia la textura.',
    },
    {
      titulo: 'Quién canta',
      texto: 'La derecha lleva la melodía y la izquierda acompaña. El [[acompanamiento]] siempre suena más suave. Si tapa la melodía, está demasiado fuerte aunque las notas sean correctas.',
    },
    {
      titulo: 'La excepción: a veces canta la izquierda',
      texto: 'En algunas piezas la melodía está abajo y la derecha hace de fondo. Antes de tocar, busca quién canta.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [45, 52, 57],
    color: 'L',
    foco: [40, 72],
    titulo: 'Am abierto: A E A',
    texto: 'Base, quinta y octava: un arpegio suave para la izquierda.',
  },
  pruebas: [
    { rotulo: 'Am en arpegio', marcas: [45, 52, 57], junto: false },
    {
      rotulo: 'F en arpegio',
      marcas: [41, 48, 53],
      junto: false,
      titulo: 'F C F',
      texto: 'La misma forma, desde Fa.',
    },
    {
      rotulo: 'C en arpegio',
      marcas: [48, 55, 60],
      junto: false,
      titulo: 'C G C',
      texto: 'La misma forma, desde Do.',
    },
    {
      rotulo: 'G en arpegio',
      marcas: [43, 50, 55],
      junto: false,
      titulo: 'G D G',
      texto: 'La misma forma, desde Sol.',
    },
  ],
  preguntas: [
    {
      texto: 'vi–IV–I–V en Do mayor es…',
      opciones: ['Am F C G', 'C G Am F', 'Dm G C F'],
      correcta: 0,
      porque: 'Los mismos acordes de ayer, empezando por Am.',
    },
    {
      texto: '¿Qué es un arpegio?',
      opciones: ['Las notas de un acorde, una tras otra', 'Un acorde muy fuerte', 'Una escala rápida'],
      correcta: 0,
      porque: 'Es el mismo acorde repartido en el tiempo.',
    },
    {
      texto: '¿Qué debe oírse más?',
      opciones: ['El acompañamiento', 'La melodía', 'Las dos igual'],
      correcta: 1,
      porque: 'El acompañamiento sostiene; la melodía cuenta.',
    },
  ],
  gimnasio: [
    { tipo: 'improvisa', meta: 3, base: 'base_luz_de_noche', bpm: 60 },
    { tipo: 'lectura', meta: 2, dif: 2, manos: 'R', bpm: 54 },
  ],
  pieza: { obra: 'estudio_luz_de_noche', version: 3, tramos: [[5, 9]], ritmo: 60, reps: 2 },
});
