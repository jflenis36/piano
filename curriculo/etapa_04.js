PianoStudio.etapa(4, 'Lectura musical inicial', 'Relacionar cada nota escrita con su tecla y con su duración, en las dos claves.', (L) => {
  L('clave_sol', 'El pentagrama y la clave de Sol', {
    dia: 6, comp: 'clave_sol', por: 'Leer te da acceso a siglos de música sin depender de un video.',
    sec: [
      ['Faros en vez de frases', 'Hay quien memoriza frases para las líneas (Mi-Sol-Si-Re-Fa) y los espacios (Fa-La-Do-Mi). Sirven para comprobar, pero obligan a recitar. Los **faros** (Do4, Sol4, Do5) permiten leer por distancia, que es como se lee de verdad.'],
      ['Las dos coordenadas', 'Una nota dice dos cosas: **qué** (altura en el pentagrama) y **cuánto** (figura). Practica primero solo el qué, sin ritmo. Luego solo el cuánto, con una nota. Después júntalos.'],
      ['Sin colores', 'Esta app colorea las manos para ayudarte, pero una partitura real es negra. En la práctica sin ayuda no verás nombres en las teclas: es a propósito.'],
    ],
    patron: 'Cada paso en el papel es una tecla blanca. Líneas de abajo arriba: Mi Sol Si Re Fa. Espacios: Fa La Do Mi.',
    matiz: [['convencion', 'La clave de Sol suele ser para la mano derecha, pero cualquiera de las dos manos puede leer cualquiera de las claves.']],
    oye: [['Tus tres faros', 'C4:1 G4:1 C5:2'], ['Las cinco líneas', 'E4 G4 B4 D5 F5:2']],
    explora: 'Toca una nota del pentagrama en la escena y mira qué tecla se ilumina. Busca tus tres faros.',
    guia: [['nota_pentagrama', { clave: 'sol', de: 28, a: 33 }], ['leer_tecla', { clave: 'sol', de: 28, a: 33 }]], sola: [['nota_pentagrama', { clave: 'sol', de: 28, a: 38 }], ['leer_tecla', { clave: 'sol', de: 28, a: 38 }]],
    piano: 'Abre cualquier partitura de Repertorio en «Solo Pentagrama» y señala todos los Sol4 y Do5 de la primera página.',
    usa: { gimnasio: 'lectura', dif: 0, manos: 'R', texto: 'Lee fragmentos inéditos de cinco notas.' },
    q: [['¿Por qué usar faros y no recitar «Mi Sol Si Re Fa»?', ['Porque la frase es falsa', 'Porque leer por distancia es más rápido', 'Porque suena mejor'], 1, 'La frase es correcta, pero lenta.'], ['¿Qué nota está en el espacio más alto?', ['Do5', 'Mi5', 'Fa5'], 1, 'Espacios: Fa La Do Mi.']],
  });
  L('clave_fa', 'La clave de Fa y el gran pentagrama', {
    dia: 7, comp: 'clave_fa', por: 'La mano izquierda lleva la mitad de la música. Dejar esta clave para después es el atajo que más caro sale.',
    sec: [
      ['No traduzcas desde la clave de Sol', 'El truco de «leer como en Sol y mover dos notas» frena para siempre. Aprende sus propios faros: Do3, Fa3 y Do4.'],
      ['Leer dos pentagramas', 'Los ojos leen **en vertical**: qué suena a la vez, de abajo arriba. Después avanzan. Al principio lee el bajo, luego la melodía encima.'],
    ],
    patron: 'Líneas de abajo arriba: Sol Si Re Fa La. Espacios: La Do Mi Sol.',
    matiz: [['contexto', 'Existen más claves (Do en tercera para la viola, Do en cuarta para el chelo). Un pianista casi solo usa Sol y Fa.']],
    oye: [['Faros de la izquierda', 'C3:1 F3:1 C4:2'], ['Las cinco líneas', 'G2 B2 D3 F3 A3:2']],
    explora: 'Cambia entre «Clave de Sol», «Clave de Fa» y «Las dos». Sigue el Do central: siempre es la misma tecla.',
    guia: [['nota_pentagrama', { clave: 'fa', de: 21, a: 28 }], ['leer_tecla', { clave: 'fa', de: 21, a: 28 }]], sola: [['nota_pentagrama', { clave: 'fa', de: 18, a: 28 }], ['leer_tecla', { clave: 'fa', de: 18, a: 28 }]],
    piano: 'Lee solo la mano izquierda de «Amanecer» diciendo los nombres mientras tocas.',
    usa: { obra: 'estudio_amanecer', texto: 'Notas largas en las dos claves.' },
    q: [['¿Qué nota va en la línea de abajo en clave de Fa?', ['Mi', 'Sol', 'Fa'], 1, 'Sol2.'], ['Para leer dos pentagramas a la vez, los ojos van…', ['Primero toda la derecha y luego la izquierda', 'En vertical y después avanzan', 'Al azar'], 1, 'Lo que suena junto se lee junto.']],
  });
  L('pasos_saltos', 'Leer por pasos y saltos', {
    dia: 9, comp: 'contorno', por: 'Un lector rápido no reconoce más notas: reconoce más **distancias**.',
    sec: [
      ['El número del intervalo a simple vista', 'Línea a línea vecina, 3.ª. Línea a línea saltando una, 5.ª. Los impares (3, 5, 7) van de línea a línea o de espacio a espacio. Los pares (2, 4, 6, 8) cambian de línea a espacio.'],
      ['Lee en grupos', 'Busca trozos conocidos: tres pasos subiendo, un acorde roto, una nota que se repite. Cuatro notas en un vistazo valen más que cuatro vistazos.'],
    ],
    patron: 'Impar: mismo tipo de sitio (línea-línea). Par: cambia de línea a espacio.',
    matiz: [['simplificacion', 'El papel muestra el **número** del intervalo, no su tamaño exacto. Si es mayor o menor depende de la armadura y las alteraciones.']],
    oye: [['Pasos y luego saltos', 'C4 D4 E4 F4 G4:2 C4 E4 G4 E4 C4:2']],
    explora: 'Elige una nota en la escena y adivina qué tecla será la que está dos posiciones más arriba.',
    guia: [['pasos', {}], ['intervalo_ver', { numero: true, cuales: ['M2', 'M3', 'P5'] }]], sola: [['pasos', { clave: 'fa' }], ['intervalo_ver', { numero: true, cuales: ['M2', 'M3', 'P4', 'P5', 'P8'] }], ['pasos', {}]],
    piano: 'Lee un fragmento diciendo solo «sube paso, baja salto…», sin nombres de notas.',
    usa: { ejercicio: 'ejercicio_pasos_saltos', texto: 'Pasos y saltos en posición de Do.' },
    q: [['Una quinta escrita va…', ['De línea a espacio', 'De línea a línea o de espacio a espacio', 'Siempre fuera del pentagrama'], 1, 'Los números impares no cambian de tipo.'], ['¿Qué lee primero un buen lector?', ['Cada letra', 'El dibujo del grupo', 'Los números de los dedos'], 1, 'Igual que tú lees palabras, no letras.']],
  });
  L('lineas_adicionales', 'Líneas adicionales y cambios de octava', {
    comp: 'adicionales', meta: 'Leer notas fuera del pentagrama sin contar desde cero.',
    por: 'Las notas más graves y más agudas de tu Yamaha viven ahí.',
    sec: [
      ['El pentagrama continúa', 'Una [[linea_adicional]] es un trozo de línea que sigue la misma lógica: línea, espacio, línea. Encima del pentagrama de Sol: Sol5 (espacio), La5 (primera adicional), Si5, Do6 (segunda adicional).'],
      ['Más faros', 'Añade dos: **La5** en la primera línea adicional superior de Sol y **Mi2** en la primera adicional inferior de Fa. Con los Do de dos líneas (Do6 y Do2) tienes los extremos cubiertos.'],
      ['8va y 8vb', 'Para no apilar rayitas, se escribe **8va** encima con una línea de puntos: se toca una octava más arriba. **8vb** debajo: una octava más abajo. Se acaba donde termina la línea o donde dice *loco*.'],
      ['Altura escrita y altura que suena', 'En el piano coinciden. En otros instrumentos no: una guitarra suena una octava más grave de lo que se escribe, y un saxofón alto, una sexta mayor más grave. Son instrumentos **transpositores**.'],
    ],
    patron: 'Cada línea adicional cuenta igual que las demás. Lee por distancia desde el faro más cercano.',
    matiz: [['contexto', 'Si tu Yamaha tiene Transpose u Octave distinto de 0, lo que suena ya no coincide con lo escrito.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['La5 y Do6', 'A5:1 C6:2'], ['Mi2 y Do2', 'E2:1 C2:2']],
    explora: 'Recorre en la escena las notas de los extremos y cuenta cuántas rayitas lleva cada una.',
    guia: [['nota_pentagrama', { clave: 'sol', de: 26, a: 41 }], ['leer_tecla', { clave: 'fa', de: 16, a: 28 }]], sola: [['nota_pentagrama', { clave: 'sol', de: 25, a: 43, alteradas: true }], ['leer_tecla', { clave: 'fa', de: 14, a: 30, alteradas: true }]],
    piano: 'Toca Do6, La5, Mi2 y Do2 sin contar. Repite en desorden.',
    usa: { obra: 'cancion_gymnopedie_1', texto: 'El bajo de Satie baja a líneas adicionales.' },
    q: [['«8va» sobre un grupo de notas pide…', ['Tocarlas ocho veces', 'Tocarlas una octava más arriba', 'Tocarlas más rápido'], 1, 'Evita escribir muchas líneas adicionales.'], ['¿Qué nota va en la primera línea adicional encima de la clave de Sol?', ['Sol5', 'La5', 'Do6'], 1, 'Después de Fa5 (línea) viene Sol5 (espacio) y La5 (línea adicional).']],
  });
  L('signos', 'Lo que la partitura pide además de las notas', {
    comp: 'signos', meta: 'Entender dinámicas, articulaciones, tempo y carácter.',
    por: 'Dos personas pueden tocar las mismas notas y contar historias opuestas. Estos signos son la diferencia.',
    sec: [
      ['Volumen', 'De suave a fuerte: **pp, p, mp, mf, f, ff**. Son relativos: *forte* es fuerte **dentro de esta pieza**. Los reguladores ( < y > ) piden crecer o disminuir **poco a poco**.'],
      ['Articulación', 'Dice cómo se unen las notas. Curva: [[legato]], unidas. Punto encima o debajo: [[staccato]], cortas. Raya: *tenuto*, sostenida con apoyo. Ángulo (>): acento. No confundas el punto de staccato, encima de la cabeza, con el puntillo, a su derecha.'],
      ['Tempo', 'De lento a rápido: *Largo, Adagio, Andante, Moderato, Allegro, Presto*. *Ritardando* frena, *accelerando* acelera y *a tempo* vuelve. El calderón (𝄐) detiene el reloj hasta que el intérprete decide seguir.'],
      ['Carácter', '*Cantabile*, cantando; *dolce*, dulce; *espressivo*, con expresión; *leggiero*, ligero. No tienen un botón: son una intención que decide volumen, articulación y tiempo.'],
    ],
    patron: 'Pregunta a cada compás: ¿cuánto?, ¿cómo de unido?, ¿a qué velocidad?, ¿con qué carácter?',
    matiz: [['convencion', 'Se escriben en italiano por tradición. También verás alemán, francés o español.'], ['estilo', 'Bach casi no escribía dinámicas. Satie prefería frases como «lento y doloroso». Cada época espera cosas distintas del intérprete.']],
    escena: { tipo: 'postura' }, pruebas: [],
    oye: [['Legato y staccato', 'C4:1/1.05 D4:1/1.05 E4:1/1.05 F4:1/1.05 G4:2 C4:1/.2 D4:1/.2 E4:1/.2 F4:1/.2 G4:1/.2', 100], ['Crescendo y diminuendo', 'C4?:1 D4?:1 E4:1 F4!:1 G4!:1 F4:1 E4:1 D4?:1 C4?:2', 100]],
    explora: 'Oye cada ejemplo y dibuja en el aire la forma del volumen y de las uniones.',
    guia: [['signo', { grupo: 'dinamica' }], ['signo', { grupo: 'articulacion' }], ['signo', { grupo: 'tempo' }]], sola: [['signo', { grupo: 'dinamica' }], ['signo', { grupo: 'articulacion' }], ['signo', { grupo: 'tempo' }], ['signo', { grupo: 'expresion' }]],
    piano: 'Toca Do-Re-Mi-Fa-Sol de cuatro maneras: p legato, f legato, p staccato y f staccato.',
    usa: { ejercicio: 'ejercicio_dinamica', texto: 'De suave a fuerte sin mover el pulso.' },
    q: [['Un punto a la **derecha** de la cabeza de la nota…', ['Es staccato', 'Alarga la nota la mitad de su valor', 'Es un acento'], 1, 'Encima o debajo sería staccato.'], ['¿Forte tiene un volumen fijo?', ['Sí, en decibelios', 'No: es relativo a la pieza y a la sala', 'Solo en el piano'], 1, 'Se decide por contraste.'], ['¿Cuánto dura un calderón?', ['Siempre el doble', 'Lo que decida el intérprete según la música', 'Cuatro pulsos'], 1, 'El doble es solo una costumbre orientativa.']],
  });
  L('recorrido', 'Repeticiones, casillas, D.C., D.S. y coda', {
    comp: 'recorrido', meta: 'Seguir el camino de una partitura sin perderte.',
    por: 'Casi ninguna pieza se toca de corrido de la primera a la última línea.',
    sec: [
      ['Barras de repetición', 'Dos puntos junto a una barra doble abren (|:) y cierran (:|) lo que se toca dos veces. Si no hay barra de apertura, se vuelve al principio.'],
      ['Casillas', 'A veces el final cambia en la segunda vuelta. La casilla **1** se toca la primera vez; la segunda vez se salta y se entra en la **2**.'],
      ['Da Capo y Dal Segno', '**D.C.** es «desde el principio». **D.S.** es «desde el signo» 𝄋. Si dicen **al Fine**, terminas donde esté escrito *Fine*. Si dicen **al Coda**, tocas hasta ver ⊕ y saltas a la coda, la sección final.'],
      ['Antes de tocar', 'Recorre la partitura con el dedo, en silencio, diciendo los números de compás. Diez segundos ahora evitan perderse después.'],
    ],
    patron: 'Repetir es volver al signo de apertura; D.C. es volver al inicio; D.S. es volver al 𝄋.',
    matiz: [['convencion', 'En un D.C. o D.S., lo habitual es **no** hacer otra vez las repeticiones interiores, salvo que se indique.'], ['contexto', 'Un archivo .mid ya trae todo desplegado: la app muestra los compases en el orden en que suenan.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    explora: 'Dibuja en papel seis casillas de compás, ponles una repetición y una coda, y recórrelas con el dedo.',
    guia: [['recorrido', { nivel: 1 }], ['recorrido', { nivel: 2 }]], sola: [['recorrido', { nivel: 2 }]],
    piano: 'Busca en internet la partitura de una canción que te guste y explica en voz alta su recorrido completo.',
    q: [['No hay barra |: y encuentras :|. ¿Adónde vuelves?', ['Al principio', 'Al compás anterior', 'A la coda'], 0, 'O a la última barra doble que haga de inicio de sección.'], ['¿Dónde termina «D.C. al Fine»?', ['En la última página', 'Donde dice Fine', 'En la coda'], 1, 'Fine marca el final verdadero.'], ['En la segunda vuelta, la casilla 1…', ['Se toca más suave', 'Se salta', 'Se repite'], 1, 'Vas directo a la casilla 2.']],
  });
});
