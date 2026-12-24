PianoStudio.etapa(1, 'Sonido y descubrimiento del teclado', 'Saber qué es un sonido, cómo se llaman las teclas y cómo sentarte frente a ellas.', (L) => {
  L('sonido', 'Qué es un sonido', {
    dia: 1, comp: 'acustica', meta: 'Entender qué vibra cuando suena una nota y qué hace que sea grave, aguda, fuerte o suave.',
    por: 'Todo lo demás (notas, acordes, volumen, afinación) son formas de organizar vibraciones. Si entiendes esto, nada de lo que viene será magia.',
    sec: [
      ['Las cuatro cualidades', 'Cualquier sonido se describe con cuatro cosas. **Altura**: si es grave o agudo; depende sobre todo de la [[frecuencia]]. **Intensidad**: si es fuerte o suave; depende sobre todo de la [[amplitud]], el tamaño de la vibración. **Duración**: cuánto se sostiene. **[[timbre|Timbre]]**: el color que distingue un piano de una voz.'],
      ['Sonido, nota y sensación no son lo mismo', 'El **sonido físico** es aire que vibra y se puede medir. La **nota** es un nombre que le damos: «La». La **altura que oyes** la construye tu cerebro. Casi siempre coinciden, pero no son la misma cosa: dos personas pueden oír distinto un sonido muy grave o muy débil.'],
      ['Ondas que se repiten y ondas que no', 'Si el dibujo de la onda se repite igual, es **periódica** y oyes una altura clara: una cuerda, una voz cantando. Si no se repite, oyes ruido: un platillo, el viento. La mayoría de los instrumentos dan ondas periódicas **complejas**, con muchas vibraciones a la vez.'],
    ],
    patron: 'Más vibraciones por segundo, más agudo. Vibración más amplia, más fuerte. Duplicar los hertz sube exactamente una octava; no importa desde dónde empieces.',
    matiz: [
      ['convencion', 'La4 = 440 Hz es un acuerdo, no una ley física. Hay orquestas que afinan a 442 Hz y grupos de música antigua que usan 415 Hz.'],
      ['simplificacion', 'Decimos «frecuencia = altura». Es muy buena aproximación, pero la altura es una percepción y también influyen un poco la intensidad y el timbre.'],
    ],
    oye: [['La grave, medio y agudo', 'A2:1.5 A4:1.5 A6:1.5'], ['Misma nota, suave y fuerte', 'C4?:1.5 C4!:1.5'], ['Tono puro de 220, 440 y 880 Hz', '@220:1.5 @440:1.5 @880:1.5'], ['Corta y larga', 'G4:1/0.2 G4:3']],
    explora: 'En la escena, elige Do4 como nota A y cambia la nota B. Busca cuándo B da exactamente el doble de ondas que A. Después activa «Tono puro» y nota qué desaparece.',
    guia: [['altura_oido', { min: 5 }], ['frecuencia', {}]], sola: [['altura_oido', { min: 2 }], ['frecuencia', {}]],
    piano: 'En tu Yamaha, toca el mismo Do central muy suave y muy fuerte: cambia la intensidad, no la nota. Luego toca todos los Do de izquierda a derecha y tararéalos.',
    usa: { ejercicio: 'ejercicio_notas_largas', texto: 'Escucha cómo cada nota nace, se mantiene y se apaga.' },
    q: [
      ['Tocas la misma tecla con más fuerza. ¿Qué cambia sobre todo?', ['La altura', 'La intensidad', 'El nombre de la nota'], 1, 'Más amplitud, más intensidad. En un piano también cambia un poco el timbre: suena más brillante.'],
      ['¿Por qué un platillo no tiene una nota clara?', ['Porque es de metal', 'Porque su onda no se repite de forma regular', 'Porque es muy fuerte'], 1, 'Sin repetición regular no hay una frecuencia que mande.'],
      ['¿Es obligatorio que La4 vibre a 440 Hz?', ['Sí, lo impone la física', 'No, es una referencia acordada', 'Solo en el piano'], 1, 'Es una convención muy extendida.'],
    ],
  });
  L('armonicos', 'Armónicos, timbre y resonancia', {
    comp: 'acustica', meta: 'Entender por qué dos instrumentos suenan distinto con la misma nota.',
    por: 'La serie armónica explica el timbre, por qué la octava y la quinta suenan tan estables y qué hace el pedal del piano.',
    sec: [
      ['Una cuerda vibra de muchas formas a la vez', 'Una cuerda vibra entera, y al mismo tiempo en mitades, tercios y cuartos. La vibración entera da la **fundamental**, la nota que nombras. Las demás son sus [[armonico|armónicos]]: más agudos y normalmente más débiles.'],
      ['La serie armónica', 'Los armónicos son múltiplos enteros de la fundamental. Con un La de 110 Hz: 110, 220, 330, 440, 550, 660 Hz… Traducido a notas: La, La (octava), Mi (quinta), La, Do♯ (tercera mayor), Mi. Ahí dentro ya hay un acorde mayor.'],
      ['El timbre es una receta', 'Dos instrumentos pueden dar la misma fundamental con distintas cantidades de cada armónico. También cuentan el **ataque** y la forma de apagarse. Por eso un piano grabado al revés deja de parecer un piano.'],
      ['Resonancia', 'Un objeto vibra solo si le llega una frecuencia que le es propia. Eso es [[resonancia]]. En un piano acústico, al pisar el pedal, las cuerdas libres responden a las que tocas. Tu PSR-E383 no tiene cuerdas: reproduce ese efecto con sonido digital.'],
    ],
    patron: 'Armónico número n = fundamental × n. Los armónicos 1, 2, 4 y 8 son la misma nota en octavas; el 3 da la quinta; el 5, la tercera mayor.',
    matiz: [
      ['excepcion', 'En los pianos acústicos los armónicos son un poco más agudos que el múltiplo exacto, porque las cuerdas son rígidas. En las campanas ni siquiera son múltiplos: por eso cuesta cantar su nota.'],
      ['simplificacion', 'El armónico 5 se acerca a Do♯, pero el Do♯ de tu teclado está un poco más arriba. El piano reparte pequeños errores entre todas las notas.'],
    ],
    escena: { tipo: 'ondas', notas: [45, 57] }, pruebas: [{ rotulo: 'Armónicos 1 y 2: octava', notas: [45, 57] }, { rotulo: 'Armónicos 2 y 3: quinta', notas: [57, 64] }, { rotulo: 'Armónicos 4 y 5: tercera mayor', notas: [57, 61] }],
    oye: [['Armónicos de La 110, uno a uno', '@110:1 @220:1 @330:1 @440:1 @550:1 @660:1'], ['Los seis juntos', '@110+@220+@330+@440+@550+@660:3'], ['La de piano y La puro', 'A3:2 @220:2']],
    explora: 'Escucha los seis armónicos sueltos y luego juntos. Cuando suenan a la vez, tu oído deja de contar notas y oye **una** con color.',
    guia: [['frecuencia', { armonicos: true }], ['altura_oido', { min: 3 }]], sola: [['frecuencia', { armonicos: true }]],
    piano: 'Elige en VOICE tres voces distintas y toca el mismo La con cada una. Describe en voz alta qué cambia sin usar «agudo» ni «grave»: brillante, redondo, áspero, hueco…',
    q: [
      ['La fundamental es 100 Hz. ¿Cuál es el tercer armónico?', ['103 Hz', '300 Hz', '800 Hz'], 1, '100 × 3.'],
      ['¿Qué distingue el timbre de dos instrumentos?', ['Solo el volumen', 'La mezcla de armónicos y cómo ataca y se apaga el sonido', 'La octava en que tocan'], 1, 'Es una receta de armónicos que cambia en el tiempo.'],
      ['¿Qué es la resonancia?', ['Un eco en la sala', 'Vibrar en respuesta a una frecuencia propia', 'Tocar dos notas juntas'], 1, 'Como el columpio que sube si lo empujas a su ritmo.'],
    ],
  });
  L('teclado61', 'Las 61 teclas y sus 12 nombres', {
    dia: 2, comp: 'notas_teclado', por: 'Es el alfabeto. Cuando nombres una tecla sin pensar, podrás dedicar la atención a la música.',
    sec: [
      ['Dos sistemas de nombres', 'En español usamos **Do Re Mi Fa Sol La Si**. En inglés y en los cifrados se usa **C D E F G A B**. La correspondencia es fija: Do = C, Re = D, Mi = E, Fa = F, Sol = G, La = A, Si = B. El alfabeto inglés empieza en La: por eso La es A.'],
      ['El número de la octava', 'El número cambia en cada **Do**, no en cada La. Después de B3 viene C4. En esta app el Do central es C4, la llamada notación científica. Yamaha usa otra: en su manual es C3. Si comparas con el manual, resta uno.'],
      ['Registros', 'Hablamos de registro **grave** (izquierda), **medio** (centro) y **agudo** (derecha). No hay una frontera exacta: es una manera de situarse.'],
    ],
    patron: 'Siete letras, en ciclo: después de Si vuelve Do. Cada 12 teclas se repite el dibujo completo y el nombre.',
    matiz: [['convencion', 'En algunos países de Europa la tecla Si se llama H y la B designa Si♭. En esta app B siempre es Si.'], ['excepcion', 'El último Do de tu teclado no completa una octava: cierra el dibujo.']],
    oye: [['Las siete blancas y el Do que cierra', 'C4 D4 E4 F4 G4 A4 B4 C5:2'], ['El mismo Do en cinco octavas', 'C2 C3 C4 C5 C6']],
    explora: 'En la escena toca teclas al azar y di su nombre antes de que aparezca. Apaga «Nombres» cuando aciertes varias seguidas.',
    guia: [['nota_tecla', { de: 60, a: 71 }], ['encontrar', { de: 60, a: 71 }]], sola: [['nota_tecla', { de: 48, a: 83 }], ['encontrar', {}]],
    piano: 'Di en voz alta una nota, búscala en todas las octavas de tu Yamaha y tócala de izquierda a derecha. Hazlo con las siete.',
    q: [
      ['El manual de Yamaha habla de C3 y esta app de C4. ¿Es la misma tecla?', ['Sí: el Do central con otra numeración', 'No: hay una octava de diferencia real', 'Depende de la voz elegida'], 0, 'Cambia la etiqueta, no la tecla.'],
      ['¿Qué nota viene justo después de B3?', ['B4', 'C3', 'C4'], 2, 'El número sube en cada Do.'],
    ],
  });
  L('mapa_negras', 'El mapa de los grupos de 2 y 3 negras', {
    dia: 3, comp: 'notas_teclado orientacion', por: 'Las negras se sienten con los dedos. Son la referencia que te permitirá dejar de buscar con los ojos.',
    sec: [
      ['No cuentes desde la orilla', 'Contar teclas desde el Do más grave es lento y se olvida. Busca el **grupo** más cercano y coloca la nota respecto a él. Son solo siete posiciones que memorizar, y se repiten en las cinco octavas.'],
      ['Primero la zona, luego el grupo, luego la tecla', 'Para encontrar un La4: ¿qué zona? La central. ¿Qué grupo? El de 3 negras. ¿Qué hueco? Entre la segunda y la tercera. Tres decisiones pequeñas en vez de una grande.'],
    ],
    patron: 'Grupo de 2: Do–Re–Mi alrededor. Grupo de 3: Fa–Sol–La–Si alrededor. Tres blancas para el primero, cuatro para el segundo.',
    matiz: [['contexto', 'Mirar el teclado no está prohibido: los pianistas miran en los saltos grandes. Lo que buscas es **no depender** de mirar.']],
    oye: [['Todos los Fa', 'F2 F3 F4 F5 F6'], ['Los dos grupos de negras', 'C#4 D#4 .:0.5 F#4 G#4 A#4']],
    explora: 'Gira la escena hasta ver el teclado desde arriba. Señala un Mi en cada octava usando solo los grupos.',
    guia: [['encontrar', { de: 48, a: 83 }], ['nota_tecla', {}]], sola: [['encontrar', { octava: true }, 'orientacion'], ['nota_tecla', { de: 36, a: 96 }]],
    piano: 'Con los ojos cerrados, pon la mano sobre las negras. Reconoce un grupo de 3, baja a Fa y comprueba mirando. Diez veces, en zonas distintas.',
    usa: { gimnasio: 'sniper', texto: 'Sniper Táctil lleva este mismo mapa a los ojos cerrados.' },
    q: [
      ['¿Qué blanca queda entre la segunda y la tercera negra del grupo de 3?', ['Sol', 'La', 'Si'], 1, 'Sol queda entre la primera y la segunda.'],
      ['¿Un buen pianista nunca mira el teclado?', ['Nunca', 'Mira cuando lo necesita, pero no depende de ello', 'Mira siempre'], 1, 'La meta es independencia, no una prohibición.'],
    ],
  });
  L('postura', 'Postura, peso y salud', {
    dia: 4, comp: 'postura', por: 'La tensión es el límite más común y el más evitable. Un cuerpo cómodo toca más parejo y puede practicar más años.',
    sec: [
      ['De la silla a la yema', 'Los pies sostienen, la espalda está alta sin rigidez y los hombros caen. El **brazo** cuelga y su peso llega hasta la tecla. El **antebrazo** queda más o menos nivelado con el teclado. La **muñeca** es un puente flexible: ni hundida ni levantada.'],
      ['Tocar es soltar peso', 'Cada nota tiene tres momentos: **ataque** (la tecla baja), **apoyo** (usas solo el peso justo para que no suba) y **liberación** (sueltas). Seguir apretando después de que sonó no cambia nada: solo cansa.'],
      ['Una revisión de diez segundos', 'Antes de tocar: ¿respiro?, ¿mandíbula suelta?, ¿hombros abajo?, ¿muñeca móvil? Repítela cuando algo salga mal. A menudo el error de la nota empezó en el hombro.'],
      ['Cuándo parar', 'Cansancio leve es normal. **Dolor, hormigueo o adormecimiento no lo son**: detén la práctica, descansa y revisa tu postura. Si vuelve, consulta a un profesional de la salud. Haz una pausa cada 20 o 25 minutos.'],
    ],
    patron: 'Peso del brazo + dedo firme + muñeca libre = sonido con poco esfuerzo. Si aprietas para sonar fuerte, falta peso o velocidad, no fuerza.',
    matiz: [['estilo', 'Hay varias escuelas: unas usan dedos más curvos y otras más estirados. Casi todas coinciden en evitar la rigidez. Esta app usa la curva natural como punto de partida.'], ['contexto', 'Los números de los dedos son iguales en todo el mundo hoy; algunas ediciones antiguas inglesas usaban × para el pulgar.']],
    explora: 'Mueve la altura de la muñeca en la escena. Mira a partir de qué punto la mano deja de verse como un arco.',
    guia: [['concepto']], sola: [['concepto']],
    piano: 'Levanta el brazo, déjalo caer sobre tus piernas y siente su peso. Repite dejando caer la mano sobre Do-Re-Mi-Fa-Sol sin apretar.',
    usa: { ejercicio: 'ejercicio_cinco_dedos', texto: 'Vigila los hombros en cada compás.' },
    q: [
      ['Ya sonó la nota. ¿Cuánta fuerza necesitas para mantenerla?', ['Toda la posible', 'Solo la justa para que la tecla no suba', 'Ninguna: hay que soltar'], 1, 'Apretar más no cambia el sonido.'],
      ['Sientes hormigueo en los dedos. ¿Qué haces?', ['Sigo despacio', 'Paro, descanso y reviso la postura', 'Cambio de ejercicio y sigo'], 1, 'El hormigueo es una señal de alto.'],
      ['Los hombros suben cuando tocas. ¿Qué revisas primero?', ['La altura de la silla y la respiración', 'El volumen del teclado', 'La digitación'], 0, 'Una silla baja obliga a subir los hombros.'],
      ['¿Cómo debe estar la muñeca?', ['Rígida y alta', 'Hundida bajo el teclado', 'Flexible, más o menos a la altura de la mano'], 2, 'Es un puente que se mueve.'],
    ],
  });
});
