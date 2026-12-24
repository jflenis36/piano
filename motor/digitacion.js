// Digitación sugerida para notas que no traen dedo. Busca la secuencia más cómoda (programación dinámica).
// Es una ayuda automática; la de los cartuchos escritos a mano siempre manda.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  // Combinaciones de n dedos en orden ascendente.
  const COMBOS = Array.from({ length: 6 }, (_, n) => {
    const salida = [];
    const armar = (previos, desde) => {
      if (previos.length === n) return salida.push(previos);
      for (let d = desde; d <= 5; d++) armar([...previos, d], d + 1);
    };
    armar([], 1);
    return salida;
  });

  // Costo de separar d semitonos (hacia el meñique) entre dos dedos.
  function apertura(d, f1, f2) {
    const ideal = (f2 - f1) * 1.9;
    const exceso = Math.abs(d - ideal);
    const estira = f1 === 1 || f2 === 1 ? 2.2 : 0.9; // el pulgar abre más
    return exceso <= estira ? exceso * 0.25 : 1 + (exceso - estira) * 1.4;
  }

  function paso(m1, f1, m2, f2, signo) {
    const d = (m2 - m1) * signo;
    if (d === 0) return f1 === f2 ? 0 : 3;
    if (f1 === f2) return 5 + Math.abs(d) * 0.2;
    if ((f2 - f1) * d > 0) return apertura(d, f1, f2);
    // Paso del pulgar por debajo, o de un dedo por encima del pulgar.
    if (f2 === 1 && d > 0 && d <= 4 && f1 < 5) return 2.4 + Math.abs(d - 1.5) * 0.4 + (f1 === 2 ? 1 : 0);
    if (f1 === 1 && d < 0 && d >= -4 && f2 < 5) return 2.4 + Math.abs(d + 1.5) * 0.4 + (f2 === 2 ? 1 : 0);
    return 12 + Math.abs(d) * 0.3;
  }

  function sugerir(notas) {
    for (const mano of ['L', 'R']) {
      const signo = mano === 'R' ? 1 : -1;
      const grupos = new Map();
      for (const n of notas) {
        if (n.mano !== mano) continue;
        const k = Math.round(n.inicio * 1000);
        grupos.set(k, [...(grupos.get(k) || []), n]);
      }
      if (![...grupos.values()].flat().some((n) => n.dedo === undefined)) continue;
      // Dentro del grupo, del pulgar al meñique. Con más de cinco notas, las sobrantes quedan sin dedo.
      const pasos = [...grupos.entries()].sort((x, y) => x[0] - y[0])
        .map(([k, ns]) => ({ t: k / 1000, ns: ns.sort((x, y) => (x.midi - y.midi) * signo).slice(0, 5) }));
      let previo = null;
      const huella = [];
      for (const p of pasos) {
        const opciones = COMBOS[p.ns.length].filter((c) => p.ns.every((n, i) => n.dedo === undefined || n.dedo === c[i]));
        const estados = (opciones.length ? opciones : COMBOS[p.ns.length]).map((dedos) => {
          let costo = 0;
          p.ns.forEach((n, i) => {
            if (PS.notas.esNegra(n.midi) && (dedos[i] === 1 || dedos[i] === 5)) costo += 1.2;
            if (dedos[i] === 4) costo += 0.2;
            if (i) costo += apertura((n.midi - p.ns[i - 1].midi) * signo, dedos[i - 1], dedos[i]) * 1.5;
          });
          if (!previo) return { dedos, costo, de: -1 };
          const calma = p.t - previo.t > 2 ? 0.3 : 1; // con tiempo, la mano se recoloca
          let mejor = Infinity;
          let de = 0;
          previo.estados.forEach((e, j) => {
            const a = paso(previo.ns[0].midi, e.dedos[0], p.ns[0].midi, dedos[0], signo);
            const b = paso(previo.ns.at(-1).midi, e.dedos.at(-1), p.ns.at(-1).midi, dedos.at(-1), signo);
            const c = e.costo + ((a + b) / 2) * calma;
            if (c < mejor) [mejor, de] = [c, j];
          });
          return { dedos, costo: costo + mejor, de };
        });
        previo = { t: p.t, ns: p.ns, estados };
        huella.push(previo);
      }
      if (!huella.length) continue;
      let i = huella.at(-1).estados.reduce((m, e, j, l) => (e.costo < l[m].costo ? j : m), 0);
      for (const h of huella.reverse()) {
        const e = h.estados[i];
        h.ns.forEach((n, k) => { if (n.dedo === undefined) n.dedo = e.dedos[k]; });
        i = e.de;
      }
    }
    return notas;
  }

  PS.sugerirDedos = sugerir;
})(globalThis);
