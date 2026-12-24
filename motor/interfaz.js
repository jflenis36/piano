// Conecta los controles de index.html con el motor.
(function () {
  const $ = (id) => document.getElementById(id);
  const PS = PianoStudio;

  // Leer localStorage puede fallar si el navegador lo bloquea.
  let almacen = null;
  try { almacen = window.localStorage; } catch { /* Progreso avisa que no puede guardar */ }

  const motor = new PianoStudioEngine({ marcoTeclado: $('teclado'), almacen });
  const { progreso, teclado, transporte, audio } = motor;
  window.motor = motor;
  const ajustes = () => progreso.datos.ajustes;

  const avisar = (texto) => {
    $('aviso').textContent = texto;
    $('aviso').hidden = !texto;
  };

  // --- Progreso ---
  function resumir() {
    const seg = Object.values(progreso.datos.dias).reduce((s, d) => s + d.segundos, 0);
    const racha = progreso.racha();
    $('resumen').textContent =
      `Nivel ${progreso.datos.nivel} · ${Math.round(seg / 60)} min de práctica · ` +
      (racha === 1 ? '1 día seguido' : `${racha} días seguidos`);
  }
  motor.addEventListener('progreso', resumir);
  $('exportar').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([progreso.exportar()], { type: 'application/json' }));
    a.download = 'progreso-piano.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  $('importar').onchange = async (e) => {
    const [archivo] = e.target.files;
    e.target.value = '';
    if (!archivo) return;
    try {
      progreso.importar(await archivo.text());
      aplicarAjustes();
      resumir();
      listar();
      avisar('Progreso restaurado.');
    } catch (err) {
      avisar(err.message);
    }
  };

  // --- Notas ---
  motor.addEventListener('nota', ({ detail: { midi, correcta } }) => {
    const n = PS.notas;
    $('nota-nombre').textContent = n.nombre(midi, 'latino');
    $('nota-nombre').classList.toggle('correcta', correcta);
    const hz = n.frecuencia(midi).toLocaleString('es', { maximumFractionDigits: 2 });
    $('nota-detalle').textContent = `${n.nombre(midi)} · ${hz} Hz${midi === 60 ? ' · Do central' : ''}`;
  });

  // --- Velocidad y compás ---
  function fijarBpm(v) {
    const bpm = Math.max(20, Math.min(240, Math.round(v)));
    transporte.cambiarBpm(bpm);
    mostrarBpm();
  }
  function mostrarBpm() {
    $('bpm').value = $('bpm-barra').value = transporte.bpm;
  }
  $('menos').onclick = () => fijarBpm(transporte.bpm - 1);
  $('mas').onclick = () => fijarBpm(transporte.bpm + 1);
  $('bpm-barra').oninput = (e) => fijarBpm(+e.target.value);
  $('compas').onchange = (e) => {
    motor.compas = e.target.value.split('/').map(Number);
    if (motor.modo === 'metronomo') motor.iniciar('metronomo');
    else dibujarPulsos(motor.compas[0]);
  };

  function dibujarPulsos(n) {
    if ($('pulsos').children.length !== n) $('pulsos').replaceChildren(...Array.from({ length: n }, () => document.createElement('i')));
  }
  motor.addEventListener('pulso', ({ detail: p }) => {
    const tipo = motor.modo === 'metronomo' ? motor.compas : p.previa ? motor.tramo.tipo : motor.mapa[p.compas - 1].tipo;
    dibujarPulsos(tipo[0]);
    [...$('pulsos').children].forEach((el, i) => el.classList.toggle('on', i === p.pulso - 1));
    if (motor.modo === 'guia') {
      $('nota-nombre').classList.remove('correcta');
      $('nota-nombre').textContent = p.previa ? `Prepárate… ${p.pulso}` : `Compás ${p.compas}`;
      $('nota-detalle').textContent = motor.cartucho.titulo;
    }
  });

  // --- Iniciar y detener ---
  const alternar = (modo) => () => (motor.modo === modo ? motor.detener() : motor.iniciar(modo));
  $('metronomo').onclick = alternar('metronomo');
  $('guia').onclick = alternar('guia');
  motor.addEventListener('estado', ({ detail: { modo } }) => {
    $('metronomo').textContent = modo === 'metronomo' ? 'Detener metrónomo' : 'Iniciar metrónomo';
    $('guia').textContent = modo === 'guia' ? 'Detener guía' : 'Escuchar guía';
    if (!modo) [...$('pulsos').children].forEach((el) => el.classList.remove('on'));
  });
  // En segundo plano el navegador frena los relojes: mejor parar que sonar a destiempo.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    motor.detener();
    motor._volcarPractica();
  });

  // --- Cartuchos ---
  let cartuchos = [];
  function listar() {
    const elegido = motor.cartucho?.id;
    $('cartucho').replaceChildren(...cartuchos.map((c) => {
      const cerrado = c.nivel > progreso.datos.nivel;
      const o = new Option(cerrado ? `${c.titulo} (nivel ${c.nivel})` : c.titulo, c.id);
      o.disabled = cerrado;
      return o;
    }));
    if (elegido) $('cartucho').value = elegido;
  }
  motor.addEventListener('cartucho', ({ detail: { cartucho } }) => {
    $('descripcion').textContent = cartucho.descripcion || '';
    const opciones = () => motor.mapa.map((c) => new Option(c.numero));
    $('desde').replaceChildren(...opciones());
    $('hasta').replaceChildren(...opciones());
    $('hasta').value = cartucho.compases;
    $('repetir').checked = false;
    $('desde').disabled = $('hasta').disabled = true;
    mostrarBpm();
  });
  $('cartucho').onchange = (e) => motor.insertar(cartuchos.find((c) => c.id === e.target.value));

  function bucle(e) {
    const si = $('repetir').checked;
    $('desde').disabled = $('hasta').disabled = !si;
    if (+$('desde').value > +$('hasta').value) {
      if (e.target === $('desde')) $('hasta').value = $('desde').value;
      else $('desde').value = $('hasta').value;
    }
    if (si) motor.fijarBucle(+$('desde').value, +$('hasta').value);
    else motor.fijarBucle();
  }
  $('repetir').onchange = $('desde').onchange = $('hasta').onchange = bucle;
  $('con-clic').onchange = (e) => { motor.metronomo = e.target.checked; };
  document.querySelectorAll('[data-manos]').forEach((b) => {
    b.onclick = () => {
      motor.manos = { L: b.dataset.manos.includes('L'), R: b.dataset.manos.includes('R') };
      document.querySelectorAll('[data-manos]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    };
  });

  // --- Vista y sonido ---
  function aplicarAjustes() {
    const { nombres = 'latino', volumen = 0.8, ampliado = false } = ajustes();
    $('nombres').value = nombres;
    teclado.rotular(nombres);
    $('volumen').value = volumen;
    audio.fijarVolumen(+volumen);
    ampliar(ampliado);
  }
  function ampliar(si) {
    teclado.ampliar(si);
    $('ampliar').textContent = si ? 'Ver las 61' : 'Ampliar teclas';
    $('izq').hidden = $('der').hidden = !si;
  }
  $('nombres').onchange = (e) => { teclado.rotular(e.target.value); progreso.ajustar('nombres', e.target.value); };
  $('volumen').oninput = (e) => audio.fijarVolumen(+e.target.value);
  $('volumen').onchange = (e) => progreso.ajustar('volumen', +e.target.value);
  $('ampliar').onclick = () => { ampliar(!teclado.ampliado); progreso.ajustar('ampliado', teclado.ampliado); };
  $('izq').onclick = () => teclado.desplazar(-1);
  $('der').onclick = () => teclado.desplazar(1);

  // --- USB-MIDI ---
  motor.addEventListener('midi', ({ detail: { nombres } }) => {
    const si = nombres.length > 0;
    $('conexion').classList.toggle('usb', si);
    $('conexion').querySelector('span').textContent = si ? `USB: ${nombres[0]}` : 'Modo Atril';
    if (si) avisar('');
  });
  $('conexion').onclick = async () => {
    if (!motor.midi.disponible) {
      avisar('Este navegador no admite USB-MIDI. Sigue en Modo Atril, o usa Chrome o Edge en una computadora, o Chrome en Android.');
      return;
    }
    try {
      await motor.midi.conectar();
      if (!motor.midi.acceso.inputs.size) avisar('No encuentro un teclado. Enciéndelo y conecta su puerto USB TO HOST; aparecerá solo.');
    } catch {
      avisar('El navegador no dio permiso para usar USB-MIDI. Sigues en Modo Atril.');
    }
  };

  // --- Arranque ---
  (async () => {
    aplicarAjustes();
    dibujarPulsos(4);
    resumir();
    if (!progreso.persistente) avisar('Este navegador no permite guardar aquí: el progreso se perderá al cerrar la página.');
    motor.midi.reconectar();
    const r = await PS.cargarCartuchos(PS.indice);
    cartuchos = r.cartuchos;
    listar();
    const primero = cartuchos.find((c) => c.nivel <= progreso.datos.nivel);
    if (primero) motor.insertar(primero);
    else $('guia').disabled = true;
    if (r.fallos.length) avisar('No se cargó: ' + r.fallos.map((f) => `${f.archivo} (${f.motivo})`).join(', '));
    document.body.dataset.listo = 'si';
  })();
})();
