// Panel frontal del Yamaha PSR-E383. Distribución tomada de la foto oficial y funciones del manual
// (ver docs/psr-e383.md). Solo aparecen controles que existen.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});

  // id: [x, y, ancho, alto, rótulo arriba, rótulo abajo, qué hace]. Unidades del dibujo: 1840 x 520.
  const BOTONES = {
    volumen: [96, 150, 0, 0, 'MASTER VOLUME', '', 'Rueda de volumen general. Empieza por la mitad.'],
    encendido: [96, 318, 0, 0, '', '⏻', 'Enciende y apaga el teclado.'],
    articulacion: [70, 400, 56, 48, '', 'ARTICULATION', 'Añade gestos propios del instrumento a algunas voces. Hoy no se usa.'],
    rec: [180, 118, 56, 22, 'REC', '', 'Graba lo que tocas.'],
    metronomo: [246, 118, 56, 22, 'METRONOME', '', 'Enciende y apaga el metrónomo. Manteniendo SHIFT abre el tipo de compás.'],
    tempo: [312, 118, 56, 22, 'TEMPO/|TAP', '', 'Muestra el tempo. Se cambia con +/YES y -/NO, entre 11 y 280.'],
    dsp: [388, 118, 56, 22, 'DSP', '', 'Efecto de sonido. Hoy, apagado.'],
    armonia: [456, 118, 56, 22, 'HARMONY/|ARPEGGIO', '', 'Añade armonía o arpegios automáticos. Hoy, apagado.'],
    dual: [524, 118, 56, 22, 'DUAL', '', 'Suena una segunda voz en todo el teclado. Púlsalo otra vez para quitarla.'],
    split: [592, 118, 56, 22, 'SPLIT', '', 'Divide el teclado en dos voces, izquierda y derecha. Púlsalo otra vez para quitarlo.'],
    duo: [660, 118, 56, 22, 'DUO', '', 'Reparte el teclado para dos personas con la misma octava.'],
    keys: [250, 252, 60, 24, '!KEYS TO|SUCCESS', '~ON/OFF', 'Lección por retos de las canciones internas (modo SONG). En modo STYLE enciende AUTO CHORD PLAY.'],
    paso3: [342, 252, 60, 24, '!3-STEP|LESSON', '~SELECT', 'Lección en tres pasos: escuchar, ritmo y espera (modo SONG). En modo STYLE elige la progresión.'],
    l2: [434, 252, 60, 24, '!PART|L/2', '~FINGERING|TYPE', 'Parte de mano izquierda en las lecciones. En modo STYLE, tipo de digitado.'],
    r1: [526, 252, 60, 24, '!PART|R/1', '~STYLE KEY', 'Parte de mano derecha en las lecciones. En modo STYLE, tonalidad.'],
    shift1: [626, 252, 56, 22, 'SHIFT', '', 'Mantenlo pulsado para usar las funciones secundarias. Solo, vuelve a la pantalla principal.', 'gris'],
    ab: [150, 392, 66, 54, '!A-B|REPEAT', '~ACMP|ON/OFF', 'Repite un tramo de la canción, o activa el acompañamiento en modo STYLE.'],
    rew: [242, 392, 66, 54, '!REW', '~INTRO/|ENDING/rit.', 'Retrocede en la canción, o introducción y final del estilo.'],
    ff: [334, 392, 66, 54, '!FF', '~MAIN/|AUTO FILL', 'Avanza en la canción, o cambia de sección del estilo.'],
    pausa: [426, 392, 66, 54, '!PAUSE', '~SYNC|START', 'Pausa la canción, o espera tu primera nota para arrancar el estilo.'],
    start: [518, 392, 74, 54, '!START/STOP', '~START/STOP', 'Inicia y detiene la canción o el estilo.'],
    modo: [630, 392, 54, 54, '!SONG', '~STYLE', 'Cambia entre canciones internas y estilos de acompañamiento.', 'blanco'],
    mas: [1652, 110, 58, 24, '+', '', 'Elige el siguiente elemento de la lista.'],
    menos: [1652, 184, 58, 24, '-', '', 'Elige el elemento anterior.'],
    masSi: [1652, 340, 58, 24, '+/YES', '', 'Sube el valor en pantalla. Pulsado junto con -/NO vuelve al valor inicial.'],
    menosNo: [1652, 432, 58, 24, '-/NO', '', 'Baja el valor en pantalla.'],
    piano: [1760, 110, 58, 24, 'PORTABLE|GRAND', '', 'Elige de una vez la voz 001, piano de cola.', 'blanco'],
    funcion: [1760, 184, 58, 24, 'FUNCTION', '', 'Abre los ajustes numerados. 001 es Transpose y 004 es Touch Response.'],
    registro: [1760, 340, 58, 24, 'REGIST|MEMORY', '', 'Guarda y recupera configuraciones del panel.'],
    shift2: [1760, 432, 58, 24, 'SHIFT', '', 'Igual que el otro SHIFT. También cierra los ajustes.', 'gris'],
  };
  const CX = [1108, 1212, 1316, 1420, 1524];
  const VOCES = ['PIANO', 'ORGAN', 'GUITAR & BASS', 'STRINGS', 'BRASS', 'WOODWIND', 'WORLD', 'SYNTH', 'PERC & DRUMS', 'ARP & XG'];
  const CANCION = ['FAVORITE', 'TRADITIONAL', 'INST. MASTER', 'PIANO ENS.', 'PIANO SOLO', 'LEARN TO PLAY', 'FAV. WITH STYLE', 'DUET', 'RHYTHM & TOUCH', 'USER & STORAGE'];
  const ESTILO = ['POP', 'JAZZ & R&B', 'ROCK', 'ENTERTAINMENT', 'LATIN', 'WORLD 1', 'WORLD 2', 'DANCE', 'PIANIST', 'STORAGE'];
  VOCES.forEach((v, i) => {
    BOTONES['voz' + i] = [CX[i % 5], i < 5 ? 110 : 184, 74, 24, v, '', `Voces de la categoría ${v}. Los botones VOICE también sirven como números: mantén SHIFT y pulsa FUNCTION.`];
  });
  CANCION.forEach((v, i) => {
    BOTONES['cat' + i] = [CX[i % 5], i < 5 ? 340 : 432, 74, 24, `!${v}`, `^${ESTILO[i]}`, `Canciones ${v} en modo SONG, estilos ${ESTILO[i]} en modo STYLE. Con el tempo en pantalla, estos botones escriben números.`];
  });

  const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function rotulo(texto, x, y, arriba, extra = '') {
    if (!texto) return '';
    const color = { '!': '#ff7b74', '~': '#8fd0ea', '^': '#8fd0ea' }[texto[0]];
    const partes = (color ? texto.slice(1) : texto).split('|');
    const y0 = arriba ? y - (partes.length - 1) * 13 : y;
    return partes.map((p, i) => `<text x="${x}" y="${y0 + i * 13}" fill="${color || '#e6e9ee'}" ${extra}>${escapar(p)}</text>`).join('');
  }

  function dibujo() {
    let s = `<rect x="4" y="4" width="1832" height="512" rx="16" fill="#0b0d11" stroke="#2d3545" stroke-width="3"/>
      <text x="950" y="96" font-size="34" font-weight="700" letter-spacing="2" fill="#e6e9ee">YAMAHA</text>
      <text x="1790" y="502" text-anchor="end" font-size="17" font-weight="700" fill="#e6e9ee">PSR-E383</text>
      <g fill="none" stroke="#5c677a" stroke-width="1.5"><path d="M388 74H716M1108 62H1600M1108 262H1600M1722 122h14v74h-14M1722 352h14v92h-14"/></g>
      <g font-size="13" fill="#e6e9ee" text-anchor="start"><text x="388" y="66">SOUND CONTROL</text><text x="1108" y="54">VOICE</text><text x="1108" y="254">SONG / STYLE</text></g>
      <g font-size="10" fill="#a3acba"><text x="1744" y="163" transform="rotate(90 1744 163)">RESET</text><text x="1744" y="402" transform="rotate(90 1744 402)">RESET</text></g>
      <rect x="722" y="130" width="348" height="200" rx="8" fill="#1d2b45"/><rect x="736" y="144" width="320" height="172" rx="4" fill="#a9dcec"/>
      <text class="lcd" x="752" y="196" text-anchor="start" font-family="ui-monospace, Menlo, monospace" font-size="30" fill="#10233a"></text>
      <text class="lcd2" x="752" y="236" text-anchor="start" font-family="ui-monospace, Menlo, monospace" font-size="24" fill="#10233a"></text>
      <g>${Array.from({ length: 36 }, (_, i) => `<rect x="${748 + i * 8.2}" y="270" width="7" height="32" fill="#eef8fb" stroke="#10233a" stroke-width=".7"/>`).join('')}
      ${Array.from({ length: 35 }, (_, i) => ([2, 6].includes(i % 7) ? '' : `<rect x="${753.4 + i * 8.2}" y="270" width="4.6" height="19" fill="#10233a"/>`)).join('')}</g>`;
    for (const [id, [x, y, w, h, arriba, abajo, , tono]] of Object.entries(BOTONES)) {
      const cat = id.startsWith('cat');
      const cx = x + w / 2;
      let cuerpo;
      if (id === 'volumen') cuerpo = `<circle cx="${x}" cy="${y}" r="52" class="tapa"/><circle cx="${x}" cy="${y}" r="40" fill="#4a4f58"/><path d="M${x} ${y - 38}v16" stroke="#0b0d11" stroke-width="5"/>`;
      else if (id === 'encendido') cuerpo = `<circle cx="${x}" cy="${y}" r="25" class="tapa"/>`;
      else cuerpo = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="tapa ${tono || ''}"/>`;
      const yArriba = id === 'volumen' ? y - 66 : y - (cat ? 23 : 7);
      const yAbajo = id === 'encendido' ? y + 7 : cat ? y - 8 : y + h + 15;
      s += `<g class="boton-panel" data-boton="${id}" tabindex="-1"><rect x="${(w ? x : x - 60) - 12}" y="${(w ? y : y - 60) - 34}" width="${(w || 120) + 24}" height="${(h || 120) + 58}" fill="transparent"/>${cuerpo}
        ${rotulo(arriba, cx, yArriba, true, cat ? 'font-size="10"' : '')}${rotulo(abajo, id === 'encendido' ? x : cx, yAbajo, false, cat ? 'font-size="10"' : '')}</g>`;
    }
    return s;
  }

  // Lo que el usuario puede buscar por nombre y dónde está de verdad.
  const BUSCAR = [
    ['VOICE', ['voz0', 'voz1', 'voz2', 'voz3', 'voz4', 'voz5', 'voz6', 'voz7', 'voz8', 'voz9'], 'No es un botón único: son diez botones, uno por familia de sonidos.'],
    ['STYLE', ['modo'], 'El botón blanco SONG/STYLE cambia de modo. En azul se lee lo que hace cada botón en modo STYLE.'],
    ['SONG', ['modo'], 'El mismo botón blanco SONG/STYLE. En rojo se lee lo que hace cada botón en modo SONG.'],
    ['LESSON', ['keys', 'paso3'], 'Tu teclado tiene dos: KEYS TO SUCCESS y 3-STEP LESSON. Funcionan en modo SONG.'],
    ['METRONOME', ['metronomo'], 'Enciende y apaga el metrónomo.'],
    ['TEMPO/TAP', ['tempo'], 'Muestra el tempo; cámbialo con +/YES y -/NO.'],
    ['TOUCH', ['funcion'], 'No hay botón TOUCH. Es la función 004, Touch Response, dentro de FUNCTION.'],
    ['SPLIT', ['split'], 'Divide el teclado en dos voces. Púlsalo otra vez para quitarlo.'],
    ['DUAL', ['dual'], 'Suma una segunda voz. Púlsalo otra vez para quitarla.'],
    ['TRANSPOSE', ['funcion'], 'No hay botón TRANSPOSE. Es la función 001, dentro de FUNCTION. Déjala en 0.'],
    ['FUNCTION', ['funcion'], 'Abre los ajustes numerados.'],
    ['0-9', ['voz0', 'voz1', 'voz2', 'voz3', 'voz4', 'voz5', 'voz6', 'voz7', 'voz8', 'voz9', 'cat0', 'cat1', 'cat2', 'cat3', 'cat4', 'cat5', 'cat6', 'cat7', 'cat8', 'cat9'], 'No hay teclado numérico aparte. Los botones de VOICE y de SONG/STYLE llevan los números impresos.'],
    ['+ y -', ['mas', 'menos', 'masSi', 'menosNo'], 'Hay dos pares: + y - eligen un elemento; +/YES y -/NO cambian su valor.'],
  ];

  const LISTO = ['001 Piano', 'MAIN VOICE'];
  // Preparaciones que un día de la ruta puede pedir. sub: [botón, instrucción, pantalla 1, pantalla 2].
  const PASOS = {
    volumen: () => ({
      titulo: 'Ajusta el volumen',
      sub: [['volumen', 'Gira **MASTER VOLUME** hasta la mitad.', ...LISTO]],
    }),
    piano: () => ({
      titulo: 'Elige la voz 001, piano de cola',
      sub: [['piano', 'Pulsa **PORTABLE GRAND**. Queda la voz 001, *Live! Concert Grand Piano*, sin buscar en VOICE.', ...LISTO]],
    }),
    limpio: () => ({
      titulo: 'Comprueba que suena un solo piano',
      nota: 'Si oyes dos instrumentos a la vez, DUAL o SPLIT están encendidos.',
      sub: [['dual', 'Toca una tecla grave y una aguda. Si suenan dos voces, pulsa **DUAL** o **SPLIT** otra vez para apagarlo.', ...LISTO]],
    }),
    touch: () => ({
      titulo: 'Comprueba la sensibilidad al tacto',
      nota: 'En tu teclado no hay botón TOUCH: es la función 004, [[touch_response]].',
      sub: [
        ['funcion', 'Pulsa **FUNCTION**.', 'FUNCTION', ''],
        ['mas', 'Pulsa **+** hasta llegar a la **004**, Touch Response.', '004', 'Touch Resp.'],
        ['masSi', 'Con **+/YES** o **-/NO** déjala en **Medium**. Si dice Off, todas las notas suenan igual.', '004', 'Medium'],
        ['funcion', 'Pulsa **FUNCTION** otra vez para salir.', ...LISTO],
      ],
    }),
    comparar_tacto: () => ({
      titulo: 'Oye qué hace Touch Response',
      nota: 'La función 004, [[touch_response]], decide si tocar más fuerte suena más fuerte.',
      sub: [
        ['funcion', 'Pulsa **FUNCTION** y con **+** llega a la **004**.', '004', 'Touch Resp.'],
        ['menosNo', 'Con **+/YES** o **-/NO** ponla en **Off**. Toca una tecla suave y luego fuerte: suena igual.', '004', 'Off'],
        ['masSi', 'Vuelve a **Medium** y repite: ahora tu dedo decide el volumen.', '004', 'Medium'],
        ['funcion', 'Pulsa **FUNCTION** otra vez para salir.', ...LISTO],
      ],
    }),
    tempo: (n) => ({
      titulo: `Pon el tempo en ${n} BPM`,
      nota: `${n} [[bpm]] son ${n} golpes de [[pulso]] por minuto. Deja apagado su metrónomo: ya suena el de la app.`,
      sub: [
        ['tempo', 'Pulsa **TEMPO/TAP**. La pantalla muestra el tempo.', 'TEMPO', ''],
        ['menosNo', `Baja con **-/NO** o sube con **+/YES** hasta **${String(n).padStart(3, '0')}**.`, 'TEMPO', String(n).padStart(3, '0')],
        ['shift2', 'Pulsa **SHIFT** para volver a la pantalla principal.', ...LISTO],
      ],
    }),
    metronomo: () => ({
      titulo: 'Oye el metrónomo de tu Yamaha',
      sub: [
        ['metronomo', 'Pulsa **METRONOME**. Camina o da golpes con el pie durante ocho pulsos.', ...LISTO],
        ['metronomo', 'Pulsa **METRONOME** otra vez para apagarlo. En la práctica suena el de la app.', ...LISTO],
      ],
    }),
    transpose: () => ({
      titulo: 'Comprueba que nada está transportado',
      nota: 'No hay botón TRANSPOSE: es la función 001. En otro valor, cada tecla sonaría como otra nota.',
      sub: [
        ['funcion', 'Pulsa **FUNCTION** y con **+** o **-** llega a la **001**, Transpose.', '001', 'Transpose'],
        ['masSi', 'Debe decir **0**. Si no, pulsa **+/YES** y **-/NO** a la vez para volver al valor inicial.', '001', '00'],
        ['funcion', 'Pulsa **FUNCTION** otra vez para salir.', ...LISTO],
      ],
    }),
    dual: () => ({
      titulo: 'Prueba una segunda voz',
      nota: 'Sirve para oír cómo se funden las notas de un acorde.',
      sub: [
        ['dual', 'Pulsa **DUAL** y toca Do, Mi y Sol juntos. Suenan dos instrumentos a la vez.', 'DUAL', ''],
        ['dual', 'Pulsa **DUAL** otra vez para volver al piano solo.', ...LISTO],
      ],
    }),
  };
  PS.pasosPanel = PASOS;
  // 'piano' o ['tempo', 60] -> paso completo.
  const armar = (lista) => lista.map((x) => (Array.isArray(x) ? PASOS[x[0]](x[1]) : PASOS[x]()));

  PS.montarPanel = (raiz, { alTerminar, pasos = ['piano', 'touch', ['tempo', 60]], rotulo = 'Mi Yamaha está listo →', obligatorio = false }) => {
    const lista = armar(pasos);
    raiz.innerHTML = `
      <section class="tarjeta panel-yamaha">
        <div class="cabeza"><h2>Panel de tu PSR-E383</h2><p class="tenue">Toca cualquier botón para saber qué hace.</p></div>
        <svg class="vista-general" viewBox="0 0 1840 520" text-anchor="middle" font-size="11.5" font-weight="600" role="group" aria-label="Panel completo del PSR-E383">${dibujo()}<rect class="lupa" rx="10"/></svg>
        <svg class="detalle" viewBox="1100 0 740 330" text-anchor="middle" font-size="11.5" font-weight="600" role="group" aria-label="Detalle ampliado del panel">${dibujo()}</svg>
        <p class="explica" role="status"></p>
        <div class="buscar"><span class="tenue">¿Dónde está?</span>${BUSCAR.map(([t], i) => `<button type="button" data-buscar="${i}">${t}</button>`).join('')}</div>
      </section>
      <section class="tarjeta lista-hoy">
        <h2>Prepara tu Yamaha</h2>
        <ol>${lista.map((p, i) => `<li data-paso="${i}"><h3>${p.titulo}</h3>${p.nota ? `<p class="tenue">${PS.conGlosario(p.nota)}</p>` : ''}
          ${p.sub.map(([, t], j) => `<label class="subpaso" data-sub="${j}"><input type="checkbox"><span>${t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>')}</span></label>`).join('')}</li>`).join('')}</ol>
        <button type="button" class="listo">${rotulo}</button>
      </section>`;
    const general = raiz.querySelector('.vista-general');
    const detalle = raiz.querySelector('.detalle');
    const explica = raiz.querySelector('.explica');
    let marco = [1100, 0, 740, 330];
    let animacion;

    function enfocar(ids) {
      const c = ids.map((id) => BOTONES[id]);
      const xs = c.flatMap(([x, , w]) => [x, x + w]);
      const ys = c.flatMap(([, y, , h]) => [y, y + h]);
      const w = Math.min(1840, Math.max(620, Math.max(...xs) - Math.min(...xs) + 140));
      const h = (w * 330) / 740;
      const meta = [
        Math.max(0, Math.min(1840 - w, (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2)),
        Math.max(0, Math.min(Math.max(0, 520 - h), (Math.min(...ys) + Math.max(...ys)) / 2 - h / 2)), w, h,
      ];
      cancelAnimationFrame(animacion);
      const desde = marco;
      const t0 = performance.now();
      const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cuadro = (t) => {
        const k = quieto ? 1 : Math.min(1, Math.max(0, t - t0) / 350);
        const s = 1 - (1 - k) ** 3;
        marco = desde.map((v, i) => v + (meta[i] - v) * s);
        detalle.setAttribute('viewBox', marco.map((v) => v.toFixed(1)).join(' '));
        ['x', 'y', 'width', 'height'].forEach((a, i) => raiz.querySelector('.lupa').setAttribute(a, marco[i]));
        if (k < 1) animacion = requestAnimationFrame(cuadro);
      };
      cuadro(t0);
      raiz.querySelectorAll('.boton-panel').forEach((b) => b.classList.toggle('activo', ids.includes(b.dataset.boton)));
    }
    const lcd = (a, b) => raiz.querySelectorAll('svg').forEach((s) => {
      if (!s.querySelector('.lcd')) return;
      s.querySelector('.lcd').textContent = a;
      s.querySelector('.lcd2').textContent = b;
    });

    const subs = lista.flatMap((p, i) => p.sub.map((s, j) => ({ s, el: raiz.querySelector(`[data-paso="${i}"] [data-sub="${j}"]`) })));
    function seguir() {
      const k = subs.findIndex(({ el }) => !el.firstElementChild.checked);
      subs.forEach(({ el }, i) => el.classList.toggle('ahora', i === k));
      raiz.querySelectorAll('[data-paso]').forEach((li) => li.classList.toggle('hecho', [...li.querySelectorAll('input')].every((x) => x.checked)));
      raiz.querySelector('.listo').classList.toggle('pulsa', k < 0);
      raiz.querySelector('.listo').disabled = obligatorio && k >= 0;
      if (k < 0) {
        explica.textContent = 'Todo listo. Toca una tecla en tu Yamaha: debe sonar un piano que responde a tu fuerza.';
        return;
      }
      const [id, texto, a, b] = subs[k].s;
      enfocar([id]);
      lcd(a, b);
      explica.textContent = texto.replace(/\*/g, '');
    }
    subs.forEach(({ el }) => { el.firstElementChild.onchange = seguir; });
    raiz.querySelectorAll('.boton-panel').forEach((b) => {
      b.addEventListener('click', () => {
        const [, , , , arriba, abajo, hace] = BOTONES[b.dataset.boton];
        enfocar([b.dataset.boton]);
        const n = (arriba.length > 1 || !abajo ? arriba : abajo).replace(/[!~^]/g, '').replace(/\|/g, ' ');
        explica.textContent = `${n}: ${hace}`;
      });
    });
    raiz.querySelectorAll('[data-buscar]').forEach((b) => {
      b.onclick = () => {
        const [t, ids, donde] = BUSCAR[b.dataset.buscar];
        enfocar(ids);
        explica.textContent = `${t}: ${donde}`;
      };
    });
    raiz.querySelector('.listo').onclick = alTerminar;
    seguir();
  };
  PS.botonesPanel = BOTONES;
})(globalThis);
