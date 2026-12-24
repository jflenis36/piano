// Día 17 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_17',
  tipo: 'leccion',
  dia: 17,
  nivel: 2,
  titulo: 'Sol mayor y la armadura',
  objetivo: 'Tocar en una tonalidad con Fa♯ y leerla en el papel.',
  minutos: [1, 10, 10, 10, 12],
  setup: ['piano', 'touch'],
  calentamiento: [
    { ejercicio: 'ejercicio_escala_sol', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_paso_pulgar', bpm: 56, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'La misma forma, otra casa',
      texto: 'Aplica T-T-S-T-T-T-S desde Sol: G A B C D E **F♯** G. Si tocaras Fa natural, el último paso sería un tono y Sol dejaría de sonar a casa.',
    },
    {
      titulo: 'El patrón: la armadura',
      texto: 'En lugar de escribir ♯ en cada Fa, se pone **una vez** al principio, junto a la clave. Es la [[armadura]], y vale para todos los Fa de la pieza, en cualquier octava.',
    },
    {
      titulo: 'Cómo reconocerla',
      texto: 'Un sostenido en la armadura: Sol mayor. Es siempre Fa♯. Antes de tocar, busca en el teclado los Fa que se vuelven negros.',
    },
    {
      titulo: 'La excepción: el becuadro manda',
      texto: 'Si en medio de la pieza aparece Fa♮, ese compás ignora la armadura. En el siguiente, vuelve Fa♯.',
    },
  ],
  escena: {
    tipo: 'teclado',
    marcas: [67, 69, 71, 72, 74, 76, 78, 79],
    arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
    color: 'R',
    titulo: 'Sol mayor',
    texto: 'La fórmula cae en una negra: Fa♯.',
  },
  pruebas: [
    {
      rotulo: 'Sol mayor',
      marcas: [67, 69, 71, 72, 74, 76, 78, 79],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
    },
    {
      rotulo: 'Si olvidas el Fa♯',
      marcas: [67, 69, 71, 72, 74, 76, 77, 79],
      arcos: ['T', 'T', 'S', 'T', 'T', 'S', 'T'],
      titulo: 'Ya no es Sol mayor',
      texto: 'El final no empuja a casa: hay un tono entero.',
    },
    {
      rotulo: 'Todos los Fa♯ del teclado',
      marcas: [42, 54, 66, 78, 90],
      arcos: [],
      titulo: 'Cinco Fa♯',
      texto: 'La armadura los cambia todos a la vez. Es la primera del grupo de 3 negras.',
    },
  ],
  preguntas: [
    {
      texto: '¿Qué nota lleva sostenido en Sol mayor?',
      opciones: ['Do', 'Fa', 'Si'],
      correcta: 1,
      porque: 'Es la séptima nota y necesita estar a un semitono de Sol.',
    },
    {
      texto: 'Un ♯ en la armadura afecta…',
      opciones: ['Solo al primer compás', 'A todas esas notas en la pieza', 'Solo a la mano derecha'],
      correcta: 1,
      porque: 'En cualquier octava y en las dos manos.',
    },
    {
      texto: '¿Qué papel cumple Fa♯ en Sol mayor?',
      opciones: ['Tónica', 'Sensible', 'Ninguno'],
      correcta: 1,
      porque: 'Está un semitono debajo de Sol.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 1, manos: 'R', bpm: 54 }],
  pieza: {
    obra: 'cancion_interstellar',
    suplente: 'cancion_gymnopedie_1',
    version: 1,
    tramos: [[13, 16]],
    tramosSuplente: [[17, 20]],
    ritmo: 55,
    reps: 2,
  },
});
