PianoStudio.registrar({
  id: 'leccion_2',
  tipo: 'leccion',
  titulo: 'Por qué hay 61 teclas',
  nivel: 0,
  laboratorio: [48, 60],
  secciones: [
    {
      titulo: 'Solo hay 12 notas',
      texto: 'Entre un Do y el siguiente hay 12 teclas: 7 blancas y 5 negras. Después todo se repite más [[agudo]]. Cada vuelta es una [[octava]].',
    },
    {
      titulo: 'El patrón: 12 × 5 + 1',
      texto: 'Tu PSR-E383 tiene cinco vueltas completas, 12 × 5 = 60 teclas. La número 61 es el Do que cierra la última. Son 36 blancas y 25 negras, de C2 a C7.',
    },
    {
      titulo: 'Los nombres',
      texto: 'Las blancas se llaman C, D, E, F, G, A, B, que en español son Do, Re, Mi, Fa, Sol, La, Si. El número indica la octava: C4 es el [[do_central]].',
    },
    {
      titulo: 'La excepción: el número de octava no es universal',
      texto: 'El manual de Yamaha llama C3 a la tecla que esta app y la mayoría de los libros llaman C4. Es la misma tecla: solo cambia la forma de contar.',
    },
  ],
  pruebas: [
    { rotulo: 'Do3 y Do4', notas: [48, 60] },
    { rotulo: 'Los extremos: C2 y C7', notas: [36, 96] },
  ],
  pregunta: {
    texto: '¿Cuántas notas distintas hay antes de que se repitan los nombres?',
    opciones: ['7', '12', '61'],
    correcta: 1,
    porque: 'Siete blancas y cinco negras: doce.',
  },
});
