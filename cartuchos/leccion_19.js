// Día 19 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_19',
  tipo: 'leccion',
  dia: 19,
  nivel: 2,
  titulo: 'Re mayor y todas las demás',
  objetivo: 'Usar la fórmula desde cualquier tecla y cerrar el nivel con una pieza larga.',
  minutos: [1, 10, 10, 11, 16],
  setup: ['piano', 'transpose'],
  calentamiento: [
    { ejercicio: 'ejercicio_escala_re', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_escala_fa', bpm: 54, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Dos sostenidos',
      texto: 'Desde Re: D E **F♯** G A B **C♯** D. Dos negras, la misma melodía de siempre pero más alta. La digitación es la de Do: 1-2-3-1-2-3-4-5.',
    },
    {
      titulo: 'El patrón: los sostenidos llegan en fila',
      texto: 'Do mayor no tiene ninguno; Sol, uno (Fa♯); Re, dos (Fa♯ y Do♯). Cada vez que subes una [[quinta]] se agrega uno, y los anteriores se quedan. Hacia abajo, por quintas, se agregan bemoles.',
    },
    {
      titulo: 'No memorices doce escalas',
      texto: 'Memoriza una fórmula. Desde cualquier tecla, T-T-S-T-T-T-S te da la escala mayor correcta. Pruébalo desde Mi: aparecerán cuatro negras.',
    },
    {
      titulo: 'La excepción: transportar',
      texto: 'La función Transpose de tu Yamaha cambia la altura sin que muevas las manos. Sirve para acompañar a alguien, pero no te enseña la tonalidad: aprende a tocarla de verdad.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [62, 64, 66, 67, 69, 71, 73, 74],
    arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
    color: 'R',
    titulo: 'Re mayor',
    texto: 'Dos negras: Fa♯ y Do♯.',
  },
  pruebas: [
    { rotulo: 'Re mayor', marcas: [62, 64, 66, 67, 69, 71, 73, 74] },
    {
      rotulo: 'La fórmula desde Mi',
      marcas: [64, 66, 68, 69, 71, 73, 75, 76],
      titulo: 'Mi mayor',
      texto: 'Cuatro negras y la misma melodía.',
    },
    {
      rotulo: 'La fórmula desde Si♭',
      marcas: [58, 60, 62, 63, 65, 67, 69, 70],
      textos: ['B♭', 'C', 'D', 'E♭', 'F', 'G', 'A', 'B♭'],
      titulo: 'Si♭ mayor',
      texto: 'También funciona desde una negra.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué sostenidos tiene Re mayor?',
      opciones: ['Fa♯ y Do♯', 'Fa♯ y Sol♯', 'Do♯ y Sol♯'],
      correcta: 0,
      porque: 'Fa♯ viene de Sol mayor y se agrega Do♯.',
    },
    {
      texto: 'Subes una quinta desde Do. ¿A qué tonalidad llegas?',
      opciones: ['Fa', 'Sol', 'Re'],
      correcta: 1,
      porque: 'Cinco letras: C D E F G.',
    },
    {
      texto: '¿Qué necesitas para tocar una escala mayor desde cualquier tecla?',
      opciones: ['Memorizar las doce', 'La fórmula T-T-S-T-T-T-S', 'El botón de transporte'],
      correcta: 1,
      porque: 'La fórmula vale desde cualquier nota.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 12, teclas: 't', zona: 3, ver: 'ciego' }, { tipo: 'oido', meta: 2, dif: 1 }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[1, 16]],
    tramosSuplente: [[1, 20]],
    ritmo: 60,
    reps: 2,
  },
});
