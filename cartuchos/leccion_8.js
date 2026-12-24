PianoStudio.registrar({
  id: 'leccion_8',
  tipo: 'leccion',
  titulo: 'Fórmula de la escala mayor: T-T-S-T-T-T-S',
  nivel: 1,
  laboratorio: [60, 71],
  secciones: [
    {
      titulo: 'Elegir siete de doce',
      texto: 'Una [[escala]] elige algunas de las doce notas y las ordena. La mayor usa siete y suena luminosa y completa.',
    },
    {
      titulo: 'El patrón',
      texto: 'Sube así desde cualquier tecla: [[tono]], tono, [[semitono]], tono, tono, tono, semitono. Desde Do caes solo en blancas: Do Re Mi Fa Sol La Si Do. La primera nota es la [[tonica]].',
    },
    {
      titulo: 'El mismo patrón, otra tecla',
      texto: 'Desde Sol, la fórmula te obliga a usar Fa♯. Desde Fa, te obliga a usar Si♭. De ahí sale la [[armadura]]: guarda las negras que la fórmula necesita.',
    },
    {
      titulo: 'La excepción: notas de fuera',
      texto: 'Casi ninguna pieza se queda solo con sus siete notas. Una [[alteracion]] suelta da color o tensión y luego vuelve. Por eso los fragmentos de la fase 4 siempre traen alguna.',
    },
  ],
  pruebas: [
    { rotulo: 'El séptimo grado pide subir: Si4 y Do5', notas: [71, 72] },
    { rotulo: 'Do4 y Mi4', notas: [60, 64] },
  ],
  pregunta: {
    texto: 'Tras los dos primeros tonos de una escala mayor, ¿qué viene?',
    opciones: ['Otro tono', 'Tres semitonos', 'Un semitono'],
    correcta: 2,
    porque: 'T-T-S: de Mi a Fa, si empiezas en Do.',
  },
});
