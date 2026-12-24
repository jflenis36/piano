PianoStudio.etapa(2, 'Orientación y fundamentos', 'Moverte por todo el teclado, medir distancias y nombrar cualquier tecla.', (L) => {
  L('tonos_semitonos', 'Semitonos y tonos', {
    dia: 13, comp: 'semitonos', por: 'El semitono es la regla con la que se miden escalas, intervalos y acordes. Todo lo que construyas después se cuenta así.',
    sec: [
      ['Cómo contar sin equivocarte', 'Pon un dedo en la primera tecla y **no la cuentes**. Cuenta «uno» en la tecla pegada, sea del color que sea, y sigue hasta llegar. De Do a Mi: Do♯ (1), Re (2), Re♯ (3), Mi (4). Cuatro semitonos.'],
      ['Tono y semitono tienen dos usos', '«Tono» también se usa en el habla para «altura» o «tonalidad» («está en tono de Sol»). Aquí, cuando midamos, un [[tono]] será siempre dos [[semitono|semitonos]].'],
    ],
    patron: 'Semitono: tecla pegada. Tono: una tecla en medio. Octava: doce semitonos.',
    matiz: [['contexto', 'El semitono es la distancia más pequeña **del piano**. La voz, el violín o la música árabe e india usan distancias menores.']],
    oye: [['Semitono y tono', 'E4 F4 .:1 F4 G4'], ['Doce semitonos: una octava', 'C4:.5 C#4:.5 D4:.5 D#4:.5 E4:.5 F4:.5 F#4:.5 G4:.5 G#4:.5 A4:.5 A#4:.5 B4:.5 C5:2']],
    explora: 'Marca dos teclas cualesquiera en tu Yamaha y calcula la distancia antes de contar con el dedo.',
    guia: [['semitonos', { max: 2 }], ['semitonos', { max: 4 }]], sola: [['semitonos', { max: 7 }]],
    piano: 'Desde cada tecla blanca, toca la que está un semitono arriba y la que está un tono arriba. Fíjate en Mi y en Si.',
    usa: { ejercicio: 'ejercicio_cromatico', texto: 'Una fila de semitonos con ambas manos.' },
    q: [['¿Cuántos semitonos hay de Re a Fa♯?', ['3', '4', '5'], 1, 'Re♯, Mi, Fa, Fa♯.'], ['Un violín puede tocar distancias menores que un semitono. ¿Y tu piano?', ['También', 'No: sus teclas dan 12 alturas fijas por octava', 'Solo en las negras'], 1, 'El semitono es el límite del teclado, no de la música.']],
  });
  L('alteraciones', 'Sostenidos, bemoles y enarmonía', {
    dia: 14, comp: 'alteraciones', por: 'Un mismo sonido puede escribirse de varias maneras. Elegir bien el nombre es lo que hace legible una partitura.',
    sec: [
      ['Por qué no basta un solo nombre', 'Dos notas que comparten tecla pero no nombre son [[enarmonia|enarmónicas]]: Fa♯ y Sol♭. En el piano suenan igual. El nombre dice **qué papel cumplen**: Fa♯ quiere subir a Sol; Sol♭ suele bajar a Fa.'],
      ['Dobles alteraciones', 'El **doble sostenido** (𝄪) sube dos semitonos y el **doble bemol** (♭♭) los baja. Fa𝄪 se toca en la tecla Sol. Aparecen en tonalidades con muchas alteraciones, para respetar «una letra por grado». Leerlos es raro al principio y normal en música avanzada.'],
      ['Alteración de cortesía', 'Tras una alteración, la barra de compás la cancela. A veces el editor pone un becuadro de recordatorio, incluso entre paréntesis: es de **cortesía**, no cambia nada.'],
    ],
    patron: '♯ = +1 semitono, ♭ = −1, 𝄪 = +2, ♭♭ = −2, ♮ = nota natural. La letra se mantiene; se mueve la tecla.',
    matiz: [['regla', 'Una alteración accidental vale para esa nota, en esa octava, hasta el final del compás.'], ['contexto', 'En instrumentos sin teclas fijas, como el violín, Fa♯ y Sol♭ pueden afinarse un poco distinto.']],
    oye: [['Fa♯ que sube a Sol', 'E4 F#4 G4:2'], ['Sol♭ que baja a Fa', 'Ab4 Gb4 F4:2']],
    explora: 'Compara en la escena la misma negra con sus dos nombres. ¿Cambió la tecla?',
    guia: [['enarmonico', {}], ['encontrar', { negras: true }]], sola: [['enarmonico', { dobles: true }], ['encontrar', { negras: true }]],
    piano: 'Toca una negra y di sus dos nombres. Luego di uno y tócalo sin mirar.',
    q: [['¿Qué tecla toca Fa doble sostenido?', ['Fa♯', 'Sol', 'Sol♯'], 1, 'Fa más dos semitonos.'], ['Un becuadro entre paréntesis en el compás siguiente…', ['Cambia la nota', 'Es un recordatorio: no cambia nada', 'Pide repetir'], 1, 'Es una alteración de cortesía.'], ['¿Por qué se prefiere Fa♯ cuando la melodía va a Sol?', ['Suena más agudo', 'Porque muestra la dirección: sube a la letra siguiente', 'Es más corto de escribir'], 1, 'La escritura cuenta hacia dónde va la música.']],
  });
  L('orientacion', 'Encontrar sin mirar', {
    comp: 'orientacion', meta: 'Llegar a una nota en su octava exacta sin buscarla con los ojos.',
    por: 'Mientras lees una partitura, los ojos están ocupados. Las manos necesitan su propio mapa.',
    sec: [
      ['El cuerpo tiene un mapa', 'Sabes dónde está tu nariz con los ojos cerrados. Ese sentido se llama **propiocepción** y se entrena. En el piano se apoya en tres cosas: el centro del cuerpo, el tacto de las negras y la memoria de la distancia entre los dedos.'],
      ['Siéntate siempre igual', 'Pon el ombligo frente a la misma tecla (por ejemplo, Mi4) y a la misma distancia. Si la silla cambia cada día, el mapa se borra.'],
      ['Anticipar', 'La mano debe salir hacia la tecla **antes** de que toque sonar. Practica así: toca una nota, viaja a la siguiente, apóyate sin tocar, comprueba y solo entonces toca.'],
      ['Tres niveles', 'Primero mira y toca. Después mira, cierra los ojos y toca. Al final, toca y luego comprueba. Si fallas dos seguidas, vuelve un nivel: el error repetido también se aprende.'],
    ],
    patron: 'Zona, grupo de negras, tecla. En ese orden y con los dedos rozando las negras.',
    matiz: [['contexto', 'En saltos de más de una octava casi todo el mundo mira. Mira **el destino**, no la mano que se va.']],
    escena: { tipo: 'teclado', grupos: true, marcas: [36, 48, 60, 72, 84, 96] }, pruebas: [{ rotulo: 'Todos los Do', marcas: [36, 48, 60, 72, 84, 96] }, { rotulo: 'Todos los Fa', marcas: [41, 53, 65, 77, 89] }, { rotulo: 'Todos los La', marcas: [45, 57, 69, 81, 93] }],
    oye: [['Do central y sus vecinos de octava', 'C4:1 C3:1 C4:1 C5:1']],
    explora: 'Elige un Do en la escena, cierra los ojos, imagina dónde queda el siguiente y ábrelos.',
    guia: [['encontrar', { octava: true, de: 48, a: 83 }], ['nota_tecla', { negras: true }]], sola: [['encontrar', { octava: true, negras: true }], ['nota_tecla', { negras: true, de: 36, a: 96 }]],
    piano: 'Alterna Do central y una nota lejana elegida al azar, diez veces. Primero mirando, luego sin mirar.',
    usa: { gimnasio: 'sniper', texto: 'Pasa a «Modo Ojos Cerrados».' },
    q: [['Fallas dos veces seguidas con los ojos cerrados. ¿Qué conviene?', ['Insistir más rápido', 'Volver a un nivel más fácil y repetir bien', 'Cambiar de voz'], 1, 'Lo que repites es lo que grabas.'], ['En un salto grande, ¿adónde miras?', ['A la mano que sale', 'A la tecla de llegada', 'Al techo'], 1, 'La vista guía el aterrizaje.']],
  });
});
