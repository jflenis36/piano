PianoStudio.etapa(16, 'Composición y arreglos', 'Convertir una idea en una pieza y adaptar música existente con criterio.', (L) => {
  L('desarrollar_motivo', 'Desarrollar un motivo', {
    comp: 'forma expresion composicion', meta: 'Sacar una pieza entera de cuatro notas.',
    por: 'Lo difícil no es tener ideas: es quedarse con una y hacerla crecer.',
    sec: [
      ['Ocho operaciones', '**Repetir. Secuenciar** (la misma idea más arriba o más abajo). **Invertir** (lo que subía baja). **Retrogradar** (de atrás adelante). **Aumentar** o **disminuir** (duraciones al doble o a la mitad). **Fragmentar** (usar solo un trozo). **Adornar.**'],
      ['Ejemplo', 'Do-Re-Mi-Sol. Secuencia: Re-Mi-Fa-La. Inversión: Do-Si-La-Fa. Retrogradación: Sol-Mi-Re-Do. Fragmento: Mi-Sol, Mi-Sol…'],
      ['Qué conserva la identidad', 'Sobre todo el **ritmo**. Puedes cambiar todas las notas y, si el ritmo sigue, se reconoce. El comienzo de la Quinta de Beethoven es la prueba.'],
    ],
    patron: 'Cambia una cosa a la vez. Si cambias ritmo, notas y registro juntos, ya es otra idea.',
    matiz: [['contexto', 'Una inversión puede ser **exacta** (mismos semitonos) o **tonal** (mismos grados, dentro de la escala). La segunda es la más usada en música tonal.']],
    escena: { tipo: 'pentagrama' }, pruebas: [],
    oye: [['Motivo y secuencia', 'C4:.5 D4:.5 E4:1 G4:2 D4:.5 E4:.5 F4:1 A4:2', 92], ['Inversión y retrogradación', 'C4:.5 B3:.5 A3:1 F3:2 G4:2 E4:1 D4:.5 C4:.5', 92], ['Aumentado', 'C4:1 D4:1 E4:2 G4:4', 92]],
    explora: 'Inventa un motivo de cuatro notas y dale las tres transformaciones del ejemplo.',
    guia: [['forma', {}, 'forma'], ['transponer', { nivel: 1 }, 'transposicion']], sola: [['transponer', { nivel: 2 }, 'transposicion'], ['concepto', {}, 'forma']],
    piano: 'Escribe tu motivo, tres variantes y elige dos. Tócalas seguidas.',
    usa: { cuaderno: true, texto: 'Graba el motivo y sus variantes.' },
    q: [['Do-Mi-Sol se convierte en Re-Fa-La. ¿Qué operación es?', ['Inversión', 'Secuencia', 'Aumentación'], 1, 'La misma idea en otro grado.'], ['¿Qué suele conservar mejor la identidad de un motivo?', ['El ritmo', 'El volumen', 'El dedo'], 0, 'Se reconoce aunque cambien las notas.'], ['Duplicar todas las duraciones es…', ['Fragmentar', 'Aumentar', 'Retrogradar'], 1, 'Suena más amplio.']],
  });
  L('componer', 'Componer una pieza breve', {
    comp: 'forma progresiones composicion', meta: 'Terminar una pieza de 16 compases.',
    por: 'Terminar algo pequeño enseña más que empezar diez cosas grandes.',
    sec: [
      ['Plan de cuatro decisiones', 'Tonalidad, compás, carácter y forma. Por ejemplo: La menor, 3/4, tranquilo, A A′ B A′. Cuatro compases por letra: dieciséis en total.'],
      ['Sección A', 'Un motivo de dos compases, repetido con otro final. Que el compás 4 quede abierto (en V).'],
      ['Sección B', 'Contraste en **una o dos** cosas: registro más alto, otro acorde de partida, más movimiento. No en todo.'],
      ['La melodía', 'Busca una nota cumbre y úsala una sola vez. Mezcla pasos con algún salto, y después del salto vuelve en sentido contrario. Es un consejo, no una ley.'],
      ['Revisar', 'Deja reposar un día. Luego pregunta: ¿qué sobra?, ¿dónde me aburro?, ¿el final convence? Casi siempre mejora al quitar.'],
    ],
    patron: 'Repetir para que se recuerde, variar para que interese, contrastar para que se extrañe, volver para cerrar.',
    matiz: [['estilo', 'Hay músicas sin melodía principal, sin cadencias o sin secciones. Este plan es un punto de partida tonal, no la única forma de componer.']],
    escena: { tipo: 'teclado', marcas: [57, 60, 64] }, pruebas: [{ rotulo: 'i: Am', marcas: [57, 60, 64] }, { rotulo: 'VI: F', marcas: [57, 60, 65] }, { rotulo: 'V: E', marcas: [56, 59, 64] }],
    oye: [['Una sección A de cuatro compases', 'A3+E4:1 A4:1 B4:1 A3+C5:2 B4:1 F3+A4:1 G4:1 A4:1 E3+G#4:3', 104]],
    explora: 'Continúa el ejemplo: ¿cómo sonaría A′ con un final cerrado en La?',
    guia: [['progresion_oido', { cuales: [0, 1, 2] }, 'progresiones'], ['forma', {}, 'forma']], sola: [['progresion_oido', { cuales: [0, 1, 2, 3, 4, 5] }, 'progresiones'], ['voces', { nivel: 1 }, 'progresiones'], ['concepto', {}, 'forma']],
    piano: 'Escribe tu sección A hoy y la B mañana.',
    usa: { cuaderno: true, texto: 'Guarda cada sección como una idea.' },
    q: [['La sección A termina en V. ¿Para qué?', ['Para que quede abierta', 'Para cerrar', 'Por error'], 0, 'Invita a seguir.'], ['Al escribir B conviene…', ['Cambiar todo', 'Contrastar en una o dos cosas', 'Repetir A'], 1, 'Así siguen siendo la misma pieza.'], ['Tu pieza no convence. Primer paso habitual:', ['Agregar notas', 'Quitar lo que sobra', 'Subir el tempo'], 1, 'Casi siempre hay algo de más.']],
  });
  L('arreglar', 'Arreglar y simplificar con respeto', {
    comp: 'analisis cifrado', meta: 'Adaptar una pieza a tu nivel sin romperla.',
    por: 'Te permite tocar hoy música que te emociona y crecer con ella.',
    sec: [
      ['Lo que no se toca', 'Tres cosas sostienen la identidad: la **melodía**, el **bajo** en los cambios de armonía y el **ritmo** característico. Lo demás es negociable.'],
      ['De más a menos', 'Primero quita duplicaciones de octava, luego notas interiores, después adornos. Conserva la tercera de cada acorde: sin ella se pierde mayor o menor.'],
      ['Cambiar la textura', 'Un arpegio puede volverse acorde en bloque y viceversa. Es la misma armonía con otra dificultad.'],
      ['De más: enriquecer', 'Agrega una segunda voz a una tercera o sexta por debajo de la melodía, cambia el patrón de la izquierda o rearmoniza la segunda vuelta.'],
      ['Las versiones de esta app', 'Cuando cargas un .mid, las versiones 1 y 2 aplican estas reglas de forma automática sobre las notas del archivo. No inventan música, pero tampoco tienen tu criterio: revísalas de oído.'],
    ],
    patron: 'Melodía + bajo + tercera = arreglo mínimo que suena completo.',
    matiz: [['contexto', 'Las obras recientes tienen derechos de autor. Arreglar para tu estudio es una cosa; publicar el arreglo puede requerir permiso.']],
    escena: { tipo: 'teclado', marcas: [48, 64, 72] }, pruebas: [{ rotulo: 'Completo', marcas: [48, 55, 60, 64, 67, 72] }, { rotulo: 'Mínimo: bajo, tercera y melodía', marcas: [48, 64, 72] }],
    oye: [['Completo', 'C3+G3+E4+G4+C5:2 F3+C4+F4+A4+C5:2 G3+D4+F4+B4+D5:2 C3+G3+E4+G4+C5:3', 80], ['Reducido', 'C3+E4+C5:2 F3+A4+C5:2 G3+B4+D5:2 C3+E4+C5:3', 80]],
    explora: 'Toca el acorde completo y quita notas una a una. ¿Con cuál deja de ser él mismo?',
    guia: [['cifrado', { tipos: ['', 'm', '7'], nivel: 1 }, 'cifrado'], ['concepto', {}, 'analisis']], sola: [['cifrado', { tipos: ['', 'm', 'dim', 'sus4', 'add9'], nivel: 2 }, 'cifrado'], ['concepto', {}, 'analisis']],
    piano: 'Toma cuatro compases de tu pieza actual y toca solo melodía y bajo. Después agrega la tercera de cada acorde.',
    q: [['¿Qué quitas primero al simplificar?', ['El bajo', 'Las duplicaciones de octava', 'La melodía'], 1, 'No aportan notas nuevas.'], ['¿Por qué conservar la tercera?', ['Porque define mayor o menor', 'Porque es la más fácil', 'Porque es la más grave'], 0, 'Sin ella el acorde es ambiguo.'], ['Una versión simplificada que mantiene un solo bajo mientras cambia la armonía…', ['Es correcta siempre', 'Puede contradecir los acordes', 'Suena más clásica'], 1, 'Un pedal puede ser intencional, pero por accidente confunde.']],
  });
});
