// Pentagrama real: clave de Sol para la derecha y de Fa para la izquierda, dibujado con VexFlow.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const COLOR = { L: '#00d2ff', R: '#ff9f1c' };
  const TINTA = '#c9d0da';
  const TENUE = '#5c677a';
  const VALORES = [[4, 'w', 0], [3, 'h', 1], [2, 'h', 0], [1.5, 'q', 1], [1, 'q', 0], [0.75, '8', 1], [0.5, '8', 0], [0.375, '16', 1], [0.25, '16', 0], [0.125, '32', 0]];
  const PASO = 0.125; // la escritura redondea a fusas
  const E = 1e-6;
  const ALTERACIONES = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: 1, Bb: 2, Eb: 3, Ab: 4, Db: 5, Gb: 6, Cb: 7 };
  const BEMOLES = new Set(['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb']);
  const CON_SOSTENIDO = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const CON_BEMOL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

  // Letra, alteración y octava con que se escribe una nota.
  function escritura(n, tonalidad) {
    if (n.escrita) {
      const [, nota, octava] = /^([A-G][#b]*)(-?\d)$/.exec(n.escrita);
      return { nota, octava };
    }
    return { nota: (BEMOLES.has(tonalidad) ? CON_BEMOL : CON_SOSTENIDO)[n.midi % 12], octava: PS.notas.octava(n.midi) };
  }

  function partir(largo) {
    const partes = [];
    while (largo > PASO - E) {
      const v = VALORES.find((x) => x[0] <= largo + E);
      if (!v) break;
      partes.push(v);
      largo -= v[0];
    }
    return partes;
  }

  // Agrupa las notas de una mano en una o dos voces: las que siguen sonando bajo otras van aparte.
  function separarVoces(notas) {
    // Redondea a fusas, salvo que un tercio de pulso (tresillo de corcheas) quede más cerca.
    const red = (x) => {
      const fusa = Math.round(x / PASO) * PASO;
      const tercio = Math.round(x * 3) / 3;
      return Math.abs(x - tercio) < Math.abs(x - fusa) - 1e-3 && Math.abs(x - tercio) < 0.02 ? tercio : fusa;
    };
    const grupos = new Map();
    for (const n of notas) {
      const ini = red(n.inicio);
      const fin = Math.max(ini + PASO, red(n.inicio + n.duracion));
      const k = `${ini}|${fin}`;
      if (!grupos.has(k)) grupos.set(k, { ini, fin, notas: [] });
      if (!grupos.get(k).notas.some((x) => x.midi === n.midi)) grupos.get(k).notas.push(n);
    }
    const lista = [...grupos.values()].sort((a, b) => a.ini - b.ini || b.fin - a.fin);
    const inicios = [...new Set(lista.map((x) => x.ini))];
    const voces = [[], []];
    for (const x of lista) {
      const tapada = inicios.some((i) => i > x.ini + E && i < x.fin - PASO - E) || lista.some((y) => y !== x && y.ini === x.ini && y.fin < x.fin - PASO - E);
      voces[tapada ? 1 : 0].push(x);
    }
    // Dentro de una voz no puede haber dos cosas a la vez: se juntan o se recortan.
    return voces.map((voz) => {
      const salida = [];
      for (const x of voz) {
        const u = salida.at(-1);
        if (u && Math.abs(u.ini - x.ini) < E) {
          u.notas.push(...x.notas.filter((n) => !u.notas.some((m) => m.midi === n.midi)));
          u.fin = Math.min(u.fin, x.fin);
          continue;
        }
        if (u && u.fin > x.ini) u.fin = x.ini;
        salida.push({ ...x, notas: [...x.notas] });
      }
      return salida;
    }).filter((v) => v.length);
  }

  class Partitura {
    constructor(caja) {
      this.caja = caja;
      caja.classList.add('partitura');
      this.puntos = [];
    }

    // opciones: { manos: {L, R}, escala, cursor }. Con cartucho.solo ('L' o 'R') dibuja un solo pentagrama.
    dibujar(cartucho, { manos = { L: true, R: true }, escala = 1, cursor = true } = {}) {
      this.puntos = [];
      this.sistemas = [];
      this.caja.replaceChildren();
      this.caja.scrollTop = 0;
      if (!cartucho) return;
      const VF = g.Vex.Flow;
      const mapa = PS.notas.mapaCompases(cartucho.compas, cartucho.compases, cartucho.cambiosDeCompas);
      const tono = cartucho.tonalidad || 'C';
      const voces = { R: separarVoces(cartucho.notas.filter((n) => n.mano === 'R')), L: separarVoces(cartucho.notas.filter((n) => n.mano === 'L')) };
      const ancho = Math.max(280, (this.caja.clientWidth - 8) / escala);
      const cabeza = 78 + ALTERACIONES[tono] * 11;

      // Reparto de compases en renglones según cuántos ataques tiene cada uno.
      const pesos = mapa.map((c) => {
        const cuantos = Math.max(1, ...Object.values(voces).map((v) => new Set(v.flat().filter((x) => x.ini >= c.inicio - E && x.ini < c.inicio + c.duracion - E).map((x) => x.ini)).size));
        const alterada = cartucho.notas.some((n) => n.inicio >= c.inicio && n.inicio < c.inicio + c.duracion && /[#b]/.test(escritura(n, tono).nota));
        return 46 + cuantos * (alterada ? 34 : 29);
      });
      const renglones = [];
      let actual = [];
      let usado = cabeza;
      mapa.forEach((c, i) => {
        if (actual.length && usado + pesos[i] > ancho) {
          renglones.push(actual);
          actual = [];
          usado = cabeza;
        }
        actual.push(i);
        usado += pesos[i];
      });
      renglones.push(actual);

      const abiertas = new Map(); // ligaduras que cruzan de un compás a otro
      renglones.forEach((indices, r) => {
        const caja = document.createElement('div');
        caja.className = 'sistema';
        this.caja.append(caja);
        const deAqui = cartucho.notas.filter((n) => {
          const a = mapa[indices[0]].inicio;
          const z = mapa[indices.at(-1)];
          return n.inicio + n.duracion > a && n.inicio < z.inicio + z.duracion;
        });
        const alta = Math.max(0, ...deAqui.filter((n) => n.mano === 'R').map((n) => n.midi));
        const arriba = Math.max(0, (alta - 81) * 3.2);
        const bajaR = Math.min(60, ...deAqui.filter((n) => n.mano === 'R').map((n) => n.midi));
        const altaL = Math.max(60, ...deAqui.filter((n) => n.mano === 'L').map((n) => n.midi));
        const entre = 78 + (60 - bajaR) * 2.6 + (altaL - 60) * 2.6;
        const bajaL = Math.min(43, ...deAqui.filter((n) => n.mano === 'L').map((n) => n.midi));
        const yR = arriba - 14 + (cartucho.solo === 'L' ? (altaL - 60) * 2.6 + 6 : 0);
        const yL = yR + entre;
        const alto = cartucho.solo ? yR + 128 + (cartucho.solo === 'R' ? (60 - bajaR) * 2.6 : (43 - bajaL) * 3) : yL + 104 + (43 - bajaL) * 3;
        const render = new VF.Renderer(caja, VF.Renderer.Backends.SVG);
        render.resize(ancho * escala, alto * escala);
        const ctx = render.getContext();
        ctx.scale(escala, escala);
        ctx.setFillStyle(TINTA);
        ctx.setStrokeStyle(TINTA);

        const suma = indices.reduce((s, i) => s + pesos[i], 0);
        const libre = ancho - cabeza - 2;
        // Un último renglón corto no se estira de lado a lado.
        const factor = Math.min(libre / suma, renglones.length === 1 ? 2.6 : r === renglones.length - 1 ? 1.5 : 9);
        let x = 18;
        for (const [j, i] of indices.entries()) {
          const c = mapa[i];
          const w = pesos[i] * factor + (j ? 0 : cabeza - 20);
          const pent = { R: new VF.Stave(x, yR, w), L: new VF.Stave(x, cartucho.solo ? yR : yL, w) };
          for (const [mano, s] of Object.entries(pent)) {
            s.setStyle({ strokeStyle: TENUE, fillStyle: TINTA });
            if (!j) s.addClef(mano === 'R' ? 'treble' : 'bass').addKeySignature(tono);
            if (i === 0 || c.tipo.join() !== mapa[i - 1].tipo.join()) s.addTimeSignature(c.tipo.join('/'));
            if (i === mapa.length - 1) s.setEndBarType(VF.Barline.type.END);
          }
          pent.R.setMeasure(c.numero);
          const x0 = Math.max(pent.R.getNoteStartX(), pent.L.getNoteStartX());
          pent.R.setNoteStartX(x0);
          pent.L.setNoteStartX(x0);
          if (cartucho.solo !== 'L') pent.R.setContext(ctx).draw();
          if (cartucho.solo !== 'R') pent.L.setContext(ctx).draw();
          if (!j && !cartucho.solo) for (const t of ['BRACE', 'SINGLE_LEFT']) {
            const con = new VF.StaveConnector(pent.R, pent.L).setType(VF.StaveConnector.type[t]).setContext(ctx);
            con.setStyle?.({ fillStyle: TINTA, strokeStyle: TINTA });
            con.draw();
          }
          if (!cartucho.solo) new VF.StaveConnector(pent.R, pent.L).setType(i === mapa.length - 1 ? VF.StaveConnector.type.BOLD_DOUBLE_RIGHT : VF.StaveConnector.type.SINGLE_RIGHT).setContext(ctx).draw();

          const formateador = new VF.Formatter();
          const todas = [];
          const dibujos = [];
          for (const mano of cartucho.solo ? [cartucho.solo] : ['R', 'L']) {
            const hechas = this._compas(VF, voces[mano], c, mano, tono, manos[mano], abiertas, r);
            const vs = hechas.map((h) => new VF.Voice({ num_beats: c.tipo[0], beat_value: c.tipo[1] }).setMode(VF.Voice.Mode.SOFT).addTickables(h.figuras));
            vs.forEach((v) => v.setStave(pent[mano]));
            VF.Accidental.applyAccidentals(vs, tono);
            formateador.joinVoices(vs);
            todas.push(...vs);
            hechas.forEach((h, k) => dibujos.push({ h, v: vs[k], s: pent[mano], mano }));
          }
          formateador.format(todas, Math.max(40, pent.R.getNoteEndX() - x0 - 16));
          for (const { h, v, s, mano } of dibujos) {
            const color = manos[mano] ? COLOR[mano] : TENUE;
            const barras = VF.Beam.generateBeams(h.figuras, {
              groups: [c.tipo[1] === 8 ? new VF.Fraction(3, 8) : new VF.Fraction(1, 4)],
              stem_direction: h.plica, maintain_stem_directions: !!h.plica,
            });
            v.draw(ctx, s);
            barras.forEach((b) => b.setStyle({ fillStyle: color, strokeStyle: color }).setContext(ctx).draw());
            for (const tr of h.tresillos || []) tr.setContext(ctx).draw();
            for (const [a, b] of h.ligaduras) {
              const misma = a && a.renglon === r;
              const lig = new VF.StaveTie({
                first_note: misma ? a.figura : null, last_note: b.figura,
                first_indices: misma ? a.indices : b.indices, last_indices: b.indices,
              });
              ctx.save();
              ctx.setFillStyle(color);
              lig.setContext(ctx).draw();
              ctx.restore();
            }
            for (const p of h.puntos) this.puntos.push({ pos: p.pos, x: p.figura.getAbsoluteX() + 5, r });
          }
          this.puntos.push({ pos: c.inicio, x: x0 + 8, r, borde: true }, { pos: c.inicio + c.duracion - E, x: x + w - 4, r, borde: true });
          x += w;
        }
        const linea = document.createElement('i');
        linea.className = 'cursor';
        linea.hidden = true;
        caja.append(linea);
        this.sistemas.push({ caja, linea });
      });
      this.escala = escala;
      // Si una nota cae al inicio del compás, manda sobre el borde.
      const orden = this.puntos.sort((a, b) => a.pos - b.pos || (a.borde ? 1 : 0) - (b.borde ? 1 : 0));
      this.puntos = orden.filter((p, i) => !i || p.pos - orden[i - 1].pos > 1e-7);
      this.conCursor = cursor;
      this.renglon = -1;
      this.mover(mapa[0].inicio);
    }

    // Figuras de un compás para una mano: una lista por voz.
    _compas(VF, voces, c, mano, tono, activa, abiertas, renglon) {
      const fin = c.inicio + c.duracion;
      const clave = mano === 'R' ? 'treble' : 'bass';
      const color = activa ? COLOR[mano] : TENUE;
      const estilo = { fillStyle: color, strokeStyle: color };
      const centro = mano === 'R' ? 'b/4' : 'd/3';
      const conNotas = voces.map((v) => v.filter((x) => x.fin > c.inicio + E && x.ini < fin - E));
      const presentes = conNotas.map((v, i) => ({ v, i })).filter((x) => x.v.length);
      if (!presentes.length) {
        const pausa = new VF.StaveNote({ keys: [centro], duration: 'wr', clef: clave, align_center: true });
        pausa.setStyle({ fillStyle: TENUE, strokeStyle: TENUE });
        return [{ figuras: [pausa], ligaduras: [], puntos: [] }];
      }
      const media = (v) => v.flatMap((x) => x.notas).reduce((s, n, _, l) => s + n.midi / l.length, 0);
      const dos = presentes.length > 1;
      const altas = presentes.map((x) => media(x.v));
      return presentes.map(({ v, i }, k) => {
        const plica = dos ? (altas[k] > altas[1 - k] || (altas[k] === altas[1 - k] && k === 0) ? 1 : -1) : 0;
        const figuras = [];
        const ligaduras = [];
        const puntos = [];
        const silencio = (largo) => partir(largo).reverse().forEach(([, d, puntillos]) => {
          const f = dos && k > 0 ? new VF.GhostNote({ duration: d, dots: puntillos })
            : new VF.StaveNote({ keys: [centro], duration: d + 'r', dots: puntillos, clef: clave });
          if (f.setStyle) f.setStyle({ fillStyle: TENUE, strokeStyle: TENUE });
          if (puntillos && f instanceof VF.StaveNote) VF.Dot.buildAndAttach([f], { all: true });
          figuras.push(f);
        });
        const tresillos = [];
        // Tresillo de corcheas: un pulso cuyas notas caen en tercios y no se salen de él.
        const esTercio = (y) => Math.abs(y * 3 - Math.round(y * 3)) < 0.01 && Math.abs(y - Math.round(y)) > 0.01;
        const pulsoDeTres = (p) => {
          const ns = v.filter((y) => y.ini >= p - E && y.ini < p + 1 - 0.01);
          return ns.some((y) => esTercio(y.ini)) && ns.every((y) => Math.abs(y.ini * 3 - Math.round(y.ini * 3)) < 0.01 && y.fin <= p + 1 + 0.01) ? ns : null;
        };
        const figuraDe = (x, d) => {
          const orden = [...x.notas].sort((p, q) => p.midi - q.midi);
          const f = new VF.StaveNote({ keys: orden.map((n) => { const e = escritura(n, tono); return `${e.nota.toLowerCase()}/${e.octava}`; }), duration: d, clef: clave, ...(plica ? { stem_direction: plica } : { auto_stem: true }) });
          f.setStyle(estilo);
          f.setLedgerLineStyle({ strokeStyle: TENUE, lineWidth: 1.4 });
          return f;
        };
        let t = c.inicio;
        for (const x of v) {
          const a = Math.max(x.ini, c.inicio);
          const z = Math.min(x.fin, fin);
          if (a < t - E) continue; // ya dibujada dentro de un tresillo
          const p = Math.floor(a + 0.01);
          const tres = p >= t - E && x.ini >= c.inicio - E && pulsoDeTres(p);
          if (tres) {
            if (p > t + E) silencio(p - t);
            const grupo = [];
            for (let k = 0; k < 3;) {
              const y = tres.find((o) => Math.abs(o.ini - p - k / 3) < 0.01);
              const largo = y ? Math.max(1, Math.min(3 - k, Math.round((y.fin - y.ini) * 3))) : 1;
              const f = y ? figuraDe(y, largo === 2 ? 'q' : '8') : new VF.StaveNote({ keys: [centro], duration: '8r', clef: clave });
              if (!y) f.setStyle({ fillStyle: TENUE, strokeStyle: TENUE });
              else puntos.push({ pos: y.ini, figura: f });
              grupo.push(f);
              k += largo;
            }
            figuras.push(...grupo);
            tresillos.push(new VF.Tuplet(grupo, { num_notes: 3, notes_occupied: 2 }));
            t = p + 1;
            continue;
          }
          if (a > t + E) silencio(a - t);
          const orden = [...x.notas].sort((p, q) => p.midi - q.midi);
          const claves = orden.map((n) => { const e = escritura(n, tono); return `${e.nota.toLowerCase()}/${e.octava}`; });
          const idx = claves.map((_, n) => n);
          const id = `${mano}${i}|${x.ini}`;
          let previa = a > x.ini + E ? abiertas.get(id) : null;
          partir(z - a).forEach(([, d, puntillos], n) => {
            const f = new VF.StaveNote({ keys: claves, duration: d, dots: puntillos, clef: clave, ...(plica ? { stem_direction: plica } : { auto_stem: true }) });
            f.setStyle(estilo);
            f.setLedgerLineStyle({ strokeStyle: TENUE, lineWidth: 1.4 });
            if (puntillos) VF.Dot.buildAndAttach([f], { all: true });
            figuras.push(f);
            const esta = { figura: f, indices: idx, renglon };
            if (n || a > x.ini + E) ligaduras.push([previa, esta]);
            if (!n) puntos.push({ pos: a, figura: f });
            previa = esta;
          });
          if (x.fin > fin + E && previa) abiertas.set(id, previa);
          else abiertas.delete(id);
          t = z;
        }
        if (t < fin - E) silencio(fin - t);
        return { figuras, ligaduras, puntos, plica, tresillos };
      });
    }

    // Lleva el cursor rojo a una posición de la pieza y mantiene visible su renglón.
    mover(pos) {
      const p = this.puntos;
      if (!p.length) return;
      let lo = 0;
      let hi = p.length - 1;
      while (lo < hi) {
        const m = (lo + hi + 1) >> 1;
        if (p[m].pos <= pos + 1e-6) lo = m;
        else hi = m - 1;
      }
      const a = p[lo];
      const b = p[lo + 1];
      let { x } = a;
      if (b && b.r === a.r && b.x > a.x) x += ((b.x - a.x) * Math.max(0, pos - a.pos)) / (b.pos - a.pos);
      const s = this.sistemas[a.r];
      if (this.renglon !== a.r) {
        this.sistemas.forEach((o) => { o.linea.hidden = true; });
        s.linea.hidden = !this.conCursor;
        this.renglon = a.r;
        const libre = Math.max(0, (this.caja.clientHeight - s.caja.offsetHeight) / 2);
        this.caja.scrollTo({ top: s.caja.offsetTop - (this.caja.clientHeight > s.caja.offsetHeight * 1.8 ? 12 : libre) });
      }
      s.linea.style.transform = `translateX(${x * this.escala}px)`;
    }
  }

  PS.Partitura = Partitura;
  PS.separarVoces = separarVoces;
})(globalThis);
