// Director de la sesión: barra superior, cambio de fase, teoría, repertorio, importador y progreso.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PS = PianoStudio;
  const NIVELES = ['Fundamentos', 'Escalas y acordes', 'Lectura en dos claves', 'Independencia de manos', 'Tonalidades', 'Arreglos completos',
    'Armonía', 'Expresión y pedal', 'Audiación avanzada', 'Improvisación', 'Dominio profesional'];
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

  // --- Fases ---
  let fase = 0;
  const vistas = {};
  function irA(n) {
    if (n === fase) return;
    vistas[fase]?.salir?.();
    motor.detener();
    fase = n;
    $$('.fase').forEach((s, i) => { s.hidden = i + 1 !== n; });
    vistas[n].entrar?.();
    pintarBarra();
  }
  function terminar(n) {
    progreso.terminarFase(n);
    if (n < 5) irA(n + 1);
    else {
      pintarBarra();
      abrirProgreso('Sesión de hoy completa');
    }
  }
  function pintarBarra() {
    const hechas = progreso.fasesHoy();
    $$('[data-fase]').forEach((b) => {
      const n = +b.dataset.fase;
      if (n === fase) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
      b.classList.toggle('hecha', hechas.includes(n));
    });
    $('#nivel').textContent = `Nivel ${progreso.datos.nivel}: ${NIVELES[progreso.datos.nivel]}`;
  }
  $$('[data-fase]').forEach((b) => { b.onclick = () => irA(+b.dataset.fase); });
  motor.addEventListener('progreso', pintarBarra);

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

  const botonSiguiente = (texto, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'siguiente';
    b.textContent = texto;
    b.onclick = () => terminar(n);
    return b;
  };

  // --- Fase 1 ---
  PS.montarPanel($('#fase-1'), { alTerminar: () => terminar(1) });
  vistas[1] = {};

  // --- Fase 2 ---
  function montarCalentamiento(rutinas) {
    const extremo = document.createElement('label');
    extremo.innerHTML = '<span class="oculto">Rutina</span><select class="rutina"></select>';
    const sel = $('select', extremo);
    sel.replaceChildren(...rutinas.map((r) => new Option(r.titulo, r.id)));
    const p = new PS.Practica(motor, { marcoTeclado, conVistas: false, extremo, bpm: [40, 120] });
    const nota = document.createElement('p');
    nota.className = 'tenue consejo';
    const poner = () => {
      const r = rutinas.find((x) => x.id === sel.value);
      nota.textContent = r.descripcion;
      p.cargar(r);
    };
    sel.onchange = poner;
    $('.controles', p.raiz).append(nota, botonSiguiente('Ir a Teoría →', 2));
    $('#fase-2').append(p.raiz);
    // Cada día empieza por una rutina distinta.
    const dias = Object.values(progreso.datos.dias).filter((d) => d.fases?.includes(2)).length;
    sel.value = rutinas[dias % Math.min(3, rutinas.length)].id;
    let puesta = false;
    vistas[2] = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
  }

  // --- Fase 3 ---
  function montarTeoria(lecciones) {
    const caja = $('.leccion');
    const lab = new PS.Laboratorio($('[data-panel-lab=ondas]'), motor);
    const postura = new PS.Postura($('[data-panel-lab=postura]'));
    let pestana = 'ondas';
    const activar = () => {
      const [ve, no] = pestana === 'ondas' ? [lab, postura] : [postura, lab];
      no.pausar();
      ve.activar().catch((e) => avisar(e.message));
    };
    const abrirLab = (cual) => {
      pestana = cual;
      $$('[data-lab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.lab === cual));
      $$('[data-panel-lab]').forEach((s) => { s.hidden = s.dataset.panelLab !== cual; });
      activar();
    };
    $$('[data-lab]').forEach((b) => { b.onclick = () => abrirLab(b.dataset.lab); });

    const hecha = (l) => !!progreso.datos.cartuchos[l.id]?.veces;
    let actual = lecciones.find((l) => !hecha(l)) || lecciones[0];
    function mostrar(l) {
      actual = l;
      const i = lecciones.indexOf(l);
      caja.innerHTML = `
        <div class="fila"><label class="elige-leccion"><span class="oculto">Lección</span><select>${[0, 1].map((n) => `<optgroup label="Nivel ${n}: ${NIVELES[n]}">${lecciones.filter((x) => x.nivel === n).map((x) => `<option value="${x.id}">${hecha(x) ? '✓ ' : ''}${seguro(x.titulo)}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
        <div class="texto-leccion">
          <h2>${seguro(l.titulo)}</h2>
          ${l.secciones.map((s) => `<h3>${seguro(s.titulo)}</h3><p>${PS.conGlosario(s.texto)}</p>`).join('')}
          <div class="pruebas"><h3>Compruébalo en 3D</h3>${(l.pruebas || []).map((p, k) => `<button type="button" data-prueba="${k}">${seguro(p.rotulo)}</button>`).join('')}</div>
          ${l.pregunta ? `<div class="pregunta"><h3>${seguro(l.pregunta.texto)}</h3>${l.pregunta.opciones.map((o, k) => `<button type="button" data-op="${k}">${seguro(o)}</button>`).join('')}<p role="status"></p></div>` : ''}
        </div>
        <div class="fila pie-leccion"><button type="button" class="otra-leccion">${i < lecciones.length - 1 ? 'Siguiente lección' : 'Volver a la primera'}</button></div>`;
      $('.pie-leccion', caja).append(botonSiguiente('Ir al Gimnasio →', 3));
      const sel = $('select', caja);
      sel.value = l.id;
      sel.onchange = () => mostrar(lecciones.find((x) => x.id === sel.value));
      $('.otra-leccion', caja).onclick = () => mostrar(lecciones[(i + 1) % lecciones.length]);
      $$('[data-prueba]', caja).forEach((b) => {
        b.onclick = () => {
          abrirLab('ondas');
          lab.comparar(...l.pruebas[b.dataset.prueba].notas);
          lab.oir('ab');
        };
      });
      $$('[data-op]', caja).forEach((b) => {
        b.onclick = () => {
          const ok = +b.dataset.op === l.pregunta.correcta;
          $$('[data-op]', caja).forEach((x) => { x.className = ''; });
          b.className = ok ? 'bien' : 'mal';
          $('.pregunta p', caja).textContent = ok ? `Correcto. ${l.pregunta.porque}` : 'Todavía no. Vuelve a leer el patrón y prueba otra vez.';
          if (!ok) return;
          progreso.registrarResultado(l.id, 1);
          // Un nivel se supera al completar todas sus lecciones.
          for (const n of [0, 1]) if (progreso.datos.nivel === n && lecciones.filter((x) => x.nivel === n).every(hecha)) progreso.desbloquear(n + 1);
          const op = [...sel.options].find((x) => x.value === l.id);
          if (!op.textContent.startsWith('✓')) op.textContent = `✓ ${op.textContent}`;
          pintarBarra();
        };
      });
      lab.comparar(...l.laboratorio);
    }
    mostrar(actual);
    vistas[3] = { entrar: activar, salir: () => { lab.pausar(); postura.pausar(); } };
  }

  // --- Fase 4 ---
  function montarGimnasio() {
    const gim = new PS.Gimnasio($('#fase-4'), motor, marcoTeclado);
    $('.cabeza-gim').append(botonSiguiente('Ir a Repertorio →', 4));
    vistas[4] = { entrar: () => gim.activar(), salir: () => gim.desactivar() };
  }

  // --- Fase 5 ---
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

  let repertorio;
  function montarRepertorio(canciones) {
    const extremo = document.createElement('div');
    extremo.className = 'grupo';
    extremo.innerHTML = `<label><span class="oculto">Pieza</span><select class="pieza"></select></label>
      <label><span class="oculto">Nivel del arreglo</span><select class="nivel-pieza"></select></label>
      <button type="button" class="cargar-mid">Cargar .mid</button>`;
    const p = new PS.Practica(motor, { marcoTeclado, conVistas: true, extremo, bpm: [20, 160] });
    const vacia = document.createElement('div');
    vacia.className = 'pieza-vacia tarjeta';
    p.raiz.append(vacia);
    const sobre = document.createElement('button');
    sobre.type = 'button';
    sobre.className = 'sobre';
    sobre.textContent = 'Acerca de';
    const quitar = document.createElement('button');
    quitar.type = 'button';
    quitar.className = 'quitar';
    quitar.textContent = 'Quitar';
    $('.controles', p.raiz).append(quitar, sobre, botonSiguiente('Terminar ✓', 5));
    $('#fase-5').append(p.raiz);
    const sel = $('.pieza', extremo);
    const niv = $('.nivel-pieza', extremo);

    // Una obra pendiente se completa con el archivo que cargaste para ella.
    const lista = () => [
      ...canciones.map((c) => importados.find((x) => x.obra === c.id) || c),
      ...importados.filter((x) => !x.obra),
    ];
    const actual = () => lista().find((c) => c.id === sel.value);
    function listar(elegida) {
      sel.replaceChildren(...lista().map((c) => new Option(`${c.titulo}${c.autor ? ` · ${c.autor}` : ''}${c.pendiente ? ' (falta .mid)' : ''}`, c.id)));
      if (elegida) sel.value = elegida;
    }
    function poner() {
      const c = actual();
      quitar.hidden = !c.importado;
      niv.hidden = !!c.pendiente;
      vacia.hidden = !c.pendiente;
      sobre.hidden = !!c.pendiente;
      sobre.onclick = () => {
        motor.pausar();
        p.informar(c.titulo, `${c.descripcion ? c.descripcion + ' ' : ''}Fuente: ${c.fuente}. Los dedos son una sugerencia automática, y los arreglos fáciles usan solo notas del original.`);
      };
      if (c.pendiente) {
        vacia.innerHTML = `<h2>${seguro(c.titulo)}</h2><p>${seguro(c.autor)}</p>
          <p>Esta pieza tiene derechos de autor y no tengo una partitura verificada, así que no escribí sus notas de memoria. ${seguro(c.descripcion)}</p>
          <ol><li><strong>Nivel 1</strong> Melodía y bajo simple</li><li><strong>Nivel 3</strong> Melodía y acompañamiento ligero</li><li><strong>Nivel 5</strong> Versión completa</li></ol>
          <button type="button" class="principal">Cargar archivo .mid de ${seguro(c.titulo)}</button>`;
        $('button', vacia).onclick = () => elegirArchivo(c);
        p.cargar(null);
        return;
      }
      const v = PS.versiones(c);
      const antes = niv.value;
      niv.replaceChildren(...v.map((x) => new Option(`Nivel ${x.nivel}: ${x.nombre}`, x.nivel)));
      if (niv.dataset.de === c.id && v.some((x) => String(x.nivel) === antes)) niv.value = antes;
      niv.dataset.de = c.id;
      p.cargar(PS.conVersion(c, +niv.value));
    }
    sel.onchange = poner;
    niv.onchange = poner;
    $('.cargar-mid', extremo).onclick = () => elegirArchivo(actual().pendiente ? actual() : null);
    quitar.onclick = () => {
      const b = quitar;
      if (b.dataset.seguro !== 'si') {
        b.dataset.seguro = 'si';
        b.textContent = '¿Seguro?';
        setTimeout(() => { b.dataset.seguro = ''; b.textContent = 'Quitar'; }, 3000);
        return;
      }
      importados = importados.filter((x) => x !== actual());
      guardarImportados();
      b.dataset.seguro = '';
      b.textContent = 'Quitar';
      listar();
      poner();
    };
    listar(canciones.find((c) => !c.pendiente)?.id);
    let puesta = false;
    vistas[5] = { entrar: () => { p.activar(); if (!puesta) { puesta = true; poner(); } }, salir: () => p.desactivar() };
    repertorio = { mostrar: (id) => { listar(id); poner(); } };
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
    const filas = Object.entries(hechos).filter(([id]) => !id.startsWith('leccion')).map(([id, c]) => {
      const [base, n] = id.split('__n');
      const t = { gimnasio_lectura: 'Lectura a primera vista', gimnasio_audiacion: 'Audiación' }[base] || nombre.get(base);
      return t ? `<tr><td>${seguro(t)}${n ? `, nivel ${n}` : ''}</td><td>${c.veces ? `${Math.round(c.mejor * 100)} %` : '–'}</td><td>${seguro(c.auto || '–')}</td></tr>` : '';
    }).join('');
    const d = $('#progreso');
    d.innerHTML = `<div class="fila"><h2 id="t-progreso">${titulo}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
      <div class="cifras"><div><strong>${progreso.fasesHoy().length} de 5</strong><span>fases hoy</span></div><div><strong>${Math.round(seg / 60)} min</strong><span>de práctica</span></div><div><strong>${racha}</strong><span>${racha === 1 ? 'día seguido' : 'días seguidos'}</span></div></div>
      <div class="dos"><div><h3>Niveles</h3><ol class="niveles">${NIVELES.map((n, i) => `<li class="${i < nivel ? 'pasado' : i === nivel ? 'actual' : ''}"><b>${i}</b> ${n}</li>`).join('')}</ol><p class="tenue">Un nivel se abre al responder todas las lecciones del anterior. Hoy hay lecciones para los niveles 0 y 1; los demás llegarán como cartuchos.</p></div>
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
        if (fase !== 4) teclado.rotular(b.dataset.nombres);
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
        pintarBarra();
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
  (async () => {
    motor.audio.fijarVolumen(progreso.datos.ajustes.volumen ?? 0.8);
    const { cartuchos, fallos } = await PS.cargarCartuchos(PS.indice);
    PS.todos = cartuchos;
    const de = (tipo) => cartuchos.filter((c) => c.tipo === tipo);
    montarCalentamiento(de('ejercicio'));
    montarTeoria(de('leccion'));
    montarGimnasio();
    montarRepertorio(de('cancion'));
    // Retoma en la primera fase que falta hoy.
    const hechas = progreso.fasesHoy();
    irA([1, 2, 3, 4, 5].find((n) => !hechas.includes(n)) || 1);
    motor.midi.reconectar();
    if (fallos.length) avisar('No se cargó: ' + fallos.map((f) => `${f.archivo} (${f.motivo})`).join(', '));
    else if (!progreso.persistente) avisar('Este navegador no permite guardar aquí: el progreso se perderá al cerrar la página.');
    document.body.dataset.listo = 'si';
  })();
})();
