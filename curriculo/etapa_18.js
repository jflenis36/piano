PianoStudio.etapa(18, 'Integración y autonomía musical', 'Aprender por tu cuenta: elegir, planificar, tocar para otros y seguir creciendo.', (L) => {
  L('recital', 'Preparar y tocar un recital', {
    dia: 30, comp: 'memoria expresion', por: 'Tocar para alguien revela qué está sólido. También es para lo que existe todo esto.',
    sec: [
      ['Preparar', 'Dos semanas antes, deja de aprender cosas nuevas. Practica **empezar** y **terminar**. Toca la pieza entera una vez al día sin parar, como si hubiera público.'],
      ['Los nervios', 'El corazón acelerado es energía. Respira más lento al soltar que al tomar aire, piensa el tempo del pasaje más difícil y empieza ahí.'],
      ['Si algo falla', 'Sigue. Usa tus puntos de reenganche. Casi nadie nota una nota equivocada; todos notan una cara de susto.'],
      ['Después', 'Escribe tres cosas que salieron bien y una que trabajarás. En ese orden.'],
    ],
    patron: 'Ensaya la situación, no solo las notas: sentarte, respirar, empezar, seguir, terminar, soltar.',
    matiz: [['contexto', 'Si los nervios te impiden disfrutar, empieza por un oyente de confianza o por grabarte. Se sube de a poco.']],
    guia: [['memoria', { n: 4 }, 'memoria'], ['dinamica_oido', {}, 'expresion']], sola: [['memoria', { n: 6, segundos: 8, tono: 'F' }, 'memoria'], ['dinamica_oido', {}, 'expresion']],
    explora: 'Imagina la pieza completa sin tocar. Donde se borre la imagen, ahí falta trabajo.',
    piano: 'Grábate tocando una pieza completa sin parar.',
    usa: { obra: 'estudio_luz_de_noche', texto: 'Tu pieza de recital, de principio a fin.' },
    q: [['Dos semanas antes de tocar en público, conviene…', ['Añadir una pieza nueva', 'Tocar la obra completa cada día sin parar', 'No practicar'], 1, 'Se ensaya la situación.'], ['Te equivocas en medio de la pieza. ¿Qué haces?', ['Me disculpo y repito', 'Sigo hasta el final', 'Paro'], 1, 'La música continúa.']],
  });
  L('plan_propio', 'Ser tu propio maestro', {
    comp: 'memoria analisis', meta: 'Diseñar tu práctica y elegir repertorio sin que nadie te lo diga.',
    por: 'El objetivo de esta formación es que dejes de necesitarla.',
    sec: [
      ['Una sesión de 40 minutos', '5 técnica con un objetivo concreto. 5 primera vista. 5 oído. 20 repertorio (lo difícil primero). 5 para jugar: improvisar o tocar lo que ya te gusta. Adáptala.'],
      ['Objetivos que se comprueban', '«Practicar la izquierda» no se puede comprobar. «Compases 9 a 12, izquierda, a 60, tres veces sin error» sí. Cada bloque debe terminar con una respuesta: sí o no.'],
      ['Elegir repertorio', 'Tres piezas a la vez: una **fácil** para disfrutar, una **a tu nivel** y una **reto**. En el reto, no más de una dificultad nueva importante.'],
      ['Diagnosticar', 'Si algo no sale, pregunta: ¿no lo entiendo, no lo oigo, no lo leo, no lo mido o no lo puedo mover? Cada causa se arregla de otra manera. Repetir solo arregla la última, y no siempre.'],
      ['Buscar un oído ajeno', 'Una app no ve tus manos. Unas clases con un profesor, aunque sean pocas, corrigen tensiones que tú no notas.'],
    ],
    patron: 'Observar → hipótesis → prueba pequeña → comprobar → ajustar. Es el mismo método con el que se resuelve cualquier problema.',
    matiz: [['contexto', 'Descansar es parte del plan: lo aprendido se asienta entre sesiones. Un día libre a la semana no te atrasa.']],
    escena: { tipo: 'ritmo' }, pruebas: [],
    explora: 'Mira tu pantalla de Progreso: elige una fortaleza que aprovechar y una dificultad que atacar.',
    guia: [['concepto', {}, 'analisis'], ['memoria', { n: 5 }, 'memoria']], sola: [['concepto', {}, 'analisis'], ['memoria', { n: 6, segundos: 8, tono: 'F' }, 'memoria']],
    piano: 'Escribe tu semana: siete renglones, un objetivo comprobable en cada uno.',
    q: [['¿Cuál es un objetivo comprobable?', ['Tocar mejor', 'Compases 5–8 a 60, tres veces sin error', 'Practicar más'], 1, 'Termina en sí o no.', 'analisis'], ['Fallas siempre en el mismo sitio y sabes las notas. Primero…', ['Repites cincuenta veces', 'Averiguas la causa: lectura, ritmo, dedos u oído', 'Cambias de pieza'], 1, 'La causa decide el remedio.', 'analisis'], ['Una buena combinación de repertorio es…', ['Tres retos', 'Una fácil, una a tu nivel y un reto', 'Una sola pieza por año'], 1, 'Disfrute, consolidación y crecimiento.', 'analisis']],
  });
  L('autonomia', 'De la imaginación al teclado', {
    comp: 'melodia_oido tonalidad_oido', meta: 'Unir oído, teoría y manos en una sola acción.',
    por: 'Ese es el dominio que buscas: pensar un sonido y que las manos ya sepan ir.',
    sec: [
      ['El ciclo completo', 'Imagina → canta → nombra (grado o acorde) → toca → compara. Hazlo con dos notas, luego cuatro, luego una frase. La [[audiacion]] es esta capacidad.'],
      ['Sacar una canción entera', '1. Tónica y modo. 2. Forma. 3. Bajo. 4. Acordes. 5. Melodía. 6. Ritmo de acompañamiento. Comprueba cada paso antes de pasar al siguiente.'],
      ['Transferir a otro instrumento', 'Escalas, intervalos, ritmo, funciones y oído son los mismos en un saxofón. Cambian la técnica, el registro y, a veces, la transposición. Lo que aprendiste no es piano: es música.'],
      ['Seguir', 'El repaso espaciado de esta app te traerá lo que empiezas a olvidar. Confía en él y dedica el resto a tocar.'],
    ],
    patron: 'Primero el sonido en la cabeza; después, los dedos.',
    matiz: [['contexto', 'Nadie termina de aprender. Un profesional también vuelve a tocar escalas lentas.']],
    escena: { tipo: 'teclado', marcas: [60, 64, 67] }, pruebas: [],
    oye: [['Imagina el final', 'C3+E4 F4 G4:2 A2+A4 G4 E4:2 F2+F4 E4 D4:2 G2+B3+D4:3', 92]],
    explora: 'El ejemplo se detiene en V. Canta un final y luego tócalo.',
    guia: [['grado_oido', { grados: [1, 2, 3, 4, 5] }, 'tonalidad_oido'], ['dictado', { n: 4, saltos: 3 }, 'melodia_oido']], sola: [['grado_oido', { grados: [1, 2, 3, 4, 5, 6, 7] }, 'tonalidad_oido'], ['dictado', { n: 6, saltos: 4, tono: 'F' }, 'melodia_oido'], ['progresion_oido', { cuales: [0, 1, 2, 3, 4, 5] }, 'progresiones']],
    piano: 'Saca de oído una canción completa siguiendo los seis pasos.',
    usa: { gimnasio: 'oido', texto: 'Imagina, toca y compara.' },
    q: [['Para sacar una canción, después de la tónica y el modo buscas…', ['La forma y el bajo', 'Los adornos', 'La letra'], 0, 'De lo grande a lo pequeño.'], ['Si mañana tocas saxofón, ¿qué se transfiere?', ['La digitación', 'Oído, ritmo, escalas y armonía', 'Nada'], 1, 'La teoría es la misma.']],
  });
});
