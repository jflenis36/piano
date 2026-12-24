// Escena del teclado: las 61 teclas en 3D con los grupos de negras, notas marcadas y distancias entre ellas.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const TONOS = { L: 0x00d2ff, R: 0xff9f1c, A: 0xe8c15a, 2: 0xb8a1ff, 3: 0x2ecc71 };
  const css = (c) => `#${c.toString(16).padStart(6, '0')}`;

  class Teclado3D {
    constructor(raiz, motor) {
      Object.assign(this, { raiz, motor, golpes: new Map(), config: {} });
      raiz.innerHTML = `
        <div class="fila"><button type="button" class="principal t3-oir">Oír lo marcado</button>
          <label class="llave"><input type="checkbox" class="t3-grupos"><span>Grupos de 2 y 3 negras</span></label>
          <label class="llave"><input type="checkbox" class="t3-nombres"><span>Nombres</span></label></div>
        <div class="escena"><p class="tenue ayuda">Toca una tecla para oírla. Arrastra para girar.</p></div>
        <div class="lab-pie"><div class="veredicto" role="status"><h3></h3><p></p></div></div>`;
      raiz.querySelector('.t3-oir').onclick = () => this.oir();
      raiz.querySelector('.t3-grupos').onchange = raiz.querySelector('.t3-nombres').onchange = () => this._decorar();
    }

    // { marcas: [midi], textos: ['1', …], color: 'L' | 'R' | 'A', arcos: ['T', 'S', …], grupos, nombres, junto, foco: [midi, midi], titulo, texto }
    poner(config) {
      this.config = { marcas: [], textos: [], color: 'A', arcos: [], ...config };
      this.raiz.querySelector('.t3-grupos').checked = !!config.grupos;
      this.raiz.querySelector('.t3-nombres').checked = !!config.nombres;
      this.raiz.querySelector('.t3-oir').disabled = !this.config.marcas.length;
      this._decir(config.titulo || 'El teclado de tu Yamaha', config.texto || 'De C2 a C7: 36 blancas y 25 negras.');
      if (this.e) this._decorar(true);
    }

    _decir(titulo, texto) {
      this.raiz.querySelector('.veredicto h3').textContent = titulo;
      this.raiz.querySelector('.veredicto p').textContent = texto;
    }

    async oir() {
      const { marcas, junto } = this.config;
      const { audio } = this.motor;
      if (!marcas.length) return;
      this.motor.detener();
      await audio.despertar();
      audio.silenciar();
      const t0 = audio.ahora() + 0.05;
      const paso = junto ? 0 : Math.min(0.5, 6 / marcas.length);
      marcas.forEach((m, i) => {
        audio.tocar(m, 0.6, t0 + i * paso, junto ? 2.4 : paso * 1.5);
        this.golpes.set(m, performance.now() / 1000 + 0.05 + i * paso);
      });
    }

    async activar() {
      await PS.cargarThree();
      if (!this.e) this._crear();
      this.e.activar((t, dt) => this._cuadro(dt));
    }

    pausar() {
      this.e?.pausar();
    }

    _crear() {
      const e = (this.e = new PS.Escena(this.raiz.querySelector('.escena'), { radio: 40, giro: 0, altura: 0.82, centro: [0, 0, 0] }));
      e.render.domElement.setAttribute('aria-label', 'Teclado de 61 teclas en tres dimensiones');
      this.teclas = e.teclado();
      e.tocables = [...this.teclas.values()].map((t) => t.malla);
      e.alTocar = async ({ userData: { midi } }) => {
        this.golpes.set(midi, performance.now() / 1000);
        this._decir(`${PS.notas.nombre(midi, 'latino')} · ${PS.notas.nombre(midi)}`, `${PS.pistaTecla(midi)}. Vibra a ${PS.notas.frecuencia(midi).toLocaleString('es', { maximumFractionDigits: 1 })} Hz.`);
        await this.motor.audio.despertar();
        this.motor.audio.tocar(midi, 0.6, this.motor.audio.ahora() + 0.01, 1.2);
      };
      this.adornos = [];
      this._decorar(true);
    }

    _agregar(o) {
      this.e.escena.add(o);
      this.adornos.push(o);
      return o;
    }

    _decorar(encuadrar) {
      if (!this.e) return;
      const { THREE } = g;
      const { marcas, textos, color, arcos, foco } = this.config;
      this.adornos.forEach((o) => { this.e.escena.remove(o); o.material?.map?.dispose(); o.material?.dispose(); o.geometry?.dispose?.(); });
      this.adornos = [];
      const tono = TONOS[color];
      for (const [m, t] of this.teclas) t.malla.material.color.set(marcas.includes(m) ? tono : t.negra ? 0x15181e : 0xe9ebee);
      marcas.forEach((m, i) => {
        const t = this.teclas.get(m);
        if (!t) return;
        const s = this._agregar(this.e.letrero(textos[i] ?? PS.notas.nombre(m).replace(/\d/, ''), { color: '#12151c', fondo: css(tono), alto: 0.95 }));
        s.position.set(t.x, 1.15, t.negra ? 0.2 : 2.1);
      });
      if (this.raiz.querySelector('.t3-nombres').checked) for (const [m, t] of this.teclas) {
        if (t.negra || marcas.includes(m)) continue;
        this._agregar(this.e.letrero(PS.notas.nombre(m), { color: '#c9d0da', alto: 0.62 })).position.set(t.x, 0.3, 3.7);
      }
      if (this.raiz.querySelector('.t3-grupos').checked) for (let o = 36; o < 96; o += 12) for (const [n, a, b] of [[2, 1, 3], [3, 6, 10]]) {
        const [x1, x2] = [this.teclas.get(o + a).x, this.teclas.get(o + b).x];
        const caja = this._agregar(new THREE.Mesh(new THREE.BoxGeometry(x2 - x1 + 1, 1.5, 4.3), new THREE.MeshBasicMaterial({ color: TONOS[n], transparent: true, opacity: 0.34, depthWrite: false })));
        caja.position.set((x1 + x2) / 2, 0.4, -1.15);
        this._agregar(this.e.letrero(String(n), { color: css(TONOS[n]), alto: 1.3 })).position.set((x1 + x2) / 2, 2.1, -1.6);
      }
      // Un arco por distancia entre marcas seguidas: tono, semitono o cantidad de semitonos.
      arcos.forEach((texto, i) => {
        const [p, q] = [this.teclas.get(marcas[i]), this.teclas.get(marcas[i + 1])];
        if (!p || !q) return;
        const alto = 1.6 + Math.abs(q.x - p.x) * 0.35;
        const curva = new THREE.QuadraticBezierCurve3(new THREE.Vector3(p.x, 0.9, -2.2), new THREE.Vector3((p.x + q.x) / 2, alto * 2, -2.6), new THREE.Vector3(q.x, 0.9, -2.2));
        const c = texto === 'S' || texto === '3' ? 0xff8fb3 : 0xf1f3f5;
        this._agregar(new THREE.Mesh(new THREE.TubeGeometry(curva, 24, 0.07, 8), new THREE.MeshBasicMaterial({ color: c })));
        this._agregar(this.e.letrero(texto, { color: css(c), alto: 1.05 })).position.set((p.x + q.x) / 2, alto + 1.05, -2.6);
      });
      if (encuadrar) {
        const [a, b] = foco || (marcas.length ? [Math.min(...marcas) - 5, Math.max(...marcas) + 5] : [36, 96]);
        const xa = this.teclas.get(Math.max(36, a)).x;
        const xb = this.teclas.get(Math.min(96, b)).x;
        this.e.centro.set((xa + xb) / 2, 0.6, 0);
        this.e.radio = this.e.radio0 = Math.max(13, (xb - xa) * 1.16 + 3);
        this.e.giro = 0.12;
        this.e.altura = 0.72;
      }
    }

    _cuadro() {
      const ahora = performance.now() / 1000;
      for (const [m, t] of this.teclas) {
        const d = ahora - (this.golpes.get(m) ?? -9);
        const baja = d >= 0 && d < 0.45 ? 0.32 * Math.min(1, d * 14) * (1 - Math.max(0, d - 0.3) / 0.15) : 0;
        t.malla.position.y = t.malla.userData.y - baja;
      }
    }
  }
  PS.Teclado3D = Teclado3D;
})(globalThis);
