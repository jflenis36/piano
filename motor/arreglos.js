// Versiones progresivas de una pieza. Solo quitan notas del original; nunca agregan ni cambian ninguna.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  const NOMBRES = { 1: 'Esencia Melódica', 2: 'Acompañamiento Armónico', 3: 'Arreglo Completo de Conservatorio' };

  const porInicio = (notas) => {
    const m = new Map();
    notas.forEach((n) => m.set(n.inicio, [...(m.get(n.inicio) || []), n]));
    return [...m.values()].sort((a, b) => a[0].inicio - b[0].inicio);
  };
  const aguda = (ns) => ns.reduce((a, b) => (b.midi > a.midi ? b : a));
  const grave = (ns) => ns.reduce((a, b) => (b.midi < a.midi ? b : a));
  const copia = ({ dedo, ...n }) => n; // al quitar notas la digitación cambia y se vuelve a sugerir

  // La nota más aguda de cada ataque de la derecha.
  function melodia(notas) {
    return porInicio(notas.filter((n) => n.mano === 'R')).map(aguda).map(copia);
  }

  function versiones(cartucho) {
    if (cartucho.versiones) return cartucho.versiones;
    const { notas } = cartucho;
    const izquierda = notas.filter((n) => n.mano === 'L');
    if (cartucho.unaVersion || !izquierda.length || izquierda.length === notas.length) return [{ nivel: 3, nombre: NOMBRES[3], notas }];
    const mapa = PS.notas.mapaCompases(cartucho.compas, cartucho.compases, cartucho.cambiosDeCompas);
    const bajo = mapa.flatMap((c) => {
      const ns = izquierda.filter((n) => n.inicio >= c.inicio && n.inicio < c.inicio + c.duracion);
      if (!ns.length) return [];
      const cierre = c.inicio + c.duracion;
      const medio = c.inicio + c.duracion / 2;
      // Un solo bajo por compás, salvo que la armonía cambie a la mitad: sostenerlo contradiría el acorde nuevo.
      const [x, y] = [PS.acordeEn(notas, c.inicio, medio), PS.acordeEn(notas, medio, cierre)];
      const segunda = x && y && x.raiz !== y.raiz ? ns.filter((n) => n.inicio >= medio - 0.01) : [];
      const primera = segunda.length ? ns.filter((n) => n.inicio < medio - 0.01) : ns;
      const uno = (l, hasta) => { const n = copia(grave(l)); return { ...n, duracion: segunda.length ? hasta - n.inicio : Math.max(n.duracion, hasta - n.inicio) }; };
      return [...(primera.length ? [uno(primera, segunda.length ? medio : cierre)] : []), ...(segunda.length ? [uno(segunda, cierre)] : [])];
    });
    const extremos = porInicio(izquierda).flatMap((ns) => (ns.length > 1 ? [grave(ns), aguda(ns)] : ns)).map(copia);
    return [
      { nivel: 1, nombre: NOMBRES[1], notas: [...melodia(notas), ...bajo] },
      { nivel: 2, nombre: NOMBRES[2], notas: [...melodia(notas), ...extremos] },
      { nivel: 3, nombre: NOMBRES[3], notas },
    ];
  }

  // Cartucho listo para insertar en el motor con la versión elegida.
  PS.nombresVersion = NOMBRES;
  PS.versiones = versiones;
  // Secciones de cuatro compases. Un resto de un compás se une a la última.
  PS.tramos = (compases) => {
    const t = [];
    for (let a = 1; a <= compases; a += 4) t.push([a, Math.min(a + 3, compases)]);
    if (t.length > 1 && t.at(-1)[0] === t.at(-1)[1]) t.at(-2)[1] = t.pop()[1];
    return t;
  };
  // Manos que tienen notas en un tramo, en el orden de estudio: izquierda, derecha y juntas.
  PS.manosDe = (cartucho, [a, b]) => {
    const mapa = PS.notas.mapaCompases(cartucho.compas, cartucho.compases, cartucho.cambiosDeCompas);
    const [t0, t1] = [mapa[a - 1].inicio, mapa[b - 1].inicio + mapa[b - 1].duracion];
    const hay = ['L', 'R'].filter((m) => cartucho.notas.some((n) => n.mano === m && n.inicio >= t0 && n.inicio < t1));
    return hay.length === 2 ? ['L', 'R', 'LR'] : hay;
  };
  PS.conVersion = (cartucho, nivel) => {
    const v = versiones(cartucho).find((x) => x.nivel === nivel) || versiones(cartucho).at(-1);
    return { ...cartucho, id: `${cartucho.id}__v${v.nivel}`, notas: v.notas.map((n) => ({ ...n })) };
  };
})(globalThis);
