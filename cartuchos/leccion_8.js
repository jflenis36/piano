// Día 8 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_8',
  tipo: 'leccion',
  dia: 8,
  nivel: 1,
  titulo: 'Corcheas y silencios',
  objetivo: 'Dividir el pulso en dos y respetar los silencios como si fueran notas.',
  minutos: [1, 9, 10, 10, 12],
  setup: ['piano', ['tempo', 60]],
  calentamiento: [
    { ejercicio: 'ejercicio_corcheas', bpm: 50, reps: 3 },
    { ejercicio: 'ejercicio_silencios', bpm: 60, reps: 3 },
  ],
  secciones: [
    {
      titulo: 'Medio pulso',
      texto: 'Una [[corchea]] dura medio pulso. En cada [[negra]] caben dos. Se cuentan «uno **y** dos **y**»: el número cae con el golpe y la «y» justo en medio.',
    },
    {
      titulo: 'El patrón: barras que agrupan',
      texto: 'Cuando hay varias corcheas seguidas, se unen con una barra. No cambia el sonido: ayuda a ver dónde empieza cada pulso.',
    },
    {
      titulo: 'El silencio también se toca',
      texto: 'Cada figura tiene su [[silencio]], que dura lo mismo. Levanta el dedo a tiempo: si la nota sigue sonando, el silencio desaparece.',
    },
    {
      titulo: 'La excepción: el puntillo',
      texto: 'Un [[puntillo]] al lado de una nota le suma la mitad de su valor. Una blanca con puntillo dura tres pulsos, y no cuatro ni dos. Rompe la regla de las mitades.',
    },
  ],
  escena: { tipo: 'ritmo', carriles: ['negra', 'corchea'] },
  pruebas: [
    {
      rotulo: 'Negras contra corcheas',
      carriles: ['negra', 'corchea'],
      titulo: 'Dos corcheas por pulso',
      texto: 'Cuenta: uno y dos y tres y cuatro y.',
    },
    {
      rotulo: 'Negra y silencio',
      carriles: ['silencio'],
      titulo: 'Suena, calla, suena, calla',
      texto: 'El péndulo no se detiene en el silencio.',
    },
    {
      rotulo: 'Blanca con puntillo en 3/4',
      carriles: ['blanca_puntillo', 'corchea'],
      pulsos: 3,
      titulo: '2 + 1 = 3 pulsos',
      texto: 'El puntillo suma la mitad de la nota.',
    },
  ],
  preguntas: [
    {
      texto: '¿Cuántas corcheas caben en una blanca?',
      opciones: ['Dos', 'Cuatro', 'Ocho'],
      correcta: 1,
      porque: 'La blanca dura dos pulsos y cada pulso tiene dos corcheas.',
    },
    {
      texto: '¿Qué haces en un silencio de negra?',
      opciones: ['Espero sin contar', 'Suelto la tecla y cuento un pulso', 'Mantengo la nota anterior'],
      correcta: 1,
      porque: 'El pulso sigue aunque no suene nada.',
    },
    {
      texto: '¿Cuánto dura una negra con puntillo?',
      opciones: ['Un pulso', 'Pulso y medio', 'Dos pulsos'],
      correcta: 1,
      porque: 'Uno más su mitad.',
    },
  ],
  gimnasio: [{ tipo: 'lectura', meta: 3, dif: 0, manos: 'R', bpm: 60 }, { tipo: 'oido', meta: 2, dif: 0 }],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[1, 8]],
    ritmo: 55,
    reps: 2,
  },
});
