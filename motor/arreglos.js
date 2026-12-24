// Versiones progresivas de una pieza. Solo quitan notas del original; nunca agregan ni cambian ninguna.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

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
    if (!izquierda.length || izquierda.length === notas.length) return [{ nivel: 5, nombre: 'Versión completa', notas }];
    const mapa = PS.notas.mapaCompases(cartucho.compas, cartucho.compases, cartucho.cambiosDeCompas);
    const bajo = mapa.flatMap((c) => {
      const ns = izquierda.filter((n) => n.inicio >= c.inicio && n.inicio < c.inicio + c.duracion);
      if (!ns.length) return [];
      const n = copia(grave(ns));
      return [{ ...n, duracion: Math.max(n.duracion, c.inicio + c.duracion - n.inicio) }];
    });
    const extremos = porInicio(izquierda).flatMap((ns) => (ns.length > 1 ? [grave(ns), aguda(ns)] : ns)).map(copia);
    return [
      { nivel: 1, nombre: 'Melodía y bajo simple', notas: [...melodia(notas), ...bajo] },
      { nivel: 3, nombre: 'Melodía y acompañamiento ligero', notas: [...melodia(notas), ...extremos] },
      { nivel: 5, nombre: 'Versión completa', notas },
    ];
  }

  // Cartucho listo para insertar en el motor con la versión elegida.
  PS.versiones = versiones;
  PS.conVersion = (cartucho, nivel) => {
    const v = versiones(cartucho).find((x) => x.nivel === nivel) || versiones(cartucho).at(-1);
    return { ...cartucho, id: `${cartucho.id}__n${v.nivel}`, notas: v.notas.map((n) => ({ ...n })) };
  };
})(globalThis);
