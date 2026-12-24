PianoStudio.etapa(7, 'Tonalidades', 'Leer cualquier armadura, moverte entre tonalidades y distinguir mayor de menor.', (L) => {
  L('sol_mayor', 'Sol mayor y la armadura', {
    dia: 17, comp: 'armaduras escala_mayor escalas_tecnica', por: 'La tonalidad te dice qué notas esperar. Cuando algo se sale, lo notas: ahí suele estar lo interesante.',
    sec: [
      ['Tonalidad no es solo escala', 'La **escala** es la lista de notas ordenadas. La **tonalidad** es un sistema de relaciones alrededor de una casa. Una pieza en Sol mayor puede usar notas de fuera sin dejar de estar en Sol mayor.'],
      ['Leer una armadura', 'La [[armadura]] vale para **todas** las octavas y para toda la pieza, hasta que otra la cambie. Los sostenidos aparecen siempre en este orden: Fa Do Sol Re La Mi Si.'],
      ['El atajo de los sostenidos', 'El último sostenido es la sensible. Sube un semitono y tienes la tonalidad mayor: último Fa♯, Sol mayor.'],
    ],
    patron: 'Con sostenidos: último sostenido + un semitono = tónica mayor.',
    matiz: [['excepcion', 'La misma armadura sirve para una mayor y una menor. Con un Fa♯ puedes estar en Sol mayor o en Mi menor: mira la nota de reposo y el final.']],
    oye: [['Sol mayor con Fa♯… y con Fa natural', 'G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F#5:.5 G5:1.5 G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F5:.5 G5:2']],
    explora: 'Compara los dos finales del ejemplo. ¿Cuál llega a casa con más fuerza?',
    guia: [['armadura', { nivel: 1 }], ['escala_falta', { nivel: 1 }, 'escala_mayor']], sola: [['armadura', { nivel: 2 }], ['escala_construir', { nivel: 1 }, 'escala_mayor']],
    piano: 'Toca una melodía inventada en Sol mayor con cinco dedos y luego extiéndela hasta Fa♯-Sol.',
    usa: { ejercicio: 'ejercicio_escala_sol', texto: 'La escala con su digitación.' },
    q: [['La armadura tiene Fa♯. ¿Un Fa grave de la mano izquierda se altera?', ['Sí: vale en todas las octavas', 'No: solo en clave de Sol', 'Solo en el primer compás'], 0, 'La alteración accidental, en cambio, vale solo en su octava y compás.'], ['El último sostenido es Sol♯. ¿Qué tonalidad mayor es?', ['Sol', 'La', 'Mi'], 1, 'Sol♯ más un semitono.']],
  });
  L('fa_mayor', 'Fa mayor y los bemoles', {
    dia: 18, comp: 'armaduras escala_mayor', por: 'Los bemoles no son «difíciles»: solo llegan más tarde en los métodos.',
    sec: [
      ['El orden al revés', 'Los bemoles aparecen en orden inverso a los sostenidos: Si Mi La Re Sol Do Fa.'],
      ['El atajo de los bemoles', 'El **penúltimo** bemol da nombre a la tonalidad mayor. Con Si♭ y Mi♭: Si♭ mayor. Con un solo bemol no hay penúltimo: esa se memoriza, es Fa mayor.'],
    ],
    patron: 'Con bemoles: penúltimo bemol = tónica mayor. Un bemol = Fa.',
    matiz: [['convencion', 'El orden de escritura es fijo aunque la pieza use primero otro bemol. Así la armadura se reconoce por su forma.']],
    oye: [['Fa mayor', 'F4:.5 G4:.5 A4:.5 Bb4:.5 C5:.5 D5:.5 E5:.5 F5:2']],
    explora: 'Recita los sostenidos y léelos al revés: ya tienes los bemoles.',
    guia: [['armadura', { nivel: 2 }], ['escala_falta', { nivel: 2 }, 'escala_mayor']], sola: [['armadura', { nivel: 3 }], ['escala_construir', { nivel: 2 }, 'escala_mayor']],
    piano: 'Toca Do mayor y Fa mayor seguidas. Solo una nota cambia: encuéntrala con los ojos cerrados.',
    usa: { ejercicio: 'ejercicio_escala_fa', texto: 'Con la digitación propia de Fa.' },
    q: [['Bemoles: Si♭, Mi♭ y La♭. ¿Tonalidad mayor?', ['La♭', 'Mi♭', 'Si♭'], 1, 'El penúltimo.'], ['¿Cuál es el primer bemol de cualquier armadura?', ['Si♭', 'Fa♭', 'Mi♭'], 0, 'Orden: Si Mi La Re Sol Do Fa.']],
  });
  L('circulo_quintas', 'El círculo de quintas', {
    dia: 19, comp: 'armaduras', por: 'Es el mapa de todas las tonalidades: muestra cuáles son vecinas y cuáles están lejos.',
    sec: [
      ['Cómo se construye', 'Sube una quinta justa y añades un sostenido: Do, Sol, Re, La, Mi, Si, Fa♯. Baja una quinta (o sube una cuarta) y añades un bemol: Do, Fa, Si♭, Mi♭, La♭, Re♭, Sol♭.'],
      ['Se cierra por enarmonía', 'Fa♯ mayor (6♯) y Sol♭ mayor (6♭) son las mismas teclas con otros nombres. Ahí se juntan los dos lados del [[circulo_quintas]].'],
      ['Vecinas', 'Dos tonalidades contiguas comparten seis de sus siete notas. Por eso pasar de Do a Sol suena natural y pasar de Do a Fa♯ sorprende.'],
    ],
    patron: 'Un paso a la derecha: +1 sostenido. Un paso a la izquierda: +1 bemol. Siete letras, doce sonidos, quince armaduras mayores escritas.',
    matiz: [['simplificacion', 'El círculo describe muy bien la música tonal. No todas las músicas del mundo se organizan así.']],
    oye: [['Vecina y lejana', 'C4+E4+G4:2 G3+D4+G4+B4:2 C4+E4+G4:2 F#4+A#4+C#5:3']],
    explora: 'Dibuja el círculo de memoria empezando por Do arriba. Comprueba contando sostenidos.',
    guia: [['armadura', { nivel: 3 }], ['vecina', { nivel: 2 }]], sola: [['armadura', { nivel: 4 }], ['vecina', {}]],
    piano: 'Toca las tónicas del círculo en orden, primero con quintas hacia arriba y luego con cuartas.',
    usa: { ejercicio: 'ejercicio_escala_re', texto: 'Dos sostenidos: el segundo paso del círculo.' },
    q: [['¿Cuántas notas comparten Do mayor y Sol mayor?', ['4', '6', '7'], 1, 'Solo cambia Fa por Fa♯.'], ['¿Cuántos sostenidos tiene La mayor?', ['2', '3', '4'], 1, 'Do, Sol (1), Re (2), La (3).']],
  });
  L('menores', 'Las tres escalas menores', {
    dia: 26, comp: 'escalas_menores', por: 'La mitad de la música que te emociona probablemente está en modo menor.',
    sec: [
      ['Natural', 'T s T T s T T. Son las notas de su [[relativa]] mayor empezando desde el sexto grado. Su séptimo está a un tono de la casa: tira poco.'],
      ['Armónica', 'Sube el séptimo para tener [[sensible]] y un acorde V **mayor** que empuje. A cambio deja un salto de tono y medio entre el 6 y el 7♯, con un sabor muy marcado.'],
      ['Melódica', 'Para suavizar ese salto al cantar, sube también el sexto. En la tradición clásica sube con 6 y 7 elevados y **baja como la natural**. En jazz se usa igual al subir que al bajar.'],
      ['No son tres tonalidades', 'La menor es una sola. Las tres escalas son versiones que se mezclan dentro de una misma pieza según haga falta.'],
    ],
    patron: 'El grado 3 menor define el modo. El 6 y el 7 son móviles: se suben cuando la música quiere llegar a la tónica.',
    matiz: [['excepcion', 'Las alteraciones del 6 y del 7 **no** van en la armadura: se escriben en cada compás. Un Sol♯ suelto en una pieza sin alteraciones es una pista fuerte de La menor.'], ['simplificacion', '«Menor = triste» es solo una costumbre: hay danzas menores muy enérgicas.']],
    oye: [['Natural', 'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:2'], ['Armónica', 'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F4:.5 G#4:.5 A4:2'], ['Melódica: sube y baja', 'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 F#4:.5 G#4:.5 A4:1 G4:.5 F4:.5 E4:.5 D4:.5 C4:.5 B3:.5 A3:2']],
    explora: 'Busca el salto grande de la armónica. ¿Entre qué teclas está?',
    guia: [['escala_construir', { tipos: ['menor'], nivel: 0 }], ['escala_oido', { tipos: ['mayor', 'menor'] }]], sola: [['escala_construir', { tipos: ['menor', 'armonica', 'melodica'], nivel: 1 }], ['escala_falta', { tipos: ['menor', 'armonica'], nivel: 1 }], ['escala_oido', { tipos: ['mayor', 'menor', 'armonica'] }]],
    piano: 'Toca las tres desde La y quédate en la que más te atrape. Inventa cuatro compases con ella.',
    usa: { ejercicio: 'ejercicio_la_menor_armonica', texto: 'Escucha el salto Fa–Sol♯.' },
    q: [['¿Para qué se sube el séptimo grado?', ['Para que sea más fácil', 'Para crear una sensible que tire a la tónica', 'Para cambiar de tonalidad'], 1, 'Y para que el V sea mayor.'], ['En una pieza sin armadura ves varios Sol♯. ¿Qué sospechas?', ['La menor', 'Fa mayor', 'Un error'], 0, 'Es la sensible de La.'], ['¿Qué grado decide si suena mayor o menor?', ['El 5', 'El 3', 'El 2'], 1, 'La tercera de la tónica.']],
  });
  L('relativas_transporte', 'Relativas, homónimas y transposición', {
    comp: 'transposicion armaduras', meta: 'Mover una idea a otra tonalidad sin cambiar lo que dice.',
    por: 'Cantantes con otra voz, instrumentos en otra afinación, una canción que te queda aguda: todo se resuelve transponiendo.',
    sec: [
      ['Relativa y homónima', 'La **relativa** comparte armadura y cambia de casa: Do mayor y La menor. La **homónima** (o paralela) comparte casa y cambia de armadura: Do mayor y Do menor. La relativa menor está una tercera menor por debajo.'],
      ['Pensar en grados', 'Una melodía Do-Re-Mi-Sol en Do mayor es 1-2-3-5. En Fa mayor es Fa-Sol-La-Do. Si guardas números, ya la sabes en todas las tonalidades.'],
      ['Tres maneras', 'Por **grados** (la más musical), por **intervalo** (mueves cada nota la misma distancia, cuidando su letra) o por **armadura** (escribes la nueva y corriges las accidentales).'],
      ['El botón no es lo mismo', 'La función Transpose de tu PSR-E383 cambia lo que **suena**, no lo que tocas. Es útil para acompañar; no enseña a transponer.'],
    ],
    patron: 'Lo que se conserva son los grados, los intervalos y el ritmo. Lo que cambia son las teclas.',
    matiz: [['excepcion', 'Una digitación cómoda en Do puede no servir en La♭: al transponer, revisa los dedos.'], ['contexto', 'Un saxofón alto que lee Do suena Mi♭. Para tocar juntos en Mi♭ mayor, el saxofonista lee en Do mayor.']],
    escena: { tipo: 'teclado', marcas: [60, 62, 64, 67] }, pruebas: [{ rotulo: '1-2-3-5 en Do', marcas: [60, 62, 64, 67] }, { rotulo: '1-2-3-5 en Fa', marcas: [65, 67, 69, 72] }, { rotulo: '1-2-3-5 en Re', marcas: [62, 64, 66, 69] }],
    oye: [['La misma idea en Do, Fa y Re', 'C4 D4 E4 G4 E4:2 .:.5 F4 G4 A4 C5 A4:2 .:.5 D4 E4 F#4 A4 F#4:2'], ['Do mayor y Do menor', 'C4+E4+G4:2 C4+Eb4+G4:2']],
    explora: 'Canta la idea del ejemplo desde una nota cualquiera, sin pensar en nombres.',
    guia: [['relativa', { nivel: 2 }, 'armaduras'], ['transponer', { nivel: 1 }, 'transposicion']], sola: [['relativa', { nivel: 3 }, 'armaduras'], ['transponer', { nivel: 2 }, 'transposicion']],
    piano: 'Toma cuatro notas de una melodía que conozcas y llévalas a tres tonalidades.',
    q: [['Relativa menor de Sol mayor:', ['Sol menor', 'Mi menor', 'Si menor'], 1, 'Una tercera menor por debajo.'], ['Do mayor y Do menor son…', ['Relativas', 'Homónimas', 'Enarmónicas'], 1, 'Misma tónica, distinta armadura.'], ['Si pulsas Transpose +2 y tocas Do mayor, ¿qué suena?', ['Do mayor', 'Re mayor', 'Si♭ mayor'], 1, 'Dos semitonos más arriba.']],
  });
  L('tonalidad_oido', 'Sentir la casa con el oído', {
    comp: 'tonalidad_oido', meta: 'Reconocer el modo y la función de cada nota dentro de una tonalidad.',
    por: 'Así sacas canciones de oído: no por nombres absolutos, sino por el papel de cada nota.',
    sec: [
      ['Encuentra el reposo', 'Pon una canción, detenla y canta la nota en la que «terminaría». Esa suele ser la tónica. Búscala en el teclado.'],
      ['Mayor o menor', 'Con la tónica encontrada, prueba encima una tercera mayor y una menor. Una encaja y la otra choca.'],
      ['Cada grado tiene gesto', '1 y 8: en casa. 3: estable y con color. 5: abierto. 2 y 6: de paso. 4: quiere bajar al 3. 7: quiere subir al 8. Es una descripción de la música tonal, no una ley de la naturaleza.'],
      ['Con qué se confunde', 'El 5 y el 1 se confunden porque ambos son estables. El 3 y el 6 también. Si dudas, resuelve: ¿necesita moverse o ya llegó?'],
    ],
    patron: 'Tónica, modo, grados. Siempre en ese orden.',
    matiz: [['excepcion', 'Muchas canciones terminan en el aire o no tienen una casa clara. No toda la música se deja etiquetar.']],
    escena: { tipo: 'teclado', marcas: [60] }, pruebas: [{ rotulo: 'Estables: 1, 3 y 5', marcas: [60, 64, 67] }, { rotulo: 'Inestables: 2, 4, 6 y 7', marcas: [62, 65, 69, 71] }],
    oye: [['4 baja a 3, 7 sube a 8', 'C4+E4+G4:2 F4:1 E4:2 B4:1 C5:2'], ['Frase sin final y con final', 'E4 D4 C4 D4 E4 G4 D4:2 .:1 E4 D4 C4 D4 E4 D4 C4:3', 100]],
    explora: 'Escucha la frase sin final y canta tú la nota que falta.',
    guia: [['modo_oido', {}], ['grado_oido', { grados: [1, 3, 5] }]], sola: [['modo_oido', {}], ['grado_oido', { grados: [1, 2, 3, 4, 5] }]],
    piano: 'Busca de oído la tónica de una canción que te guste y comprueba si es mayor o menor.',
    usa: { gimnasio: 'oido', texto: 'Oído Interno, con compases nuevos.' },
    q: [['¿Qué buscas primero al sacar una canción de oído?', ['Los acordes', 'La nota de reposo', 'La letra'], 1, 'Todo lo demás se mide desde ahí.'], ['El grado 4 suele querer…', ['Subir al 5 siempre', 'Bajar al 3', 'Quedarse'], 1, 'Está a un semitono del 3 en modo mayor.']],
  });
});
