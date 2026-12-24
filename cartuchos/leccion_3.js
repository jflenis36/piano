PianoStudio.registrar({
  id: 'leccion_3',
  tipo: 'leccion',
  titulo: 'Ubicación por grupos de 2 y 3 negras',
  nivel: 0,
  laboratorio: [60, 65],
  secciones: [
    {
      titulo: 'Las negras son tu mapa',
      texto: 'Mira las negras: van en grupos de **dos** y de **tres**, siempre alternados. Con los ojos cerrados se notan con los dedos.',
    },
    {
      titulo: 'El patrón',
      texto: 'Do está justo a la izquierda de cada grupo de dos. Fa está justo a la izquierda de cada grupo de tres. Con esas dos anclas encuentras el resto: Re queda entre las dos negras, y Si a la derecha del grupo de tres.',
    },
    {
      titulo: 'La excepción: dos huecos sin negra',
      texto: 'Entre Mi y Fa, y entre Si y Do, no hay tecla negra. Por eso los grupos se separan y por eso puedes orientarte. Si las negras fueran todas seguidas, estarías perdido.',
    },
    {
      titulo: 'Pruébalo ahora',
      texto: 'En tu Yamaha, cierra los ojos, busca un grupo de dos negras y baja al Do. Ábrelos y comprueba. En la fase 4, el Sniper Táctil entrena justo esto.',
    },
  ],
  pruebas: [
    { rotulo: 'Do4 y Fa4: tus dos anclas', notas: [60, 65] },
    { rotulo: 'Mi4 y Fa4: vecinas sin negra', notas: [64, 65] },
  ],
  pregunta: {
    texto: '¿Qué nota está justo a la izquierda del grupo de tres negras?',
    opciones: ['Fa', 'Do', 'La'],
    correcta: 0,
    porque: 'Fa a la izquierda de tres; Do a la izquierda de dos.',
  },
});
