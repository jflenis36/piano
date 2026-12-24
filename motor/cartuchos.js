// Registro y carga de cartuchos. Cada archivo de cartuchos/ llama a PianoStudio.registrar({...}).
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const registrados = new Map();

  // Devuelve la lista de errores; vacía si el cartucho es correcto.
  function validar(c) {
    if (!c || typeof c !== 'object') return ['no es un objeto'];
    const e = [];
    const tipoOk = (t) => Array.isArray(t) && t.length === 2 && Number.isInteger(t[0]) && t[0] > 0 && [2, 4, 8, 16].includes(t[1]);
    if (!/^[a-z0-9_]+$/.test(c.id || '')) e.push('id: solo minúsculas, números y guion bajo');
    if (!['leccion', 'cancion', 'ejercicio'].includes(c.tipo)) e.push('tipo: leccion, cancion o ejercicio');
    if (!c.titulo) e.push('falta titulo');
    if (!Number.isInteger(c.nivel) || c.nivel < 0 || c.nivel > 10) e.push('nivel: entero de 0 a 10');
    if (c.tipo === 'leccion') {
      if (!Array.isArray(c.secciones) || !c.secciones.every((x) => x && x.titulo && x.texto)) e.push('secciones: [{ titulo, texto }]');
      if (!Array.isArray(c.preguntas) || !c.preguntas.length || !c.preguntas.every((p) => p && p.texto && p.opciones && p.opciones[p.correcta])) e.push('preguntas: [{ texto, opciones, correcta, porque }]');
      if (!c.escena || !c.escena.tipo) e.push('escena: { tipo }');
      if (c.dia !== undefined) {
        if (!Number.isInteger(c.dia) || c.dia < 1) e.push('dia: entero desde 1');
        if (!c.objetivo) e.push('falta objetivo');
        for (const k of ['setup', 'calentamiento', 'gimnasio']) if (!Array.isArray(c[k]) || !c[k].length) e.push(`${k}: lista no vacía`);
        if (!c.pieza || !c.pieza.obra || !Array.isArray(c.pieza.tramos)) e.push('pieza: { obra, version, tramos }');
        if (!Array.isArray(c.minutos) || c.minutos.length !== 5) e.push('minutos: cinco números');
      }
      return e;
    }
    if (c.pendiente) return e; // obra anunciada que espera su archivo .mid
    if (!(c.bpm >= 20 && c.bpm <= 240)) e.push('bpm: de 20 a 240');
    if (!tipoOk(c.compas)) e.push('compas: por ejemplo [4, 4]');
    if (!Number.isInteger(c.compases) || c.compases < 1) e.push('compases: cantidad entera');
    const cambios = c.cambiosDeCompas || [];
    if (!Array.isArray(cambios) || !cambios.every((x) => x && Number.isInteger(x.compas) && tipoOk(x.tipo)))
      e.push('cambiosDeCompas: [{ compas, tipo }]');
    if (c.tipo === 'cancion' && !c.fuente) e.push('fuente: una canción debe citar su partitura o archivo .mid');
    if (!Array.isArray(c.notas)) e.push('falta notas');
    if (e.length) return e;

    const mapa = PS.notas.mapaCompases(c.compas, c.compases, cambios);
    const fin = mapa.at(-1).inicio + mapa.at(-1).duracion;
    const todas = [...c.notas, ...(c.versiones || []).flatMap((v) => v.notas)];
    todas.forEach((n, i) => {
      const donde = `nota ${i + 1}: `;
      if (!n || typeof n !== 'object') return e.push(donde + 'no es un objeto');
      if (!PS.notas.enTeclado(n.midi)) e.push(donde + 'midi fuera de las 61 teclas (36 a 96)');
      if (n.mano !== 'L' && n.mano !== 'R') e.push(donde + 'mano debe ser L o R');
      if (!(n.inicio >= 0) || !(n.duracion > 0) || n.inicio + n.duracion > fin + 1e-6) e.push(donde + 'se sale de los compases');
      if (n.dedo !== undefined && !(Number.isInteger(n.dedo) && n.dedo >= 1 && n.dedo <= 5)) e.push(donde + 'dedo de 1 a 5');
    });
    return e;
  }

  PS.validarCartucho = validar;
  PS.registrar = (c) => {
    const errores = validar(c);
    if (!errores.length && registrados.has(c.id)) errores.push('ese id ya existe');
    if (errores.length) throw new Error(`Cartucho "${c && c.id}": ${errores.join('; ')}`);
    registrados.set(c.id, c);
  };

  // Carga los archivos de cartuchos/indice.js. Uno dañado no impide cargar los demás.
  PS.cargarCartuchos = async (archivos) => {
    // Se piden todos a la vez y se ejecutan en orden.
    const fallos = [];
    let antes = registrados.size;
    let motivo = '';
    const alError = (ev) => { motivo = ev.message; };
    g.addEventListener('error', alError);
    await Promise.all(archivos.map((archivo) => new Promise((listo) => {
      const s = document.createElement('script');
      s.src = `cartuchos/${archivo}`;
      s.async = false;
      const cerrar = (porque) => {
        if (registrados.size === antes) fallos.push({ archivo, motivo: porque || motivo || 'no registró ningún cartucho' });
        antes = registrados.size;
        motivo = '';
        listo();
      };
      s.onload = () => cerrar('');
      s.onerror = () => cerrar('no se encontró el archivo');
      document.head.append(s);
    })));
    g.removeEventListener('error', alError);
    return { cartuchos: [...registrados.values()], fallos };
  };
})(globalThis);
