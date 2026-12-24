PianoStudio.registrar({
  id: 'leccion_7',
  tipo: 'leccion',
  titulo: 'Pulso, compás y síncopa',
  nivel: 0,
  laboratorio: [45, 46],
  secciones: [
    {
      titulo: 'El latido',
      texto: 'El [[pulso]] es el latido regular. Su velocidad se mide en [[bpm]]: a 60, cada pulso dura un segundo, y esa es la velocidad que pusiste hoy en tu Yamaha.',
    },
    {
      titulo: 'El patrón: grupos con acento',
      texto: 'Los pulsos se agrupan en compases. En un [[compas]] de 4/4 cuentas «UNO, dos, tres, cuatro». Una [[negra]] dura un pulso; una blanca, dos; una redonda, cuatro; una corchea, medio.',
    },
    {
      titulo: 'La excepción: tocar entre pulsos',
      texto: 'Una [[sincopa]] empieza entre dos pulsos y se queda sonando sobre el siguiente. Crea empuje. También hay piezas que cambian de compás a mitad de camino.',
    },
    {
      titulo: 'Pruébalo con el cuerpo',
      texto: 'Marca el pulso con el pie y di «y» entre golpe y golpe. Aplaude solo en las «y». Eso es estar a contratiempo. El calentamiento trae una rutina de síncopa.',
    },
  ],
  pruebas: [
    { rotulo: 'Un pulso que se oye: los batidos de La2 y La♯2', notas: [45, 46] },
  ],
  pregunta: {
    texto: 'En 4/4, ¿cuánto dura una blanca?',
    opciones: ['Un pulso', 'Dos pulsos', 'Cuatro pulsos'],
    correcta: 1,
    porque: 'La blanca vale dos negras.',
  },
});
