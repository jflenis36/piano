// Director de la app: navegación entre Hoy, Currículo, Repertorio, Estudio Libre y Progreso; importador, análisis y ajustes.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PS = PianoStudio;
  const IMPORTADOS = 'pianoStudio.importados';
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  let almacen = null;
  try { almacen = window.localStorage; } catch { /* Progreso avisa que no puede guardar */ }

  const marcoTeclado = $('#teclado');
  const motor = new PianoStudioEngine({ marcoTeclado, almacen });
  window.motor = motor;
  const { progreso, teclado } = motor;
  teclado.rotular(progreso.datos.ajustes.nombres || 'letra');
  PS.iniciarGlosario();

  const avisar = (texto) => {
    $('#aviso span').textContent = texto;
    $('#aviso').hidden = !texto;
  };
  $('#aviso button').onclick = () => avisar('');

  // --- Navegación ---
  // Lugares principales: inicio (Hoy), curriculo, repertorio, libre y panel (Progreso).
  // Lugares de trabajo, sin pestañas y con botón para volver: dia, leccion y sesion.
  const PRINCIPALES = { inicio: 'Hoy', curriculo: 'Currículo', repertorio: 'Repertorio', libre: 'Estudio Libre', panel: 'Progreso' };
  const LIBRES = ['Panel', 'Dedos', 'Laboratorio 3D', 'Gimnasio', 'Cuaderno'];
  const SECCION = { inicio: '#inicio', curriculo: '#curriculo', repertorio: '#fase-5', panel: '#panel', dia: '#dia', leccion: '#leccion', sesion: '#sesion' };
  let lugar = '';
  let libre = 0;
  let volver = null; // { rotulo, ir }: a dónde regresa el botón de volver
  let ruta;
  let sesion;
  let tablero;
  let titulo = '';
  const vistas = {};
  const escenario = new PS.Escenario(motor, avisar);
  const entrenador = new PS.Entrenador(motor, marcoTeclado);
  const aula = new PS.Aula({ motor, escenario, entrenador, marcoTeclado, alAplicar: aplicar });

  function salir() {
    if (lugar === 'dia') ruta.salir();
    if (lugar === 'leccion') aula.salir();
    if (lugar === 'sesion') sesion.salir();
    if (lugar === 'libre') vistas[libre]?.salir?.();
    if (lugar === 'repertorio') vistas.repertorio.salir();
    motor.detener();
  }
  function irA(donde, n) {
    salir();
    lugar = donde;
    if (PRINCIPALES[donde]) { volver = null; titulo = ''; }
    if (donde === 'libre') libre = n || libre || 4;
    for (const [k, sel] of Object.entries(SECCION)) $(sel).hidden = k !== donde;
    for (let i = 1; i <= 4; i++) $(`#fase-${i}`).hidden = donde !== 'libre' || i !== libre;
    $('#cuaderno').hidden = donde !== 'libre' || libre !== 5;
    if (donde === 'inicio') ruta.pintarInicio();
    if (donde === 'curriculo') tablero.pintarCurriculo(n);
    if (donde === 'panel') tablero.pintarProgreso(tablaPiezas());
    if (donde === 'libre') vistas[libre].entrar?.();
    if (donde === 'repertorio') vistas.repertorio.entrar();
    pintarBarra();
  }
  function pintarBarra() {
    const nav = $('.fases');
    document.body.dataset.lugar = lugar;
    $$('[data-lugar-app]').forEach((b) => { if (b.dataset.lugarApp === lugar) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $('.volver-a').hidden = !!PRINCIPALES[lugar] && !volver;
    $('.volver-a span').textContent = volver?.rotulo || 'Volver a Hoy';
    const d = ruta.plan(ruta.dia || ruta.abierto);
    $('#nivel').textContent = lugar === 'dia' ? `Día ${ruta.dia}. ${d.titulo}` : titulo || `Día ${ruta.abierto} de ${dias30.length} · ${PS.siguienteLeccion(motor.aprendizaje) ? `Etapa ${PS.siguienteLeccion(motor.aprendizaje).etapa}` : 'Currículo completo'}`;
    nav.hidden = lugar !== 'dia' && lugar !== 'libre';
    nav.setAttribute('aria-label', lugar === 'dia' ? `Bloques del Día ${ruta.dia}` : 'Secciones del Estudio Libre');
    const { hechos = [], pospuestos = [] } = lugar === 'dia' ? progreso.diaRuta(ruta.dia) : {};
    const actual = lugar === 'dia' ? ruta.bloque : libre;
    const min = ruta.minutos(d);
    nav.replaceChildren(...(lugar === 'dia' ? PS.bloques : LIBRES).map((t, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.fase = i + 1;
      b.innerHTML = `<b>${i + 1}. ${t}</b>${lugar === 'dia' ? `<small>${pospuestos.includes(i + 1) ? 'pendiente' : `${min[i]} min`}</small>` : ''}`;
      if (i + 1 === actual) b.setAttribute('aria-current', 'step');
      b.classList.toggle('hecha', hechos.includes(i + 1) && !pospuestos.includes(i + 1));
      b.disabled = lugar === 'dia' && !ruta.alcanza(i + 1);
      b.onclick = () => (lugar === 'dia' ? ruta.abrirBloque(i + 1) : irA('libre', i + 1));
      return b;
    }));
  }
  $$('[data-lugar-app]').forEach((b) => { b.onclick = () => irA(b.dataset.lugarApp); });
  $('.volver-a').onclick = () => (volver ? volver.ir() : irA('inicio'));

  // Abre una lección del currículo y recuerda desde dónde se llegó.
  function abrirLeccion(l, opciones = {}) {
    const desde = PRINCIPALES[lugar] ? lugar : 'curriculo';
    irA('leccion');
    volver = { rotulo: PRINCIPALES[desde], ir: () => irA(desde, desde === 'curriculo' ? l.etapa : undefined) };
    titulo = `Etapa ${l.etapa}. ${PS.etapas.get(l.etapa).titulo}`;
    $('#leccion').append(aula.raiz);
    pintarBarra();
    aula.abrir(l, { alCerrar: () => volver.ir(), cierre: `Volver a ${PRINCIPALES[desde]}`, ...opciones });
  }
  function abrirSesion(hacer, nombre) {
    const desde = PRINCIPALES[lugar] ? lugar : 'inicio';
    irA('sesion');
    volver = { rotulo: PRINCIPALES[desde], ir: () => irA(desde) };
    titulo = nombre;
    pintarBarra();
    hacer();
  }
  const practicar = (ids, o = {}) => abrirSesion(() => sesion.abrir(ids, o), o.titulo || 'Práctica');
  const diagnosticar = () => abrirSesion(() => sesion.diagnosticar(), 'Diagnóstico');

  // Lleva del paso «Al piano» al ejercicio, la obra, el gimnasio o el cuaderno, con regreso a la lección.
  function aplicar(uso, l) {
    const enDia = lugar === 'dia' ? ruta.dia : 0;
    if (uso.ejercicio) { elegirRutina(uso.ejercicio); irA('libre', 2); }
    else if (uso.obra) { repertorio.elegir(uso.obra); irA('repertorio'); }
    else if (uso.cuaderno) irA('libre', 5);
    else { irA('libre', 4); vistas[4].abrir(uso); }
    volver = { rotulo: 'Volver a la lección', ir: () => { if (enDia) { ruta.entrarDia(enDia); ruta.abrirBloque(3); } else { irA('curriculo', l.etapa); abrirLeccion(l); } } };
    titulo = l.titulo;
    pintarBarra();
  }

  // Lo que toca hoy además del día de iniciación.
  function tareasDeHoy() {
    const a = motor.aprendizaje;
    const { datos } = a;
    const l = [];
    const nuevo = !datos.diagnostico && !Object.keys(datos.competencias).length && ruta.abierto === 1;
    if (nuevo) {
      l.push({ titulo: '¿Ya sabes algo de música?', texto: 'Una prueba corta ajusta tu ruta. Si empiezas de cero, ve directo al Día 1.', boton: 'Hacer la prueba', hacer: diagnosticar });
      return l;
    }
    const repaso = a.porRepasar(4);
    if (repaso.length) l.push({ titulo: 'Repaso de hoy', texto: `${repaso.map((c) => PS.competencias.get(c).titulo).slice(0, 2).join(' · ')}${repaso.length > 2 ? ` y ${repaso.length - 2} más` : ''}. Unos ${Math.max(2, repaso.length * 2)} min.`, boton: 'Repasar', clase: 'urgente', hacer: () => practicar(repaso, { porCada: 3, titulo: 'Repaso de hoy' }) });
    const flojo = PS.paraReforzar(a);
    if (flojo && !repaso.includes(flojo.c.id)) l.push({ titulo: 'Refuerzo', texto: `${flojo.c.titulo}: ${Math.round(flojo.v.precision * 100)} %${flojo.e ? `, con errores ${PS.clasesDeError[flojo.e]}` : ''}.`, boton: 'Reforzar', hacer: () => practicar([flojo.c.id], { porCada: 6, guiada: true, titulo: 'Refuerzo' }) });
    // Las lecciones de los días que faltan llegan con la iniciación; aquí van las demás.
    const abierto = ruta.abierto;
    const fin = progreso.diaCompleto(dias30.length);
    const sig = PS.siguienteLeccion(a, (x) => fin || !x.dia || x.dia < abierto || a.datos.diagnostico);
    if (sig) l.push({ titulo: fin ? 'Siguiente lección' : 'Lección de profundización', texto: `${sig.titulo}. Etapa ${sig.etapa}. Unos 20 min.`, boton: 'Abrir', hacer: () => abrirLeccion(sig) });
    return l;
  }

  // La pantalla no se apaga mientras suena la guía, si el navegador lo permite.
  let vigilia = null;
  motor.addEventListener('estado', async ({ detail: { modo } }) => {
    try {
      if (modo && !vigilia) vigilia = await navigator.wakeLock?.request('screen');
      else if (!modo && vigilia) { await vigilia.release(); vigilia = null; }
    } catch { vigilia = null; }
  });
  // En segundo plano el navegador frena los relojes: mejor parar que sonar a destiempo.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    motor.pausar();
    motor._volcarPractica();
    vigilia = null;
  });

  // --- Estudio Libre: panel, dedos, teoría y gimnasio ---
  PS.montarPanel($('#fase-1'), { pasos: ['piano', 'touch', ['tempo', 60], 'metronomo', 'transpose', 'dual'], rotulo: 'Ir a Hoy', alTerminar: () => irA('inicio') });
  vistas[1] = {};

  let elegirRutina = () => {};
  function montarDedos(rutinas) {
    const extremo = document.createElement('label');
    extremo.innerHTML = '<span class="oculto">Rutina</span><select class="rutina"></select>';
    const sel = $('select', extremo);
    sel.replaceChildren(...[...new Set(rutinas.map((r) => r.nivel))].sort().map((n) => {
      const g = document.createElement('optgroup');
      g.label = `Nivel ${n}`;
      g.append(...rutinas.filter((r) => r.nivel === n).map((r) => new Option(r.titulo, r.id)));
      return g;
    }));
    const p = new PS.Practica(motor, { marcoTeclado, extremo, bpm: [40, 120] });
    const nota = document.createElement('p');
    nota.className = 'tenue consejo';
    const poner = () => {
      const r = rutinas.find((x) => x.id === sel.value);
      nota.textContent = r.descripcion;
      p.cargar(r);
    };
    sel.onchange = poner;
    $('.controles', p.raiz).append(nota);
    $('#fase-2').append(p.raiz);
    let puesta = false;
    elegirRutina = (id) => { sel.value = id; puesta = false; };
    vistas[2] = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
  }

  // Las escenas 3D sueltas, para experimentar sin lección.
  vistas[3] = {
    entrar: () => { escenario.mudar($('#fase-3'), true); escenario.mostrar({ tipo: 'ondas' }); escenario.activar(); },
    salir: () => escenario.pausar(),
  };

  function montarGimnasio() {
    const gim = new PS.Gimnasio($('#fase-4'), motor, marcoTeclado);
    vistas[4] = {
      entrar: () => gim.activar(), salir: () => gim.desactivar(),
      abrir: ({ gimnasio, dif, manos }) => {
        if (dif !== undefined) { $('#fase-4 .l-dif').value = dif; $('#fase-4 .l-manos').value = manos; gim.fragmento = null; }
        gim.abrir(gimnasio);
      },
    };
    const cuaderno = new PS.Cuaderno({ raiz: $('#cuaderno'), motor, marcoTeclado });
    vistas[5] = { entrar: () => cuaderno.activar(), salir: () => cuaderno.desactivar() };
  }

  // --- Repertorio ---
  let importados = [];
  try {
    importados = (JSON.parse(almacen?.getItem(IMPORTADOS)) || []).filter((c) => !PS.validarCartucho(c).length);
  } catch { /* sin importados legibles */ }
  function guardarImportados() {
    try {
      almacen.setItem(IMPORTADOS, JSON.stringify(importados));
      return true;
    } catch {
      return false;
    }
  }

  // Una obra pendiente se completa con el archivo que cargaste para ella.
  let canciones = [];
  const obra = (id) => importados.find((x) => x.obra === id || x.id === id) || canciones.find((c) => c.id === id);

  let repertorio;
  function montarRepertorio() {
    const extremo = document.createElement('div');
    extremo.className = 'grupo';
    extremo.innerHTML = `<label><span class="oculto">Pieza</span><select class="pieza"></select></label>
      <label><span class="oculto">Versión del arreglo</span><select class="version"></select></label>
      <label><span class="oculto">Sección</span><select class="seccion"></select></label>
      <button type="button" class="cargar-mid">Cargar .mid</button>`;
    const p = new PS.Practica(motor, { marcoTeclado, extremo, secuencia: true });
    const vacia = document.createElement('div');
    vacia.className = 'pieza-vacia tarjeta';
    p.raiz.append(vacia);
    const boton = (clase, texto) => Object.assign(document.createElement('button'), { type: 'button', className: clase, textContent: texto });
    const sobre = boton('sobre', 'Acerca de');
    const quitar = boton('quitar', 'Quitar');
    const estudio = boton('analizar', 'Analizar');
    $('.controles', p.raiz).append(estudio, quitar, sobre);
    $('#fase-5').append(p.raiz);
    const [sel, ver, sec] = ['.pieza', '.version', '.seccion'].map((s) => $(s, extremo));

    const lista = () => [...canciones.map((c) => obra(c.id)), ...importados.filter((x) => !x.obra)];
    const actual = () => lista().find((c) => c.id === sel.value);
    function listar(elegida) {
      sel.replaceChildren(...lista().map((c) => new Option(`${c.titulo}${c.autor ? ` · ${c.autor}` : ''}${c.pendiente ? ' (falta .mid)' : ''}`, c.id)));
      if (elegida) sel.value = elegida;
    }
    let plan;
    function rotular() {
      const van = p.indice;
      sec.replaceChildren(...plan.tareas.map((t, i) => new Option(`${p.lista(t) ? '✓ ' : ''}${t.titulo}`, i)));
      sec.value = van;
    }
    function elegir(i) {
      p.planear(plan, i);
      rotular();
    }
    // Practica solo los compases difíciles que señaló el análisis.
    function zona(a, b) {
      const con = PS.conVersion(actual(), +ver.value);
      if (!PS.manosDe(con, [a, b]).length) return;
      let k = plan.tareas.findIndex((t) => t.tramo[0] === a && t.tramo[1] === b);
      if (k < 0) k = plan.tareas.push({ clave: `${con.id}:${a}-${b}`, titulo: `Compases ${a}-${b}`, cartucho: plan.tareas[0].cartucho, tramo: [a, b], bpm: con.bpm, meta: 0, reps: 2 }) - 1;
      elegir(k);
    }
    function poner() {
      const c = actual();
      quitar.hidden = !c.importado;
      ver.hidden = sec.hidden = sobre.hidden = estudio.hidden = !!c.pendiente;
      vacia.hidden = !c.pendiente;
      estudio.onclick = () => { motor.pausar(); dialogoAnalisis(c, (a, b) => zona(a, b)); };
      sobre.onclick = () => {
        motor.pausar();
        p.informar(c.titulo, `${c.descripcion ? c.descripcion + ' ' : ''}Fuente: ${c.fuente}. Los dedos que no vienen en la fuente son una sugerencia automática. Las versiones 1 y 2 usan solo notas del original.`);
      };
      if (c.pendiente) {
        vacia.innerHTML = `<h2>${seguro(c.titulo)}</h2><p>${seguro(c.autor)}</p>
          <p>Esta obra tiene derechos de autor y no tengo una partitura verificada, así que no inventé sus notas. ${seguro(c.descripcion)}</p>
          <ol>${Object.entries(PS.nombresVersion).map(([n, t]) => `<li><strong>Versión ${n}</strong> ${t}</li>`).join('')}</ol>
          <button type="button" class="principal">Cargar archivo .mid de ${seguro(c.titulo)}</button>`;
        $('button', vacia).onclick = () => elegirArchivo(c);
        p.planear({ tareas: [] });
        return;
      }
      const v = PS.versiones(c);
      ver.hidden = v.length < 2;
      const antes = ver.value;
      ver.replaceChildren(...v.map((x) => new Option(`Versión ${x.nivel}: ${x.nombre}`, x.nivel)));
      if (ver.dataset.de === c.id && v.some((x) => String(x.nivel) === antes)) ver.value = antes;
      ver.dataset.de = c.id;
      const con = PS.conVersion(c, +ver.value);
      const tramos = PS.tramos(con.compases).filter((t) => PS.manosDe(con, t).length);
      if (tramos.length > 1) tramos.push([1, con.compases]);
      plan = {
        tareas: tramos.map(([a, b]) => ({ clave: `${con.id}:${a}-${b}`, titulo: a === 1 && b === con.compases ? 'Pieza completa' : `Compases ${a}-${b}`, cartucho: con, tramo: [a, b], bpm: con.bpm, meta: 0, reps: 2 })),
        avance: (k) => progreso.seccion(k),
        alSumar: () => { progreso.guardar(); rotular(); },
        alElegir: elegir,
        alCompletar: () => p.informar(`${c.titulo}, versión ${ver.value} completa ✓`, +ver.value < 3 && v.length > 1 ? 'Pasa a la versión siguiente.' : 'Ya es parte de tu repertorio. Tócala a ojos cerrados.'),
      };
      p.plan = plan;
      const k = plan.tareas.findIndex((t) => !p.lista(t));
      elegir(Math.max(0, k));
    }
    sel.onchange = poner;
    ver.onchange = poner;
    sec.onchange = () => elegir(+sec.value);
    $('.cargar-mid', extremo).onclick = () => elegirArchivo(actual().pendiente ? actual() : null);
    quitar.onclick = () => {
      if (quitar.dataset.seguro !== 'si') {
        quitar.dataset.seguro = 'si';
        quitar.textContent = '¿Seguro?';
        setTimeout(() => { quitar.dataset.seguro = ''; quitar.textContent = 'Quitar'; }, 3000);
        return;
      }
      importados = importados.filter((x) => x !== actual());
      guardarImportados();
      quitar.dataset.seguro = '';
      quitar.textContent = 'Quitar';
      listar();
      poner();
    };
    listar(canciones.find((c) => !c.pendiente)?.id);
    let puesta = false;
    vistas.repertorio = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
    repertorio = {
      mostrar: (id) => { listar(id); if (lugar === 'repertorio') poner(); else puesta = false; },
      elegir: (id) => { sel.value = obra(id)?.id || id; puesta = false; },
      refrescar: () => { listar(canciones.find((c) => !c.pendiente)?.id); puesta = false; },
    };
  }

  // --- Importador .mid ---
  const selector = Object.assign(document.createElement('input'), { type: 'file', accept: '.mid,.midi,audio/midi,audio/x-midi' });
  selector.id = 'archivo-mid';
  selector.hidden = true;
  document.body.append(selector);
  let paraObra = null;
  function elegirArchivo(obra) {
    motor.detener();
    paraObra = obra;
    selector.value = '';
    selector.click();
  }
  selector.onchange = async () => {
    const [archivo] = selector.files;
    if (!archivo) return;
    let datos;
    try {
      datos = PS.midiArchivo.leer(await archivo.arrayBuffer());
    } catch (e) {
      avisar(e instanceof RangeError ? 'El archivo .mid está incompleto o dañado.' : e.message);
      return;
    }
    const obra = paraObra;
    const inicial = PS.midiArchivo.repartoInicial(datos.pistas);
    const d = $('#importar');
    d.innerHTML = `<form method="dialog"><h2 id="t-importar">Preparar ${seguro(archivo.name)}</h2>
      <label class="campo">Título <input type="text" class="t" maxlength="80" required></label>
      <p class="tenue">Dime qué pista toca cada mano. Ya elegí lo más probable.</p>
      <div class="pistas">${datos.pistas.map((p, i) => `<label class="campo"><span>${seguro(p.nombre)} <small>${p.notas.length} ${p.notas.length === 1 ? 'nota' : 'notas'}</small></span>
        <select data-pista="${i}"><option value="R">Mano derecha</option><option value="L">Mano izquierda</option><option value="dividir">Dividir en el Do central</option><option value="no">No usar</option></select></label>`).join('')}</div>
      <p class="error" role="alert"></p>
      <div class="fila"><button type="button" class="cancelar">Cancelar</button><button type="submit" class="principal">Agregar al repertorio</button></div></form>`;
    $('.t', d).value = obra ? obra.titulo : archivo.name.replace(/\.midi?$/i, '');
    $$('[data-pista]', d).forEach((s, i) => { s.value = inicial[i]; });
    $('.cancelar', d).onclick = () => d.close();
    $('form', d).onsubmit = (e) => {
      e.preventDefault();
      try {
        const { cartucho, avisos } = PS.midiArchivo.aCartucho(datos, $$('[data-pista]', d).map((s) => s.value), {
          id: `importado_${Date.now()}`, titulo: $('.t', d).value.trim() || archivo.name, autor: obra?.autor || '', archivo: archivo.name,
        });
        if (obra) cartucho.obra = obra.id;
        const errores = PS.validarCartucho(cartucho);
        if (errores.length) throw new Error(errores[0]);
        importados = [...importados.filter((x) => !obra || x.obra !== obra.id), cartucho];
        if (!guardarImportados()) avisos.push('No cabe en el almacenamiento del navegador: estará disponible solo hasta cerrar la página.');
        d.close();
        repertorio.mostrar(cartucho.id);
        if (lugar === 'dia') ruta.refrescar();
        avisar(avisos.join(' '));
      } catch (err) {
        $('.error', d).textContent = err.message;
      }
    };
    d.showModal();
  };

  // --- Análisis de una pieza ---
  function dialogoAnalisis(c, practicarZona) {
    const { leido: l, estimado: e } = PS.analizar(c);
    const d = $('#analisis');
    const a = motor.aprendizaje;
    const n = (m) => PS.notas.nombre(m);
    const min = Math.floor(l.segundos / 60);
    const t = e.tonalidad;
    const pct = (x) => `${Math.round(x * 100)} %`;
    const ritmo = [['semicorcheas', 'semicorcheas'], ['corcheas', 'corcheas'], ['tresillos', 'tresillos'], ['puntillos', 'puntillos'], ['sincopas', 'síncopas'], ['polirritmia', 'polirritmia']].filter(([k]) => e.ritmo[k]).map(([, x]) => x);
    const comps = e.competencias.map(({ id, porque }) => {
      const x = PS.competencias.get(id);
      const lecc = [...PS.lecciones.values()].find((y) => y.comp.includes(id) && !PS.leccionResuelta(a, y));
      return `<li><span>${seguro(x.titulo)} <small class="tenue">por ${seguro(porque)}</small></span>${PS.chipEstado(a.ver(id))}${lecc && !a.listo(id) ? `<button type="button" data-leccion="${lecc.id}">Ver lección</button>` : ''}</li>`;
    }).join('');
    d.innerHTML = `<div class="fila"><h2 id="t-analisis">${seguro(c.titulo)}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
      <div class="dos"><div><h3>Leído en ${c.importado ? 'tu archivo' : 'la partitura'}</h3>
        <dl><dt>Notas</dt><dd>${l.notas}, de ${n(l.baja)} a ${n(l.alta)}</dd><dt>Compases</dt><dd>${l.compases} de ${l.compas.join('/')}${l.cambiosDeCompas.length ? `, con ${l.cambiosDeCompas.length} cambios de compás` : ''}</dd>
        <dt>Velocidad</dt><dd>${l.bpm} BPM${l.tempos.length > 1 ? `, con ${l.tempos.length - 1} cambios (de ${Math.min(...l.tempos.map((x) => x.bpm))} a ${Math.max(...l.tempos.map((x) => x.bpm))}). La app usa la inicial` : ''}</dd>
        <dt>Duración</dt><dd>${min ? `${min} min ` : ''}${Math.round(l.segundos % 60)} s</dd>
        <dt>Armadura</dt><dd>${l.armadura === null ? 'el archivo no la indica' : l.armadura === 0 ? 'sin alteraciones' : `${Math.abs(l.armadura)} ${l.armadura > 0 ? '♯' : '♭'}`}</dd>
        <dt>Manos</dt><dd>${['L', 'R'].filter((m) => l.manos[m]).map((m) => `${m === 'L' ? 'izquierda' : 'derecha'} ${l.manos[m].notas} notas (${n(l.manos[m].baja)}–${n(l.manos[m].alta)})`).join('; ')}</dd></dl>
        <h3>Estimado por la app</h3><p class="tenue">Son hipótesis hechas a partir de las notas. Compruébalas de oído.</p>
        <dl><dt>Tonalidad</dt><dd>${t.nombre ? `${{ alta: 'Muy probablemente', media: 'Probablemente', baja: 'Sin certeza; quizá' }[t.seguridad]} ${t.nombre}${t.otras.length ? `. También podría ser ${t.otras.join(' o ')}` : ''}` : 'no hay notas suficientes para decidir'}</dd>
        <dt>Dificultad</dt><dd>${e.dificultad} de 10, según densidad, saltos, acordes y coordinación. No es un grado oficial</dd>
        <dt>Melodía</dt><dd>${pct(e.intervalos.grados)} por pasos; salto mayor de ${e.intervalos.mayor} semitonos</dd><dt>Ritmo</dt><dd>${ritmo.join(', ') || 'figuras de un pulso o más'}</dd>
        <dt>Manos</dt><dd>${l.manos.L && l.manos.R ? `coinciden en ${pct(e.coinciden)} de los ataques` : 'una sola'}; hasta ${e.juntas} notas a la vez${e.voces > 0.15 ? ', con más de una voz en una mano' : ''}</dd>
        <dt>Alteradas</dt><dd>${e.alteradas} notas fuera de la armadura</dd>
        <dt>Se repite</dt><dd>${e.repite.iguales ? `${e.repite.iguales} compases repiten otro anterior` : 'ningún compás idéntico'}${e.repite.secciones[0] ? `. Los compases ${e.repite.secciones[0].a}–${e.repite.secciones[0].b} vuelven en ${e.repite.secciones[0].vuelve}–${e.repite.secciones[0].hasta}` : ''}</dd></dl></div>
      <div>${e.zonas.length ? `<h3>Empieza por lo difícil</h3><ul class="zonas">${e.zonas.map((z) => `<li><span>Compases ${z.a}–${z.b}: ${z.motivos.join(', ')}</span><button type="button" data-zona="${z.a}-${z.b}">Practicar</button></li>`).join('')}</ul>` : ''}
        <h3>Lo que pide de ti</h3><ul class="pide">${comps}</ul>
        <h3>Acordes por compás</h3><p class="tenue">Un signo «·» quiere decir que no hay un acorde claro.</p><ol class="acordes-c">${e.acordes.map((x, i) => `<li><small>${i + 1}</small>${x.map((y) => y?.nombre || '·').join(' ')}</li>`).join('')}</ol></div></div>`;
    $('.cerrar', d).onclick = () => d.close();
    $$('[data-zona]', d).forEach((b) => { b.onclick = () => { d.close(); practicarZona(...b.dataset.zona.split('-').map(Number)); }; });
    $$('[data-leccion]', d).forEach((b) => { b.onclick = () => { d.close(); abrirLeccion(PS.lecciones.get(b.dataset.leccion)); }; });
    d.showModal();
    d.scrollTop = 0;
  }

  // --- Progreso y ajustes ---
  function tablaPiezas() {
    motor._volcarPractica();
    const nombre = new Map([...PS.todos, ...importados].map((c) => [c.id, c.titulo]));
    const filas = Object.entries(progreso.datos.cartuchos).map(([id, c]) => {
      const [, base, v] = /^(.*?)(?:__v(\d))?$/.exec(id);
      const t = { gimnasio_lectura: 'Lectura a primera vista', gimnasio_audiacion: 'Audiación' }[base] || nombre.get(base);
      return t && !base.startsWith('dia_') ? `<tr><td>${seguro(t)}${v ? `, versión ${v}` : ''}</td><td>${c.veces ? `${Math.round(c.mejor * 100)} %` : '–'}</td><td>${seguro(c.auto || '–')}</td></tr>` : '';
    }).join('');
    return filas ? `<table><thead><tr><th>Pieza</th><th>Precisión medida</th><th>Tu valoración</th></tr></thead><tbody>${filas}</tbody></table>` : '<p class="tenue">Aparecerán aquí al terminar tu primera pieza o rutina.</p>';
  }

  function abrirAjustes(tituloD = 'Ajustes y copia') {
    motor.pausar();
    motor._volcarPractica();
    const d = $('#ajustes');
    d.innerHTML = `<div class="fila"><h2 id="t-ajustes">${tituloD}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
      <h3>Nombres en las teclas</h3><div class="segmentos nombres">${[['letra', 'C D E'], ['latino', 'Do Re Mi'], ['ninguno', 'Ocultos']].map(([v, t]) => `<button type="button" data-nombres="${v}" aria-pressed="${(progreso.datos.ajustes.nombres || 'letra') === v}">${t}</button>`).join('')}</div>
      <h3>Volumen de la app</h3><input type="range" class="volumen" min="0" max="1" step="0.01" value="${motor.audio.volumen}" aria-label="Volumen">
      <h3>Copia de seguridad</h3><p class="tenue">Todo se guarda solo en este navegador, y Safari puede borrarlo si pasas semanas sin abrir la app. La copia incluye progreso, habilidades, cuaderno y tus archivos .mid.</p>
      <div class="fila"><button type="button" class="exportar">Guardar copia</button><label class="boton">Restaurar copia<input type="file" accept=".json,application/json"></label></div><p class="estado" role="status"></p>`;
    $('.cerrar', d).onclick = () => d.close();
    $$('[data-nombres]', d).forEach((b) => {
      b.onclick = () => {
        progreso.ajustar('nombres', b.dataset.nombres);
        $$('[data-nombres]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
        if (!marcoTeclado.closest('.gimnasio, .entrenador')) teclado.rotular(b.dataset.nombres);
      };
    });
    $('.volumen', d).oninput = (e) => motor.audio.fijarVolumen(+e.target.value);
    $('.volumen', d).onchange = (e) => progreso.ajustar('volumen', +e.target.value);
    $('.exportar', d).onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([progreso.exportar(importados)], { type: 'application/json' }));
      a.download = 'progreso-piano.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    };
    $('input[type=file]', d).onchange = async (e) => {
      const [archivo] = e.target.files;
      if (!archivo) return;
      try {
        const obras = progreso.importar(await archivo.text());
        if (obras) {
          importados = obras.filter((c) => !PS.validarCartucho(c).length);
          if (!guardarImportados()) avisar('Tu progreso se restauró, pero los archivos .mid no caben en este navegador.');
          repertorio.refrescar();
        }
        aprenderLoAnterior();
        d.close();
        irA('inicio');
        abrirAjustes('Progreso restaurado');
      } catch (err) {
        $('.estado', d).textContent = err.message;
      }
    };
    if (!d.open) d.showModal();
  }
  $('#abrir-ajustes').onclick = () => abrirAjustes();

  // Las cápsulas de teoría hechas con la versión anterior quedan como introducidas: las viste, aún no las demostraste.
  function aprenderLoAnterior() {
    const { porMigrar } = progreso.datos;
    if (!porMigrar) return;
    for (const dia of porMigrar) {
      const l = PS.leccionDelDia(dia);
      if (!l) continue;
      motor.aprendizaje.introducir(l.comp);
      const f = motor.aprendizaje.leccion(l.id);
      if (!f.pasos.includes('comprender')) f.pasos.push('comprender');
    }
    delete progreso.datos.porMigrar;
    progreso.guardar();
  }
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => e.target === d && d.close()));

  // --- Modo Atril o USB-MIDI ---
  let entradas = [];
  motor.addEventListener('midi', ({ detail: { nombres } }) => {
    entradas = nombres;
    $('#modo').classList.toggle('usb', nombres.length > 0);
    $('#modo span').textContent = nombres.length ? 'USB-MIDI' : 'Modo Atril';
    if ($('#conexion').open) dialogoModo();
  });
  function dialogoModo(error = '') {
    const d = $('#conexion');
    const usb = entradas.length > 0;
    d.innerHTML = `<div class="fila"><h2 id="t-conexion">Cómo practicas</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
      <div class="modos"><div class="${usb ? '' : 'elegido'}"><h3>Modo Atril</h3><p>Sin cable. La app muestra y suena; tú tocas en tu Yamaha mirando la pantalla.</p></div>
      <div class="${usb ? 'elegido' : ''}"><h3>USB-MIDI</h3><p>${usb ? `Conectado: ${seguro(entradas[0])}. La app valida cada nota, su duración y su fuerza.`
    : motor.midi.disponible ? 'Conecta el puerto USB TO HOST de tu PSR-E383 y enciéndelo. La app validará cada nota.'
      : 'Este navegador no admite USB-MIDI. Safari en iPad no lo ofrece; en un computador funciona con Chrome o Edge.'}</p>
      ${!usb && motor.midi.disponible ? '<button type="button" class="principal conectar">Buscar mi teclado</button>' : ''}<p class="error" role="alert"></p></div></div>`;
    $('.error', d).textContent = error;
    $('.cerrar', d).onclick = () => d.close();
    if ($('.conectar', d)) $('.conectar', d).onclick = async () => {
      try {
        await motor.midi.conectar();
        if (!entradas.length) dialogoModo('No encuentro un teclado. Revisa el cable y que esté encendido; aparecerá solo.');
      } catch {
        dialogoModo('El navegador no dio permiso para usar USB-MIDI. Sigues en Modo Atril.');
      }
    };
    if (!d.open) d.showModal();
  }
  $('#modo').onclick = () => { motor.pausar(); dialogoModo(); };

  // --- Arranque ---
  let dias30 = [];
  (async () => {
    motor.audio.fijarVolumen(progreso.datos.ajustes.volumen ?? 0.8);
    const { cartuchos, fallos } = await PS.cargarCartuchos(PS.indice);
    PS.todos = cartuchos;
    const de = (tipo) => cartuchos.filter((c) => c.tipo === tipo);
    canciones = de('cancion');
    const lecciones = de('leccion');
    dias30 = lecciones.filter((l) => l.dia).sort((a, b) => a.dia - b.dia);
    montarDedos(de('ejercicio').filter((c) => !c.improvisa));
    PS.cartuchos = new Map(cartuchos.map((c) => [c.id, c]));
    PS.unirCurriculo(new Map(dias30.map((d) => [d.dia, d])));
    aprenderLoAnterior();
    montarGimnasio();
    montarRepertorio();
    ruta = new PS.Ruta({
      inicio: $('#inicio'), dia: $('#dia'), motor, marcoTeclado, aula, dias: dias30, tareas: tareasDeHoy,
      ejercicios: new Map(de('ejercicio').map((c) => [c.id, c])), obra, cargarMid: elegirArchivo, alCambiar: () => { if (lugar !== 'dia') { irA('dia'); volver = null; titulo = ''; } pintarBarra(); },
    });
    ruta.alSalir = () => irA('inicio');
    sesion = new PS.Sesion({ raiz: $('#sesion'), motor, entrenador, alCerrar: () => volver.ir() });
    tablero = new PS.Tablero({ motor, curriculo: $('#curriculo'), progreso: $('#panel'), acciones: { leccion: abrirLeccion, sesion: practicar, diagnostico: diagnosticar } });
    progreso.fijarNivel(ruta.plan(ruta.abierto).nivel);
    irA('inicio');
    motor.midi.reconectar();
    if (fallos.length) avisar('No se cargó: ' + fallos.map((f) => `${f.archivo} (${f.motivo})`).join(', '));
    else if (!progreso.persistente) avisar('Este navegador no permite guardar aquí: el progreso se perderá al cerrar la página.');
    document.body.dataset.listo = 'si';
  })();
})();
