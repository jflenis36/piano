PianoStudio.etapa(5, 'Técnica y coordinación básica', 'Tocar parejo con cinco dedos, elegir la articulación y juntar las manos con calma.', (L) => {
  L('articulacion', 'Cinco dedos, legato, staccato y portato', {
    comp: 'articulacion cinco_dedos', meta: 'Tocar parejo y decidir cómo se une cada nota.',
    por: 'La articulación es la pronunciación del piano. Sin ella, todas las frases suenan iguales.',
    sec: [
      ['Legato: caminar', 'Al caminar, un pie no se levanta hasta que el otro se apoya. En [[legato]], la tecla anterior sube **justo cuando** baja la siguiente. Ni hueco ni notas encimadas.'],
      ['Staccato: rebotar', 'En [[staccato]] la tecla se suelta enseguida. No es un golpe: la mano rebota desde la muñeca, suelta. La nota es corta, pero el pulso no se acorta.'],
      ['Portato: hablar despacio', 'Entre los dos está el [[portato]]: notas separadas apenas, con peso, como sílabas dichas con calma.'],
      ['Dedos parejos', 'El pulgar pesa más y el 4 pesa menos. Grábate tocando Do-Re-Mi-Fa-Sol y escucha qué nota sobresale. Esa es la que hay que cuidar, no la que «cuesta».'],
    ],
    patron: 'Legato: el final de una nota toca el principio de la otra. Staccato: aproximadamente media duración o menos. Portato: entre ambos.',
    matiz: [['estilo', 'Cuánto dura un staccato depende del tempo y de la época. No hay una fracción exacta.'], ['contexto', 'Con el pedal, un staccato puede sonar largo: la articulación de los dedos y la del pedal son dos cosas.']],
    escena: { tipo: 'postura' }, pruebas: [],
    oye: [['Legato', 'C4:1/1.05 E4:1/1.05 G4:1/1.05 E4:1/1.05 C4:2', 92], ['Portato', 'C4:1/.7 E4:1/.7 G4:1/.7 E4:1/.7 C4:2', 92], ['Staccato', 'C4:1/.2 E4:1/.2 G4:1/.2 E4:1/.2 C4:1/.2', 92]],
    explora: 'Mira en la escena «Tocar 1 a 5»: los dedos que esperan siguen cerca de su tecla.',
    guia: [['articulacion_oido', {}], ['concepto']], sola: [['articulacion_oido', {}], ['concepto']],
    piano: 'Toca Do-Re-Mi-Fa-Sol-Fa-Mi-Re-Do en legato, portato y staccato, con cada mano. Si notas tensión, baja la velocidad.',
    usa: { ejercicio: 'ejercicio_cinco_dedos', texto: 'Una vuelta con cada articulación.' },
    q: [['En legato, ¿cuándo se suelta la tecla anterior?', ['Antes de tocar la siguiente', 'Justo al bajar la siguiente', 'Un pulso después'], 1, 'Como al caminar.'], ['Tocas staccato a 60 BPM. El pulso…', ['Se acelera', 'No cambia', 'Se detiene'], 1, 'Solo se acorta el sonido; el resto es silencio.'], ['Se oye mucho el pulgar en tus escalas. ¿Qué indica?', ['Que cae con más peso que los demás', 'Que el teclado falla', 'Que debes tocar todo más fuerte'], 0, 'Busca igualar, no reforzar.'], ['¿De dónde nace el rebote del staccato?', ['De una muñeca suelta', 'Del hombro tenso', 'De apretar más'], 0, 'Rebote, no golpe.'], ['Pisas el pedal y tocas staccato. El sonido…', ['Sigue corto', 'Puede quedar largo', 'Desaparece'], 1, 'El pedal sostiene lo que el dedo ya soltó.']],
  });
  L('independencia', 'Independencia de las dos manos', {
    dia: 11, comp: 'manos_juntas independencia', por: 'Juntar las manos es una habilidad nueva, no la suma de dos. Necesita su propio método.',
    sec: [
      ['Una escalera de seis peldaños', '1. Manos por separado, seguras. 2. Alternadas. 3. Juntas en **movimiento contrario** (mismos dedos). 4. Juntas en paralelo. 5. Una sostiene mientras la otra camina. 6. Ritmos distintos. No subas un peldaño que tiembla.'],
      ['Practicar la unión, no la mano', 'Si cada mano sale sola y juntas fallan, el problema está en los **puntos de encuentro**. Toca solo los instantes en que coinciden, y añade después lo del medio.'],
      ['Cantar una y tocar la otra', 'Canta la melodía y toca el bajo. Es difícil y muy eficaz: obliga al cerebro a sostener dos líneas.'],
    ],
    patron: 'Mapa de coincidencias: escribe el ritmo de las dos manos en una sola línea y verás un único ritmo compuesto.',
    matiz: [['contexto', 'El movimiento contrario suele ser más fácil porque los dedos son simétricos, aunque las notas sean distintas.']],
    oye: [['Movimiento contrario', 'C3+C4 B2+D4 A2+E4 G2+F4 F2+G4:2'], ['Blancas contra negras', 'C3+E4 F4 G3+G4 F4 C3+E4 D4 C3+C4:2']],
    explora: 'Pon los dos carriles y di en voz alta «juntas, derecha, juntas, derecha».',
    guia: [['ritmo_oido', { nivel: 2 }, 'subdivision'], ['ritmo_tocar', { nivel: 2 }, 'subdivision']], sola: [['ritmo_tocar', { nivel: 3 }, 'subdivision'], ['ritmo_oido', { nivel: 3 }, 'subdivision']],
    piano: 'Sube la escalera de seis peldaños con Do-Re-Mi-Fa-Sol. Anota en qué peldaño estás hoy.',
    usa: { ejercicio: 'ejercicio_independencia', texto: 'Blancas contra negras.' },
    q: [['Cada mano sale sola, pero juntas fallan. ¿Qué practicas?', ['Más rápido', 'Los puntos donde coinciden', 'Solo la izquierda'], 1, 'La dificultad está en la unión.'], ['¿Por qué ayuda el movimiento contrario?', ['Usan los mismos dedos a la vez', 'Suena más fuerte', 'No hay que leer'], 0, 'Los dedos son simétricos.']],
  });
  L('memoria', 'Memorizar sin repetir a ciegas', {
    comp: 'memoria', meta: 'Guardar una frase por su estructura y poder retomarla desde cualquier punto.',
    por: 'La memoria de los dedos es la primera en fallar con nervios. Necesitas más de una.',
    sec: [
      ['Cinco memorias', '**Motora**: los dedos conocen el camino. **Auditiva**: sabes cómo sigue. **Visual**: ves la página o el teclado. **Táctil y espacial**: sientes la distancia. **Estructural**: sabes que es «la frase A, pero termina distinto». La última sostiene a las demás.'],
      ['Agrupar', 'Do-Mi-Sol-Mi-Do son cinco notas o **una** idea: el acorde de Do, subiendo y bajando. Quien entiende guarda menos piezas.'],
      ['Recordar es la práctica', 'Mirar otra vez da sensación de saber; **intentar recordar** es lo que fija. Mira cuatro compases, tapa, toca, comprueba. El esfuerzo es la señal de que funciona.'],
      ['Puntos de partida', 'Elige cuatro o cinco lugares de la pieza desde los que puedas empezar de memoria. Si te pierdes en público, saltas al siguiente.'],
    ],
    patron: 'Entender, agrupar, tapar, recordar, comprobar. Y volver mañana: olvidar un poco y recuperar fija más.',
    matiz: [['contexto', 'Tocar con partitura no es peor. Memorizar es una herramienta; en música de cámara, por ejemplo, lo normal es leer.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['Una idea y su variación', 'C4 E4 G4 E4 C4:2 C4 E4 G4 E4 D4:2']],
    explora: 'Oye el ejemplo una vez. ¿Qué parte se repite y cuál cambia? Tócalo sin volver a oírlo.',
    guia: [['memoria', { n: 3, segundos: 8 }], ['memoria', { n: 4 }]], sola: [['memoria', { n: 4 }], ['memoria', { n: 5, segundos: 6, tono: 'F' }]],
    piano: 'Memoriza los dos primeros compases de la pieza que estudias. Empieza por el segundo compás y luego por el primero.',
    usa: { obra: 'estudio_marea', texto: 'Memorízala por frases de dos compases.' },
    q: [['¿Qué fija mejor un pasaje?', ['Leerlo diez veces', 'Intentar recordarlo y comprobar', 'Oírlo dormido'], 1, 'Recuperar es más fuerte que repasar.'], ['¿Qué memoria resiste mejor los nervios?', ['Solo la de los dedos', 'La estructural, junto a las demás', 'Ninguna'], 1, 'Saber dónde estás permite reengancharse.']],
  });
});
