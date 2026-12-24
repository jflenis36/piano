PianoStudio.etapa(9, 'Repertorio y lectura progresiva', 'Leer música nueva sin detenerte y estudiar una pieza con método.', (L) => {
  L('primera_vista', 'Lectura a primera vista', {
    dia: 29, comp: 'primera_vista contorno', por: 'Quien lee bien aprende una pieza en días y puede tocar con otros sin ensayar.',
    sec: [
      ['Dos actividades distintas', '**Estudiar** es detenerse y corregir. **Leer a primera vista** es seguir pase lo que pase. Si paras en cada error, entrenas a parar.'],
      ['Los ojos van delante', 'Al leer en voz alta miras la palabra siguiente mientras dices esta. En el piano es igual: intenta mirar medio compás por delante. Tapa con una hoja lo que ya estás tocando.'],
      ['La dosis', 'Cinco minutos diarios de música **fácil y nueva** valen más que una hora semanal. Fácil significa: aciertas alrededor de 9 de cada 10 notas.'],
      ['Si te pierdes', 'Salta al siguiente UNO. Mantén el pulso, aunque toques solo el bajo o la melodía.'],
    ],
    patron: 'Escanear (armadura, compás, tempo, lo más difícil), elegir velocidad lenta, contar un compás, no parar.',
    matiz: [['contexto', 'Una pieza ya tocada una vez deja de ser primera vista. Por eso el generador crea fragmentos nuevos cada vez.']],
    oye: [['Seguir con un error y parar', 'C4 D4 E4 F#4 G4 F4 E4 D4 C4:2 .:1 C4 D4 E4 F#4 .:1.5 F4 G4 F4 E4 D4 C4:2', 110]],
    explora: 'En el ejemplo hay una nota equivocada en ambas versiones. ¿Cuál molesta más?',
    guia: [['pasos', {}, 'contorno'], ['intervalo_ver', { numero: true, cuales: ['M2', 'M3', 'P4', 'P5'] }, 'contorno']], sola: [['pasos', { clave: 'fa' }, 'contorno'], ['pasos', {}, 'contorno'], ['error_oido', {}, 'errores_oido']],
    piano: 'Abre un fragmento nuevo, escanéalo veinte segundos y tócalo de principio a fin sin volver atrás.',
    usa: { gimnasio: 'lectura', dif: 1, manos: 'LR', texto: 'Fragmentos inéditos a dos manos.' },
    q: [['Fallas una nota leyendo a primera vista. ¿Qué haces?', ['Repito el compás', 'Sigo en el pulso', 'Empiezo de nuevo'], 1, 'Corregir es otra práctica.'], ['¿Qué material conviene?', ['El más difícil posible', 'Fácil y siempre nuevo', 'La misma pieza cada día'], 1, 'Se entrena la fluidez, no la fuerza.']],
  });
  L('estudiar_pieza', 'Cómo se estudia una pieza', {
    comp: 'memoria analisis', meta: 'Tener un plan que funcione con cualquier partitura.',
    por: 'Tocar de principio a fin una y otra vez es la forma más lenta de aprender.',
    sec: [
      ['Antes de tocar', 'Escúchala siguiendo la partitura. Marca secciones, repeticiones, tonalidad, compás y los **dos lugares más difíciles**. Empieza por ellos, no por el principio.'],
      ['Trozos con costura', 'Trabaja de dos a cuatro compases, y siempre incluye **la primera nota del trozo siguiente**. Si no, cada trozo sale bien y las uniones se caen.'],
      ['Lento de verdad', 'La velocidad correcta es aquella en la que no fallas. Sube 4 o 5 BPM cuando salga bien tres veces seguidas; si fallas dos, baja. Un error repetido también se aprende.'],
      ['Variar', 'Cambia ritmo, articulación, volumen o manos. Mezcla dos pasajes en vez de repetir uno veinte veces: se siente peor en el momento y se recuerda mejor al día siguiente.'],
      ['Final del día', 'Toca una vez la sección completa sin detenerte. Anota qué falló. Mañana empiezas por ahí.'],
    ],
    patron: 'Escuchar → mapear → lo difícil primero → manos separadas → juntas → costuras → tempo → de memoria.',
    matiz: [['contexto', 'Las manos por separado ayudan al principio. Si las separas demasiado tiempo, juntarlas cuesta más. Une pronto y muy lento.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    explora: 'Abre «Gymnopédie n.º 1» en Repertorio, pulsa «Analizar» y busca los compases que se repiten.',
    guia: [['memoria', { n: 3 }, 'memoria'], ['concepto', {}, 'analisis']], sola: [['memoria', { n: 4 }, 'memoria'], ['concepto', {}, 'analisis']],
    piano: 'Elige una pieza del Repertorio y escribe tu plan: secciones, dos lugares difíciles y tempo de partida.',
    usa: { obra: 'estudio_luz_de_noche', texto: 'Practica con bucle los compases más difíciles.' },
    q: [
      ['¿Por dónde empiezas una pieza nueva?', ['Por el primer compás siempre', 'Por los pasajes más difíciles, ya localizados', 'Por el final siempre'], 1, 'Son los que más tiempo necesitan.', 'analisis'],
      ['Cada trozo sale solo, pero al unirlos te caes. ¿Qué faltó?', ['Practicar las costuras', 'Tocar más fuerte', 'Más pedal'], 0, 'Incluye siempre la primera nota siguiente.'],
      ['Repites un pasaje veinte veces con el mismo error. ¿Qué ocurre?', ['Se corrige solo', 'Aprendes también el error', 'Nada'], 1, 'Baja la velocidad hasta que salga bien.'],
    ],
  });
  L('motivo_frase', 'Motivos, frases y formas breves', {
    comp: 'forma', meta: 'Ver la música en ideas y no en notas sueltas.',
    por: 'Entender dónde empieza y termina una idea te dice dónde respirar, qué memorizar y qué se repite.',
    sec: [
      ['Motivo', 'Un [[motivo]] es la idea más pequeña que se reconoce: unas pocas notas con un ritmo. Puede repetirse, subir, invertirse o alargarse.'],
      ['Frase', 'Una **frase** es una idea completa, como una oración. A menudo dura cuatro u ocho compases y termina en una cadencia.'],
      ['Pregunta y respuesta', 'Dos frases emparejadas forman un **periodo**: la primera (antecedente) queda abierta, a menudo en V; la segunda (consecuente) empieza igual y cierra en I.'],
      ['Formas breves', 'Con letras: **A A** repetición; **A A′** repetición variada; **A B** contraste; **A B A** ida y vuelta. La comilla indica «lo mismo con cambios».'],
    ],
    patron: 'Tres operaciones hacen casi toda la forma musical: repetir, variar y contrastar.',
    matiz: [['simplificacion', 'La frase de cuatro compases es muy común, no obligatoria. Hay frases de tres, cinco o siete.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['Pregunta y respuesta', 'E4 F4 G4 E4 D4 E4 D4:2 E4 F4 G4 E4 D4 B3 C4:2', 100], ['Un motivo y sus variantes', 'C4:.5 D4:.5 E4:1 D4:.5 E4:.5 F4:1 E4:.5 D4:.5 C4:1 C4:1 D4:1 E4:2', 92]],
    explora: 'Canta la respuesta antes de oírla. ¿Coincidió el final?',
    guia: [['forma', {}], ['concepto']], sola: [['forma', {}], ['concepto']],
    piano: 'Toca una frase de cuatro notas que quede abierta y otra que empiece igual y cierre en Do.',
    q: [['La primera frase termina en V y la segunda en I. Es…', ['Una modulación', 'Una pregunta con respuesta', 'Una síncopa'], 1, 'Antecedente y consecuente.'], ['A A′ B A tiene…', ['Cuatro ideas distintas', 'Dos ideas, una de ellas variada', 'Una sola idea'], 1, 'A y B; A′ es A con cambios.'], ['¿Qué es un motivo?', ['Una pieza entera', 'La idea reconocible más pequeña', 'El acorde final'], 1, 'Unas pocas notas con ritmo propio.'], ['¿Todas las frases duran cuatro compases?', ['Sí', 'Es frecuente, pero no obligatorio', 'Solo en clave de Sol'], 1, 'Cuatro es costumbre, no ley.']],
  });
  L('oido_partitura', 'Repetir de oído y cazar errores', {
    comp: 'melodia_oido errores_oido', meta: 'Tocar lo que oyes y notar cuándo no coincide con lo escrito.',
    por: 'Sin cable, tu oído es el único juez. Este entrenamiento es el que te hace autónomo.',
    sec: [
      ['Dictado melódico', 'Primera escucha: contorno (¿sube, baja, repite?). Segunda: primera y última nota. Tercera: los saltos. No intentes atrapar todo de golpe.'],
      ['Dictado rítmico', 'Escucha marcando el pulso y dibuja rayitas en cada tiempo. Después decide en qué rayita cayó cada sonido.'],
      ['Dictado armónico', 'Empieza por el **bajo**: cántalo. Luego decide si cada acorde es mayor o menor. Con esos dos datos quedan pocas opciones.'],
      ['Detectar errores', 'Mira el compás, imagínalo y **entonces** escucha. La diferencia entre lo que esperabas y lo que sonó es el error. Si no lo imaginas antes, no hay con qué comparar.'],
    ],
    patron: 'Contorno → extremos → saltos → comprobar tocando.',
    matiz: [['contexto', 'Repetir de oído y escribir lo que oyes son habilidades distintas. Aquí respondes en el teclado; para escribir, usa papel pautado.']],
    escena: { tipo: 'teclado', marcas: [60, 62, 64, 65, 67] }, pruebas: [],
    oye: [['Escucha el contorno', 'C4 E4 D4 F4 E4:2'], ['Bajo y acordes', 'C3+E4+G4:2 A2+E4+A4:2 F2+F4+A4:2 G2+D4+G4:2 C3+E4+G4:3']],
    explora: 'Canta solo el bajo del segundo ejemplo.',
    guia: [['dictado', { n: 3, saltos: 1 }, 'melodia_oido'], ['error_oido', {}, 'errores_oido']], sola: [['dictado', { n: 4, saltos: 2 }, 'melodia_oido'], ['error_oido', {}, 'errores_oido']],
    piano: 'Saca de oído los primeros compases de una melodía que conozcas bien.',
    usa: { gimnasio: 'oido', texto: 'Imagina el compás y después tócalo.' },
    q: [['En la primera escucha de un dictado conviene atrapar…', ['Todas las notas', 'El contorno general', 'El título'], 1, 'Después afinas los detalles.'], ['Para oír una progresión empiezas por…', ['El bajo', 'La nota más aguda', 'El pedal'], 0, 'Es la pista más informativa.']],
  });
});
