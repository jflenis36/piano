// Día 26 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_26',
  tipo: 'leccion',
  dia: 26,
  nivel: 4,
  titulo: 'La escala menor: natural y armónica',
  objetivo: 'Construir el modo menor y saber por qué aparece una nota de fuera.',
  minutos: [1, 11, 10, 12, 14],
  setup: ['piano', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_la_menor', bpm: 56, reps: 3 },
    { ejercicio: 'ejercicio_la_menor_armonica', bpm: 50, reps: 3 },
  ],
  secciones: [
    {
      titulo: 'Las mismas teclas, otra casa',
      texto: 'La escala de La menor **natural** es A B C D E F G A: solo blancas, como Do mayor. Son [[relativa|relativas]]. Cambia la casa y con ella todo el color.',
    },
    {
      titulo: 'El patrón: T-S-T-T-S-T-T',
      texto: 'Es la fórmula del menor natural, y vale desde cualquier tecla. La diferencia que más se oye está en la tercera nota, un [[semitono]] más baja que en el mayor.',
    },
    {
      titulo: 'El problema',
      texto: 'En La menor natural, de Sol a La hay un [[tono]]. No hay [[sensible]] y el final no empuja a casa.',
    },
    {
      titulo: 'La excepción que se volvió regla',
      texto: 'Los compositores subieron Sol a **Sol♯**. Nace la menor **armónica**: A B C D E F G♯ A. Entre Fa y Sol♯ queda un salto de tres semitonos, con un sabor inconfundible. Ese ♯ no está en la [[armadura]]: se escribe cada vez.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [57, 59, 60, 62, 64, 65, 67, 69],
    arcos: ['T', 'S', 'T', 'T', 'S', 'T', 'T'],
    titulo: 'La menor natural',
    texto: 'T-S-T-T-S-T-T, todo en blancas.',
  },
  pruebas: [
    {
      rotulo: 'Natural',
      marcas: [57, 59, 60, 62, 64, 65, 67, 69],
      arcos: ['T', 'S', 'T', 'T', 'S', 'T', 'T'],
    },
    {
      rotulo: 'Armónica',
      marcas: [57, 59, 60, 62, 64, 65, 68, 69],
      arcos: ['T', 'S', 'T', 'T', 'S', '3', 'S'],
      titulo: 'La menor armónica',
      texto: 'Sol♯ empuja a La. Entre Fa y Sol♯ hay 3 semitonos.',
    },
    {
      rotulo: 'La mayor, para comparar',
      marcas: [57, 59, 61, 62, 64, 66, 68, 69],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
      titulo: 'La mayor',
      texto: 'La misma casa con la fórmula mayor.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué escala menor usa las mismas notas que Do mayor?',
      opciones: ['La menor natural', 'Mi menor armónica', 'Do menor'],
      correcta: 0,
      porque: 'Son relativas: misma armadura, distinta casa.',
    },
    {
      texto: '¿Por qué se sube Sol a Sol♯ en La menor?',
      opciones: ['Para tener una sensible', 'Para que sea más fácil', 'Para cambiar a La mayor'],
      correcta: 0,
      porque: 'Un semitono antes de la casa empuja hacia ella.',
    },
    {
      texto: '¿Dónde se escribe ese Sol♯?',
      opciones: ['En la armadura', 'Junto a la nota, cada vez', 'No se escribe'],
      correcta: 1,
      porque: 'Es una alteración accidental.',
    },
  ],
  gimnasio: [
    { tipo: 'improvisa', meta: 2, base: 'base_la_menor', bpm: 56 },
    { tipo: 'lectura', meta: 2, dif: 1, manos: 'LR', bpm: 50 },
  ],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 2,
    tramos: [[1, 8]],
    ritmo: 50,
    reps: 2,
  },
});
