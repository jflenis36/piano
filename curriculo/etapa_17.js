PianoStudio.etapa(17, 'Interpretación avanzada', 'Tomar decisiones de fraseo y estilo y saber defenderlas.', (L) => {
  L('fraseo', 'Fraseo: hacer hablar una línea', {
    comp: 'expresion', meta: 'Decidir adónde va cada frase y cómo respira.',
    por: 'Es la diferencia entre leer un poema y recitarlo.',
    sec: [
      ['Dirección', 'Cada [[frase]] va hacia un punto. Suele ser una nota larga, aguda, disonante o en tiempo fuerte. Encuéntralo y decide si llegas creciendo o conteniendo.'],
      ['Tensión y descanso', 'Una disonancia pesa más que su resolución: apoya la primera y suelta la segunda. Ese «suspiro» aparece en cientos de obras.'],
      ['Respirar', 'Entre frases, levanta un poco la muñeca, como quien toma aire. Dura casi nada y ordena todo. Los cantantes no tienen opción; tú tienes que recordarlo.'],
      ['Repetir no es copiar', 'Si algo suena dos veces igual, decide por qué: ¿eco?, ¿insistencia?, ¿cambio de luz? Una repetición sin intención suena a máquina.'],
      ['Escucha crítica', 'Compara dos grabaciones de la misma obra. No busques cuál es «mejor»: anota tres decisiones distintas y qué efecto producen.'],
    ],
    patron: 'Adónde voy, cómo llego, cómo suelto, dónde respiro.',
    matiz: [['contexto', 'Las ligaduras de expresión a veces indican fraseo y a veces solo legato. Hay que deducirlo de la época y del contexto.']],
    escena: { tipo: 'postura' }, pruebas: [],
    oye: [['Plano', 'E4:1 G4:1 C5:2 B4:1 A4:1 G4:2', 80], ['Con dirección', 'E4?:1 G4:1 C5!:2/1.9 B4:1 A4?:1 G4?:2', 80], ['Suspiro: apoyo y soltar', 'F4!:1/1.02 E4?:1/.8 D4!:1/1.02 C4?:1/.8', 72]],
    explora: 'Canta la frase con dirección y luego intenta llegar al Do agudo susurrando.',
    guia: [['dinamica_oido', {}], ['concepto']], sola: [['dinamica_oido', {}], ['concepto'], ['signo', { grupo: 'expresion' }]],
    piano: 'Elige ocho compases de tu repertorio. Marca cumbre y respiraciones. Tócalos de dos maneras distintas y grábalas.',
    usa: { obra: 'cancion_gymnopedie_1', texto: 'Decide la cumbre de la primera frase larga.' },
    q: [['En una disonancia que se resuelve, ¿cuál se apoya?', ['La resolución', 'La disonancia', 'Las dos igual'], 1, 'Luego se suelta.'], ['Una frase se repite idéntica en la partitura. ¿Qué haces?', ['Copio exactamente siempre', 'Decido una intención para la repetición', 'La omito'], 1, 'Incluso «igual» puede ser una decisión.'], ['Comparar dos grabaciones sirve para…', ['Saber cuál imitar', 'Descubrir decisiones posibles', 'Aprender las notas'], 1, 'Escucha qué hacen distinto.']],
  });
  L('estilos_epocas', 'Estilos y épocas', {
    comp: 'estilos', meta: 'Situar una obra y ajustar tu manera de tocar.',
    por: 'La misma señal, un punto o un *forte*, pide cosas distintas según quién la escribió.',
    sec: [
      ['Barroco (aprox. 1600–1750)', 'Bach, Händel, Scarlatti. Clave y órgano: el clave no cambia de volumen con la fuerza del dedo. Voces independientes, pulso estable, articulación clara, adornos. Poco pedal.'],
      ['Clasicismo (aprox. 1750–1820)', 'Haydn, Mozart, el primer Beethoven. Frases equilibradas, melodía con acompañamiento, contrastes nítidos. Se afianza el fortepiano, más ligero que el piano actual.'],
      ['Romanticismo (aprox. 1820–1900)', 'Chopin, Schumann, Liszt, Brahms. Pedal, rubato, armonía cromática y sonido amplio. Piezas breves de carácter: nocturnos, preludios, baladas.'],
      ['Desde 1900', 'Debussy y Ravel: color, modos, pedal que mezcla. Satie: sencillez deliberada. Bartók: folclore y ritmo. Jazz: improvisación y swing. Después, minimalismo, cine y música popular, con sus propias normas.'],
      ['Géneros', 'Clásica, jazz, pop, rock, folclore o cine no son niveles de calidad. Cada uno pone lo importante en un lugar: la partitura, el *groove*, la improvisación, la voz.'],
    ],
    patron: 'Pregunta: ¿para qué instrumento se escribió?, ¿qué daba por sabido el compositor?, ¿dónde está lo importante?',
    matiz: [['simplificacion', 'Las fechas son convenciones. Beethoven es clásico y romántico; Debussy rechazaba la etiqueta de impresionista.'], ['estilo', 'Tocar Bach en piano ya es una adaptación. Hay versiones con pedal y sin él; lo importante es un motivo coherente.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    explora: 'Escucha un minuto de Scarlatti, uno de Chopin y uno de Debussy. Anota volumen, pedal y pulso.',
    guia: [['concepto']], sola: [['concepto']],
    piano: 'Toca ocho notas cualesquiera «a lo Bach» (claras, sin pedal, pulso firme) y «a lo Chopin» (unidas, flexibles, con forma).',
    usa: { obra: 'cancion_preludio_bach', texto: 'Decide cuánto unir y cuánto contrastar.' },
    q: [
      ['¿Por qué Bach casi no escribió dinámicas para el clave?', ['Las olvidó', 'El clave no cambia de volumen con la fuerza del dedo', 'Estaban prohibidas'], 1, 'Además, se confiaba en el criterio del intérprete.'],
      ['Nocturnos, preludios y baladas breves son típicos del…', ['Barroco', 'Romanticismo', 'Renacimiento'], 1, 'Chopin, Schumann, Liszt.'],
      ['¿Quién es barroco?', ['Scarlatti', 'Brahms', 'Satie'], 0, 'Contemporáneo de Bach.'],
      ['¿Quién usa el pedal como mezcla de colores?', ['Haydn', 'Debussy', 'Händel'], 1, 'Hacia 1900.'],
      ['Frases equilibradas y contrastes nítidos describen sobre todo al…', ['Clasicismo', 'Minimalismo', 'Barroco'], 0, 'Haydn y Mozart.'],
      ['Las fronteras entre épocas son…', ['Exactas', 'Convenciones útiles', 'Iguales en todos los países'], 1, 'Muchos compositores están en dos.'],
      ['En el jazz, lo escrito suele ser…', ['Todo lo que se toca', 'Un punto de partida para improvisar', 'Solo la letra'], 1, 'Melodía y cifrado bastan.'],
    ],
  });
});
