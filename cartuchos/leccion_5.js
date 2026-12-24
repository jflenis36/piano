PianoStudio.registrar({
  id: 'leccion_5',
  tipo: 'leccion',
  titulo: 'Consonancia y disonancia',
  nivel: 0,
  laboratorio: [60, 67],
  secciones: [
    {
      titulo: 'Encajar o chocar',
      texto: 'Al sonar dos notas juntas, la distancia entre ellas es un [[intervalo]]. Si suenan estables hay [[consonancia]]; si suenan tensas, [[disonancia]].',
    },
    {
      titulo: 'El patrón: números pequeños',
      texto: 'Cuando las frecuencias guardan una proporción sencilla, las ondas coinciden a menudo. La octava es 2:1, la quinta 3:2 y la cuarta 4:3. En el laboratorio, las franjas verdes marcan dónde coinciden.',
    },
    {
      titulo: 'La excepción: el piano hace trampa',
      texto: 'Salvo la octava, ninguna proporción del piano es exacta. Do4 y Sol4 dan 1,498 en vez de 1,5. Ese pequeño ajuste permite tocar en todas las tonalidades con las mismas teclas.',
    },
    {
      titulo: 'La tensión no es un error',
      texto: 'La música de cine vive de las disonancias que se resuelven. Escucha Do con Fa♯ y luego Do con Sol: la segunda suena a llegada.',
    },
  ],
  pruebas: [
    { rotulo: 'Quinta: Do4 y Sol4', notas: [60, 67] },
    { rotulo: 'Cuarta: Do4 y Fa4', notas: [60, 65] },
    { rotulo: 'Tritono: Do4 y Fa♯4', notas: [60, 66] },
    { rotulo: 'Segunda menor: Do4 y Do♯4', notas: [60, 61] },
  ],
  pregunta: {
    texto: '¿Qué hace que dos notas suenen estables juntas?',
    opciones: ['Que estén cerca', 'Que su proporción sea sencilla', 'Que sean blancas'],
    correcta: 1,
    porque: 'Do y Do♯ están muy cerca y chocan. Lo que cuenta es la proporción.',
  },
});
