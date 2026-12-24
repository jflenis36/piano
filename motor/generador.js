// Fragmentos inéditos para leer a primera vista y para audiación.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const LETRAS = 'CDEFGAB';
  const NATURAL = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  // Notas alteradas de cada armadura.
  const ARMADURA = { C: {}, G: { F: 1 }, D: { F: 1, C: 1 }, F: { B: -1 }, Bb: { B: -1, E: -1 } };
  // Ritmos por compás, en negras.
  const RITMOS = {
    '4/4': [[[1, 1, 1, 1], [2, 1, 1], [1, 1, 2], [2, 2]], [[1, 0.5, 0.5, 1, 1], [1.5, 0.5, 1, 1], [0.5, 0.5, 1, 2]], [[0.5, 1, 0.5, 1, 1], [0.5, 1, 1, 0.5, 1], [1.5, 0.5, 0.5, 1, 0.5]]],
    '3/4': [[[1, 1, 1], [2, 1], [1, 2]], [[1, 0.5, 0.5, 1], [1.5, 0.5, 1]], [[0.5, 1, 0.5, 1], [0.5, 1, 1, 0.5]]],
  };

  // Generador con semilla (mulberry32): la misma semilla da el mismo fragmento.
  function azar(semilla) {
    let s = semilla >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  PS.azar = azar;

  const SIGNO = { '-1': 'b', 0: '', 1: '#' };
  // Grado absoluto (0 = C0) a nota escrita según la armadura.
  function nota(grado, tono, alterar) {
    const letra = LETRAS[((grado % 7) + 7) % 7];
    const alt = alterar ?? (ARMADURA[tono][letra] || 0);
    const octava = Math.floor(grado / 7);
    return { midi: NATURAL[letra] + alt + (octava + 1) * 12, escrita: letra + SIGNO[alt] + octava };
  }

  // Dificultad 0: posición de cinco dedos en Do, pasos y algún salto de tercera, sin alteraciones.
  function facil(r, { compases, manos }) {
    const notas = [];
    for (const mano of manos) {
      const base = (mano === 'R' ? 4 : 3) * 7;
      let grado = Math.floor(r() * 3) * 2;
      for (let c = 0; c < compases; c++) {
        const ultimo = c === compases - 1;
        const lenta = manos.length > 1 && mano === 'L';
        const ritmos = lenta ? [[4], [2, 2]] : [[1, 1, 2], [2, 1, 1], [2, 2], [1, 1, 1, 1]];
        let t = c * 4;
        for (const duracion of ultimo ? [4] : ritmos[Math.floor(r() * ritmos.length)]) {
          if (ultimo) grado = 0;
          else if (t) {
            const salto = r() < 0.25 ? 2 : 1;
            grado += (grado - salto < 0 || (grado + salto <= 4 && r() < 0.5)) ? salto : -salto;
          }
          notas.push({ ...nota(base + grado, 'C'), inicio: t, duracion, mano });
          t += duracion;
        }
      }
    }
    return { tono: 'C', tipo: [4, 4], notas };
  }

  function intento(r, { dificultad, compases, manos }) {
    const elegir = (l) => l[Math.floor(r() * l.length)];
    const tono = elegir(dificultad === 1 ? ['C', 'G', 'F'] : Object.keys(ARMADURA));
    const tipo = r() < 0.65 ? [4, 4] : [3, 4];
    const largo = tipo[0];
    const tonica = LETRAS.indexOf(tono[0]);
    const notas = [];
    const voz = (mano, centro, facil) => {
      const cerca = Math.round((centro - tonica) / 7) * 7 + tonica; // tónica más próxima al centro
      let grado = cerca + elegir([0, 2, 4]);
      const puestas = [];
      for (let c = 0; c < compases; c++) {
        const ultimo = c === compases - 1;
        const nivel = facil ? 0 : Math.min(dificultad - 1, Math.floor(r() * dificultad));
        const ritmo = ultimo ? [largo] : facil ? [largo] : elegir(RITMOS[tipo.join('/')][nivel]);
        let t = c * 4 * (largo / 4);
        for (const duracion of ritmo) {
          if (ultimo) grado = cerca + (grado - cerca > 4 ? 7 : 0);
          else if (puestas.length) {
            const salto = r() < 0.3 ? elegir([3, 4, 5]) : elegir([1, 1, 2]);
            grado += r() < 0.5 ? salto : -salto;
            const ambito = facil ? 3 : 5;
            if (grado > cerca + ambito) grado -= salto * 2;
            if (grado < cerca - 3) grado += salto * 2;
          }
          puestas.push({ grado, inicio: t, duracion, mano });
          t += duracion;
        }
      }
      const salida = puestas.map((p) => ({ ...nota(p.grado, tono), ...p }));
      // Alteración fuera de patrón: una nota se convierte en apoyo cromático de la siguiente.
      if (!facil) {
        const candidatas = salida.slice(1, -1).map((n, i) => {
          const sig = salida[i + 2];
          for (const lado of r() < 0.5 ? [-1, 1] : [1, -1]) {
            const base = nota(sig.grado + lado, tono, 0);
            const alt = sig.midi + lado - base.midi;
            if (Math.abs(alt) !== 1) continue;
            const nueva = nota(sig.grado + lado, tono, alt);
            if (nueva.midi !== nota(sig.grado + lado, tono).midi) return { n, nueva, grado: sig.grado + lado };
          }
          return null;
        }).filter(Boolean);
        for (let k = 0; k < (dificultad > 2 ? 2 : 1) && candidatas.length; k++) {
          const { n, nueva, grado: gr } = candidatas.splice(Math.floor(r() * candidatas.length), 1)[0];
          Object.assign(n, nueva, { grado: gr, alterada: true });
        }
      }
      notas.push(...salida.map(({ grado: _, ...n }) => n));
    };
    if (manos.includes('R')) voz('R', 4 * 7 + 4, false); // alrededor de G4
    if (manos.includes('L')) voz('L', 3 * 7, manos.includes('R')); // alrededor de C3
    return { tono, tipo, notas };
  }

  // dificultad 0 a 3; manos 'R', 'L' o 'LR'. Desde la 1 siempre incluye al menos un salto y una alteración.
  PS.generarFragmento = ({ dificultad = 1, compases = 4, manos = 'R', semilla = Math.floor(Math.random() * 2 ** 32) } = {}) => {
    const r = azar(semilla);
    for (let i = 0; i < 500; i++) {
      const { tono, tipo, notas } = (dificultad ? intento : facil)(r, { dificultad, compases, manos });
      const guia = notas.filter((n) => n.mano === (manos.includes('R') ? 'R' : 'L'));
      const salto = guia.some((n, j) => j && Math.abs(n.midi - guia[j - 1].midi) >= 5);
      const quieta = guia.some((n, j) => j > 1 && n.midi === guia[j - 1].midi && n.midi === guia[j - 2].midi);
      if (dificultad && (!salto || quieta || !guia.some((n) => n.alterada))) continue;
      return {
        id: 'fragmento', tipo: 'ejercicio', titulo: 'Fragmento inédito', nivel: 0, bpm: 60,
        compas: tipo, compases, tonalidad: tono, notas, semilla,
      };
    }
    throw new Error('No se pudo generar un fragmento');
  };
})(globalThis);
