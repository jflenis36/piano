// Día 10 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_10',
  tipo: 'leccion',
  dia: 10,
  nivel: 1,
  titulo: 'Intervalos: encajar o chocar',
  objetivo: 'Oír y ver por qué unas notas descansan juntas y otras piden moverse.',
  minutos: [1, 8, 12, 9, 12],
  setup: ['piano', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_pasos_saltos', bpm: 66, reps: 3 },
    { ejercicio: 'ejercicio_silencios', bpm: 66, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Dos notas a la vez',
      texto: 'Cuando dos notas suenan juntas, tu oído compara sus ondas. Si coinciden a menudo, descansan: es una [[consonancia]]. Si casi nunca coinciden, solemos oír tensión: es una [[disonancia]].',
    },
    {
      titulo: 'El patrón: números pequeños',
      texto: 'La [[octava]] es 2:1: dos ondas de la aguda por cada una de la grave. La [[quinta]] es casi 3:2 y la cuarta, casi 4:3. Cuenta las crestas en la escena: con Do4 y Sol4 verás cuatro contra seis.',
    },
    {
      titulo: 'El choque',
      texto: 'Do4 y Do♯4 están tan cerca que sus ondas se suman y se anulan por turnos. La franja roja marca dónde se anulan. Ese temblor se llama [[batido]].',
    },
    {
      titulo: 'La excepción: el piano hace trampa',
      texto: 'La quinta del piano no es 3:2 exacta, sino 1,498. Se reparte un error mínimo entre todas las notas para que cualquier tonalidad suene bien. Solo la octava es perfecta.',
    },
  ],
  escena: { tipo: 'ondas', notas: [60, 67] },
  pruebas: [
    { rotulo: 'Quinta: 4 ondas contra 6', notas: [60, 67] },
    { rotulo: 'Octava: 3 contra 6', notas: [60, 72] },
    { rotulo: 'Do y Do♯: chocan', notas: [60, 61] },
  ],
  preguntas: [
    {
      texto: '¿Qué par suena más estable?',
      opciones: ['Do y Do♯', 'Do y Sol', 'Fa y Fa♯'],
      correcta: 1,
      porque: 'La quinta tiene una proporción sencilla, casi 3:2.',
    },
    {
      texto: '¿Qué es una disonancia?',
      opciones: ['Un error', 'Una tensión que pide moverse', 'Una nota muy fuerte'],
      correcta: 1,
      porque: 'Los compositores la usan a propósito.',
    },
    {
      texto: 'Mientras la grave da dos vueltas, la aguda de una quinta da…',
      opciones: ['Tres', 'Cuatro', 'Cinco'],
      correcta: 0,
      porque: 'Es la proporción 3:2.',
    },
  ],
  gimnasio: [{ tipo: 'sniper', meta: 10, teclas: 'b', zona: 1, ver: 'ciego' }, { tipo: 'oido', meta: 2, dif: 0 }],
  pieza: {
    obra: 'cancion_la_maritza',
    suplente: 'cancion_preludio_bach',
    version: 1,
    tramos: [[13, 16]],
    ritmo: 50,
    reps: 2,
  },
});
