PianoStudio.registrar({
  id: 'leccion_4',
  tipo: 'leccion',
  titulo: 'Semitono y tono',
  nivel: 0,
  laboratorio: [60, 61],
  secciones: [
    {
      titulo: 'El paso más pequeño',
      texto: 'De una tecla a la que está pegada, sin saltarte ninguna, hay un [[semitono]]. Dos semitonos forman un [[tono]].',
    },
    {
      titulo: 'El patrón',
      texto: 'De Do a Do♯ hay un semitono. De Do a Re hay un tono, porque queda una negra en medio. Cada semitono multiplica la frecuencia por 1,0595; doce seguidos la duplican.',
    },
    {
      titulo: 'La excepción: dos blancas también pueden estar pegadas',
      texto: 'De Mi a Fa y de Si a Do hay solo un semitono, aunque las dos sean blancas. No mires el color: cuenta teclas.',
    },
    {
      titulo: 'Una tecla, dos nombres',
      texto: 'La negra entre Do y Re es Do [[sostenido]] si vienes de Do, y Re [[bemol]] si vienes de Re. En el piano es la misma tecla; en la partitura se escribe distinto. Ese signo se llama [[alteracion]].',
    },
  ],
  pruebas: [
    { rotulo: 'Un semitono: Do4 y Do♯4', notas: [60, 61] },
    { rotulo: 'Un tono: Do4 y Re4', notas: [60, 62] },
    { rotulo: 'Batidos lentos: C2 y C♯2', notas: [36, 37] },
  ],
  pregunta: {
    texto: '¿Qué distancia hay de Mi a Fa?',
    opciones: ['Un tono', 'Dos tonos', 'Un semitono'],
    correcta: 2,
    porque: 'No hay negra entre ellas: están pegadas.',
  },
});
