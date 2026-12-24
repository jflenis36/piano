PianoStudio.etapa(13, 'Lectura y análisis avanzado', 'Entender cómo está construida una pieza y usarlo para aprenderla y tocarla mejor.', (L) => {
  L('formas', 'Formas musicales', {
    comp: 'forma', meta: 'Reconocer binaria, ternaria, rondó, variaciones, sonata y canción.',
    por: 'La forma es el mapa del viaje. Si sabes en qué sección estás, sabes cuánto tocar y cuánto guardar.',
    sec: [
      ['Binaria y ternaria', '**Binaria**: A B. Muy común en danzas barrocas, con cada parte repetida; la A suele alejarse y la B, volver. **Ternaria**: A B A, contraste y regreso. Un nocturno de Chopin suele ser ternario.'],
      ['Rondó y variaciones', '**Rondó**: A B A C A, el estribillo siempre vuelve. **Variaciones**: el mismo tema con distinto ritmo, adorno, modo o textura; la armonía suele permanecer.'],
      ['Sonata', '**Exposición**: dos ideas en dos tonalidades. **Desarrollo**: se fragmentan y viajan. **Reexposición**: vuelven las dos, ahora en casa. Lo esencial es el conflicto de tonalidades y su solución. «Sonata» también nombra una obra de varios movimientos.'],
      ['Canción', '**Verso**: cambia la letra. **Preestribillo**: sube la tensión. **Estribillo**: se repite y se recuerda. **Puente**: contraste antes del último estribillo. En el jazz es común AABA de 32 compases.'],
    ],
    patron: 'Escucha tres cosas: ¿qué vuelve?, ¿qué cambia?, ¿dónde está la tonalidad?',
    matiz: [['simplificacion', 'Las formas son descripciones hechas después, no moldes. Muchas obras mezclan dos o no encajan en ninguna.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['A B A en miniatura', 'C4 E4 G4 E4 D4 C4:2 .:1 A3 C4 E4 C4 B3 A3:2 .:1 C4 E4 G4 E4 D4 C4:2', 112]],
    explora: 'Escucha una canción favorita y escribe sus secciones con letras.',
    guia: [['forma', {}], ['concepto']], sola: [['forma', {}], ['concepto']],
    piano: 'Inventa dos ideas de dos compases (A y B) y toca A B A. En la vuelta, cambia un detalle.',
    q: [['En la reexposición de una sonata, el segundo tema suele estar…', ['En otra tonalidad', 'En la tonalidad principal', 'En silencio'], 1, 'Así se resuelve el conflicto.'], ['¿Qué parte de una canción se repite con la misma letra?', ['El verso', 'El estribillo', 'El puente'], 1, 'Por eso es la que se recuerda.'], ['En unas variaciones, lo que suele permanecer es…', ['La armonía o el esquema del tema', 'El tempo exacto', 'El volumen'], 0, 'Sobre esa base se transforma el resto.'], ['A B A C A es…', ['Rondó', 'Ternaria', 'Sonata'], 0, 'A vuelve una y otra vez.']],
  });
  L('analizar', 'Analizar una pieza real', {
    comp: 'analisis', meta: 'Hacer un análisis útil para tocar, no solo para nombrar.',
    por: 'Analizar bien ahorra práctica: descubres que sesenta compases son seis ideas.',
    sec: [
      ['Las cinco capas', '1. **Forma**: ¿cuántas secciones? 2. **Tonalidad y armonía**: ¿dónde está la casa y dónde se aleja? 3. **Melodía**: ¿qué motivo se repite? 4. **Textura y ritmo**: ¿qué hace cada mano? 5. **Intención**: ¿dónde está la cumbre?'],
      ['Bach: Preludio en Do, BWV 846', 'Casi todo es **un solo patrón** de arpegio, un acorde por compás. No hay melodía cantable: la historia la cuenta la armonía. Reduce cada compás a un bloque y tócalo así. Observa cómo la tensión crece antes de volver a Do.'],
      ['Satie: Gymnopédie n.º 1', 'Dos acordes de séptima mayor que se balancean durante compases: Sol y Re. La melodía entra tarde y flota. Armadura de Re mayor, 3/4, bajo en el primer tiempo y acorde en el segundo. La dificultad no son las notas: es el equilibrio.'],
      ['De la observación a la decisión', 'Cada hallazgo debe terminar en un «por eso». «El patrón se repite, **por eso** memorizo acordes.» «El bajo cae en el 1, **por eso** lo apoyo.» Si no hay «por eso», todavía es una lista.'],
    ],
    patron: 'Observo → explico → decido cómo tocarlo.',
    matiz: [['contexto', 'Dos análisis distintos pueden ser válidos. Lo que se exige es que se apoyen en lo que está escrito.'], ['simplificacion', 'El análisis automático de la app **estima** tonalidad y acordes a partir de las notas. Úsalo como hipótesis y compruébalo.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    explora: 'En Repertorio, abre el Preludio de Bach, pulsa «Analizar» y mira los acordes compás por compás.',
    guia: [['concepto']], sola: [['concepto']],
    piano: 'Toca los ocho primeros compases del Preludio como acordes en bloque, uno por compás.',
    usa: { obra: 'cancion_preludio_bach', texto: 'Primero en bloques; después, el patrón.' },
    q: [
      ['El Preludio en Do de Bach se reduce bien a…', ['Un acorde por compás', 'Una melodía con letra', 'Dos ritmos simultáneos'], 0, 'Es un arpegio sostenido por la armonía.'],
      ['En la Gymnopédie n.º 1 el bajo cae…', ['En el primer tiempo', 'En el segundo', 'En el tercero'], 0, 'Y el acorde, en el segundo.'],
      ['¿Cuándo es útil un análisis?', ['Cuando nombra todos los acordes', 'Cuando cambia cómo estudias o tocas', 'Cuando es largo'], 1, 'Busca el «por eso».'],
      ['La app dice «probablemente Re mayor». ¿Qué haces?', ['La doy por segura', 'Compruebo armadura, reposos y final', 'La ignoro'], 1, 'Es una estimación.'],
      ['Descubres que una sección es A repetida con otro final. ¿Qué estudias?', ['Todo desde cero', 'Solo lo que cambia', 'Nada'], 1, 'Analizar ahorra trabajo.'],
    ],
  });
  L('lectura_avanzada', 'Leer música más densa', {
    comp: 'adicionales analisis', meta: 'Reconocer acordes, patrones y cambios de clave de un vistazo.',
    por: 'A partir de aquí ya no lees notas: lees bloques.',
    sec: [
      ['Leer acordes por su forma', 'Tres notas apiladas iguales: posición fundamental. Hueco arriba: primera inversión. Hueco abajo: segunda. Lee la nota de abajo y la forma; el resto se deduce.'],
      ['Leer por armonía', 'Si reconoces que el compás es «Sol con séptima», ya sabes cuáles notas esperar y solo confirmas. La teoría acelera los ojos.'],
      ['Cambios de clave y de compás', 'Una clave pequeña a mitad de pentagrama vale desde ahí. Un cambio de compás se anuncia al final de la línea anterior. Búscalos en el escaneo previo y márcalos.'],
      ['Reducir', 'Cuando hay demasiadas notas, conserva el bajo en los tiempos fuertes y la melodía. Es lo que hace un pianista al leer en un ensayo.'],
    ],
    patron: 'Escanear → agrupar → anticipar → simplificar si hace falta → no parar.',
    matiz: [['contexto', 'Reducir es legítimo leyendo, no estudiando: después hay que aprender lo escrito.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['Pasaje completo y su reducción', 'C3+E4:.5 G3:.5 E3+G4:.5 G3:.5 F3+A4:.5 C4:.5 G3+B4:.5 D4:.5 C3+C5:2 .:1 C3+E4:2 F3+A4:1 G3+B4:1 C3+C5:2', 72]],
    explora: 'Abre cualquier partitura y di en voz alta solo las formas: fundamental, primera, segunda.',
    guia: [['acorde_ver', { tipos: ['', 'm'], nivel: 1, inversiones: [0, 1, 2] }, 'triadas'], ['nota_pentagrama', { clave: 'sol', de: 25, a: 43, alteradas: true }, 'adicionales']], sola: [['acorde_ver', { tipos: ['', 'm'], nivel: 2, inversiones: [0, 1, 2], clave: 'fa' }, 'triadas'], ['leer_tecla', { clave: 'fa', de: 14, a: 30, alteradas: true }, 'adicionales'], ['error_oido', {}, 'errores_oido']],
    piano: 'Lee dos compases nuevos tocando solo bajo y melodía. Después, completos.',
    usa: { gimnasio: 'lectura', dif: 2, manos: 'LR', texto: 'Con alteraciones y saltos fuera de patrón.' },
    q: [['Leyendo en un ensayo, no llegas a todas las notas. ¿Qué conservas?', ['Las notas interiores', 'Bajo y melodía', 'Solo los adornos'], 1, 'Sostienen la música.', 'analisis'], ['En una tríada escrita hay un hueco mayor arriba. ¿Qué es?', ['Fundamental', 'Primera inversión', 'Segunda inversión'], 1, 'La cuarta queda arriba.', 'inversiones'], ['Aparece una clave pequeña a mitad del compás. Vale…', ['Solo para esa nota', 'Desde ese punto', 'Desde la línea siguiente'], 1, 'Hasta que otra la cambie.', 'analisis']],
  });
});
