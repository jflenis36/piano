PianoStudio.registrar({
  id: 'leccion_6',
  tipo: 'leccion',
  titulo: 'El pentagrama',
  nivel: 0,
  laboratorio: [60, 67],
  secciones: [
    {
      titulo: 'Un dibujo de la altura',
      texto: 'El [[pentagrama]] tiene cinco líneas. Las notas van en líneas y espacios: subir un lugar es pasar a la siguiente letra.',
    },
    {
      titulo: 'El patrón: dos claves, dos manos',
      texto: 'La [[clave]] de Sol suele llevar la mano derecha y marca el Sol4 en la segunda línea desde abajo. La clave de Fa suele llevar la izquierda y marca el Fa3 en la cuarta. El [[do_central]] vive justo entre las dos, con una rayita propia.',
    },
    {
      titulo: 'La excepción: signos que cambian la nota',
      texto: 'Un ♯ o un ♭ delante de una nota la cambia hasta el final del compás. Si está al principio de la pieza, junto a la clave, es la [[armadura]] y vale siempre.',
    },
    {
      titulo: 'Cómo leer sin contar',
      texto: 'No descifres cada nota desde cero. Aprende pocas anclas (Do4, Sol4, Fa3) y lee la distancia a la nota anterior: igual, paso o salto. Así funciona la [[primera_vista]].',
    },
  ],
  pruebas: [
    { rotulo: 'Do4 y Sol4, dos anclas', notas: [60, 67] },
    { rotulo: 'Fa3 y Do4', notas: [53, 60] },
  ],
  pregunta: {
    texto: 'En clave de Sol, ¿qué nota está en la segunda línea desde abajo?',
    opciones: ['Sol', 'Do', 'Fa'],
    correcta: 0,
    porque: 'La clave de Sol se enrosca alrededor de esa línea.',
  },
});
