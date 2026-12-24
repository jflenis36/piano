// Día 14 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_14',
  tipo: 'leccion',
  dia: 14,
  nivel: 2,
  titulo: 'Sostenidos y bemoles',
  objetivo: 'Nombrar las cinco negras de dos maneras y leer sus signos.',
  minutos: [1, 9, 10, 9, 12],
  setup: ['piano', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_cromatico', bpm: 60, reps: 3 },
    { ejercicio: 'ejercicio_fuera_de_patron', bpm: 50, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Subir o bajar un escalón',
      texto: 'Un [[sostenido]] (♯) sube la nota un [[semitono]]. Un [[bemol]] (♭) la baja un semitono. Las teclas negras no tienen nombre propio: lo toman de su vecina.',
    },
    {
      titulo: 'El patrón: una tecla, dos nombres',
      texto: 'La negra entre Do y Re es Do♯ si vienes de Do, y Re♭ si vienes de Re. Suena igual. El nombre depende de la frase, como «subir al segundo piso» y «bajar al segundo piso».',
    },
    {
      titulo: 'En el papel',
      texto: 'El signo va **antes** de la nota y vale hasta el final del [[compas]]. Un becuadro (♮) lo cancela y devuelve la nota a su tecla blanca.',
    },
    {
      titulo: 'La excepción: un sostenido puede ser blanco',
      texto: 'Mi♯ es la tecla Fa, y Do♭ es la tecla Si. Parece un truco, pero respeta el orden de las letras. Un sostenido no significa «tecla negra»: significa «un semitono más arriba».',
    },
  ],
  escena: {
    tipo: 'teclado',
    grupos: true,
    marcas: [61, 63, 66, 68, 70],
    textos: ['C♯', 'D♯', 'F♯', 'G♯', 'A♯'],
    foco: [55, 77],
    titulo: 'Con nombre de sostenido',
    texto: 'Cada negra, vista desde la blanca de su izquierda.',
  },
  pruebas: [
    {
      rotulo: 'Las negras como sostenidos',
      marcas: [61, 63, 66, 68, 70],
      textos: ['C♯', 'D♯', 'F♯', 'G♯', 'A♯'],
    },
    {
      rotulo: 'Las mismas como bemoles',
      marcas: [61, 63, 66, 68, 70],
      textos: ['D♭', 'E♭', 'G♭', 'A♭', 'B♭'],
      titulo: 'Con nombre de bemol',
      texto: 'Las mismas teclas, vistas desde la blanca de su derecha.',
    },
    {
      rotulo: 'La excepción: Mi♯ es Fa',
      marcas: [64, 65],
      textos: ['E', 'E♯'],
      grupos: false,
      titulo: 'Mi♯ = Fa',
      texto: 'Un semitono arriba de Mi hay una blanca.',
    },
  ],
  preguntas: [
    {
      texto: 'La negra entre Fa y Sol se llama…',
      opciones: ['Fa♯ o Sol♭', 'Fa♭ o Sol♯', 'Solo Fa♯'],
      correcta: 0,
      porque: 'Un semitono sobre Fa o uno bajo Sol.',
    },
    {
      texto: 'Un sostenido escrito antes de una nota vale…',
      opciones: ['Solo para esa nota', 'Hasta el final del compás', 'Para toda la pieza'],
      correcta: 1,
      porque: 'La barra de compás lo borra, salvo en la armadura.',
    },
    {
      texto: '¿Qué hace un becuadro (♮)?',
      opciones: ['Sube un tono', 'Cancela el sostenido o bemol', 'Repite la nota'],
      correcta: 1,
      porque: 'Devuelve la nota a su tecla natural.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 12, teclas: 't', zona: 3, ver: 'sin' }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[5, 8]],
    tramosSuplente: [[9, 12]],
    ritmo: 55,
    reps: 2,
  },
});
