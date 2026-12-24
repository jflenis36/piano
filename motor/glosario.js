// Glosario: cualquier texto con [[clave]] o [[clave|texto]] se vuelve un término que abre una tarjeta.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  // --- Mini-esquemas ---
  const svg = (w, h, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Esquema">${dentro}</svg>`;
  // Una octava desde Do (o más), con teclas marcadas: { semitono: etiqueta }.
  function teclas(marcas, blancas = 8) {
    const B = [0, 2, 4, 5, 7, 9, 11];
    const semi = (i) => B[i % 7] + 12 * Math.floor(i / 7);
    let s = '';
    const w = 240 / blancas;
    for (let i = 0; i < blancas; i++) {
      const m = marcas[semi(i)];
      s += `<rect x="${i * w}" y="0" width="${w - 1}" height="74" rx="2" fill="${m ? '#e8c15a' : '#e9ebee'}"/>`;
      if (m) s += `<text x="${i * w + w / 2}" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1c212b">${m}</text>`;
    }
    for (let i = 0; i < blancas - 1; i++) {
      if ([2, 6].includes(i % 7)) continue;
      const m = marcas[semi(i) + 1];
      s += `<rect x="${(i + 1) * w - w * 0.3}" y="0" width="${w * 0.6}" height="44" rx="2" fill="${m ? '#e8c15a' : '#12151c'}"/>`;
      if (m) s += `<text x="${(i + 1) * w}" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#1c212b">${m}</text>`;
    }
    return svg(240, 74, s);
  }
  const curva = (ciclos, y, alto, color) => {
    const p = Array.from({ length: 121 }, (_, i) => `${i * 2},${(y - Math.sin((i / 120) * ciclos * 2 * Math.PI) * alto).toFixed(1)}`).join(' ');
    return `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="2"/>`;
  };
  const ondas = (a, b) => svg(240, 74, curva(a, 20, 14, '#f1f3f5') + curva(b, 54, 14, '#b8a1ff'));
  // Pulsos: lista de alturas de 0 a 1; posiciones entre 0 y 1.
  const pulsos = (golpes, notas = []) => svg(240, 74,
    golpes.map(([x, f]) => `<rect x="${8 + x * 224}" y="${60 - f * 44}" width="6" height="${f * 44}" rx="2" fill="#8d97a8"/>`).join('') +
    notas.map((x) => `<circle cx="${11 + x * 224}" cy="8" r="6" fill="#e8c15a"/>`).join('') + '<rect x="4" y="62" width="232" height="1.5" fill="#5c677a"/>');
  const lineas = (dentro = '') => svg(240, 74, [17, 27, 37, 47, 57].map((y) => `<rect x="4" y="${y}" width="232" height="1.2" fill="#8d97a8"/>`).join('') + dentro);
  const bola = (x, y, t = '') => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#e8c15a" transform="rotate(-18 ${x} ${y})"/><text x="${x + 11}" y="${y + 4}" font-size="11" fill="#f1f3f5">${t}</text>`;
  const cuatro = [[0, 1], [0.25, 0.5], [0.5, 0.7], [0.75, 0.5]];

  // clave: [nombre, explicación, analogía, esquema]
  const T = {
    sonido: ['Sonido', 'Aire que tiembla. Algo vibra, empuja el aire y ese temblor llega a tu oído.', 'Como las ondas en un estanque cuando cae una piedra.', ondas(3, 6)],
    frecuencia: ['Frecuencia', 'Cuántas veces por segundo vibra algo. Más veces suena más agudo.', 'Un columpio que va y viene: si va y viene más rápido, su frecuencia es mayor.', ondas(3, 8)],
    hertz: ['Hertz (Hz)', 'La unidad de la frecuencia: 1 Hz es una vibración por segundo. El La4 vibra 440 veces por segundo.', 'Como contar los pasos que das en un segundo.', ondas(2, 4)],
    onda: ['Onda', 'El dibujo de una vibración en el tiempo: sube, baja y se repite.', 'Una cuerda de saltar que alguien agita por un extremo.', ondas(3, 3)],
    grave: ['Grave', 'Sonido bajo, de vibración lenta. Está a la izquierda del piano.', 'La voz de un barco que se acerca al puerto.', teclas({ 0: 'C' })],
    agudo: ['Agudo', 'Sonido alto, de vibración rápida. Está a la derecha del piano.', 'El canto de un pájaro pequeño.', teclas({ 12: 'C' })],
    timbre: ['Timbre', 'El color de un sonido. Un piano y un saxofón pueden dar la misma nota y se distinguen por el timbre.', 'La misma frase dicha por dos personas distintas.', ondas(4, 4)],
    nota: ['Nota', 'Un sonido con altura definida y con nombre. Hay 12 distintas y luego se repiten más agudas.', 'Como los días de la semana: al terminar, empiezan otra vez.', teclas({ 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' })],
    octava: ['Octava', 'La distancia entre una nota y la siguiente con el mismo nombre. La aguda vibra el doble de rápido.', 'La misma melodía cantada por un adulto y por un niño: distinta altura, misma nota.', teclas({ 0: 'C', 12: 'C' })],
    semitono: ['Semitono', 'El paso más pequeño del piano: de una tecla a la que está pegada, sea blanca o negra.', 'Un solo escalón de una escalera.', teclas({ 4: 'E', 5: 'F' })],
    tono: ['Tono', 'Dos semitonos seguidos. Entre las dos teclas queda una en medio.', 'Subir la escalera de dos en dos.', teclas({ 0: 'C', 2: 'D' })],
    sostenido: ['Sostenido (♯)', 'Sube la nota un semitono: la tecla pegada a la derecha.', 'Dar un pasito hacia la derecha.', teclas({ 5: 'F', 6: 'F♯' })],
    bemol: ['Bemol (♭)', 'Baja la nota un semitono: la tecla pegada a la izquierda.', 'Dar un pasito hacia la izquierda.', teclas({ 11: 'B', 10: 'B♭' })],
    alteracion: ['Alteración', 'Un signo (♯, ♭ o ♮) que cambia la altura de una nota. Vale hasta el final del compás.', 'Un desvío temporal en una ruta conocida.', lineas(`<text x="92" y="42" font-size="22" fill="#f1f3f5">♯</text>${bola(118, 37)}`)],
    armadura: ['Armadura', 'Los sostenidos o bemoles junto a la clave. Valen para toda la pieza, sin repetirlos.', 'Las reglas de la casa, pegadas en la puerta de entrada.', lineas('<text x="40" y="24" font-size="22" fill="#e8c15a">♯</text><text x="56" y="39" font-size="22" fill="#e8c15a">♯</text>')],
    intervalo: ['Intervalo', 'La distancia entre dos notas. Se cuenta en semitonos o en número de letras.', 'La distancia entre dos casas de la misma calle.', teclas({ 0: 'C', 7: 'G' })],
    consonancia: ['Consonancia', 'Dos notas que suenan estables juntas, porque sus vibraciones coinciden a menudo.', 'Dos personas que caminan al mismo paso.', ondas(4, 6)],
    disonancia: ['Disonancia', 'Dos notas que suenan tensas juntas, porque sus vibraciones casi nunca coinciden. No es un error: pide movimiento.', 'El suspenso de una película antes de que se resuelva.', ondas(8, 8.5)],
    batido: ['Batido', 'El temblor de volumen que se oye cuando dos sonidos casi iguales suenan juntos.', 'Dos limpiaparabrisas que se sincronizan y se desfasan.', ondas(10, 11)],
    escala: ['Escala', 'Una selección ordenada de notas, de una nota a su octava.', 'La paleta de colores que un pintor elige para un cuadro.', teclas({ 0: '1', 2: '2', 4: '3', 5: '4', 7: '5', 9: '6', 11: '7', 12: '8' })],
    tonica: ['Tónica', 'La nota principal de una escala, donde la música descansa.', 'Tu casa: puedes salir lejos, pero vuelves.', teclas({ 0: '1' })],
    acorde: ['Acorde', 'Tres o más notas que suenan juntas.', 'Una mezcla de colores que forma uno nuevo.', teclas({ 0: 'C', 4: 'E', 7: 'G' })],
    triada: ['Tríada', 'El acorde básico de tres notas: una tecla, su tercera y su quinta.', 'Un taburete de tres patas: lo mínimo para que se sostenga.', teclas({ 0: '1', 4: '3', 7: '5' })],
    pentagrama: ['Pentagrama', 'Las cinco líneas donde se escriben las notas. Más arriba es más agudo.', 'Una escalera acostada, con líneas y espacios como peldaños.', lineas(bola(50, 57) + bola(90, 52) + bola(130, 47))],
    clave: ['Clave', 'El signo inicial que dice qué nota va en cada línea. Sol para la derecha, Fa para la izquierda.', 'La leyenda de un mapa: sin ella no sabes qué significa cada marca.', lineas(bola(60, 47, 'Sol, en clave de Sol'))],
    pulso: ['Pulso', 'El latido regular de la música, aunque no suene nada.', 'El corazón, o tus pasos al caminar.', pulsos([[0, 0.7], [0.25, 0.7], [0.5, 0.7], [0.75, 0.7]])],
    compas: ['Compás', 'Un grupo de pulsos con el primero más fuerte. En 4/4 cada compás tiene cuatro negras.', 'Contar «UNO, dos, tres, cuatro» una y otra vez.', pulsos(cuatro)],
    bpm: ['BPM', 'Pulsos por minuto. 60 BPM es un pulso por segundo.', 'El segundero de un reloj va a 60 BPM.', pulsos([[0, 0.7], [0.2, 0.7], [0.4, 0.7], [0.6, 0.7], [0.8, 0.7]])],
    negra: ['Negra', 'La figura que suele durar un pulso. La blanca dura dos y la corchea, medio.', 'Una moneda de uno; la blanca vale dos.', pulsos(cuatro, [0, 0.25, 0.5, 0.75])],
    sincopa: ['Síncopa', 'Una nota que empieza entre dos pulsos y se queda sonando sobre el siguiente.', 'Aplaudir justo cuando los demás no aplauden.', pulsos(cuatro, [0.125, 0.375, 0.625])],
    digitacion: ['Digitación', 'Qué dedo toca cada nota. El pulgar es 1 y el meñique 5, en las dos manos.', 'Elegir con qué pie empezar una escalera para no tropezar.', teclas({ 0: '1', 2: '2', 4: '3', 5: '4', 7: '5' })],
    legato: ['Legato', 'Tocar notas unidas: una se suelta justo cuando la otra empieza.', 'Caminar: siempre hay un pie en el suelo.', pulsos([[0, 1], [0.25, 1], [0.5, 1], [0.75, 1]])],
    audiacion: ['Audiación', 'Oír la música dentro de la cabeza antes de tocarla o sin que suene.', 'Leer en silencio y aun así «oír» las palabras.', lineas(bola(50, 47) + bola(100, 37) + bola(150, 42))],
    primera_vista: ['Lectura a primera vista', 'Tocar una partitura que nunca habías visto, sin parar.', 'Leer en voz alta una noticia que acabas de abrir.', lineas(bola(40, 52) + bola(80, 42) + bola(120, 47) + bola(160, 32))],
    do_central: ['Do central', 'El Do más cercano al centro del teclado. Aquí se llama C4; en el manual de Yamaha aparece como C3. Es la misma tecla.', 'El kilómetro cero de un país.', teclas({ 0: 'C4' })],
    gran_pentagrama: ['Gran pentagrama', 'Las dos claves escritas juntas: Sol arriba y Fa abajo. El Do central queda en medio.', 'Un edificio de dos pisos con un descanso compartido.', lineas(bola(60, 67, 'Do central, justo debajo'))],
    linea_adicional: ['Línea adicional', 'Una rayita propia para las notas que no caben en las cinco líneas.', 'Un banquito para alcanzar un poco más allá de la escalera.', lineas(`<rect x="46" y="66" width="28" height="1.5" fill="#f1f3f5"/>${bola(60, 67, 'Do central')}`)],
    redonda: ['Redonda', 'La figura que dura cuatro pulsos. Llena un compás de 4/4.', 'Una respiración larga y completa.', pulsos(cuatro, [0])],
    blanca: ['Blanca', 'La figura que dura dos pulsos: la mitad de una redonda.', 'Media pizza de cuatro porciones.', pulsos(cuatro, [0, 0.5])],
    corchea: ['Corchea', 'La figura que dura medio pulso. Dos corcheas caben en una negra.', 'Dos pasitos en el tiempo de un paso.', pulsos(cuatro, [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875])],
    silencio: ['Silencio', 'Un signo que pide no tocar durante un tiempo exacto. Se cuenta igual que una nota.', 'La pausa entre dos frases: sin ella, no se entiende nada.', pulsos(cuatro, [0, 0.5])],
    puntillo: ['Puntillo', 'Un punto junto a la nota que le suma la mitad de su duración.', 'Un café con un poco más: la taza y media taza.', pulsos([[0, 1], [0.33, 0.5], [0.66, 0.5]], [0])],
    ligadura: ['Ligadura', 'Una curva que une dos notas iguales: se toca una vez y se sostiene la suma.', 'Dos vagones enganchados que cruzan juntos el puente.', lineas(`${bola(70, 37)}${bola(150, 37)}<path d="M72 48q39 16 78 0" fill="none" stroke="#f1f3f5" stroke-width="2"/>`)],
    acompanamiento: ['Acompañamiento', 'Lo que suena debajo de la melodía y la sostiene. Suele ir en la izquierda y más suave.', 'El marco de un cuadro: se nota si falta, pero no debe robar la mirada.', pulsos(cuatro)],
    tercera: ['Tercera', 'La distancia de tres letras: Do-Mi. Mide 4 semitonos si es mayor y 3 si es menor.', 'El ingrediente que decide si la salsa es dulce o ácida.', teclas({ 0: 'C', 4: 'E' })],
    quinta: ['Quinta', 'La distancia de cinco letras: Do-Sol. Suele medir 7 semitonos y suena muy estable.', 'Las dos patas que sostienen una mesa.', teclas({ 0: 'C', 7: 'G' })],
    sensible: ['Sensible', 'La nota que está un semitono debajo de la casa y empuja hacia ella.', 'El último escalón antes de la puerta: nadie se queda ahí.', teclas({ 11: 'B', 12: 'C' })],
    inversion: ['Inversión', 'El mismo acorde con otra de sus notas abajo.', 'Las mismas tres personas en una foto, en otro orden.', teclas({ 4: 'E', 7: 'G', 12: 'C' })],
    grado: ['Grado', 'El número de una nota o de un acorde dentro de su escala. Se escribe en romanos.', 'El número de camiseta en un equipo.', teclas({ 0: 'I', 5: 'IV', 7: 'V', 9: 'vi' })],
    progresion: ['Progresión', 'Una serie de acordes en un orden que cuenta algo: salir, tensar y volver.', 'El argumento de una historia corta.', pulsos([[0, 1], [0.25, 0.8], [0.5, 0.6], [0.75, 0.8]])],
    arpegio: ['Arpegio', 'Las notas de un acorde tocadas una tras otra.', 'Abrir un abanico varilla por varilla.', lineas(bola(40, 57) + bola(85, 47) + bola(130, 37) + bola(175, 47))],
    pentatonica: ['Pentatónica', 'Una escala de cinco notas sin semitonos. En Do: C D E G A.', 'Una caja de colores en la que todos combinan.', teclas({ 0: 'C', 2: 'D', 4: 'E', 7: 'G', 9: 'A' })],
    improvisacion: ['Improvisación', 'Inventar música en el momento, con notas y ritmos que ya conoces.', 'Conversar: no memorizas las frases, pero conoces las palabras.', lineas(bola(40, 47) + bola(85, 37) + bola(130, 52) + bola(175, 42))],
    relativa: ['Tonalidades relativas', 'Una mayor y una menor que usan las mismas notas con distinta casa: Do mayor y La menor.', 'La misma casa vista desde la puerta de atrás.', teclas({ 0: 'C', 9: 'A' })],
    dinamica: ['Dinámica', 'Los cambios de volumen: de piano (suave) a forte (fuerte).', 'Contar un secreto y luego gritar un gol.', pulsos([[0, 0.2], [0.2, 0.4], [0.4, 0.7], [0.6, 1], [0.8, 0.5]])],
    frase: ['Frase', 'Una idea musical completa, casi siempre de cuatro u ocho compases.', 'Una oración con su punto final.', lineas(`${bola(40, 47)}${bola(85, 37)}${bola(130, 42)}${bola(175, 52)}<path d="M40 24q70 -20 138 8" fill="none" stroke="#f1f3f5" stroke-width="2"/>`)],
    touch_response: ['Touch Response', 'La función 004 del PSR-E383: decide si tocar más fuerte suena más fuerte. Tiene Soft, Medium, Hard y Off.', 'La diferencia entre un interruptor y un regulador de luz.', pulsos([[0, 0.3], [0.25, 0.55], [0.5, 0.8], [0.75, 1]])],
    amplitud: ['Amplitud', 'El tamaño de una vibración. Más amplitud se oye más fuerte.', 'Empujar un columpio con más ganas: va más lejos, pero no más veces por minuto.', svg(240, 74, curva(4, 20, 6, '#8d97a8') + curva(4, 52, 18, '#e8c15a'))],
    armonico: ['Armónico', 'Cada una de las vibraciones agudas que suenan dentro de una nota. Son múltiplos de la más grave.', 'Los ingredientes de una salsa: no los oyes sueltos, pero cambian el sabor.', ondas(2, 6)],
    resonancia: ['Resonancia', 'Un objeto vibra solo cuando le llega una frecuencia que le es propia.', 'Una copa que canta cuando alguien da justo su nota.', ondas(3, 3)],
    enarmonia: ['Enarmonía', 'Dos nombres para la misma tecla: Fa♯ y Sol♭.', 'Una esquina que lleva el nombre de sus dos calles.', teclas({ 6: 'F♯' })],
    temperamento: ['Temperamento', 'La forma de repartir las pequeñas diferencias de afinación. En el igual, los doce semitonos son idénticos.', 'Repartir una cuenta que no da exacta: cada uno pone unos centavos.', teclas({ 0: '1', 1: '2', 2: '3', 3: '4', 4: '5', 5: '6', 6: '7', 7: '8', 8: '9', 9: '10', 10: '11', 11: '12' })],
    tresillo: ['Tresillo', 'Tres notas iguales en el lugar donde caben dos.', 'Repartir un pastel en tres en vez de en dos.', pulsos([[0, 1], [0.5, 1]], [0, 0.167, 0.333, 0.5, 0.667, 0.833])],
    anacrusa: ['Anacrusa', 'Las notas que suenan antes del primer tiempo fuerte.', 'El paso atrás que das antes de saltar.', pulsos([[0.25, 1], [0.45, 0.4], [0.65, 0.6], [0.85, 0.4]], [0.05, 0.25])],
    contratiempo: ['Contratiempo', 'Notas en la parte débil con silencio en la fuerte.', 'Asentir con la cabeza justo cuando el pie está en el aire.', pulsos([[0, 1], [0.25, 0.6], [0.5, 0.8], [0.75, 0.6]], [0.125, 0.375, 0.625, 0.875])],
    polirritmia: ['Polirritmia', 'Dos divisiones distintas del mismo tiempo, a la vez: 2 contra 3.', 'Dos personas que caminan juntas con pasos de distinto largo y se encuentran cada cierto tiempo.', pulsos([[0, 1], [0.5, 1]], [0, 0.333, 0.667])],
    rubato: ['Rubato', 'Tiempo flexible: se demora un momento y se recupera después.', 'Contar una historia alargando la palabra importante.', pulsos([[0, 0.7], [0.22, 0.7], [0.54, 0.7], [0.76, 0.7]])],
    staccato: ['Staccato', 'Notas cortas y separadas. Se escribe con un punto encima o debajo.', 'Tocar algo caliente: contacto breve y fuera.', lineas(bola(50, 47) + bola(110, 42) + bola(170, 37) + [50, 110, 170].map((x, i) => `<circle cx="${x}" cy="${58 - i * 5}" r="2.4" fill="#f1f3f5"/>`).join(''))],
    portato: ['Portato', 'Notas apenas separadas, con peso: entre legato y staccato.', 'Decir un nombre sílaba a sílaba, con calma.', pulsos([[0, 0.8], [0.25, 0.8], [0.5, 0.8], [0.75, 0.8]])],
    circulo_quintas: ['Círculo de quintas', 'Las doce tonalidades ordenadas por quintas. Las vecinas comparten casi todas sus notas.', 'Un reloj donde cada hora agrega un sostenido.', svg(240, 74, ['F', 'C', 'G', 'D', 'A', 'E'].map((t, i) => `<circle cx="${25 + i * 38}" cy="${46 - Math.sin((i / 5) * Math.PI) * 20}" r="14" fill="${i === 1 ? '#e8c15a' : '#2d3545'}"/><text x="${25 + i * 38}" y="${50 - Math.sin((i / 5) * Math.PI) * 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${i === 1 ? '#1c212b' : '#f1f3f5'}">${t}</text>`).join(''))],
    funcion: ['Función armónica', 'El papel de un acorde: reposar, salir o tirar de vuelta a casa.', 'Las posiciones de un equipo: importa qué hace cada uno, no su nombre.', teclas({ 0: 'T', 5: 'S', 7: 'D' })],
    cadencia: ['Cadencia', 'Los acordes con que termina una frase.', 'Los signos de puntuación: punto, coma o puntos suspensivos.', pulsos([[0, 0.4], [0.3, 0.6], [0.6, 1], [0.85, 0.3]])],
    septima: ['Séptima', 'La distancia de siete letras. Añadida a una tríada, forma un acorde de cuatro notas.', 'Una especia más en un plato conocido.', teclas({ 0: '1', 4: '3', 7: '5', 11: '7' })],
    tension: ['Tensión', 'Una nota que se añade a un acorde y le da color o ganas de moverse.', 'Una pizca de limón: no es el plato, pero se nota.', teclas({ 0: '1', 4: '3', 10: '7', 14: '9' }, 10)],
    polifonia: ['Polifonía', 'Varias melodías a la vez, todas importantes.', 'Una buena conversación entre amigos en la que se entiende a todos.', svg(240, 74, curva(2, 22, 12, '#ff9f1c') + curva(3, 52, 12, '#00d2ff'))],
    motivo: ['Motivo', 'La idea musical más pequeña que se reconoce.', 'Un gesto propio: lo ves y sabes de quién es.', lineas(bola(50, 47) + bola(80, 47) + bola(110, 47) + bola(150, 57))],
  };

  const VISTO = { hertz: 'hertz', bpm: 'BPM', do_central: 'Do central', touch_response: 'Touch Response', sostenido: 'sostenido', bemol: 'bemol' };

  PS.glosario = T;
  // Convierte el marcado de un texto propio de la app en HTML.
  PS.conGlosario = (texto) => texto
    .replace(/\[\[(\w+)(?:\|([^\]]+))?\]\]/g, (_, clave, visto) => {
      if (!T[clave]) throw new Error(`Falta en el glosario: ${clave}`);
      return `<button type="button" class="termino" data-termino="${clave}">${visto || VISTO[clave] || T[clave][0].toLowerCase()}</button>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  PS.iniciarGlosario = () => {
    const nota = document.createElement('div');
    nota.className = 'nota-glosario';
    nota.setAttribute('role', 'dialog');
    nota.hidden = true;
    document.body.append(nota);
    let origen = null;
    const cerrar = () => {
      if (nota.hidden) return;
      nota.hidden = true;
      origen?.focus({ preventScroll: true });
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest('.termino');
      if (!b) {
        if (!nota.contains(e.target) || e.target.closest('.cerrar')) cerrar();
        return;
      }
      const [nombre, que, como, esquema] = T[b.dataset.termino];
      nota.innerHTML = `<button type="button" class="cerrar" aria-label="Cerrar">×</button><h3>${nombre}</h3><p>${que}</p>${esquema}<p class="analogia">${como}</p>`;
      nota.setAttribute('aria-label', nombre);
      nota.hidden = false;
      origen = b;
      const r = b.getBoundingClientRect();
      const { offsetWidth: w, offsetHeight: h } = nota;
      nota.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))}px`;
      nota.style.top = `${r.bottom + 10 + h < innerHeight ? r.bottom + 10 : Math.max(12, r.top - h - 10)}px`;
      nota.querySelector('.cerrar').focus({ preventScroll: true });
    });
    document.addEventListener('keydown', (e) => e.key === 'Escape' && cerrar());
  };
})(globalThis);
