// Preguntas que la app puede comprobar sola: generadores de casos nuevos para cada competencia.
// Cada generador recibe (parámetros, azar) y devuelve un reto:
//   { enunciado, error, item, figura, suena, respuesta, pista, porque }
//   figura: { teclas, hoja, texto, ocultar }   suena: { bpm, notas, clics }
//   respuesta: { modo: 'opciones', opciones, correcta } | { modo: 'teclas', metas, orden, libre } | { modo: 'ritmo', tiempos, bpm }
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const T = PS.teoria;
  const B = T.bonito;

  const el = (r, l) => l[Math.floor(r() * l.length)];
  const entero = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const baraja = (r, l) => {
    const s = [...l];
    for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
    return s;
  };
  const nom = (x) => `${T.nombre(x)} (${T.letra(x)})`;
  const corto = (x) => T.nombre(x);
  const lista = (l) => l.map(corto).join(' ');
  function opciones(r, correcta, otras, n = 4) {
    const s = [];
    for (const o of baraja(r, [...new Set(otras)])) if (o !== correcta && s.length < n - 1) s.push(o);
    const todas = baraja(r, [correcta, ...s]);
    return { modo: 'opciones', opciones: todas, correcta: todas.indexOf(correcta) };
  }
  const mayus = (t) => t[0].toUpperCase() + t.slice(1);

  // --- Sonido ---
  const nota = (x, inicio, duracion, fuerza = 0.65) => ({ midi: typeof x === 'number' ? x : T.midi(x), inicio, duracion, fuerza });
  const melodia = (l, d = 1, bpm = 80) => ({ bpm, notas: l.map((x, i) => nota(x, i * d, d)) });
  const bloque = (l, d = 3, bpm = 80) => ({ bpm, notas: l.map((x) => nota(x, 0, d)) });
  const acordes = (ls, d = 2, bpm = 80) => ({ bpm, notas: ls.flatMap((l, i) => l.map((x) => nota(x, i * d, d, 0.55))) });

  // 'C4:1 E4+G4:2 .:1 @440:2' -> secuencia. '.' es silencio, '@' un tono puro en hertz, 'nota!' suena fuerte y 'nota?' suave.
  PS.secuencia = (texto, bpm = 80) => {
    let t = 0;
    const notas = [];
    for (const parte of texto.trim().split(/\s+/)) {
      const [que, d = '1'] = parte.split(':');
      const [largo, suena = largo] = d.split('/');
      if (que !== '.') for (const x of que.split('+')) {
        const limpio = x.replace(/[!?]$/, '');
        const fuerza = x.endsWith('!') ? 0.95 : x.endsWith('?') ? 0.3 : 0.62;
        notas.push(limpio[0] === '@' ? { hz: +limpio.slice(1), inicio: t, duracion: +suena, fuerza } : { ...nota(limpio, t, +suena, fuerza), escrita: limpio });
      }
      t += +largo;
    }
    return { bpm, notas, total: t };
  };

  // --- Pentagrama ---
  // Notas escritas en una sola mano; cada elemento es una nota o una lista (acorde).
  function hoja(l, { clave = 'sol', d = 1, tonalidad = 'C', compas } = {}) {
    const mano = clave === 'sol' ? 'R' : 'L';
    const notas = l.flatMap((x, i) => (Array.isArray(x) ? x : [x]).map((y) => ({ midi: T.midi(y), escrita: T.escribir(y), inicio: i * d, duracion: d, mano })));
    const tipo = compas || [Math.max(2, Math.ceil(l.length * d)), 4];
    return { compas: tipo, compases: Math.max(1, Math.ceil((l.length * d) / ((tipo[0] * 4) / tipo[1]))), tonalidad, notas, solo: mano };
  }
  const hojaRitmo = (tiempos, compas, compases) => ({
    compas, compases, tonalidad: 'C', solo: 'R', notas: tiempos.map(([inicio, duracion]) => ({ midi: 71, escrita: 'B4', inicio, duracion, mano: 'R' })),
  });
  const deGrado = (gr) => ({ l: ((gr % 7) + 7) % 7, a: 0, o: Math.floor(gr / 7) });
  const RANGO = { sol: [30, 38], fa: [18, 26] }; // de Mi4 a Fa5 y de Sol2 a La3, dentro de las líneas

  // --- Ritmo ---
  // Celdas por nivel: listas de [inicio, duración] dentro de `largo` pulsos. Lo que falta es silencio.
  const seguidas = (...ds) => { let t = 0; return { largo: ds.reduce((a, b) => a + Math.abs(b), 0), notas: ds.map((d) => { const x = [t, Math.abs(d)]; t += Math.abs(d); return d > 0 ? x : null; }).filter(Boolean) }; };
  const NEGRA = seguidas(1);
  const CELDAS = {
    1: [NEGRA, NEGRA, seguidas(2)],
    2: [NEGRA, seguidas(0.5, 0.5), seguidas(0.5, 0.5), seguidas(2)],
    3: [NEGRA, seguidas(0.5, 0.5), seguidas(1.5, 0.5), seguidas(-1), seguidas(1, -1)],
    4: [NEGRA, seguidas(0.25, 0.25, 0.25, 0.25), seguidas(0.5, 0.25, 0.25), seguidas(0.25, 0.25, 0.5), seguidas(0.5, 0.5)],
    5: [seguidas(0.5, 1, 0.5), seguidas(0.5, 0.5), seguidas(-0.5, 0.5), seguidas(0.5, 1, 0.5), NEGRA],
    6: [NEGRA, seguidas(1 / 3, 1 / 3, 1 / 3), seguidas(1 / 3, 1 / 3, 1 / 3), seguidas(0.5, 0.5)],
  };
  function ritmo(r, nivel, pulsos) {
    for (;;) {
      const salida = [];
      let t = 0;
      while (t < pulsos) {
        const c = el(r, CELDAS[nivel].filter((x) => x.largo <= pulsos - t));
        salida.push(...c.notas.map(([a, d]) => [t + a, d]));
        t += c.largo;
      }
      if (salida.length >= Math.min(3, pulsos) && new Set(salida.map((x) => x[1])).size > 1) return salida;
    }
  }
  const claveRitmo = (l) => l.map(([a, d]) => `${a.toFixed(2)},${d.toFixed(2)}`).join('|');
  const suenaRitmo = (l, compas, compases, bpm = 72) => ({
    bpm, notas: l.map(([a, d]) => nota(71, a + compas[0], d * 0.9)),
    clics: Array.from({ length: compas[0] * (compases + 1) }, (_, i) => ({ pos: i, fuerte: i % compas[0] === 0 })),
  });
  const FIGURAS = [['redonda', 4], ['blanca con puntillo', 3], ['blanca', 2], ['negra con puntillo', 1.5], ['negra', 1], ['corchea', 0.5], ['semicorchea', 0.25]];
  const pulsosTexto = (x) => ({ 0.25: 'Un cuarto de pulso', 0.5: 'Medio pulso', 1: '1 pulso', 1.5: '1 pulso y medio' }[x] || `${String(x).replace('.', ',')} pulsos`);

  // --- Signos ---
  const SIGNOS = {
    dinamica: [['pp', 'muy suave'], ['p', 'suave'], ['mp', 'medio suave'], ['mf', 'medio fuerte'], ['f', 'fuerte'], ['ff', 'muy fuerte'], ['crescendo ( < )', 'crecer poco a poco'], ['diminuendo ( > )', 'bajar poco a poco'], ['sf', 'acento súbito en una nota']],
    articulacion: [['Punto sobre la cabeza de la nota', 'staccato: nota corta y separada'], ['Curva sobre notas distintas', 'legato: notas unidas'], ['Raya sobre la nota (tenuto)', 'sostener todo su valor, con un leve apoyo'], ['Ángulo > sobre la nota', 'acento: atacarla más que a las demás'], ['Puntos bajo una curva', 'portato: separadas con suavidad']],
    tempo: [['Largo', 'muy lento'], ['Adagio', 'lento'], ['Andante', 'tranquilo, al paso'], ['Moderato', 'moderado'], ['Allegro', 'rápido y vivo'], ['Presto', 'muy rápido'], ['ritardando (rit.)', 'frenar poco a poco'], ['accelerando (accel.)', 'acelerar poco a poco'], ['a tempo', 'volver a la velocidad anterior'], ['Calderón', 'alargar la nota o el silencio a criterio del intérprete']],
    expresion: [['cantabile', 'cantando, con la melodía al frente'], ['dolce', 'dulce'], ['espressivo', 'expresivo'], ['leggiero', 'ligero'], ['maestoso', 'majestuoso'], ['rubato', 'tiempo flexible: se roba y se devuelve'], ['Ped.', 'pisar el pedal de resonancia'], ['con sordina (una corda)', 'usar el pedal izquierdo para velar el sonido']],
  };

  const TONOS = { 0: ['C'], 1: ['C', 'G', 'F'], 2: ['C', 'G', 'F', 'D', 'Bb'], 3: ['C', 'G', 'F', 'D', 'Bb', 'A', 'Eb', 'E', 'Ab'], 4: T.QUINTAS.slice(1, 14) };
  const TONOS_MENORES = { 0: ['A'], 1: ['A', 'E', 'D'], 2: ['A', 'E', 'D', 'B', 'G'], 3: ['A', 'E', 'D', 'B', 'G', 'F#', 'C', 'F'], 4: ['A', 'E', 'D', 'B', 'G', 'F#', 'C', 'F', 'C#', 'Bb', 'G#', 'Eb'] };
  const esMenor = (tipo) => ['menor', 'armonica', 'melodica'].includes(tipo);
  const raizDe = (r, tipo, nivel) => el(r, (esMenor(tipo) ? TONOS_MENORES : TONOS)[nivel]);
  // Octava cómoda en el centro del teclado.
  const centrar = (x, piso = 55) => { let m = T.leer(`${x}4`); while (T.midi(m) - 12 >= piso) m = { ...m, o: m.o - 1 }; return m; };
  const claseDe = (x) => T.midi(x) % 12;
  const nombreAcorde = (raiz, tipo) => T.letra(raiz) + B(tipo);

  const PROGRESIONES = [[1, 5, 6, 4], [6, 4, 1, 5], [1, 4, 5, 1], [2, 5, 1, 1], [1, 6, 4, 5], [1, 4, 1, 5], [4, 5, 1, 6]];
  const CADENCIAS = { 'Auténtica (V–I)': [1, 4, 5, 1], 'Plagal (IV–I)': [1, 5, 4, 1], 'Semicadencia (termina en V)': [1, 6, 4, 5], 'Rota (V–vi)': [1, 4, 5, 6] };
  // Bajo más tríada cerrada cerca del centro.
  const vozAcorde = (tono, gr, modo) => {
    const a = T.deGrado(`${tono}4`, gr, modo).notas;
    let cerrada = a;
    while (T.midi(cerrada[0]) > 67) cerrada = T.invertirAcorde(cerrada, 2).map((x) => ({ ...x, o: x.o - 1 }));
    const bajo = { ...a[0], o: 2 };
    if (T.midi(bajo) < 40) bajo.o++;
    return [bajo, ...cerrada];
  };
  const romanos = (tono, grs, modo) => grs.map((x) => T.deGrado(`${tono}4`, x, modo).romano).join(' – ');

  const NEGRAS_PAR = [['C#', 'Db'], ['D#', 'Eb'], ['F#', 'Gb'], ['G#', 'Ab'], ['A#', 'Bb']];
  const nombreTecla = (m) => {
    const par = NEGRAS_PAR.find((p) => claseDe(p[0]) === m % 12);
    return par ? par.map(corto).join(' o ') : nom(T.escrita(Math.floor(m / 12 - 1) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][m % 12], m));
  };

  const G = {
    // --- Sonido ---
    altura_oido({ min = 3, max = 12 }, r) {
      const a = entero(r, 50, 72);
      const k = el(r, [-1, 1, 1, -1, 0]) * entero(r, min, max);
      return {
        enunciado: 'Suenan dos notas. ¿Cómo es la segunda?', error: 'auditivo', item: `${k}`, suena: melodia([a, a + k], 1.5),
        respuesta: { modo: 'opciones', opciones: ['Más grave', 'Igual', 'Más aguda'], correcta: Math.sign(k) + 1 },
        pista: 'Tararea las dos. ¿Tu voz sube o baja?', porque: k ? `La segunda está ${Math.abs(k)} semitonos más ${k > 0 ? 'arriba: vibra más rápido' : 'abajo: vibra más lento'}.` : 'Las dos vibran a la misma frecuencia.',
      };
    },
    frecuencia({ armonicos = false }, r) {
      const f = el(r, [55, 110, 220, 440, 100, 200, 150]);
      if (armonicos && r() < 0.6) {
        const k = entero(r, 2, 6);
        return {
          enunciado: `Una cuerda da un sonido con fundamental de ${f} Hz. ¿Cuál es la frecuencia de su armónico número ${k}?`, error: 'conceptual', item: `a${f}x${k}`,
          respuesta: opciones(r, `${f * k} Hz`, [`${f * (k + 1)} Hz`, `${f + k} Hz`, `${f * 2 ** (k - 1)} Hz`, `${f * (k - 1)} Hz`].filter((x) => x !== `${f * k} Hz`)),
          pista: 'Los armónicos son múltiplos enteros. El número 1 es la propia fundamental.', porque: `${f} × ${k} = ${f * k}.`,
        };
      }
      const k = el(r, [-1, 1, 2]);
      const buena = f * 2 ** k;
      return {
        enunciado: `Una nota vibra a ${f} Hz. ¿A cuánto vibra la misma nota ${Math.abs(k) === 1 ? 'una octava' : 'dos octavas'} más ${k > 0 ? 'arriba' : 'abajo'}?`, error: 'conceptual', item: `o${f}x${k}`,
        respuesta: opciones(r, `${buena} Hz`.replace('.', ','), [`${f + 100} Hz`, `${f * 3} Hz`, `${f * 4} Hz`, `${f * 2} Hz`, `${f / 2} Hz`].map((x) => x.replace('.', ','))),
        pista: 'Cada octava duplica la frecuencia al subir y la divide entre dos al bajar.', porque: `Cada octava multiplica por 2 o divide entre 2: ${String(buena).replace('.', ',')} Hz.`,
      };
    },

    // --- Teclado ---
    nota_tecla({ negras = false, de = 48, a = 83 }, r) {
      let m;
      do m = entero(r, de, a); while (PS.notas.esNegra(m) && !negras);
      const otras = Array.from({ length: 12 }, (_, i) => 60 + i).filter((x) => negras || !PS.notas.esNegra(x)).map(nombreTecla);
      return {
        enunciado: '¿Qué nota es la tecla marcada?', error: 'visual', item: `${m}`, figura: { teclas: [m] }, suenaDespues: melodia([m], 1.5), respuesta: opciones(r, nombreTecla(m), otras),
        pista: `${PS.pistaTecla(m)}.`, porque: `${PS.pistaTecla(m)}: ${nombreTecla(m)}.`,
      };
    },
    encontrar({ negras = false, octava = false, de = 36, a = 95 }, r) {
      let m;
      do m = entero(r, de, a); while (PS.notas.esNegra(m) && !negras);
      const par = NEGRAS_PAR.find((p) => claseDe(p[0]) === m % 12);
      const x = par ? el(r, par) : null;
      const t = x ? nom(x) : nombreTecla(m);
      return {
        enunciado: octava ? `Toca este ${t}: el que se escribe ${x ? B(x) : PS.notas.nombre(m).replace(/\d/, '')}${PS.notas.octava(m)}` : `Toca cualquier ${t}`, error: 'visual', item: `${octava ? m : m % 12}${x || ''}`,
        respuesta: { modo: 'teclas', metas: [m], libre: !octava }, pista: `${PS.pistaTecla(m)}.${octava ? ` La octava 4 empieza en el Do central; cada Do hacia ${m < 60 ? 'la izquierda baja' : 'la derecha sube'} un número.` : ''}`, porque: `${PS.pistaTecla(m)}.`,
      };
    },
    enarmonico({ dobles = false }, r) {
      const pares = [...NEGRAS_PAR, ['E#', 'F'], ['Fb', 'E'], ['B#', 'C'], ['Cb', 'B'], ...(dobles ? [['F##', 'G'], ['Bbb', 'A'], ['C##', 'D'], ['Ebb', 'D'], ['G##', 'A'], ['Abb', 'G']] : [])];
      const [a, b] = baraja(r, el(r, pares));
      return {
        enunciado: `¿Qué otra nota se toca en la misma tecla que ${nom(a)}?`, error: 'conceptual', item: `${a}=${b}`,
        respuesta: opciones(r, nom(b), ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C#', 'Db', 'Eb', 'F#', 'Gb', 'Ab', 'Bb'].filter((x) => claseDe(x) !== claseDe(a)).map(nom)),
        pista: 'El sostenido (♯) sube un semitono y el bemol (♭) lo baja. Uno doble mueve dos semitonos.', porque: `${corto(a)} y ${corto(b)} son enarmónicas: comparten tecla, pero no se escriben igual ni cumplen el mismo papel.`,
      };
    },
    semitonos({ max = 2 }, r) {
      const a = entero(r, 52, 72);
      const k = max === 2 ? entero(r, 1, 2) : entero(r, 1, max);
      const dice = (x) => (x === 1 ? 'Un semitono' : x === 2 ? 'Un tono' : `${x} semitonos`);
      return {
        enunciado: '¿Qué distancia hay entre las dos teclas marcadas?', error: 'conceptual', item: `${a % 12}+${k}`, figura: { teclas: [a, a + k] }, suenaDespues: melodia([a, a + k]),
        respuesta: opciones(r, dice(k), Array.from({ length: Math.max(3, max) }, (_, i) => dice(i + 1)), max === 2 ? 3 : 4),
        pista: 'Cuenta cada tecla, blanca o negra, desde la siguiente a la primera hasta llegar a la segunda.', porque: `Hay ${k} ${k === 1 ? 'paso' : 'pasos'} de tecla a tecla.`,
      };
    },

    // --- Ritmo ---
    figura_valor({ figuras = 5 }, r) {
      const usables = FIGURAS.filter((_, i) => (figuras === 3 ? [0, 2, 4].includes(i) : figuras === 5 ? i !== 6 && i !== 3 : true));
      const [n, v] = el(r, usables);
      if (r() < 0.4) {
        const [n2, v2] = el(r, usables.filter((x) => x[1] !== v));
        const [gr, ch] = v > v2 ? [[n, v], [n2, v2]] : [[n2, v2], [n, v]];
        const k = gr[1] / ch[1];
        if (Number.isInteger(k)) {
          return {
            enunciado: `¿Cuántas figuras de «${ch[0]}» duran lo mismo que una ${gr[0]}?`, error: 'ritmico', item: `${gr[0]}/${ch[0]}`, respuesta: opciones(r, `${k}`, ['2', '3', '4', '6', '8', '12', '16']),
            pista: `Con la negra como un pulso, la ${gr[0]} dura ${pulsosTexto(gr[1]).toLowerCase()} y la ${ch[0]}, ${pulsosTexto(ch[1]).toLowerCase()}.`, porque: `${String(gr[1]).replace('.', ',')} ÷ ${String(ch[1]).replace('.', ',')} = ${k}.`,
          };
        }
      }
      return {
        enunciado: 'Si la negra vale un pulso, ¿cuánto dura esta figura?', error: 'ritmico', item: n, figura: { hoja: { ...hojaRitmo([[0, v]], [4, 4], 1) } }, respuesta: opciones(r, pulsosTexto(v), usables.map((x) => pulsosTexto(x[1]))),
        pista: 'Mira si la cabeza es hueca, si tiene plica (el palito), corchetes o un puntillo.', porque: `Es una ${n}.`,
      };
    },
    completa_compas({ compases = [[4, 4], [3, 4]], nivel = 2 }, r) {
      const c = el(r, compases);
      const total = (c[0] * 4) / c[1];
      const usables = FIGURAS.filter(([, v]) => (nivel > 2 ? v >= 0.25 : nivel > 1 ? v >= 0.5 && v !== 1.5 : v >= 1 && v !== 1.5));
      const falta = el(r, usables.filter(([, v]) => v < total));
      let resto = total - falta[1];
      const antes = [];
      while (resto > 1e-6) { const x = el(r, usables.filter(([, v]) => v <= resto + 1e-6)); antes.push(x); resto -= x[1]; }
      return {
        enunciado: `Compás de ${c.join('/')}: ${antes.map((x) => x[0]).join(' + ')} + ¿qué figura lo completa?`, error: 'ritmico', item: `${c.join('/')}${antes.map((x) => x[1]).join()}`,
        respuesta: opciones(r, mayus(falta[0]), usables.map((x) => mayus(x[0]))), pista: `Suma los pulsos que ya hay. En ${c.join('/')} caben ${String(total).replace('.', ',')} negras.`, porque: `Faltaban ${pulsosTexto(falta[1]).toLowerCase()} para llegar a ${String(total).replace('.', ',')}.`,
      };
    },
    compas_tipo(_, r) {
      const [t, d] = el(r, [['2/4', 'Dos pulsos de negra por compás'], ['3/4', 'Tres pulsos de negra por compás'], ['4/4', 'Cuatro pulsos de negra por compás'], ['6/8', 'Dos pulsos, cada uno dividido en tres corcheas'], ['9/8', 'Tres pulsos, cada uno dividido en tres corcheas'], ['2/2', 'Dos pulsos de blanca por compás'], ['5/4', 'Cinco pulsos de negra por compás']]);
      const todos = ['Dos pulsos de negra por compás', 'Tres pulsos de negra por compás', 'Cuatro pulsos de negra por compás', 'Dos pulsos, cada uno dividido en tres corcheas', 'Tres pulsos, cada uno dividido en tres corcheas', 'Dos pulsos de blanca por compás'];
      return { enunciado: `¿Cómo se siente normalmente un compás de ${t}?`, error: 'conceptual', item: t, respuesta: opciones(r, d, todos), pista: 'El número de abajo dice qué figura se cuenta (4 = negra, 8 = corchea). El de arriba, cuántas caben.', porque: `${t}: ${d.toLowerCase()}. En 6/8 y 9/8, a tempo normal, las corcheas se agrupan de tres en tres.` };
    },
    compas_oido({ tipos = [2, 3, 4] }, r) {
      const n = el(r, tipos);
      const total = n * 4;
      return {
        enunciado: 'Escucha los acentos. ¿Cada cuántos pulsos vuelve el fuerte?', error: 'auditivo', item: `${n}`, suena: { bpm: entero(r, 88, 116), notas: Array.from({ length: total }, (_, i) => nota(i % n ? 67 : 48, i, 0.5, i % n ? 0.32 : 0.95)) },
        respuesta: { modo: 'opciones', opciones: tipos.map((x) => `Cada ${x}`), correcta: tipos.indexOf(n) }, pista: 'Marca con el pie solo el golpe grave y cuenta hasta que vuelva.', porque: `El acento cae cada ${n} pulsos: compás de ${n}/4.`,
      };
    },
    subdivision_oido(_, r) {
      const k = el(r, [2, 3, 4]);
      return {
        enunciado: 'El clic marca el pulso. ¿En cuántas partes iguales se divide cada uno?', error: 'auditivo', item: `${k}`,
        suena: { bpm: entero(r, 56, 70), notas: Array.from({ length: 4 * k }, (_, i) => nota(67, 2 + i / k, 0.8 / k, i % k ? 0.4 : 0.75)), clics: Array.from({ length: 6 }, (_, i) => ({ pos: i, fuerte: i % 2 === 0 })) },
        respuesta: { modo: 'opciones', opciones: ['Dos: corcheas', 'Tres: tresillo', 'Cuatro: semicorcheas'], correcta: k - 2 }, pista: 'Di «ta-ka», «ta-ki-ta» o «ta-ka-di-mi» entre clic y clic. ¿Cuál encaja?', porque: `Caben ${k} notas iguales por pulso.`,
      };
    },
    polirritmia_oido(_, r) {
      const casos = [['2 contra 3', 2, 3], ['3 contra 4', 3, 4], ['2 contra 4, sin choque', 2, 4]];
      const i = entero(r, 0, 2);
      const [, a, b] = casos[i];
      const largo = 3;
      const notas = [];
      for (let v = 0; v < 3; v++) {
        for (let k = 0; k < a; k++) notas.push(nota(48, v * largo + (k * largo) / a, 0.4, 0.8));
        for (let k = 0; k < b; k++) notas.push(nota(76, v * largo + (k * largo) / b, 0.3, 0.6));
      }
      return { enunciado: 'Dos capas repartidas en el mismo tiempo. ¿Cuál es?', error: 'auditivo', item: `${i}`, suena: { bpm: 84, notas }, respuesta: { modo: 'opciones', opciones: casos.map((x) => x[0]), correcta: i }, pista: 'Cuenta primero los golpes graves de cada vuelta y luego los agudos.', porque: `${a} golpes graves contra ${b} agudos en cada vuelta.` };
    },
    ritmo_oido({ nivel = 2, compas = [4, 4] }, r) {
      const ritmos = [ritmo(r, nivel, compas[0])];
      while (ritmos.length < 3) { const x = ritmo(r, nivel, compas[0]); if (!ritmos.some((y) => claveRitmo(y) === claveRitmo(x))) ritmos.push(x); }
      const todos = baraja(r, ritmos);
      return {
        enunciado: 'Tras un compás de cuenta suena un ritmo. ¿Cuál es?', error: 'ritmico', item: claveRitmo(ritmos[0]), suena: suenaRitmo(ritmos[0], compas, 1),
        respuesta: { modo: 'opciones', hojas: todos.map((x) => hojaRitmo(x, compas, 1)), opciones: ['A', 'B', 'C'], correcta: todos.indexOf(ritmos[0]) }, pista: 'Compara solo el primer pulso de cada opción. Luego el segundo.', porque: 'Sigue la partitura mientras vuelves a oírlo.',
      };
    },
    ritmo_tocar({ nivel = 1, compas = [4, 4], bpm = 66 }, r) {
      const compases = 2;
      const tiempos = ritmo(r, nivel, compas[0] * compases);
      return {
        enunciado: 'Tras un compás de cuenta, toca este ritmo en el botón grande (o en la barra espaciadora).', error: 'ritmico', item: claveRitmo(tiempos), figura: { hoja: hojaRitmo(tiempos, compas, compases) },
        suenaGuia: suenaRitmo(tiempos, compas, compases, bpm), respuesta: { modo: 'ritmo', tiempos: tiempos.map((x) => x[0]), bpm, cuenta: compas[0], total: compas[0] * compases },
        pista: 'Cuenta en voz alta «uno y dos y…» antes de empezar.', porque: '',
      };
    },

    // --- Lectura ---
    nota_pentagrama({ clave = 'sol', de, a, alteradas = false }, r) {
      const [x, y] = RANGO[clave];
      const n = deGrado(entero(r, de ?? x, a ?? y));
      if (alteradas) n.a = el(r, [0, -1, 1]);
      return {
        enunciado: '¿Qué nota está escrita?', error: 'visual', item: clave + T.escribir(n), figura: { hoja: hoja([n], { clave, d: 4 }) }, suenaDespues: melodia([n], 2), respuesta: opciones(r, nom(n), 'CDEFGAB'.split('').map((l) => nom({ ...T.leer(l), a: n.a }))),
        pista: clave === 'sol' ? 'La clave de Sol se enrosca en la segunda línea desde abajo: esa línea es Sol.' : 'Los dos puntos de la clave de Fa abrazan la cuarta línea: esa línea es Fa.', porque: `Es ${nom(n)}, en la octava ${n.o}.`,
      };
    },
    leer_tecla({ clave = 'sol', de, a, alteradas = false }, r) {
      const [x, y] = RANGO[clave];
      const n = deGrado(entero(r, de ?? x, a ?? y));
      if (alteradas) n.a = el(r, [0, -1, 1].filter((x) => { const m = T.midi({ ...n, a: x }); return m >= 36 && m <= 96; }));
      return {
        enunciado: 'Toca en el teclado la nota escrita, en su octava exacta', error: 'visual', item: clave + T.escribir(n), figura: { hoja: hoja([n], { clave, d: 4 }) }, respuesta: { modo: 'teclas', metas: [T.midi(n)] },
        pista: `Se llama ${corto(n)}. ${clave === 'sol' ? 'El Do central va en una línea adicional debajo del pentagrama.' : 'El Do central va en una línea adicional encima del pentagrama.'}`, porque: `${nom(n)}, octava ${n.o}.`,
      };
    },
    pasos({ clave = 'sol' }, r) {
      const [x, y] = RANGO[clave];
      const a = entero(r, x + 1, y - 1);
      const k = el(r, [-1, 1, 0, -2, 2, 3, -3, 4, -4].filter((d) => a + d >= x - 1 && a + d <= y + 1));
      const dice = k === 0 ? 'Se repite' : `${k > 0 ? 'Sube' : 'Baja'} por ${Math.abs(k) === 1 ? 'paso' : 'salto'}`;
      return {
        enunciado: '¿Cómo se mueve la melodía de la primera a la segunda nota?', error: 'visual', item: `${clave}${a}${k}`, figura: { hoja: hoja([deGrado(a), deGrado(a + k)], { clave, d: 2, compas: [4, 4] }) }, suenaDespues: melodia([deGrado(a), deGrado(a + k)]),
        respuesta: opciones(r, dice, ['Se repite', 'Sube por paso', 'Baja por paso', 'Sube por salto', 'Baja por salto'], 5), pista: 'De línea al espacio de al lado hay un paso. De línea a línea, o más lejos, un salto.', porque: `${dice}.`,
      };
    },
    signo({ grupo = 'dinamica' }, r) {
      const banco = SIGNOS[grupo];
      const [s, q] = el(r, banco);
      const alReves = r() < 0.4;
      return {
        enunciado: alReves ? `¿Cómo se indica «${q}»?` : `¿Qué pide la indicación «${s}»?`, error: 'conceptual', item: `${s}${alReves}`, respuesta: opciones(r, alReves ? s : mayus(q), banco.map((x) => (alReves ? x[0] : mayus(x[1])))),
        pista: 'Piensa en la palabra italiana: piano es suave, forte es fuerte, -issimo es «muchísimo», mezzo es «medio».', porque: `${s}: ${q}.`,
      };
    },
    recorrido({ nivel = 2 }, r) {
      const casos = [
        ['|:  1  |  2  :|  3  |  4  |', '1 2 1 2 3 4', ['1 2 3 4', '1 2 3 4 1 2', '1 2 2 3 4'], 'Lo que está entre los signos de repetición se toca dos veces.'],
        ['|  1  |:  2  |  3  :|  4  |', '1 2 3 2 3 4', ['1 2 3 4', '1 2 3 1 2 3 4', '1 2 2 3 3 4'], 'Se vuelve al signo de apertura, no al principio.'],
        ['|:  1  |  2  | [1.ª casilla] 3  :| [2.ª casilla] 4  |', '1 2 3 1 2 4', ['1 2 3 1 2 3 4', '1 2 3 4', '1 2 3 4 1 2'], 'La segunda vez se salta la casilla 1 y se entra en la 2.'],
        ['|  1  |  2  Fine |  3  |  4  D.C. al Fine |', '1 2 3 4 1 2', ['1 2 3 4', '1 2 3 4 1 2 3 4', '1 2 3 4 3 4'], 'Da Capo: desde el principio. Se termina donde dice Fine.'],
        ['|  1  | 𝄋 2  |  3  Fine |  4  D.S. al Fine |', '1 2 3 4 2 3', ['1 2 3 4 1 2 3', '1 2 3 4', '1 2 3 4 4'], 'Dal Segno: se vuelve al signo 𝄋, no al principio.'],
        ['|  1  |  2  Al Coda ⊕ |  3  D.C. al Coda | ⊕ Coda 4  |', '1 2 3 1 2 4', ['1 2 3 4', '1 2 3 1 2 3 4', '1 2 3 4 1 2'], 'Se vuelve al principio y, al llegar a «Al Coda», se salta a la coda.'],
      ].slice(0, nivel * 3);
      const i = entero(r, 0, casos.length - 1);
      const [mapa, buena, malas, porque] = casos[i];
      return { enunciado: '¿En qué orden se tocan los compases?', error: 'conceptual', item: `${i}`, figura: { texto: mapa }, respuesta: opciones(r, buena, malas), pista: 'Síguelo con el dedo y anota cada compás al pasar.', porque };
    },

    // --- Intervalos ---
    intervalo_ver({ cuales = ['m2', 'M2', 'm3', 'M3', 'P4', 'P5'], clave = 'sol', numero = false }, r) {
      const q = el(r, cuales);
      const [x, y] = RANGO[clave];
      let a;
      let b;
      do { a = deGrado(entero(r, x - 2, y - 1)); b = T.sumar(a, q); } while (Math.abs(b.a) > 1 || T.grado(b) > y + 3);
      const dice = (t) => (numero ? T.nombreIntervalo(t).split(' ')[0] : mayus(T.nombreIntervalo(t)));
      const junto = r() < 0.5;
      return {
        enunciado: numero ? '¿Qué número de intervalo es? Cuenta letras, con las dos incluidas.' : '¿Qué intervalo forman?', error: 'visual', item: `${q}${T.escribir(a)}`, figura: { hoja: hoja(junto ? [[a, b]] : [a, b], { clave, d: junto ? 4 : 2, compas: [4, 4] }) }, suenaDespues: melodia([a, b]),
        respuesta: opciones(r, mayus(dice(q)), cuales.map((t) => mayus(dice(t)))), pista: `De ${corto(a)} a ${corto(b)}: primero cuenta letras (con las dos incluidas) y después semitonos.`,
        porque: `${corto(a)}–${corto(b)} abarca ${+q.slice(1)} letras y ${T.semitonos(q)} semitonos: ${T.nombreIntervalo(q)}.`,
      };
    },
    intervalo_construir({ cuales = ['M2', 'm3', 'M3', 'P5'], abajo = false }, r) {
      const q = el(r, cuales);
      const s = abajo && r() < 0.5 ? -1 : 1;
      let a;
      let b;
      do { a = T.leer(`${el(r, ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'F#', 'Eb'])}4`); b = T.sumar(a, q, s); } while (Math.abs(b.a) > 1);
      return {
        enunciado: `Desde ${nom(a)}, toca una ${T.nombreIntervalo(q)} hacia ${s > 0 ? 'arriba' : 'abajo'}`.replace('una unísono', 'un unísono'), error: 'conceptual', item: `${q}${s}${T.escribir(a)}`, figura: { teclas: [T.midi(a)] }, suenaDespues: melodia([a, b]),
        respuesta: { modo: 'teclas', metas: [T.midi(b)] }, pista: `Son ${T.semitonos(q)} semitonos.`, porque: `${corto(a)} a ${corto(b)}: ${T.semitonos(q)} semitonos y ${+q.slice(1)} letras.`,
      };
    },
    intervalo_oido({ cuales = ['M2', 'M3', 'P5', 'P8'], modo = 'mel' }, r) {
      const q = el(r, cuales);
      const a = entero(r, 53, 67);
      const b = a + T.semitonos(q);
      const REF = { m2: 'roza, como un aviso de peligro', M2: 'un paso normal de escala', m3: 'el arranque oscuro de un acorde menor', M3: 'el arranque claro de un acorde mayor', P4: 'el salto de muchos himnos al empezar', A4: 'inestable, pide moverse', P5: 'hueca, abierta y firme', m6: 'amplia y melancólica', M6: 'amplia y cálida', m7: 'tensa, de blues', M7: 'casi una octava, muy tirante', P8: 'la misma nota más arriba' };
      return {
        enunciado: modo === 'arm' ? 'Dos notas a la vez. ¿Qué intervalo es?' : 'Dos notas seguidas. ¿Qué intervalo es?', error: 'auditivo', item: `${q}${modo}${a % 12}`, suena: modo === 'arm' ? bloque([a, b]) : { bpm: 80, notas: [nota(a, 0, 1), nota(b, 1, 1), nota(a, 2.4, 2), nota(b, 2.4, 2)] },
        respuesta: opciones(r, mayus(T.nombreIntervalo(q)), cuales.map((t) => mayus(T.nombreIntervalo(t)))), pista: `Sonido buscado: ${REF[q] || 'canta la escala hasta la segunda nota y cuenta'}.`, porque: `${mayus(T.nombreIntervalo(q))}: ${T.semitonos(q)} semitonos; ${REF[q] || ''}.`,
      };
    },
    intervalo_invertir(_, r) {
      const q = el(r, ['m2', 'M2', 'm3', 'M3', 'P4', 'A4', 'P5', 'm6', 'M6', 'm7', 'M7']);
      const v = T.invertir(q);
      return {
        enunciado: `¿Cuál es la inversión de una ${T.nombreIntervalo(q)}?`, error: 'conceptual', item: q, respuesta: opciones(r, mayus(T.nombreIntervalo(v)), ['m2', 'M2', 'm3', 'M3', 'P4', 'd5', 'P5', 'm6', 'M6', 'm7', 'M7'].map((t) => mayus(T.nombreIntervalo(t)))),
        pista: 'Los dos números suman 9. Mayor se vuelve menor; justo sigue justo; aumentado se vuelve disminuido.', porque: `${+q.slice(1)} + ${+v.slice(1)} = 9.`,
      };
    },

    // --- Escalas y tonalidades ---
    escala_construir({ tipos = ['mayor'], nivel = 0 }, r) {
      const tipo = el(r, tipos);
      const raiz = centrar(raizDe(r, tipo, nivel));
      const l = [...T.escala(raiz, tipo), { ...raiz, o: raiz.o + 1 }];
      const pasos = l.slice(1).map((x, i) => T.midi(x) - T.midi(l[i])).map((x) => ({ 1: 'S', 2: 'T' })[x] || `${x}s`).join('-');
      return {
        enunciado: `Toca la escala ${T.ESCALAS[tipo][0].toLowerCase()} de ${corto(raiz)} subiendo, nota por nota`, error: 'conceptual', item: `${tipo}${T.letra(raiz)}`, figura: { teclas: [T.midi(raiz)] }, respuesta: { modo: 'teclas', metas: l.map(T.midi), orden: true },
        pista: `Distancias: ${pasos}. T es tono (2 semitonos), S es semitono${/\ds/.test(pasos) ? ' y 3s son 3 semitonos' : ''}.`, porque: `${lista(l)}.`,
      };
    },
    escala_falta({ tipos = ['mayor'], nivel = 1 }, r) {
      const tipo = el(r, tipos);
      const l = T.escala(T.leer(`${raizDe(r, tipo, nivel)}4`), tipo);
      const k = entero(r, 1, l.length - 1);
      const x = l[k];
      const otras = [-1, 0, 1].filter((a) => a !== x.a).map((a) => corto({ ...x, a })).concat(T.letra(x).length > 1 ? [corto(T.escrita(T.grado(x) + 1, T.midi(x))), corto(T.escrita(T.grado(x) - 1, T.midi(x)))].filter((t) => t.length < 6) : [corto(T.sumar(x, 'M2'))]);
      return {
        enunciado: `Escala ${T.ESCALAS[tipo][0].toLowerCase()} de ${corto(l[0])}: ${l.map((y, i) => (i === k ? '¿?' : corto(y))).join(' ')}. ¿Qué falta?`, error: 'conceptual', item: `${tipo}${T.letra(l[0])}${k}`, respuesta: opciones(r, corto(x), otras),
        pista: 'Cada letra aparece una sola vez. Después ajusta con ♯ o ♭ hasta cumplir la fórmula.', porque: `${lista(l)}.`, suenaDespues: melodia([...l, { ...l[0], o: l[0].o + 1 }], 0.5),
      };
    },
    escala_oido({ tipos = ['mayor', 'menor'] }, r) {
      const tipo = el(r, tipos);
      const raiz = entero(r, 55, 64);
      const l = T.escala({ l: 0, a: 0, o: 4 }, tipo).map((x) => T.midi(x) - 60 + raiz);
      const s = [...l, raiz + 12];
      return {
        enunciado: '¿Qué escala suena?', error: 'auditivo', item: `${tipo}${raiz}`, suena: melodia([...s, ...s.slice(0, -1).reverse()], 0.5, 90), respuesta: opciones(r, T.ESCALAS[tipo][0], tipos.map((t) => T.ESCALAS[t][0])),
        pista: 'Fíjate en la tercera nota (clara u oscura) y en si la penúltima empuja hacia la última.', porque: `Es ${T.ESCALAS[tipo][0].toLowerCase()}: grados ${B(T.ESCALAS[tipo][1])}.`,
      };
    },
    grado_nota({ nivel = 1, modo = 'mayor' }, r) {
      const l = T.escala(T.leer(`${raizDe(r, modo, nivel)}4`), modo);
      const k = entero(r, 1, 6);
      const N = ['tónica', 'supertónica', 'mediante', 'subdominante', 'dominante', 'superdominante', modo === 'menor' ? 'subtónica' : 'sensible'];
      return {
        enunciado: `En ${corto(l[0])} ${modo === 'mayor' ? 'mayor' : 'menor'}, ¿qué nota es el grado ${k + 1} (${N[k]})?`, error: 'conceptual', item: `${T.letra(l[0])}${k}${modo}`, respuesta: opciones(r, corto(l[k]), [...l.map(corto), corto({ ...l[k], a: l[k].a + 1 }), corto({ ...l[k], a: l[k].a - 1 })].filter((t) => !/♯♯|♭♭/.test(t))),
        pista: `Cuenta por la escala: ${lista(l.slice(0, k))}…`, porque: `${lista(l)}.`,
      };
    },
    armadura({ nivel = 2, menor = false }, r) {
      const t = el(r, TONOS[nivel]);
      const k = T.armadura(t);
      const dice = (x) => (menor ? `${corto(T.relativa(x))} menor` : `${corto(x)} mayor`);
      return {
        enunciado: `¿De qué tonalidad ${menor ? 'menor' : 'mayor'} es esta armadura?`, error: 'visual', item: `${t}${menor}`, figura: { hoja: { compas: [4, 4], compases: 1, tonalidad: t, notas: [] } }, respuesta: opciones(r, dice(t), TONOS[Math.max(2, nivel)].map(dice)),
        pista: menor ? 'Halla primero la mayor y baja tres semitonos (una tercera menor).' : k >= 0 ? 'Con sostenidos: un semitono por encima del último sostenido.' : 'Con bemoles: el penúltimo bemol da el nombre. Con uno solo, es Fa mayor.',
        porque: k ? `${Math.abs(k)} ${k > 0 ? (k === 1 ? 'sostenido' : 'sostenidos') : k === -1 ? 'bemol' : 'bemoles'}: ${dice(t)}.` : `Sin alteraciones: ${dice(t)}.`,
      };
    },
    relativa({ nivel = 2 }, r) {
      const t = el(r, TONOS[nivel]);
      const m = T.relativa(t);
      const alReves = r() < 0.5;
      return {
        enunciado: alReves ? `¿Cuál es la relativa mayor de ${corto(m)} menor?` : `¿Cuál es la relativa menor de ${corto(t)} mayor?`, error: 'conceptual', item: `${t}${alReves}`,
        respuesta: opciones(r, alReves ? `${corto(t)} mayor` : `${corto(m)} menor`, TONOS[3].map((x) => (alReves ? `${corto(x)} mayor` : `${corto(T.relativa(x))} menor`))), pista: 'Están a una tercera menor: tres semitonos. La menor queda debajo.', porque: `${corto(t)} mayor y ${corto(m)} menor comparten armadura.`,
      };
    },
    vecina({ nivel = 3 }, r) {
      const i = T.QUINTAS.indexOf(el(r, TONOS[nivel].filter((x) => Math.abs(T.armadura(x)) < 5)));
      const t = T.QUINTAS[i];
      const buena = T.QUINTAS[i + el(r, [-1, 1])];
      return {
        enunciado: `¿Cuál de estas tonalidades es vecina de ${corto(t)} mayor (una alteración de diferencia)?`, error: 'conceptual', item: `${t}${buena}`, respuesta: opciones(r, `${corto(buena)} mayor`, T.QUINTAS.filter((x, k) => Math.abs(k - i) > 2 && k > 1 && k < 13).map((x) => `${corto(x)} mayor`)),
        pista: 'En el círculo de quintas, las vecinas están a una quinta justa hacia arriba o hacia abajo.', porque: `${corto(T.QUINTAS[i - 1])} y ${corto(T.QUINTAS[i + 1])} están a una quinta de ${corto(t)}.`,
      };
    },
    transponer({ nivel = 2 }, r) {
      const [a, b] = baraja(r, TONOS[nivel]);
      const grados = [1, ...baraja(r, [2, 3, 4, 5, 6]).slice(0, 3)];
      const en = (t) => { const e = T.escala(T.leer(`${t}4`), 'mayor'); return grados.map((k) => e[k - 1]); };
      const buena = lista(en(b));
      const otros = [...TONOS[Math.min(4, nivel + 1)].filter((x) => x !== a && x !== b).map((x) => lista(en(x))), en(b).map((x, i) => corto(i === 2 ? { ...x, a: x.a ? 0 : 1 } : x)).join(' ')];
      return {
        enunciado: `«${lista(en(a))}» está en ${corto(a)} mayor. ¿Cómo queda transportado a ${corto(b)} mayor?`, error: 'conceptual', item: `${a}${b}${grados}`, suenaDespues: { bpm: 96, notas: [...en(a), ...en(b)].map((x, i) => nota(x, i + (i > 3 ? 1 : 0), 1)) }, respuesta: opciones(r, buena, otros),
        pista: `Pásalo a grados: ${grados.join(' ')}. Luego busca esos grados en la otra escala.`, porque: `Grados ${grados.join('-')} en ${corto(b)} mayor: ${buena}.`,
      };
    },
    modo_oido({}, r) {
      const menor = r() < 0.5;
      const raiz = el(r, ['C', 'D', 'E', 'F', 'G', 'A']);
      const modo = menor ? 'armonica' : 'mayor';
      const e = T.escala(centrar(raiz), modo);
      const mel = [0, el(r, [1, 2]), 2, el(r, [3, 4]), el(r, [2, 5]), 4, el(r, [1, 6]), 0].map((k) => (k === 6 ? { ...e[6], o: e[6].o - 1 } : e[k]));
      return {
        enunciado: 'Una melodía breve. ¿Está en modo mayor o menor?', error: 'auditivo', item: `${raiz}${menor}`, suena: { bpm: 104, notas: mel.map((x, i) => nota(x, i, i === 7 ? 2 : 1)) }, respuesta: { modo: 'opciones', opciones: ['Mayor', 'Menor'], correcta: +menor },
        pista: 'Céntrate en la tercera nota de la escala: ¿clara o sombría?', porque: `${corto(raiz)} ${menor ? 'menor' : 'mayor'}: su tercera es ${corto(e[2])}.`,
      };
    },
    grado_oido({ grados = [1, 3, 5] }, r) {
      const raiz = el(r, ['C', 'D', 'Eb', 'F', 'G', 'A']);
      const e = T.escala(centrar(raiz, 57), 'mayor');
      const k = el(r, grados);
      return {
        enunciado: 'Primero suena la casa: I–IV–V–I. Después, una nota sola. ¿Qué grado de la escala es?', error: 'auditivo', item: `${k}${raiz}`, suena: { bpm: 96, notas: [...[1, 4, 5, 1].flatMap((x, i) => vozAcorde(raiz, x, 'mayor').map((y) => nota(y, i, 1, 0.45))), nota(e[k - 1], 5, 2.5, 0.8)] },
        respuesta: { modo: 'opciones', opciones: grados.map((x) => `Grado ${x}`), correcta: grados.indexOf(k) }, pista: 'Canta la nota y baja por la escala hasta sentir reposo. Cuenta los pasos.', porque: `Es el grado ${k} de ${corto(raiz)} mayor: ${corto(e[k - 1])}.`,
      };
    },

    // --- Acordes ---
    acorde_construir({ tipos = [''], nivel = 0, inversiones = [0] }, r) {
      const tipo = el(r, tipos);
      const raiz = centrar(el(r, nivel ? TONOS[nivel] : ['C', 'F', 'G', 'D', 'A', 'E']), 53);
      const inv = el(r, inversiones.filter((x) => x < T.ACORDES[tipo][1].split(' ').length));
      const l = T.invertirAcorde(T.acorde(raiz, tipo), inv);
      return {
        enunciado: `Construye ${nombreAcorde(raiz, tipo)} (${corto(raiz)} ${T.ACORDES[tipo][0]})${inversiones.length > 1 ? `, ${['en estado fundamental', 'en primera inversión', 'en segunda inversión', 'en tercera inversión'][inv]}` : ''}`, error: 'conceptual', item: `${tipo}${T.letra(raiz)}${inv}`,
        suenaDespues: bloque(l), respuesta: { modo: 'teclas', metas: l.map(T.midi), libre: inversiones.length === 1 }, figura: { teclas: [] },
        pista: `Fórmula desde la fundamental: ${B(T.ACORDES[tipo][1]).split(' ').join(', ')}. En semitonos: ${T.acorde(raiz, tipo).slice(1).map((x) => T.midi(x) - T.midi(raiz)).join(', ')}.`, porque: `${nombreAcorde(raiz, tipo)}: ${lista(l)}.`,
      };
    },
    acorde_ver({ tipos = ['', 'm'], nivel = 1, inversiones = [0], clave = 'sol' }, r) {
      const tipo = el(r, tipos);
      const raiz = centrar(el(r, TONOS[nivel]), clave === 'sol' ? 60 : 45);
      const inv = el(r, inversiones);
      const l = T.invertirAcorde(T.acorde(raiz, tipo), inv);
      const otras = [...tipos.map((t) => nombreAcorde(raiz, t)), ...l.map((x) => nombreAcorde(x, tipo)), ...TONOS[nivel].map((x) => nombreAcorde(x, tipo))].filter((t) => !/♯♯|♭♭/.test(t));
      return {
        enunciado: '¿Qué acorde está escrito?', error: 'visual', item: `${tipo}${T.letra(raiz)}${inv}`, figura: { hoja: hoja([l], { clave, d: 4 }) }, suenaDespues: bloque(l), respuesta: opciones(r, nombreAcorde(raiz, tipo), otras),
        pista: 'Si las notas van todas en líneas o todas en espacios, la de abajo da el nombre. Si no, ordénalas por terceras.', porque: `${lista(l)}: ${nombreAcorde(raiz, tipo)}${inv ? `, inversión ${inv}` : ''}.`,
      };
    },
    acorde_oido({ tipos = ['', 'm'] }, r) {
      const tipo = el(r, tipos);
      const a = entero(r, 53, 65);
      const l = T.acorde({ l: 0, a: 0, o: 4 }, tipo).map((x) => T.midi(x) - 60 + a);
      return {
        enunciado: '¿Qué tipo de acorde suena?', error: 'auditivo', item: `${tipo}${a}`, suena: { bpm: 80, notas: [...l.map((x) => nota(x, 0, 2)), ...l.map((x, i) => nota(x, 2.5 + i * 0.5, 0.5)), ...l.map((x) => nota(x, 2.5 + l.length * 0.5, 2))] },
        respuesta: opciones(r, mayus(T.ACORDES[tipo][0]), tipos.map((t) => mayus(T.ACORDES[t][0])), Math.max(2, Math.min(5, tipos.length))), pista: 'Mayor: claro y estable. Menor: sombrío y estable. Disminuido: encogido y tenso. Aumentado: flotante. Con séptima: hay una nota más que tira.', porque: `Es ${T.ACORDES[tipo][0]}: ${B(T.ACORDES[tipo][1])}.`,
      };
    },
    inversion({ nivel = 1, tipos = ['', 'm'] }, r) {
      const tipo = el(r, tipos);
      const raiz = centrar(el(r, TONOS[nivel]), 60);
      const inv = entero(r, 0, 2);
      const l = T.invertirAcorde(T.acorde(raiz, tipo), inv);
      return {
        enunciado: `Este acorde es ${nombreAcorde(raiz, tipo)}. ¿En qué posición está?`, error: 'visual', item: `${inv}${T.letra(raiz)}${tipo}`, figura: { hoja: hoja([l], { d: 4 }) }, suenaDespues: bloque(l),
        respuesta: { modo: 'opciones', opciones: ['Estado fundamental', 'Primera inversión', 'Segunda inversión'], correcta: inv }, pista: 'Mira solo la nota de abajo: ¿es la fundamental, la tercera o la quinta?', porque: `Abajo está ${corto(l[0])}, la ${['fundamental', 'tercera', 'quinta'][inv]}.`,
      };
    },
    cifrado({ tipos = ['', 'm', '7'], nivel = 2 }, r) {
      const tipo = el(r, tipos);
      const raiz = T.leer(`${el(r, TONOS[nivel])}4`);
      const buena = lista(T.acorde(raiz, tipo));
      const otras = [...new Set([...tipos, '', 'm', '7', 'maj7', 'dim', 'sus4'])].filter((t) => t !== tipo).map((t) => lista(T.acorde(raiz, t)));
      return {
        enunciado: `¿Qué notas forman ${nombreAcorde(raiz, tipo)}?`, error: 'conceptual', item: `${T.letra(raiz)}${tipo}`, suenaDespues: bloque(T.acorde(raiz, tipo)), respuesta: opciones(r, buena, otras),
        pista: `${mayus(T.ACORDES[tipo][0])}: ${B(T.ACORDES[tipo][1])} desde ${corto(raiz)}.`, porque: `${nombreAcorde(raiz, tipo)} (${T.ACORDES[tipo][0]}): ${buena}.`,
      };
    },

    // --- Armonía funcional ---
    grado_acorde({ nivel = 1, modo = 'mayor', con7 = false }, r) {
      const t = raizDe(r, modo, nivel);
      const k = entero(r, 1, 7);
      const a = T.deGrado(`${t}4`, k, modo, con7);
      const todos = [1, 2, 3, 4, 5, 6, 7].map((x) => T.deGrado(`${t}4`, x, modo, con7).cifrado);
      return {
        enunciado: `En ${corto(t)} ${modo === 'mayor' ? 'mayor' : 'menor (armónica)'}, ¿qué acorde es ${a.romano}?`, error: 'conceptual', item: `${t}${k}${modo}`, suenaDespues: bloque(a.notas), respuesta: opciones(r, a.cifrado, [...todos, nombreAcorde(a.notas[0], a.tipo === 'm' ? '' : 'm')]),
        pista: `Busca el grado ${k} de la escala y arma terceras solo con notas de la escala.`, porque: `${lista(a.notas)}: ${a.cifrado}.`,
      };
    },
    funcion({ nivel = 1 }, r) {
      const t = el(r, TONOS[nivel]);
      const k = el(r, [1, 2, 4, 5, 6, 7]);
      const f = { 1: 0, 6: 0, 2: 1, 4: 1, 5: 2, 7: 2 }[k];
      const a = T.deGrado(`${t}4`, k);
      const nombres = ['Tónica: reposo', 'Subdominante: salida', 'Dominante: tensión'];
      return {
        enunciado: `En ${corto(t)} mayor, ¿qué función cumple normalmente ${a.cifrado}?`, error: 'conceptual', item: `${t}${k}`, suenaDespues: acordes([1, k, 5, 1].map((x) => vozAcorde(t, x, 'mayor')), 1.5), respuesta: { modo: 'opciones', opciones: nombres, correcta: f },
        pista: `Primero su grado: ${corto(a.notas[0])} es el grado ${k} de ${corto(t)}.`, porque: `Es ${a.romano}. ${['I y vi reposan (vi es un reposo más débil).', 'ii y IV se alejan de la casa y preparan la dominante.', 'V y vii° contienen la sensible y empujan a la tónica.'][f]}`,
      };
    },
    cadencia_oido({ cuales = Object.keys(CADENCIAS) }, r) {
      const c = el(r, cuales);
      const t = el(r, ['C', 'D', 'F', 'G', 'A']);
      return {
        enunciado: '¿Cómo termina la frase?', error: 'auditivo', item: `${c}${t}`, suena: acordes(CADENCIAS[c].map((x) => vozAcorde(t, x, 'mayor')), 1.5, 72), respuesta: opciones(r, c, cuales),
        pista: '¿Termina en casa, se queda en el aire o llega a un sitio inesperado?', porque: `${c}: ${romanos(t, CADENCIAS[c], 'mayor')}.`,
      };
    },
    progresion_oido({ cuales = [0, 1, 2, 3] }, r) {
      const i = el(r, cuales);
      const t = el(r, ['C', 'D', 'F', 'G', 'A']);
      return {
        enunciado: '¿Qué progresión suena?', error: 'auditivo', item: `${i}${t}`, suena: acordes(PROGRESIONES[i].map((x) => vozAcorde(t, x, 'mayor')), 2, 76), respuesta: opciones(r, romanos('C', PROGRESIONES[i]), cuales.map((k) => romanos('C', PROGRESIONES[k]))),
        pista: 'Canta solo los bajos. ¿Empieza en casa? ¿Por dónde pasa el acorde menor?', porque: `${romanos('C', PROGRESIONES[i])}, en ${corto(t)} mayor.`,
      };
    },
    voces({ nivel = 1 }, r) {
      const t = el(r, TONOS[nivel]);
      const [a, b] = el(r, [[1, 4], [1, 5], [4, 5], [5, 1], [6, 4], [2, 5], [4, 1]]);
      const base = T.deGrado(`${t}4`, a).notas;
      const destino = T.deGrado(`${t}4`, b).notas;
      const candidatas = [0, 1, 2].flatMap((v) => [-1, 0].map((o) => T.invertirAcorde(destino, v).map((x) => ({ ...x, o: x.o + o }))));
      const mueve = (l) => l.reduce((s, x, i) => s + Math.abs(T.midi(x) - T.midi(base[i])), 0);
      const orden = candidatas.sort((x, y) => mueve(x) - mueve(y));
      const dice = (l) => l.map((x) => corto(x) + x.o).join(' ');
      return {
        enunciado: `Vienes de ${dice(base)} y sigue ${T.deGrado(`${t}4`, b).cifrado}. ¿Qué posición mueve menos la mano?`, error: 'conceptual', item: `${t}${a}${b}`, suenaDespues: acordes([base, orden[0]]), respuesta: opciones(r, dice(orden[0]), orden.filter((l) => mueve(l) > mueve(orden[0])).map(dice)),
        pista: 'Deja quietas las notas comunes y mueve las demás a la más cercana.', porque: `Suma solo ${mueve(orden[0])} semitonos de movimiento entre las tres voces.`,
      };
    },
    dominante_sec({ nivel = 1 }, r) {
      const t = el(r, TONOS[nivel]);
      const k = el(r, [2, 5, 6, 4]);
      const meta = T.deGrado(`${t}4`, k);
      const buena = `${T.letra(T.sumar(meta.notas[0], 'P5'))}7`;
      return {
        enunciado: `En ${corto(t)} mayor, ¿qué acorde es V7/${meta.romano} (la dominante de ${meta.cifrado})?`, error: 'conceptual', item: `${t}${k}`, suenaDespues: acordes([T.acorde(T.sumar(meta.notas[0], 'P4', -1), '7'), meta.notas]),
        respuesta: opciones(r, buena, [1, 2, 3, 4, 5, 6].map((x) => `${T.letra(T.sumar(T.deGrado(`${t}4`, x).notas[0], 'P5'))}7`)), pista: 'Imagina que el acorde de destino es la casa por un momento. Su V7 está una quinta justa arriba.', porque: `Una quinta sobre ${corto(meta.notas[0])}: ${buena}, que resuelve en ${meta.cifrado}.`,
      };
    },
    prestado({ nivel = 1 }, r) {
      const t = el(r, TONOS[nivel]);
      const [tok, tipo, rom] = el(r, [['4', 'm', 'iv'], ['b6', '', '♭VI'], ['b7', '', '♭VII'], ['b3', '', '♭III']]);
      const buena = nombreAcorde(T.subir(`${t}4`, tok), tipo);
      return {
        enunciado: `En ${corto(t)} mayor, ¿cuál de estos acordes viene prestado de ${corto(t)} menor?`, error: 'conceptual', item: `${t}${rom}`, suenaDespues: acordes([T.acorde(`${t}4`), T.acorde(T.subir(`${t}4`, tok), tipo), T.acorde(`${t}4`)]), respuesta: opciones(r, buena, [2, 3, 4, 5, 6].map((x) => T.deGrado(`${t}4`, x).cifrado)),
        pista: 'Descarta los que se arman solo con notas de la escala mayor.', porque: `${buena} es ${rom}: usa notas de ${corto(t)} menor.`,
      };
    },
    modulacion({ nivel = 2 }, r) {
      const i = T.QUINTAS.indexOf(el(r, TONOS[nivel]));
      const [a, b] = [T.QUINTAS[i], T.QUINTAS[i + 1]];
      const de = (t) => [1, 2, 3, 4, 5, 6].map((k) => T.deGrado(`${t}4`, k).cifrado);
      const comunes = de(a).filter((x) => de(b).includes(x));
      const buena = el(r, comunes);
      return {
        enunciado: `Quieres modular de ${corto(a)} mayor a ${corto(b)} mayor. ¿Qué acorde sirve de pivote (pertenece a las dos)?`, error: 'conceptual', item: `${a}${buena}`, respuesta: opciones(r, buena, [...de(a), ...de(b)].filter((x) => !comunes.includes(x))),
        pista: `La única nota que cambia es ${corto(T.escala(T.leer(`${a}4`), 'mayor')[3])}, que pasa a ${corto(T.escala(T.leer(`${b}4`), 'mayor')[6])}. Busca un acorde que no la use.`, porque: `Acordes comunes: ${comunes.join(', ')}.`,
      };
    },

    // --- Oído y memoria ---
    dictado({ n = 3, tono = 'C', saltos = 2, bpm = 72 }, r) {
      const e = [...T.escala(centrar(tono), 'mayor'), { ...centrar(tono), o: centrar(tono).o + 1 }];
      const ks = [el(r, [0, 2, 4])];
      while (ks.length < n) { const k = ks.at(-1) + el(r, [-1, 1, -1, 1, saltos, -saltos, 0]); if (k >= 0 && k < e.length) ks.push(k); }
      const l = ks.map((k) => e[k]);
      return {
        enunciado: `Escucha ${n} notas y repítelas en el teclado. La primera está marcada.`, error: 'auditivo', item: `${tono}${ks}`, figura: { teclas: [T.midi(l[0])] }, suena: melodia(l, 1, bpm), respuesta: { modo: 'teclas', metas: l.map(T.midi), orden: true },
        pista: `Dirección: ${ks.slice(1).map((k, i) => ({ 1: 'sube', '-1': 'baja', 0: 'repite' })[Math.sign(k - ks[i])]).join(', ')}.`, porque: `${lista(l)}.`,
      };
    },
    memoria({ n = 4, tono = 'C', segundos = 6 }, r) {
      const q = G.dictado({ n, tono, saltos: 2 }, r);
      const l = q.respuesta.metas;
      return {
        ...q, enunciado: `Mira la frase ${segundos} segundos, busca su dibujo y tócala de memoria`, error: 'visual', suena: undefined, suenaDespues: melodia(l), item: `m${q.item}`,
        figura: { hoja: hoja(l.map((m) => T.escrita(Math.floor(m / 12 - 1) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][m % 12], m)), { compas: [4, 4] }), ocultar: segundos }, pista: `No memorices nota por nota: ${q.pista.replace('Dirección: ', '')}`,
      };
    },
    error_oido({ n = 5 }, r) {
      const q = G.dictado({ n, saltos: 2 }, r);
      const l = q.respuesta.metas;
      const k = entero(r, 1, n - 1);
      const suena = l.map((m, i) => (i === k ? m + el(r, [-2, -1, 1, 2]) : m));
      const escritas = l.map((m) => T.escrita(Math.floor(m / 12 - 1) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][m % 12], m));
      return {
        enunciado: 'La partitura es correcta, pero alguien la toca con un error. ¿En qué nota?', error: 'auditivo', item: `${l}${k}`, figura: { hoja: hoja(escritas, { compas: [n, 4] }) }, suena: melodia(suena, 1, 76),
        respuesta: { modo: 'opciones', opciones: l.map((_, i) => `Nota ${i + 1}`), correcta: k }, pista: 'Imagina la frase antes de oírla y sigue las cabezas con el dedo.', porque: `En la nota ${k + 1} estaba escrito ${corto(escritas[k])} y sonó otra.`,
      };
    },

    // --- Interpretación y forma ---
    articulacion_oido(_, r) {
      const i = entero(r, 0, 2);
      const l = [60, 62, 64, 65, 67, 65, 64, 62];
      return {
        enunciado: '¿Cómo están tocadas estas notas?', error: 'auditivo', item: `${i}${r() < 0.5}`, suena: { bpm: 108, notas: l.map((m, k) => nota(m + 5, k, [1.05, 0.25, 0.7][i])) }, respuesta: { modo: 'opciones', opciones: ['Legato', 'Staccato', 'Portato'], correcta: i },
        pista: 'Escucha el hueco entre nota y nota.', porque: ['Cada nota se une con la siguiente: legato.', 'Notas muy cortas y separadas: staccato.', 'Separadas apenas, sin llegar a ser cortas: portato.'][i],
      };
    },
    dinamica_oido(_, r) {
      const i = entero(r, 0, 2);
      const l = [60, 64, 67, 72, 67, 64, 60, 67];
      const f = (k) => [0.25 + k * 0.1, 0.95 - k * 0.1, 0.6][i];
      return {
        enunciado: '¿Qué hace el volumen?', error: 'auditivo', item: `${i}${Math.floor(r() * 3)}`, suena: { bpm: 100, notas: l.map((m, k) => nota(m, k, 0.95, f(k))) }, respuesta: { modo: 'opciones', opciones: ['Crescendo', 'Diminuendo', 'Se mantiene'], correcta: i },
        pista: 'Compara la primera nota con la última.', porque: ['Crece de principio a fin.', 'Baja de principio a fin.', 'La fuerza no cambia.'][i],
      };
    },
    forma(_, r) {
      const [t, n] = el(r, [['A – B', 'Binaria'], ['A – B – A', 'Ternaria'], ['A – B – A – C – A', 'Rondó'], ['A – A′ – A″ – A‴', 'Tema con variaciones'], ['Exposición – Desarrollo – Reexposición', 'Forma sonata'], ['Verso – Estribillo – Verso – Estribillo – Puente – Estribillo', 'Canción con estribillo'], ['A – A – B – B', 'Binaria'], ['A – B – A′', 'Ternaria'], ['A – B – A – C – A – B – A', 'Rondó']]);
      return { enunciado: '¿Qué forma tiene este esquema?', error: 'conceptual', item: t, figura: { texto: t }, respuesta: opciones(r, n, ['Binaria', 'Ternaria', 'Rondó', 'Tema con variaciones', 'Forma sonata', 'Canción con estribillo']), pista: 'Pregúntate qué material vuelve y cuántas veces.', porque: `${t}: ${n.toLowerCase()}.` };
    },
  };

  // Pregunta escrita en una lección. Las opciones cambian de orden cada vez.
  PS.retoConcepto = (id, k, [texto, ops, correcta, porque], r = Math.random) => {
    const orden = baraja(r, ops.map((_, i) => i));
    return { tipo: 'concepto', enunciado: texto, error: 'conceptual', item: `${id}#${k}`, respuesta: { modo: 'opciones', opciones: orden.map((i) => ops[i]), correcta: orden.indexOf(correcta) }, pista: 'La respuesta está en la explicación de la lección.', porque };
  };
  PS.generarReto = ([tipo, params = {}], r = Math.random) => {
    if (!G[tipo]) throw new Error(`Reto desconocido: ${tipo}`);
    return { tipo, ...G[tipo](params, r) };
  };
  PS.tiposDeReto = Object.keys(G);

  // Compara los golpes con el ritmo pedido. Todo en segundos desde el primer pulso real.
  PS.juzgarRitmo = (golpes, pedidos, margen = 0.15) => {
    const libres = [...golpes];
    const desvios = [];
    for (const t of pedidos) {
      const k = libres.reduce((m, x, i) => (m < 0 || Math.abs(x - t) < Math.abs(libres[m] - t) ? i : m), -1);
      if (k >= 0 && Math.abs(libres[k] - t) <= margen) desvios.push(libres.splice(k, 1)[0] - t);
    }
    const media = desvios.reduce((s, x) => s + x, 0) / (desvios.length || 1);
    // Se admite un golpe fallado de cada siete y uno de más: es un ritmo corto, no un cronómetro.
    return { bien: desvios.length, pedidos: pedidos.length, deMas: libres.length, media, ok: desvios.length >= pedidos.length * 0.85 && libres.length <= 1 };
  };
})(globalThis);
