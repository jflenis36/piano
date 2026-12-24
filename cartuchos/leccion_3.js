// Día 3 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_3',
  tipo: 'leccion',
  dia: 3,
  nivel: 0,
  titulo: 'El mapa de los grupos de 2 y 3 negras',
  objetivo: 'Ubicar cualquier tecla blanca sin contar desde la orilla.',
  minutos: [2, 8, 10, 7, 8],
  setup: ['piano', 'transpose'],
  calentamiento: [{ ejercicio: 'ejercicio_cinco_dedos', bpm: 60, reps: 3 }],
  secciones: [
    {
      titulo: 'Las negras son tu mapa',
      texto: 'Las teclas negras forman grupos de 2 y de 3 que se alternan. Puedes sentirlos con los dedos y con los ojos cerrados: por eso un pianista puede orientarse sin mirar todo el tiempo.',
    },
    {
      titulo: 'El patrón',
      texto: '**Do** está justo a la izquierda del grupo de 2. **Re**, en medio de las 2. **Mi**, a su derecha. **Fa** está a la izquierda del grupo de 3. **Sol** y **La**, dentro del grupo de 3. **Si**, a su derecha.',
    },
    {
      titulo: 'La excepción: dos huecos sin negra',
      texto: 'Entre Mi y Fa, y entre Si y Do, no hay tecla negra. Ahí dos blancas están pegadas, a un solo [[semitono]]. Esos huecos son los que separan los grupos.',
    },
    {
      titulo: 'Hazlo ahora',
      texto: 'Cierra los ojos y pasa la mano por encima de las negras de tu Yamaha. Cuando sientas un grupo de 2, baja el pulgar a su izquierda: tocaste un Do.',
    },
  ],
  escena: {
    tipo: 'teclado',
    grupos: true,
    foco: [46, 86],
    titulo: 'Grupos de 2 y de 3',
    texto: 'Morado: grupo de 2. Verde: grupo de 3.',
  },
  pruebas: [
    {
      rotulo: 'Do, Re y Mi rodean el grupo de 2',
      marcas: [60, 62, 64],
      foco: [55, 77],
      titulo: 'C D E',
      texto: 'Izquierda, centro y derecha del grupo de 2.',
    },
    {
      rotulo: 'Fa, Sol, La y Si rodean el grupo de 3',
      marcas: [65, 67, 69, 71],
      foco: [55, 77],
      titulo: 'F G A B',
      texto: 'Izquierda, dos dentro y derecha del grupo de 3.',
    },
    {
      rotulo: 'Los dos huecos sin negra',
      marcas: [64, 65, 71, 72],
      foco: [55, 77],
      titulo: 'Mi-Fa y Si-Do',
      texto: 'Dos blancas pegadas, sin negra en medio.',
    },
  ],
  preguntas: [
    {
      texto: '¿Dónde está Fa?',
      opciones: ['A la izquierda del grupo de 3', 'En medio del grupo de 2', 'A la derecha del grupo de 3'],
      correcta: 0,
      porque: 'Fa abre el grupo de 3 negras, igual que Do abre el de 2.',
    },
    {
      texto: '¿Qué blanca está en medio del grupo de 2 negras?',
      opciones: ['Do', 'Re', 'Mi'],
      correcta: 1,
      porque: 'Re queda entre las dos negras.',
    },
    {
      texto: '¿Entre qué blancas no hay tecla negra?',
      opciones: ['Do-Re y Fa-Sol', 'Mi-Fa y Si-Do', 'Sol-La y La-Si'],
      correcta: 1,
      porque: 'Esos dos huecos separan los grupos.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 12, clases: [5, 7, 9, 11], zona: 3, ver: 'nombres' }],
  pieza: { obra: 'estudio_marea', version: 3, tramos: [[1, 4]], ritmo: 60, reps: 2 },
});
