// Director de la app: Mi Ruta (pantalla principal), Estudio Libre, repertorio, importador y progreso.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PS = PianoStudio;
  const NIVELES = PS.niveles;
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
  // Tres lugares: inicio (el mapa de la ruta), dia (sus cinco bloques) y libre (cinco secciones sueltas).
  const LIBRES = ['Panel', 'Dedos', 'Teoría y 3D', 'Gimnasio', 'Repertorio'];
  let lugar = '';
  let libre = 0;
  let ruta;
  const vistas = {};
  const escenario = new PS.Escenario(motor, avisar);

  function salir() {
    if (lugar === 'dia') ruta.salir();
    if (lugar === 'libre') vistas[libre]?.salir?.();
    motor.detener();
  }
  function irA(donde, n) {
    salir();
    lugar = donde;
    $('#inicio').hidden = donde !== 'inicio';
    $('#dia').hidden = donde !== 'dia';
    if (donde === 'libre') libre = n || libre || 5;
    $$('.fase').forEach((s, i) => { s.hidden = donde !== 'libre' || i + 1 !== libre; });
    if (donde === 'inicio') ruta.pintarInicio();
    if (donde === 'libre') vistas[libre].entrar?.();
    pintarBarra();
  }
  function pintarBarra() {
    const nav = $('.fases');
    $$('[data-modo-app]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.modoApp === 'libre') === (lugar === 'libre')));
    const d = ruta.plan(ruta.dia || ruta.abierto);
    $('#nivel').textContent = lugar === 'dia' ? `Día ${ruta.dia} · Nivel ${d.nivel}` : `Nivel ${progreso.datos.nivel} · Día ${ruta.abierto} de ${dias30.length}`;
    nav.hidden = lugar === 'inicio';
    nav.setAttribute('aria-label', lugar === 'dia' ? `Bloques del Día ${ruta.dia}` : 'Secciones del Estudio Libre');
    const hechos = lugar === 'dia' ? progreso.diaRuta(ruta.dia).hechos : [];
    const actual = lugar === 'dia' ? ruta.bloque : libre;
    nav.replaceChildren(...(lugar === 'dia' ? PS.bloques : LIBRES).map((t, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.fase = i + 1;
      b.innerHTML = `<b>${i + 1}. ${t}</b>${lugar === 'dia' ? `<small>${d.minutos[i]} min</small>` : ''}`;
      if (i + 1 === actual) b.setAttribute('aria-current', 'step');
      b.classList.toggle('hecha', hechos.includes(i + 1));
      b.disabled = lugar === 'dia' && !ruta.alcanza(i + 1);
      b.onclick = () => (lugar === 'dia' ? ruta.abrirBloque(i + 1) : irA('libre', i + 1));
      return b;
    }));
  }
  $$('[data-modo-app]').forEach((b) => { b.onclick = () => irA(b.dataset.modoApp === 'libre' ? 'libre' : 'inicio'); });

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
  PS.montarPanel($('#fase-1'), { pasos: ['piano', 'touch', ['tempo', 60], 'metronomo', 'transpose', 'dual'], rotulo: 'Ir a Mi Ruta', alTerminar: () => irA('inicio') });
  vistas[1] = {};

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
    vistas[2] = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
  }

  function montarTeoria(lecciones) {
    const caja = $('#fase-3 .leccion');
    caja.innerHTML = `<label class="elige-leccion"><span class="oculto">Tema</span><select>${[...new Set(lecciones.map((l) => l.nivel))].map((n) => `<optgroup label="Nivel ${n}: ${NIVELES[n]}">${lecciones.filter((x) => x.nivel === n).map((x) => `<option value="${x.id}">${x.dia ? `${x.dia}. ` : ''}${seguro(x.titulo)}</option>`).join('')}</optgroup>`).join('')}</select></label><div class="texto-leccion"></div>`;
    const sel = $('select', caja);
    const mostrar = () => PS.pintarLeccion($('.texto-leccion', caja), lecciones.find((l) => l.id === sel.value), { escenario });
    sel.onchange = mostrar;
    vistas[3] = {
      entrar: () => { escenario.mudar($('#fase-3'), true); mostrar(); escenario.activar(); },
      salir: () => escenario.pausar(),
    };
  }

  function montarGimnasio() {
    const gim = new PS.Gimnasio($('#fase-4'), motor, marcoTeclado);
    vistas[4] = { entrar: () => gim.activar(), salir: () => gim.desactivar() };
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
    $('.controles', p.raiz).append(quitar, sobre);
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
    function poner() {
      const c = actual();
      quitar.hidden = !c.importado;
      ver.hidden = sec.hidden = sobre.hidden = !!c.pendiente;
      vacia.hidden = !c.pendiente;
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
    vistas[5] = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
    repertorio = { mostrar: (id) => { listar(id); if (lugar === 'libre' && libre === 5) poner(); else puesta = false; } };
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

  // --- Progreso y niveles ---
  function abrirProgreso(titulo = 'Progreso y Niveles') {
    motor.pausar();
    motor._volcarPractica();
    const { dias, cartuchos: hechos, nivel } = progreso.datos;
    const seg = Object.values(dias).reduce((s, x) => s + x.segundos, 0);
    const racha = progreso.racha();
    const nombre = new Map([...PS.todos, ...importados].map((c) => [c.id, c.titulo]));
    const filas = Object.entries(hechos).map(([id, c]) => {
      const [, base, v] = /^(.*?)(?:__v(\d))?$/.exec(id);
      const t = { gimnasio_lectura: 'Lectura a primera vista', gimnasio_audiacion: 'Audiación' }[base] || nombre.get(base);
      return t && !base.startsWith('dia_') ? `<tr><td>${seguro(t)}${v ? `, versión ${v}` : ''}</td><td>${c.veces ? `${Math.round(c.mejor * 100)} %` : '–'}</td><td>${seguro(c.auto || '–')}</td></tr>` : '';
    }).join('');
    const completos = dias30.filter((x) => progreso.diaCompleto(x.dia)).length;
    const d = $('#progreso');
    d.innerHTML = `<div class="fila"><h2 id="t-progreso">${titulo}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
      <div class="cifras"><div><strong>${completos} de ${dias30.length}</strong><span>días de la ruta</span></div><div><strong>${Math.round(seg / 60)} min</strong><span>de práctica</span></div><div><strong>${racha}</strong><span>${racha === 1 ? 'día seguido' : 'días seguidos'}</span></div></div>
      <div class="dos"><div><h3>Niveles</h3><ol class="niveles">${NIVELES.map((n, i) => `<li class="${i < nivel ? 'pasado' : i === nivel ? 'actual' : ''}"><b>${i}</b> ${n}</li>`).join('')}</ol><p class="tenue">Subes de nivel al completar sus días en Mi Ruta. Los niveles 5 a 10 están preparados y llegarán como días nuevos.</p></div>
      <div><h3>Piezas y ejercicios</h3>${filas ? `<table><thead><tr><th>Pieza</th><th>Precisión medida</th><th>Tu valoración</th></tr></thead><tbody>${filas}</tbody></table>` : '<p class="tenue">Aparecerán aquí al terminar tu primera pieza o rutina.</p>'}
      <h3>Nombres en las teclas</h3><div class="segmentos nombres">${[['letra', 'C D E'], ['latino', 'Do Re Mi'], ['ninguno', 'Ocultos']].map(([v, t]) => `<button type="button" data-nombres="${v}" aria-pressed="${(progreso.datos.ajustes.nombres || 'letra') === v}">${t}</button>`).join('')}</div>
      <h3>Volumen de la app</h3><input type="range" class="volumen" min="0" max="1" step="0.01" value="${motor.audio.volumen}" aria-label="Volumen">
      <h3>Copia de seguridad</h3><p class="tenue">Todo se guarda solo en este navegador, y Safari puede borrarlo si pasas semanas sin abrir la app.</p>
      <div class="fila"><button type="button" class="exportar">Guardar copia</button><label class="boton">Restaurar copia<input type="file" accept=".json,application/json"></label></div><p class="estado" role="status"></p></div></div>`;
    $('.cerrar', d).onclick = () => d.close();
    $$('[data-nombres]', d).forEach((b) => {
      b.onclick = () => {
        progreso.ajustar('nombres', b.dataset.nombres);
        $$('[data-nombres]', d).forEach((x) => x.setAttribute('aria-pressed', x === b));
        if (!marcoTeclado.closest('.gimnasio')) teclado.rotular(b.dataset.nombres);
      };
    });
    $('.volumen', d).oninput = (e) => motor.audio.fijarVolumen(+e.target.value);
    $('.volumen', d).onchange = (e) => progreso.ajustar('volumen', +e.target.value);
    $('.exportar', d).onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([progreso.exportar()], { type: 'application/json' }));
      a.download = 'progreso-piano.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    };
    $('input[type=file]', d).onchange = async (e) => {
      const [archivo] = e.target.files;
      if (!archivo) return;
      try {
        progreso.importar(await archivo.text());
        irA('inicio');
        abrirProgreso('Progreso restaurado');
      } catch (err) {
        $('.estado', d).textContent = err.message;
      }
    };
    if (!d.open) d.showModal();
  }
  $('#abrir-progreso').onclick = () => abrirProgreso();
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
    montarTeoria(lecciones);
    montarGimnasio();
    montarRepertorio();
    ruta = new PS.Ruta({
      inicio: $('#inicio'), dia: $('#dia'), motor, marcoTeclado, escenario, dias: dias30,
      ejercicios: new Map(de('ejercicio').map((c) => [c.id, c])), obra, cargarMid: elegirArchivo, alCambiar: () => { lugar = 'dia'; $('#inicio').hidden = true; $('#dia').hidden = false; pintarBarra(); },
    });
    ruta.alSalir = () => irA('inicio');
    progreso.fijarNivel(ruta.plan(ruta.abierto).nivel);
    irA('inicio');
    motor.midi.reconectar();
    if (fallos.length) avisar('No se cargó: ' + fallos.map((f) => `${f.archivo} (${f.motivo})`).join(', '));
    else if (!progreso.persistente) avisar('Este navegador no permite guardar aquí: el progreso se perderá al cerrar la página.');
    document.body.dataset.listo = 'si';
  })();
})();
