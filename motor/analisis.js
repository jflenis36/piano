// Análisis de una pieza. Separa lo que se lee en el archivo de lo que se estima a partir de las notas.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const EPS = 0.03;
  const cerca = (x, y) => Math.abs(x - y) < EPS;
  // Perfiles de Krumhansl y Kessler: cuánto «encaja» cada nota en una tonalidad mayor o menor.
  const MAYOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const MENOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const TONICAS = { mayor: ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'], menor: ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'] };
  const LETRAS = { sostenidos: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], bemoles: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'] };
  const TIPOS = [['', [0, 4, 7]], ['m', [0, 3, 7]], ['7', [0, 4, 7, 10]], ['maj7', [0, 4, 7, 11]], ['m7', [0, 3, 7, 10]], ['dim', [0, 3, 6]], ['m7♭5', [0, 3, 6, 10]], ['dim7', [0, 3, 6, 9]], ['aug', [0, 4, 8]], ['sus4', [0, 5, 7]]];

  const correlacion = (a, b) => {
    const m = (l) => l.reduce((s, x) => s + x, 0) / l.length;
    const [ma, mb] = [m(a), m(b)];
    let [n, da, db] = [0, 0, 0];
    a.forEach((x, i) => { n += (x - ma) * (b[i] - mb); da += (x - ma) ** 2; db += (b[i] - mb) ** 2; });
    return da && db ? n / Math.sqrt(da * db) : 0;
  };

  // Tiempo que suena cada una de las 12 notas entre a y b.
  function pesos(notas, a = -Infinity, b = Infinity) {
    const w = new Array(12).fill(0);
    for (const n of notas) {
      const t = Math.min(b, n.inicio + n.duracion) - Math.max(a, n.inicio);
      if (t > 0.01) w[n.midi % 12] += t;
    }
    return w;
  }

  // Tonalidad más probable. seguridad: 'alta', 'media' o 'baja', según la ventaja sobre la siguiente.
  function tonalidad(notas) {
    const w = pesos(notas);
    if (w.filter(Boolean).length < 4) return { nombre: null, seguridad: 'baja', otras: [] };
    const l = [];
    for (let t = 0; t < 12; t++) for (const [modo, perfil] of [['mayor', MAYOR], ['menor', MENOR]]) l.push({ t, modo, r: correlacion(w, perfil.map((_, i) => perfil[(i - t + 12) % 12])) });
    l.sort((x, y) => y.r - x.r);
    const dice = (x) => `${TONICAS[x.modo][x.t]} ${x.modo}`;
    const ventaja = l[0].r - l[1].r;
    const seguridad = l[0].r > 0.8 && ventaja > 0.08 ? 'alta' : l[0].r > 0.65 && ventaja > 0.03 ? 'media' : 'baja';
    return { nombre: dice(l[0]), tonica: l[0].t, modo: l[0].modo, seguridad, otras: l.slice(1, 3).filter((x) => l[0].r - x.r < 0.12).map(dice) };
  }

  // Acorde que mejor explica un tramo, o null si no hay uno claro.
  function acordeEn(notas, a, b, bemoles = false) {
    const w = pesos(notas, a, b);
    const total = w.reduce((s, x) => s + x, 0);
    if (!total || w.filter((x) => x > total * 0.04).length < 3) return null;
    const suenan = notas.filter((n) => n.inicio < b - 0.01 && n.inicio + n.duracion > a + 0.01);
    const bajo = Math.min(...suenan.map((n) => n.midi)) % 12;
    let mejor = null;
    for (let t = 0; t < 12; t++) for (const [tipo, forma] of TIPOS) {
      const dentro = forma.reduce((s, x) => s + w[(t + x) % 12], 0) / total;
      const faltan = forma.filter((x) => w[(t + x) % 12] < total * 0.03).length;
      const puntos = dentro - faltan * 0.35 - (forma.length - 3) * 0.03 + (bajo === t ? 0.05 : 0);
      if (!mejor || puntos > mejor.puntos + 1e-9) mejor = { puntos, dentro, raiz: t, tipo, bajo };
    }
    if (mejor.dentro < 0.78 || mejor.puntos < 0.62) return null;
    const letras = LETRAS[bemoles ? 'bemoles' : 'sostenidos'];
    return { ...mejor, nombre: letras[mejor.raiz] + mejor.tipo + (bajo === mejor.raiz ? '' : `/${letras[bajo]}`) };
  }

  const mapaDe = (c) => PS.notas.mapaCompases(c.compas, c.compases, c.cambiosDeCompas);
  const bemolesDe = (c) => PS.teoria.QUINTAS.indexOf(c.tonalidad || 'C') < 7;

  // Un acorde por compás, o dos si la armonía cambia a la mitad.
  function armonia(c) {
    const bem = bemolesDe(c);
    return mapaDe(c).map((m) => {
      const [a, medio, b] = [m.inicio, m.inicio + m.duracion / 2, m.inicio + m.duracion];
      const [x, y] = [acordeEn(c.notas, a, medio, bem), acordeEn(c.notas, medio, b, bem)];
      if (x && y && x.raiz !== y.raiz) return [x, y];
      return [acordeEn(c.notas, a, b, bem) || x || y];
    });
  }

  const ataques = (notas) => [...new Set(notas.map((n) => Math.round(n.inicio * 96) / 96))].sort((a, b) => a - b);

  function ritmos(c, mapa) {
    const r = { corcheas: 0, semicorcheas: 0, tresillos: 0, puntillos: 0, sincopas: 0, polirritmia: 0 };
    const compuesto = c.compas[1] === 8 && c.compas[0] % 3 === 0;
    const pulso = compuesto ? 1.5 : 4 / c.compas[1];
    const total = mapa.at(-1).inicio + mapa.at(-1).duracion;
    const partes = { L: ataques(c.notas.filter((n) => n.mano === 'L')), R: ataques(c.notas.filter((n) => n.mano === 'R')) };
    for (let t = 0; t < total - 0.01; t += pulso) {
      const clase = {};
      for (const m of ['L', 'R']) {
        const d = partes[m].filter((x) => x >= t - EPS && x < t + pulso - EPS).map((x) => (x - t) / pulso);
        const tercio = d.some((x) => cerca(x, 1 / 3) || cerca(x, 2 / 3));
        const medio = d.some((x) => cerca(x, 0.5));
        const cuarto = d.some((x) => cerca(x, 0.25) || cerca(x, 0.75));
        if (!compuesto) {
          if (tercio && !cuarto) r.tresillos++;
          else if (cuarto) r.semicorcheas++;
          else if (medio) r.corcheas++;
        } else if (d.length) r.corcheas++;
        clase[m] = tercio ? 3 : medio || cuarto ? 2 : 0;
      }
      if (clase.L && clase.R && clase.L !== clase.R) r.polirritmia++;
    }
    const vistos = new Set();
    for (const n of c.notas) {
      const k = `${n.mano}${n.inicio}`;
      if (vistos.has(k)) continue;
      vistos.add(k);
      if ([0.75, 1.5].some((d) => cerca(n.duracion, d))) r.puntillos++;
      const fase = (n.inicio / pulso) % 1;
      if (fase > 0.4 && fase < 0.95 && !cerca(fase, 2 / 3) && n.duracion / pulso > 1 - fase + 0.3) r.sincopas++;
    }
    return r;
  }

  // Compases idénticos y secciones que vuelven.
  function repeticiones(c, mapa) {
    const huellas = mapa.map((m) => c.notas.filter((n) => n.inicio >= m.inicio - 0.01 && n.inicio < m.inicio + m.duracion - 0.01)
      .map((n) => `${n.mano}${n.midi}@${(n.inicio - m.inicio).toFixed(1)}`).sort().join(' '));
    const primera = new Map();
    let iguales = 0;
    huellas.forEach((h, i) => { if (!h) return; if (primera.has(h)) iguales++; else primera.set(h, i); });
    const secciones = [];
    for (let i = 0; i < huellas.length; i++) for (let j = i + 2; j < huellas.length; j++) {
      if (!huellas[i] || huellas[i] !== huellas[j] || (i && huellas[i - 1] === huellas[j - 1])) continue;
      let k = 1;
      while (i + k < j && j + k < huellas.length && huellas[i + k] && huellas[i + k] === huellas[j + k]) k++;
      if (k >= 2) secciones.push({ a: i + 1, b: i + k, vuelve: j + 1, hasta: j + k });
    }
    secciones.sort((x, y) => (y.b - y.a) - (x.b - x.a) || x.a - y.a);
    return { distintos: primera.size, iguales, secciones: secciones.slice(0, 4) };
  }

  // Exigencia de cada compás, de 0 a 10 aproximadamente, con sus motivos.
  function exigencia(c, mapa, fuera) {
    const seg = 60 / c.bpm;
    return mapa.map((m) => {
      const ns = c.notas.filter((n) => n.inicio >= m.inicio - 0.01 && n.inicio < m.inicio + m.duracion - 0.01);
      const motivos = [];
      if (!ns.length) return { numero: m.numero, valor: 0, motivos };
      const porMano = ['L', 'R'].map((x) => ns.filter((n) => n.mano === x));
      const densidad = Math.max(...porMano.map((l) => ataques(l).length)) / (m.duracion * seg);
      let salto = 0;
      for (const l of porMano) { const at = ataques(l).map((t) => l.filter((n) => cerca(n.inicio, t)).reduce((s, n, _, x) => s + n.midi / x.length, 0)); at.forEach((x, i) => { if (i) salto = Math.max(salto, Math.abs(x - at[i - 1])); }); }
      const grosor = Math.max(...porMano.map((l) => Math.max(0, ...ataques(l).map((t) => l.filter((n) => cerca(n.inicio, t)).length))));
      const [aL, aR] = porMano.map(ataques);
      const sueltos = aL.length && aR.length ? 1 - (2 * aL.filter((t) => aR.some((u) => cerca(t, u))).length) / (aL.length + aR.length) : 0;
      const negras = ns.filter(fuera).length / ns.length;
      const partes = [[Math.min(3.2, densidad * 0.55), densidad > 3.5, 'muchas notas por segundo'], [Math.min(2, salto / 9), salto > 12, 'saltos grandes'], [Math.min(1.6, (grosor - 1) * 0.55), grosor > 3, 'acordes de muchas notas'],
        [aL.length && aR.length ? 0.6 + sueltos * 1.4 : 0, sueltos > 0.6 && aL.length > 2 && aR.length > 2, 'ritmos distintos en cada mano'], [Math.min(1.2, negras * 4), negras > 0.15, 'notas fuera de la armadura']];
      partes.forEach(([, si, t]) => si && motivos.push(t));
      return { numero: m.numero, valor: partes.reduce((s, x) => s + x[0], 0), motivos };
    });
  }

  function analizar(c) {
    const mapa = mapaDe(c);
    const { notas } = c;
    const fin = Math.max(...notas.map((n) => n.inicio + n.duracion));
    const tempos = (c.tempos?.length ? c.tempos : [{ negra: 0, bpm: c.bpm }]).filter((t) => t.negra < fin);
    const segundos = tempos.reduce((s, t, i) => s + (Math.max(0, (tempos[i + 1]?.negra ?? fin) - t.negra) * 60) / t.bpm, 0);
    const alt = PS.teoria.QUINTAS.indexOf(c.tonalidad || 'C') - 7;
    const enArmadura = new Set([0, 2, 4, 5, 7, 9, 11].map((x) => (x + alt * 7 + 84) % 12));
    const fuera = (n) => !enArmadura.has(n.midi % 12);
    const manos = Object.fromEntries(['L', 'R'].map((m) => { const l = notas.filter((n) => n.mano === m); return [m, l.length ? { notas: l.length, baja: Math.min(...l.map((n) => n.midi)), alta: Math.max(...l.map((n) => n.midi)) } : null]; }));

    // Melodía: la nota más aguda de cada ataque de la derecha (o de la única mano).
    const canta = notas.filter((n) => n.mano === (manos.R ? 'R' : 'L'));
    const linea = ataques(canta).map((t) => Math.max(...canta.filter((n) => cerca(n.inicio, t)).map((n) => n.midi)));
    const pasos = linea.slice(1).map((x, i) => Math.abs(x - linea[i]));
    const mueven = pasos.filter(Boolean);
    const intervalos = { grados: mueven.length ? mueven.filter((x) => x <= 2).length / mueven.length : 0, mayor: Math.max(0, ...pasos) };

    const at = ataques(notas);
    const juntas = Math.max(...at.map((t) => notas.filter((n) => n.inicio <= t + 0.01 && n.inicio + n.duracion > t + 0.02).length));
    // Una nota sostenida mientras la misma mano toca otra: señal de varias voces.
    const sostiene = notas.filter((n) => notas.some((x) => x !== n && x.mano === n.mano && x.inicio > n.inicio + 0.1 && x.inicio < n.inicio + n.duracion - 0.1)).length / notas.length;
    const [aL, aR] = ['L', 'R'].map((m) => ataques(notas.filter((n) => n.mano === m)));
    const coinciden = aL.length && aR.length ? aL.filter((t) => aR.some((u) => cerca(t, u))).length / Math.min(aL.length, aR.length) : 0;

    const ritmo = ritmos(c, mapa);
    const acordes = armonia(c);
    const claros = acordes.flat().filter(Boolean);
    const repite = repeticiones(c, mapa);
    const dureza = exigencia(c, mapa, fuera);
    const orden = dureza.map((x) => x.valor).sort((a, b) => b - a);
    const punta = orden.slice(0, Math.max(1, Math.ceil(orden.length / 5)));
    const dificultad = Math.max(1, Math.min(10, Math.round(punta.reduce((s, x) => s + x, 0) / punta.length)));
    // Zonas difíciles: ventanas de dos compases que no se pisan.
    const zonas = [];
    for (const x of dureza.map((d, i) => ({ a: d.numero, b: Math.min(mapa.length, d.numero + 1), v: d.valor + (dureza[i + 1]?.valor || 0), motivos: [...new Set([...d.motivos, ...(dureza[i + 1]?.motivos || [])])] })).sort((p, q) => q.v - p.v || p.a - q.a)) {
      if (zonas.length < 3 && x.motivos.length && !zonas.some((z) => x.a <= z.b && x.b >= z.a)) zonas.push(x);
    }

    const comp = [];
    const pide = (si, id, porque) => si && comp.push({ id, porque });
    const semis = (ritmo.semicorcheas + ritmo.corcheas) > 0;
    pide(manos.R, 'clave_sol', 'la mano derecha');
    pide(manos.L, 'clave_fa', 'la mano izquierda');
    pide(manos.L && manos.R && coinciden > 0.8, 'manos_juntas', 'las manos coinciden casi siempre');
    pide(manos.L && manos.R && coinciden <= 0.8, 'independencia', 'cada mano lleva su ritmo');
    pide((manos.R?.alta || 0) > 79 || (manos.L?.baja || 99) < 41, 'adicionales', 'notas fuera del pentagrama');
    pide(semis || ritmo.puntillos > 0, 'subdivision', 'corcheas, semicorcheas o puntillos');
    pide(ritmo.tresillos > 0 || ritmo.sincopas > notas.length * 0.02, 'sincopas', ritmo.tresillos ? 'tresillos' : 'síncopas');
    pide(ritmo.polirritmia > 0, 'polirritmia', 'divisiones distintas a la vez');
    pide(alt !== 0, 'armaduras', `armadura con ${Math.abs(alt)} ${alt > 0 ? (alt > 1 ? 'sostenidos' : 'sostenido') : alt < -1 ? 'bemoles' : 'bemol'}`);
    pide(notas.filter(fuera).length > 0, 'alteraciones', 'notas fuera de la armadura');
    pide(claros.length > 2, 'triadas', 'acordes');
    pide(claros.some((x) => /7/.test(x.tipo)), 'septimas', 'acordes de séptima');
    pide(claros.some((x) => x.bajo !== x.raiz), 'inversiones', 'acordes con otro bajo');
    pide(claros.length > 6, 'arpegios', 'acordes en movimiento');
    pide(sostiene > 0.15, 'analisis', 'varias voces en una mano');

    return {
      leido: { notas: notas.length, baja: Math.min(...notas.map((n) => n.midi)), alta: Math.max(...notas.map((n) => n.midi)), segundos, bpm: c.bpm, tempos, compas: c.compas, compases: c.compases, cambiosDeCompas: c.cambiosDeCompas || [], armadura: c.sinArmadura ? null : alt, manos },
      estimado: { tonalidad: tonalidad(notas), alteradas: notas.filter(fuera).length, acordes, intervalos, ritmo, juntas, voces: sostiene, coinciden, repite, dificultad, dureza, zonas, competencias: comp },
    };
  }

  // Competencias que entrena una pieza al tocarla: las anotadas o, si la cargaste tú, las que da el análisis.
  const hechas = new Map();
  PS.competenciasDePieza = (c) => {
    const base = c.id.replace(/__v\d$/, '');
    if (PS.trabajan[base]) return PS.trabajan[base];
    if (c.tipo !== 'cancion') return [];
    if (!hechas.has(base)) hechas.set(base, analizar(c).estimado.competencias.map((x) => x.id).filter((id) => PS.competencias.get(id).ejecucion));
    return hechas.get(base);
  };

  Object.assign(PS, { analizar, acordeEn, estimarTonalidad: tonalidad });
})(globalThis);
