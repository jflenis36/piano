// Escena de ondas: dos notas vibrando en 3D, con su relación y por qué encajan o chocan.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const COLOR = { A: 0xf1f3f5, B: 0xb8a1ff, S: 0xff8fb3 };
  // Por semitonos dentro de la octava: nombre, proporción justa y carácter.
  const INTERVALOS = [
    ['unísono', [1, 1], 'perfecta'], ['segunda menor', [16, 15], 'disonancia'], ['segunda mayor', [9, 8], 'disonancia'],
    ['tercera menor', [6, 5], 'imperfecta'], ['tercera mayor', [5, 4], 'imperfecta'], ['cuarta justa', [4, 3], 'perfecta'],
    ['tritono', [45, 32], 'disonancia'], ['quinta justa', [3, 2], 'perfecta'], ['sexta menor', [8, 5], 'imperfecta'],
    ['sexta mayor', [5, 3], 'imperfecta'], ['séptima menor', [16, 9], 'disonancia'], ['séptima mayor', [15, 8], 'disonancia'],
  ];

  // Describe el intervalo entre dos notas MIDI.
  function comparar(a, b) {
    const [baja, alta] = a <= b ? [a, b] : [b, a];
    const semis = alta - baja;
    const octavas = Math.floor(semis / 12);
    let [nombre, [p, q], tipo] = INTERVALOS[semis % 12];
    if (semis && semis % 12 === 0) nombre = octavas === 1 ? 'octava' : `${octavas} octavas`;
    else if (octavas) nombre += octavas === 1 ? ' más una octava' : ` más ${octavas} octavas`;
    p *= 2 ** octavas;
    while (p % 2 === 0 && q % 2 === 0) [p, q] = [p / 2, q / 2];
    const f = PS.notas.frecuencia;
    return { semis, nombre, p, q, tipo, batidos: f(alta) - f(baja), real: f(alta) / f(baja) };
  }

  function explicar(a, b) {
    const c = comparar(a, b);
    if (!c.semis) return { titulo: 'Es la misma nota', texto: 'Las dos ondas son idénticas y se suman. Elige otra Nota B para comparar.' };
    const hz = (m) => PS.notas.frecuencia(m).toLocaleString('es', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
    const [baja, alta] = a < b ? [a, b] : [b, a];
    const N = (m) => PS.notas.nombre(m);
    let t = `${N(alta)} vibra a ${hz(alta)} Hz y ${N(baja)} a ${hz(baja)} Hz. `;
    if (c.tipo === 'disonancia') {
      t += `Su proporción, cerca de ${c.p}:${c.q}, usa números grandes: las crestas casi nunca coinciden, y eso se oye como tensión.`;
      if (c.semis < 3) t += ' La franja roja marca dónde una sube justo cuando la otra baja y se anulan.';
      if (c.batidos < 30) t += ` Además están tan cerca que el volumen tiembla unas ${c.batidos.toLocaleString('es', { maximumFractionDigits: 1 })} veces por segundo.`;
    } else {
      const exacta = c.semis % 12 === 0;
      t += exacta
        ? `La proporción es exacta, ${c.p}:${c.q}: cada vuelta de la grave coincide con ${c.p} de la aguda. Por eso las oímos como la misma nota.`
        : `La proporción es casi ${c.p}:${c.q}: cada ${c.q} vueltas de la grave, la aguda da ${c.p} y vuelven a coincidir.`;
      if (!exacta) t += ' El piano la afina con un desvío mínimo para que todas las tonalidades sirvan.';
      if (c.semis % 12 === 5) t += ' Ojo: la cuarta es estable por su proporción, aunque en la armonía clásica a veces se trata como tensa.';
    }
    const clase = { perfecta: 'Encajan: consonancia perfecta', imperfecta: 'Encajan: consonancia suave', disonancia: 'Chocan: disonancia' }[c.tipo];
    return { titulo: `${clase} (${c.nombre})`, texto: t, tipo: c.tipo };
  }

  // Tramo de tiempo que se dibuja y cuántas ondas de cada nota caben en él. Las dos comparten la misma longitud,
  // así que la cantidad de ondas es proporcional a sus Hz reales.
  function ventanaOndas(a, b) {
    const f = PS.notas.frecuencia;
    const c = comparar(a, b);
    const baja = Math.min(f(a), f(b));
    // Con uno o dos semitonos se muestra una vuelta entera del choque: de sumarse a anularse y volver a sumarse.
    let vueltas = { 1: 17, 2: 8, 6: 5 }[c.semis] || Math.max(3, c.q >= 3 ? c.q : c.q * 2);
    while (vueltas * c.real > 34 && vueltas > 1) vueltas = Math.floor(vueltas / 2);
    const duracion = vueltas / baja;
    return { duracion, a: duracion * f(a), b: duracion * f(b), choque: c.semis === 1 || c.semis === 2 ? 1 / c.batidos : 0 };
  }

  class Laboratorio {
    constructor(raiz, motor) {
      this.motor = motor;
      this.a = 60;
      this.b = 72;
      const opciones = Array.from({ length: 61 }, (_, i) => {
        const m = PS.notas.PRIMERA + i;
        const hz = PS.notas.frecuencia(m).toFixed(1);
        return `<option value="${m}">${PS.notas.nombre(m, 'latino').replace(/\d/, '')} ${PS.notas.nombre(m)}${m === 60 ? ' central' : ''} (${hz} Hz)</option>`;
      }).join('');
      raiz.innerHTML = `
        <div class="fila lab-notas">
          <label class="nota-a">Nota A <select data-n="a">${opciones}</select></label>
          <label class="nota-b">Nota B <select data-n="b">${opciones}</select></label>
          <button type="button" data-oir="a">Oír A</button><button type="button" data-oir="b">Oír B</button><button type="button" data-oir="ab" class="principal">Oír juntas</button>
        </div>
        <div class="escena"><p class="tenue ayuda">Arrastra para girar. Pellizca para acercar.</p></div>
        <div class="lab-pie">
          <div class="veredicto" role="status"><h3></h3><p></p></div>
          <div class="lab-opciones">
            <label class="llave"><input type="checkbox" class="suma" checked><span>Ver la suma</span></label>
            <label class="llave"><input type="checkbox" class="puro"><span>Tono puro</span></label>
          </div>
        </div>`;
      this.raiz = raiz;
      raiz.querySelectorAll('[data-n]').forEach((s) => { s.onchange = () => { this[s.dataset.n] = +s.value; this._actualizar(); }; });
      raiz.querySelectorAll('[data-oir]').forEach((b) => { b.onclick = () => this.oir(b.dataset.oir); });
      this._actualizar();
    }

    poner({ notas: [a, b] = [60, 72] } = {}) {
      this.comparar(a, b);
    }

    comparar(a, b) {
      this.a = a;
      this.b = b;
      this._actualizar();
    }

    async oir(cuales = 'ab') {
      const { audio } = this.motor;
      this.motor.detener();
      await audio.despertar();
      audio.silenciar();
      const t = audio.ahora() + 0.03;
      const puro = this.raiz.querySelector('.puro').checked;
      const dar = (m, cuando) => (puro ? audio.tocarPuro(m, cuando, 2.2) : audio.tocar(m, 0.6, cuando, 2.4));
      if (cuales.includes('a')) dar(this.a, t);
      if (cuales.includes('b')) dar(this.b, t);
      this.golpe = { a: cuales.includes('a') ? 1 : 0.25, b: cuales.includes('b') ? 1 : 0.25 };
    }

    _actualizar() {
      this.raiz.querySelector('[data-n=a]').value = this.a;
      this.raiz.querySelector('[data-n=b]').value = this.b;
      const { titulo, texto, tipo } = explicar(this.a, this.b);
      const v = this.raiz.querySelector('.veredicto');
      v.dataset.tipo = tipo || '';
      v.querySelector('h3').textContent = titulo;
      v.querySelector('p').textContent = texto;
      if (this.e) this._rotulos();
    }

    async activar() {
      if (!this.e) {
        await PS.cargarThree();
        if (!this.e) this._crear();
      }
      this.e.activar((t, dt) => this._cuadro(dt));
    }

    pausar() {
      this.e?.pausar();
    }

    _crear() {
      const { THREE } = g;
      const e = (this.e = new PS.Escena(this.raiz.querySelector('.escena'), { radio: 14.5, giro: 0.2, altura: 0.34, centro: [0, 0.2, 0] }));
      e.render.domElement.setAttribute('aria-label', 'Dos ondas vibrando en el espacio');
      this.N = 720;
      const cinta = (color) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.N * 6), 3).setUsage(THREE.DynamicDrawUsage));
        const idx = [];
        for (let i = 0; i < this.N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
        geo.setIndex(idx);
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.42, depthWrite: false }));
        const borde = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color }));
        borde.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.N * 12), 3).setUsage(THREE.DynamicDrawUsage));
        const ix = [];
        for (let i = 0; i < this.N - 1; i++) for (let k = 0; k < 4; k++) {
          const a = i * 4 + k;
          const b = i * 4 + ((k + 1) % 4);
          ix.push(a, b, a + 4, b, b + 4, a + 4);
        }
        borde.geometry.setIndex(ix);
        borde.material.side = THREE.DoubleSide;
        for (const x of [m, borde]) x.frustumCulled = false;
        e.escena.add(m, borde);
        return { m, borde };
      };
      this.ondas = { A: cinta(COLOR.A), B: cinta(COLOR.B), S: cinta(COLOR.S) };
      const piso = new THREE.GridHelper(16, 16, 0x3a465a, 0x252d3a);
      piso.position.y = -1.9;
      e.escena.add(piso);
      this.marcas = Array.from({ length: 24 }, () => {
        const x = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.4, 5.2), new THREE.MeshBasicMaterial({ color: 0x2ecc71, transparent: true, opacity: 0.16, depthWrite: false }));
        x.visible = false;
        e.escena.add(x);
        return x;
      });
      // Una bola en cada cresta, para poder contarlas.
      const bola = new THREE.SphereGeometry(0.11, 12, 10);
      this.crestas = Object.fromEntries(['A', 'B'].map((k) => [k, Array.from({ length: 36 }, () => {
        const x = new THREE.Mesh(bola, new THREE.MeshBasicMaterial({ color: COLOR[k] }));
        e.escena.add(x);
        return x;
      })]));
      this.tiempo = 0;
      this.golpe = { a: 1, b: 1 };
      this._rotulos();
    }

    _rotulos() {
      this.letreros?.forEach((s) => { this.e.escena.remove(s); s.material.map.dispose(); s.material.dispose(); });
      const l = (t, color, z) => {
        const s = this.e.letrero(t, { color, alto: 0.62 });
        s.position.set(-6 + s.scale.x / 2, 1.3, z);
        this.e.escena.add(s);
        return s;
      };
      const v = ventanaOndas(this.a, this.b);
      const ondas = (n) => `${n.toLocaleString('es', { maximumFractionDigits: 1 })} ondas`;
      this.letreros = [l(`A ${PS.notas.nombre(this.a)}: ${ondas(v.a)}`, '#f1f3f5', 2.1), l(`B ${PS.notas.nombre(this.b)}: ${ondas(v.b)}`, '#b8a1ff', -2.1), l('A + B', '#ff8fb3', 0)];
    }

    _cuadro(dt) {
      const f = PS.notas.frecuencia;
      const [fa, fb] = [f(this.a), f(this.b)];
      const baja = Math.min(fa, fb);
      const c = comparar(this.a, this.b);
      const v = ventanaOndas(this.a, this.b);
      const ventana = v.duracion;
      // Cámara lenta: las dos ondas viajan a la misma velocidad, como el sonido en el aire.
      this.tiempo += (dt * 0.35) / baja / (v.choque ? 0.6 : 1);
      const conSuma = this.raiz.querySelector('.suma').checked;
      const y = (fr, t) => Math.sin(2 * Math.PI * fr * t);
      const g2 = this.golpe;
      g2.a += (1 - g2.a) * Math.min(1, dt * 0.6);
      g2.b += (1 - g2.b) * Math.min(1, dt * 0.6);
      const poner = ({ m, borde }, z, fn) => {
        const p = m.geometry.attributes.position.array;
        const q = borde.geometry.attributes.position.array;
        for (let i = 0; i < this.N; i++) {
          const x = -6 + (12 * i) / (this.N - 1);
          const v = fn((ventana * i) / (this.N - 1) - this.tiempo);
          p.set([x, v, z - 0.55, x, v, z + 0.55], i * 6);
          const r = 0.045;
          q.set([x, v + r, z + 0.55, x, v, z + 0.55 + r, x, v - r, z + 0.55, x, v, z + 0.55 - r], i * 12);
        }
        m.geometry.attributes.position.needsUpdate = true;
        borde.geometry.attributes.position.needsUpdate = true;
      };
      poner(this.ondas.A, 2.1, (t) => y(fa, t) * 0.85 * g2.a);
      poner(this.ondas.B, -2.1, (t) => y(fb, t) * 0.85 * g2.b);
      for (const x of [this.ondas.S.m, this.ondas.S.borde, this.letreros[2]]) x.visible = conSuma;
      if (conSuma) poner(this.ondas.S, 0, (t) => (y(fa, t) * g2.a + y(fb, t) * g2.b) * 0.5);
      for (const [k, fr, z, amp] of [['A', fa, 2.1, g2.a], ['B', fb, -2.1, g2.b]]) {
        const primera = Math.ceil(-this.tiempo * fr - 0.25);
        this.crestas[k].forEach((o, i) => {
          const x = -6 + (12 * ((primera + i + 0.25) / fr + this.tiempo)) / ventana;
          o.visible = x <= 6;
          o.position.set(x, 0.85 * amp, z + 0.55);
        });
      }
      // Planos verdes donde las dos ondas arrancan juntas; rojos donde chocan de frente y se anulan.
      const encuentro = v.choque || (c.tipo === 'disonancia' || !c.semis ? 0 : c.q / baja);
      const corrida = v.choque ? v.choque / 2 : 0;
      this.marcas.forEach((k, i) => {
        const x = encuentro ? -6 + 12 * ((((this.tiempo + corrida) % encuentro) + i * encuentro) / ventana) : 99;
        k.material.color.set(v.choque ? 0xff4d5e : 0x2ecc71);
        k.visible = x >= -6 && x <= 6;
        k.position.x = x;
      });
    }
  }

  PS.ventanaOndas = ventanaOndas;
  PS.compararNotas = comparar;
  PS.explicarNotas = explicar;
  PS.Laboratorio = Laboratorio;
})(globalThis);
