// Teoría musical con notas bien escritas: intervalos, escalas, acordes y tonalidades. Funciones puras.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const LETRAS = 'CDEFGAB';
  const NATURAL = [0, 2, 4, 5, 7, 9, 11];
  const LATINO = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const JUSTOS = new Set([0, 3, 4]); // unísono, cuarta y quinta (número menos uno, módulo 7)
  const mod = (a, n) => ((a % n) + n) % n;
  const signo = (a) => (a < 0 ? 'b' : '#').repeat(Math.abs(a));
  const bonito = (t) => t.replace(/#/g, '♯').replace(/b/g, '♭');

  // 'F#4' -> { l: 3, a: 1, o: 4 }. Sin octava se toma la 4.
  function leer(texto) {
    const m = /^([A-G])(#{0,2}|b{0,2})(-?\d)?$/.exec(texto);
    if (!m) throw new Error(`Nota ilegible: ${texto}`);
    return { l: LETRAS.indexOf(m[1]), a: m[2].length * (m[2][0] === 'b' ? -1 : 1), o: m[3] === undefined ? 4 : +m[3] };
  }
  const n = (x) => (typeof x === 'string' ? leer(x) : x);
  const midi = (x) => { const y = n(x); return NATURAL[y.l] + y.a + (y.o + 1) * 12; };
  const escribir = (x) => { const y = n(x); return LETRAS[y.l] + signo(y.a) + y.o; };
  const letra = (x) => { const y = n(x); return bonito(LETRAS[y.l] + signo(y.a)); };
  const nombre = (x) => { const y = n(x); return LATINO[y.l] + bonito(signo(y.a)); };
  const grado = (x) => { const y = n(x); return y.o * 7 + y.l; };
  // Nota con la letra del grado absoluto dado y la altura pedida.
  function escrita(gr, alto) {
    const x = { l: mod(gr, 7), a: 0, o: Math.floor(gr / 7) };
    x.a = alto - midi(x);
    return x;
  }

  // --- Intervalos --- 'P5', 'm3', 'M3', 'A4', 'd5'… número y especie.
  function semitonos(cual) {
    const [, especie, num] = /^([PMmAd])(\d+)$/.exec(cual);
    const k = num - 1;
    const base = NATURAL[k % 7] + 12 * Math.floor(k / 7);
    return base + (JUSTOS.has(k % 7) ? { P: 0, A: 1, d: -1 } : { M: 0, m: -1, A: 1, d: -2 })[especie];
  }
  const sumar = (x, cual, sentido = 1) => escrita(grado(x) + sentido * (cual.slice(1) - 1), midi(x) + sentido * semitonos(cual));
  function entre(a, b) {
    if (grado(b) < grado(a) || (grado(b) === grado(a) && midi(b) < midi(a))) [a, b] = [b, a];
    const k = grado(b) - grado(a);
    const dif = midi(b) - midi(a) - NATURAL[k % 7] - 12 * Math.floor(k / 7);
    const especie = (JUSTOS.has(k % 7) ? { 0: 'P', 1: 'A', '-1': 'd' } : { 0: 'M', '-1': 'm', 1: 'A', '-2': 'd' })[dif];
    return especie ? especie + (k + 1) : null;
  }
  const ORDINAL = ['', 'unísono', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava', 'novena', 'décima', 'undécima', 'duodécima', 'decimotercera'];
  function nombreIntervalo(cual) {
    const num = +cual.slice(1);
    const o = num === 1 || num === 8 ? { P: num === 8 ? 'justa' : '' } : {};
    const e = { P: 'justa', M: 'mayor', m: 'menor', A: 'aumentada', d: 'disminuida', ...o }[cual[0]];
    return num === 1 ? (cual[0] === 'P' ? 'unísono' : 'unísono aumentado') : `${ORDINAL[num]} ${e}`;
  }
  function invertir(cual) {
    const num = ((+cual.slice(1) - 1) % 7) + 1;
    return { P: 'P', M: 'm', m: 'M', A: 'd', d: 'A' }[cual[0]] + (9 - num);
  }

  // --- Escalas y acordes --- por grados respecto a la escala mayor: 'b3', '#4', 'bb7'.
  function subir(raiz, token) {
    const [, alt, num] = /^([#b]*)(\d+)$/.exec(token);
    const k = num - 1;
    const base = NATURAL[k % 7] + 12 * Math.floor(k / 7);
    return escrita(grado(raiz) + k, midi(raiz) + base + alt.length * (alt[0] === 'b' ? -1 : 1));
  }
  const ESCALAS = {
    mayor: ['Mayor', '1 2 3 4 5 6 7'], menor: ['Menor natural', '1 2 b3 4 5 b6 b7'], armonica: ['Menor armónica', '1 2 b3 4 5 b6 7'], melodica: ['Menor melódica (al subir)', '1 2 b3 4 5 6 7'],
    dorica: ['Dórica', '1 2 b3 4 5 6 b7'], frigia: ['Frigia', '1 b2 b3 4 5 b6 b7'], lidia: ['Lidia', '1 2 3 #4 5 6 7'], mixolidia: ['Mixolidia', '1 2 3 4 5 6 b7'], locria: ['Locria', '1 b2 b3 4 b5 b6 b7'],
    penta: ['Pentatónica mayor', '1 2 3 5 6'], pentamenor: ['Pentatónica menor', '1 b3 4 5 b7'], blues: ['Blues', '1 b3 4 b5 5 b7'],
    tonos: ['De tonos enteros', '1 2 3 #4 #5 b7'], disminuida: ['Disminuida (tono-semitono)', '1 2 b3 4 b5 b6 6 7'],
  };
  const ACORDES = {
    '': ['mayor', '1 3 5'], m: ['menor', '1 b3 5'], dim: ['disminuido', '1 b3 b5'], aug: ['aumentado', '1 3 #5'], sus2: ['suspendido de segunda', '1 2 5'], sus4: ['suspendido de cuarta', '1 4 5'],
    6: ['mayor con sexta', '1 3 5 6'], add9: ['mayor con novena añadida', '1 3 5 9'], 7: ['séptima de dominante', '1 3 5 b7'], maj7: ['séptima mayor', '1 3 5 7'], m7: ['menor séptima', '1 b3 5 b7'],
    m7b5: ['semidisminuido', '1 b3 b5 b7'], dim7: ['séptima disminuida', '1 b3 b5 bb7'], 9: ['dominante con novena', '1 3 5 b7 9'], maj9: ['séptima mayor con novena', '1 3 5 7 9'], m9: ['menor séptima con novena', '1 b3 5 b7 9'],
  };
  const escala = (raiz, tipo) => ESCALAS[tipo][1].split(' ').map((t) => subir(raiz, t));
  const acorde = (raiz, tipo = '') => ACORDES[tipo][1].split(' ').map((t) => subir(raiz, t));
  // Sube una octava las notas graves: inversión 1, 2 o 3.
  function invertirAcorde(notas, veces) {
    const s = notas.map((x) => ({ ...x }));
    for (let i = 0; i < veces; i++) { const x = s.shift(); s.push({ ...x, o: x.o + 1 }); }
    return s;
  }

  // --- Tonalidades ---
  const QUINTAS = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
  const armadura = (tono) => QUINTAS.indexOf(tono) - 7; // positivos: sostenidos; negativos: bemoles
  const relativa = (tono) => letraSola(sumar(tono, 'm3', -1)); // de la mayor a su relativa menor
  function letraSola(x) { const y = n(x); return LETRAS[y.l] + signo(y.a); }
  const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  // Acorde diatónico de un grado (1 a 7) en mayor o en menor armónica (modo 'armonica') o natural.
  function deGrado(tono, g1, modo = 'mayor', con7 = false) {
    const e = escala(tono, modo);
    const en = (k) => { const x = e[mod(k, 7)]; return { ...x, o: x.o + Math.floor(k / 7) }; };
    const notas = [0, 2, 4, ...(con7 ? [6] : [])].map((k) => en(g1 - 1 + k));
    const s = notas.slice(1).map((x) => midi(x) - midi(notas[0])).join();
    const tipo = Object.keys(ACORDES).find((k) => acorde(notas[0], k).slice(1).map((x) => midi(x) - midi(notas[0])).join() === s) ?? '';
    const menor = /^(m|dim)/.test(tipo) && !/^maj/.test(tipo);
    const romano = (menor ? ROMANOS[g1 - 1].toLowerCase() : ROMANOS[g1 - 1]) + (tipo.startsWith('dim') || tipo === 'm7b5' ? '°' : tipo === 'aug' ? '+' : '') + (con7 ? '7' : '');
    return { notas, tipo, romano, cifrado: letra(notas[0]) + bonito(tipo) };
  }

  PS.teoria = {
    LETRAS, leer, midi, escribir, letra, nombre, grado, escrita, semitonos, sumar, entre, nombreIntervalo, invertir, subir, ESCALAS, ACORDES, escala, acorde, invertirAcorde,
    QUINTAS, armadura, relativa, letraSola, deGrado, bonito,
  };
})(globalThis);
