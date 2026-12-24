// Registro del currículo: etapas y lecciones. El contenido vive en curriculo/etapa_XX.js; aquí solo se guarda, se completa y se valida.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  PS.etapas = PS.etapas || new Map();
  PS.lecciones = PS.lecciones || new Map();
  PS.matices = {
    regla: 'Regla', convencion: 'Convención', simplificacion: 'Simplificación', excepcion: 'Excepción', contexto: 'Depende del contexto', estilo: 'Depende del estilo',
  };

  // Una etapa trae sus lecciones: PS.etapa(n, título, meta, (L) => { L(id, título, {...}) }).
  PS.etapa = (n, titulo, meta, escribir) => {
    const etapa = { n, titulo, meta, lecciones: [] };
    PS.etapas.set(n, etapa);
    escribir((id, nombre, x) => {
      const falla = (t) => { throw new Error(`Lección ${id}: ${t}`); };
      if (PS.lecciones.has(id)) falla('el identificador ya existe');
      const comp = String(x.comp || '').split(' ').filter(Boolean);
      if (!comp.length) falla('no dice qué competencia trabaja');
      for (const c of ['por', 'sec', 'patron', 'matiz', 'guia', 'sola', 'piano', 'q']) if (!x[c]?.length) falla(`falta «${c}»`);
      const l = {
        id, titulo: nombre, etapa: n, dia: x.dia || null, comp, meta: x.meta || null, porque: x.por, secciones: x.sec, patron: x.patron, matices: x.matiz,
        escena: x.escena, pruebas: x.pruebas, ejemplos: x.oye || [], explora: x.explora, guiada: x.guia, sola: x.sola, piano: x.piano, aplica: x.usa || null, propias: x.q,
      };
      PS.lecciones.set(id, l);
      etapa.lecciones.push(l);
    });
  };

  // Las lecciones de la ruta de 30 días y las del currículo son la misma materia: aquí se unen.
  // Lo breve del día queda como resumen; su escena y sus preguntas se suman a las de la lección.
  PS.unirCurriculo = (lecciones30) => {
    for (const l of PS.lecciones.values()) {
      const d = l.dia && lecciones30.get(l.dia);
      l.resumen = d?.secciones || null;
      l.meta = l.meta || d?.objetivo || '';
      l.escena = l.escena || d?.escena;
      l.pruebas = l.pruebas || d?.pruebas || [];
      l.preguntas = [...l.propias, ...(d?.preguntas || []).map((q) => (Array.isArray(q) ? q : [q.texto, q.opciones, q.correcta, q.porque]))];
    }
  };
  PS.leccionDelDia = (dia) => [...PS.lecciones.values()].find((l) => l.dia === dia) || null;

  // Revisa todas las referencias. Lo usan las pruebas y la consola.
  PS.revisarCurriculo = () => {
    const mal = [];
    const debe = (ok, t) => ok || mal.push(t);
    for (const c of PS.competencias.values()) {
      debe(PS.areas[c.area], `${c.id}: área desconocida`);
      c.requiere.forEach((r) => debe(PS.competencias.has(r), `${c.id}: requiere ${r}`));
      c.retos.forEach(([t]) => debe(t === 'concepto' || PS.tiposDeReto.includes(t), `${c.id}: reto ${t}`));
      debe([...PS.lecciones.values()].some((l) => l.comp.includes(c.id)) || c.ejecucion, `${c.id}: ninguna lección la enseña`);
      if (c.retos.some(([t]) => t === 'concepto')) debe(PS.preguntasDe(c.id).length >= (c.variedad || 3), `${c.id}: solo ${PS.preguntasDe(c.id).length} preguntas`);
    }
    // Ninguna competencia puede necesitarse a sí misma.
    const enCurso = new Set(), listas = new Set();
    const baja = (id) => {
      if (listas.has(id)) return;
      if (enCurso.has(id)) { mal.push(`${id}: requisitos en círculo`); return; }
      enCurso.add(id);
      PS.competencias.get(id)?.requiere.forEach(baja);
      listas.add(id);
    };
    [...PS.competencias.keys()].forEach(baja);
    for (const l of PS.lecciones.values()) {
      l.comp.forEach((c) => debe(PS.competencias.has(c), `${l.id}: competencia ${c}`));
      [...l.guiada, ...l.sola].forEach(([t, , c]) => {
        debe(t === 'concepto' || PS.tiposDeReto.includes(t), `${l.id}: reto ${t}`);
        if (c) debe(PS.competencias.has(c), `${l.id}: competencia ${c}`);
      });
      l.matices.forEach(([k]) => debe(PS.matices[k], `${l.id}: matiz ${k}`));
      l.preguntas.forEach((q) => { debe(q[1].length >= 2 && q[1][q[2]] !== undefined && q[3], `${l.id}: pregunta «${q[0]}»`); if (q[4]) debe(PS.competencias.has(q[4]), `${l.id}: competencia ${q[4]}`); });
      l.ejemplos.forEach(([t, s, bpm]) => { try { PS.secuencia(s, bpm); } catch (e) { mal.push(`${l.id}: ejemplo «${t}»: ${e.message}`); } });
      const id = l.aplica?.ejercicio || l.aplica?.obra;
      if (id) debe(PS.cartuchos.has(id), `${l.id}: no existe ${id}`);
      const texto = JSON.stringify([l.secciones, l.porque, l.patron, l.matices, l.explora, l.piano]);
      for (const [, k] of texto.matchAll(/\[\[([a-z_]+)/g)) debe(PS.glosario[k], `${l.id}: término ${k}`);
      debe(l.escena, `${l.id}: sin escena`);
    }
    return mal;
  };
  // Preguntas escritas que evalúan una competencia. Sin indicar otra cosa, son de la primera de su lección.
  PS.preguntasDe = (id) => [...PS.lecciones.values()].flatMap((l) => l.preguntas.map((q, k) => [l.id, k, q]).filter(([, , q]) => (q[4] || l.comp[0]) === id));
})(globalThis);
