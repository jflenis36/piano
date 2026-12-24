// Lector de archivos MIDI estándar (.mid, formatos 0 y 1).
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  // Devuelve { pistas: [{ nombre, notas, media }], bpm, tempos: [{ negra, bpm }], cambiosTempo, compases: [{ negra, tipo }],
  // tonalidad: la mayor que corresponde a la armadura, sinArmadura: el archivo no la trae, menor }
  function leerMidi(buffer) {
    const v = new DataView(buffer);
    const texto = (p, n) => String.fromCharCode(...new Uint8Array(buffer, p, n));
    if (buffer.byteLength < 14 || texto(0, 4) !== 'MThd') throw new Error('No es un archivo MIDI válido.');
    if (v.getUint16(8) > 1) throw new Error('Este archivo MIDI es de formato 2 y no se puede usar.');
    const porNegra = v.getUint16(12);
    if (porNegra & 0x8000 || !porNegra) throw new Error('Este archivo mide el tiempo en cuadros de video, no en negras.');

    const partes = new Map(); // pista y canal -> notas
    const tempos = [];
    const compases = [];
    let tonalidad = null;
    let menor = false;
    let p = 8 + v.getUint32(4);
    for (let pista = 0; p + 8 <= buffer.byteLength; pista++) {
      const fin = Math.min(buffer.byteLength, p + 8 + v.getUint32(p + 4));
      const esPista = texto(p, 4) === 'MTrk';
      p += 8;
      if (!esPista) { p = fin; continue; }
      let t = 0;
      let estado = 0;
      let nombre = '';
      const abiertas = new Map();
      const variable = () => {
        let n = 0;
        for (let i = 0; i < 4; i++) {
          const b = v.getUint8(p++);
          n = (n << 7) | (b & 0x7f);
          if (!(b & 0x80)) break;
        }
        return n;
      };
      while (p < fin) {
        t += variable();
        if (v.getUint8(p) & 0x80) estado = v.getUint8(p++);
        const negra = t / porNegra;
        if (estado === 0xff) {
          const tipo = v.getUint8(p++);
          const n = variable();
          if (tipo === 0x03 && !nombre) nombre = new TextDecoder().decode(new Uint8Array(buffer, p, n)).trim();
          if (tipo === 0x51) tempos.push({ negra, bpm: 60e6 / ((v.getUint8(p) << 16) | v.getUint16(p + 1)) });
          if (tipo === 0x58) compases.push({ negra, tipo: [v.getUint8(p), 2 ** v.getUint8(p + 1)] });
          if (tipo === 0x59 && !tonalidad) {
            menor = v.getUint8(p + 1) === 1;
            tonalidad = { '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B', 6: 'F#', 7: 'C#' }[v.getInt8(p)] || 'C';
          }
          p += n;
          continue;
        }
        if (estado === 0xf0 || estado === 0xf7) { p += variable(); continue; }
        const orden = estado & 0xf0;
        const canal = estado & 0x0f;
        const d1 = v.getUint8(p++);
        const d2 = orden === 0xc0 || orden === 0xd0 ? 0 : v.getUint8(p++);
        if (orden !== 0x90 && orden !== 0x80) continue;
        const k = canal * 128 + d1;
        const cola = abiertas.get(k) || [];
        if (orden === 0x90 && d2) {
          cola.push({ negra, fuerza: d2 / 127 });
          abiertas.set(k, cola);
        } else if (cola.length) {
          const x = cola.shift();
          const id = `${pista}:${canal}`;
          if (!partes.has(id)) partes.set(id, { pista, canal, notas: [] });
          partes.get(id).nombre = nombre;
          if (negra > x.negra) partes.get(id).notas.push({ midi: d1, inicio: x.negra, duracion: negra - x.negra, fuerza: x.fuerza });
        }
      }
      p = fin;
    }
    const pistas = [...partes.values()].filter((x) => x.canal !== 9 && x.notas.length).map((x) => ({
      nombre: x.nombre || `Pista ${x.pista + 1}`,
      notas: x.notas,
      media: x.notas.reduce((s, n) => s + n.midi, 0) / x.notas.length,
    }));
    if (!pistas.length) throw new Error('El archivo no contiene notas de piano.');
    return { pistas, bpm: tempos[0]?.bpm || 120, tempos, cambiosTempo: tempos.length > 1, compases, tonalidad: tonalidad || 'C', sinArmadura: !tonalidad, menor };
  }

  // Reparto inicial: con dos pistas o más, las dos con más notas; con una, se divide en el Do central.
  function repartoInicial(pistas) {
    if (pistas.length === 1) return ['dividir'];
    const [a, b] = [...pistas].sort((x, y) => y.notas.length - x.notas.length);
    const derecha = a.media >= b.media ? a : b;
    return pistas.map((x) => (x === derecha ? 'R' : x === a || x === b ? 'L' : 'no'));
  }

  // reparto: 'R', 'L', 'dividir' o 'no' por pista.
  function aCartucho(datos, reparto, { id, titulo, autor, archivo }) {
    const avisos = [];
    const r3 = (n) => Math.round(n * 1000) / 1000;
    let movidas = 0;
    const vistas = new Set();
    const notas = datos.pistas.flatMap((pista, i) => (reparto[i] === 'no' ? [] : pista.notas.map((n) => {
      let { midi } = n;
      while (midi < PS.notas.PRIMERA) midi += 12;
      while (midi > PS.notas.ULTIMA) midi -= 12;
      if (midi !== n.midi) movidas++;
      return {
        midi, inicio: r3(n.inicio), duracion: Math.max(0.05, r3(n.duracion)), fuerza: Math.round(n.fuerza * 100) / 100,
        mano: reparto[i] === 'dividir' ? (n.midi >= 60 ? 'R' : 'L') : reparto[i],
      };
    }))).filter((n) => {
      const k = `${n.midi}@${n.inicio}`;
      return !vistas.has(k) && vistas.add(k);
    }).sort((x, y) => x.inicio - y.inicio || x.midi - y.midi);
    if (!notas.length) throw new Error('Elige al menos una pista para una mano.');
    if (movidas) avisos.push(`${movidas} notas quedaban fuera de las 61 teclas y suenan a otra octava.`);
    if (datos.cambiosTempo) avisos.push('El archivo cambia de velocidad; aquí se usa solo la inicial.');

    const fin = Math.max(...notas.map((n) => n.inicio + n.duracion));
    const valido = (t) => t[0] > 0 && [2, 4, 8, 16].includes(t[1]);
    const marcas = datos.compases.filter((c) => valido(c.tipo));
    const vigente = (negra) => marcas.filter((c) => c.negra <= negra + 0.01).at(-1)?.tipo || [4, 4];
    const compas = vigente(0);
    const cambiosDeCompas = [];
    let tipo = compas;
    let compases = 0;
    for (let t = 0; t < fin - 0.01; t += (tipo[0] * 4) / tipo[1]) {
      const nuevo = vigente(t);
      compases++;
      if (nuevo.join() !== tipo.join()) cambiosDeCompas.push({ compas: compases, tipo: nuevo });
      tipo = nuevo;
    }
    const mapa = PS.notas.mapaCompases(compas, compases, cambiosDeCompas);
    const cierre = mapa.at(-1).inicio + mapa.at(-1).duracion;
    notas.forEach((n) => { n.duracion = Math.min(n.duracion, cierre - n.inicio); });
    return {
      avisos,
      cartucho: {
        id, tipo: 'cancion', titulo, autor, fuente: `Archivo ${archivo}`, importado: true, nivel: 1,
        bpm: Math.max(20, Math.min(240, Math.round(datos.bpm))),
        compas, compases, cambiosDeCompas, tonalidad: datos.tonalidad, menor: datos.menor, sinArmadura: datos.sinArmadura,
        ...(datos.cambiosTempo ? { tempos: datos.tempos.map((t) => ({ negra: r3(t.negra), bpm: Math.round(t.bpm) })) } : {}),
        notas: notas.filter((n) => n.duracion > 0),
      },
    };
  }

  PS.midiArchivo = { leer: leerMidi, repartoInicial, aCartucho };
})(globalThis);
