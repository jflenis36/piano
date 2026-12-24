// Día 30 de la ruta guiada.
PianoStudio.registrar({
  id: 'dia_30',
  tipo: 'leccion',
  dia: 30,
  nivel: 4,
  titulo: 'Recital: todo junto',
  objetivo: 'Tocar tu repertorio completo y saber cómo seguir después del día 30.',
  minutos: [2, 8, 10, 14, 25],
  setup: ['piano', 'touch', 'limpio'],
  calentamiento: [
    { ejercicio: 'ejercicio_contrario', bpm: 60, reps: 2 },
    { ejercicio: 'ejercicio_dinamica', bpm: 60, reps: 2 },
  ],
  secciones: [
    {
      titulo: 'Lo que ya sabes',
      texto: 'Mapa del teclado, dos claves, ritmo con síncopas, escalas mayores y menores, acordes, progresiones, improvisación, lectura y [[audiacion]]. Casi toda la música que conoces está hecha con eso.',
    },
    {
      titulo: 'El patrón: cómo se mira una obra entera',
      texto: 'Busca la [[frase]]: suele durar cuatro u ocho compases y respira al final. Marca lo que **se repite** y lo que **cambia**. Aprender las repeticiones una sola vez ahorra la mitad del trabajo.',
    },
    {
      titulo: 'Tocar para alguien',
      texto: 'Empieza un poco más lento de lo que puedes. Si fallas, sigue: casi nadie lo nota, pero todos notan una parada. Deja sonar la última nota y no te muevas hasta que se apague.',
    },
    {
      titulo: 'La excepción: aquí no termina',
      texto: 'Treinta días son un comienzo, no una carrera. En la pestaña Currículo sigue tu formación. Repite los días que te costaron, sube la velocidad de las obras hasta el 100 % y carga piezas nuevas en .mid. Lo que lees y oyes te sirve igual en un saxofón.',
    },
  ],
  escena: {
    tipo: 'teclado',
    grupos: true,
    marcas: [36, 48, 60, 72, 84, 96],
    titulo: 'Tu mapa completo',
    texto: 'Hace 30 días eran 61 teclas sueltas.',
  },
  pruebas: [
    {
      rotulo: 'Do mayor y su fórmula',
      grupos: false,
      marcas: [60, 62, 64, 65, 67, 69, 71, 72],
      arcos: ['T', 'T', 'S', 'T', 'T', 'T', 'S'],
      titulo: 'Do mayor',
      texto: 'T-T-S-T-T-T-S.',
    },
    {
      rotulo: 'I–V–vi–IV: sus bases',
      grupos: false,
      marcas: [48, 55, 57, 53],
      textos: ['I', 'V', 'vi', 'IV'],
      titulo: 'C, G, Am, F',
      texto: 'Cuatro bases para miles de canciones.',
    },
    {
      rotulo: 'La menor armónica',
      grupos: false,
      marcas: [57, 59, 60, 62, 64, 65, 68, 69],
      arcos: ['T', 'S', 'T', 'T', 'S', '3', 'S'],
      titulo: 'La menor armónica',
      texto: 'El Sol♯ que empuja a casa.',
    },
  ],
  preguntas: [
    {
      texto: '¿Cuántos compases suele durar una frase?',
      opciones: ['Uno', 'Cuatro u ocho', 'Treinta'],
      correcta: 1,
      porque: 'Y respira al final, como al hablar.',
    },
    {
      texto: 'Fallas una nota en un recital. ¿Qué haces?',
      opciones: ['Sigo sin parar', 'Pido empezar de nuevo', 'Bajo el volumen'],
      correcta: 0,
      porque: 'La continuidad vale más que una nota.',
    },
    {
      texto: '¿Qué acorde es 3 + 4 semitonos desde La?',
      opciones: ['A mayor', 'A menor', 'A disminuido'],
      correcta: 1,
      porque: 'A, C, E: tercera menor abajo.',
    },
  ],
  gimnasio: [
    { tipo: 'sniper', meta: 10, teclas: 't', zona: 5, ver: 'ciego' },
    { tipo: 'lectura', meta: 2, dif: 3, manos: 'LR', bpm: 46 },
    { tipo: 'oido', meta: 2, dif: 3 },
  ],
  pieza: {
    obra: 'cancion_gymnopedie_1',
    version: 3,
    tramos: [['todo']],
    ritmo: 50,
    reps: 1,
    recital: [
      ['cancion_la_maritza', 2],
      ['cancion_interstellar', 2],
      ['cancion_gymnopedie_1', 3],
      ['cancion_preludio_bach', 3],
    ],
  },
});
