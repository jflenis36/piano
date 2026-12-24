// Escena de postura: mano articulada sobre las teclas, con altura de muñeca y paso del pulgar.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const suave = (x) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
  const NEGRA_TRAS = [true, true, false, true, true, true, false]; // desde Do

  const AVISO = {
    baja: ['Muñeca hundida', 'El antebrazo cae y los dedos trabajan tirando hacia arriba. Cansa y frena.'],
    bien: ['Muñeca relajada, a la altura del teclado', 'Mano como si sostuvieras una pelota: dedos curvos, yemas sobre la tecla y pulgar de lado.'],
    alta: ['Muñeca demasiado alta', 'Los dedos quedan casi rectos y pierden fuerza y control. Deja caer el peso del brazo.'],
  };

  class Postura {
    constructor(raiz) {
      this.raiz = raiz;
      this.mano = 'R';
      this.modo = 'quieta';
      this.reloj = 0;
      raiz.innerHTML = `
        <div class="fila">
          <div class="segmentos" role="group" aria-label="Mano"><button type="button" data-m="L">Izquierda</button><button type="button" data-m="R" aria-pressed="true">Derecha</button></div>
          <div class="segmentos" role="group" aria-label="Movimiento"><button type="button" data-modo="quieta" aria-pressed="true">Reposo</button><button type="button" data-modo="dedos">Tocar 1 a 5</button><button type="button" data-modo="pulgar">Paso del pulgar</button></div>
        </div>
        <div class="escena"><p class="tenue ayuda">Arrastra para girar. Pellizca para acercar.</p></div>
        <div class="lab-pie">
          <div class="veredicto" role="status"><h3></h3><p></p></div>
          <label class="muneca">Altura de la muñeca <input type="range" min="0" max="100" value="50"></label>
        </div>`;
      const marcar = (at, v) => raiz.querySelectorAll(`[data-${at}]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset[at] === v));
      raiz.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { this.mano = b.dataset.m; marcar('m', this.mano); this._numeros(); this._texto(); }; });
      raiz.querySelectorAll('[data-modo]').forEach((b) => { b.onclick = () => { this.modo = b.dataset.modo; this.reloj = 0; marcar('modo', this.modo); this._texto(); }; });
      raiz.querySelector('.muneca input').oninput = () => this._texto();
      this._texto();
    }

    poner({ mano = 'R', modo = 'quieta' } = {}) {
      this.raiz.querySelector(`[data-m="${mano}"]`).click();
      this.raiz.querySelector(`[data-modo="${modo}"]`).click();
    }

    oir() {}

    get altura() {
      return this.raiz.querySelector('.muneca input').value / 100;
    }

    _texto() {
      const v = this.raiz.querySelector('.veredicto');
      const estado = this.altura < 0.28 ? 'baja' : this.altura > 0.75 ? 'alta' : 'bien';
      let [t, p] = AVISO[estado];
      if (estado === 'bien' && this.modo === 'pulgar') [t, p] = ['El pulgar pasa por debajo', `Mientras suena el dedo 3, el pulgar viaja bajo la palma hasta la tecla siguiente. ${this.mano === 'R' ? 'Así la derecha sube sin cortar el sonido.' : 'En la izquierda ocurre al bajar.'}`];
      if (estado === 'bien' && this.modo === 'dedos') [t, p] = ['Un dedo a la vez', 'Se mueve solo el dedo que toca. Los demás esperan apoyados, sin levantarse.'];
      v.dataset.tipo = estado === 'bien' ? 'perfecta' : 'disonancia';
      v.querySelector('h3').textContent = t;
      v.querySelector('p').textContent = p;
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
      const e = (this.e = new PS.Escena(this.raiz.querySelector('.escena'), { radio: 15, giro: 0.75, altura: 0.5, centro: [2, 0.6, 2] }));
      e.render.domElement.setAttribute('aria-label', 'Mano articulada sobre las teclas');
      e.escena.add(new THREE.HemisphereLight(0xdfe8f5, 0x1a1f28, 1.7));
      const sol = new THREE.DirectionalLight(0xfff1de, 2.4);
      sol.position.set(-4, 9, 7);
      sol.castShadow = true;
      sol.shadow.mapSize.set(1024, 1024);
      Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
      sol.shadow.radius = 5;
      sol.target.position.set(2, 0, 1);
      e.escena.add(sol, sol.target);
      e.render.shadowMap.enabled = true;
      e.render.shadowMap.type = THREE.PCFSoftShadowMap;

      const blanca = new THREE.MeshStandardMaterial({ color: 0xe9ebee, roughness: 0.35 });
      const negra = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.3 });
      this.teclas = new Map();
      for (let i = -4; i <= 8; i++) {
        const k = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.6, 6.4), blanca);
        k.position.set(i, -0.3, -0.6);
        k.receiveShadow = true;
        e.escena.add(k);
        this.teclas.set(i, k);
        if (NEGRA_TRAS[((i % 7) + 7) % 7] && i < 8) {
          const n = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 4), negra);
          n.position.set(i + 0.5, 0.1, -1.8);
          n.castShadow = n.receiveShadow = true;
          e.escena.add(n);
        }
      }
      const piel = new THREE.MeshStandardMaterial({ color: 0xd8b79c, roughness: 0.62 });
      const pieza = (r1, r2) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, 1, 18, 1), piel);
        m.castShadow = true;
        e.escena.add(m);
        return m;
      };
      const bola = (r) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), piel);
        m.castShadow = true;
        e.escena.add(m);
        return m;
      };
      this.dedos = Array.from({ length: 5 }, (_, i) => {
        const k = [1.14, 1, 1.02, 0.97, 0.86][i];
        const r = [0.46, 0.4, 0.35, 0.3].map((x) => x * k);
        return { nudos: r.map((x, j) => bola(j === 3 ? x * 1.02 : x)), falanges: [0, 1, 2].map((j) => pieza(r[j], r[j + 1])) };
      });
      this.palma = Array.from({ length: 5 }, (_, i) => pieza(0.72, i ? 0.46 : 0.5));
      this.muneca = bola(0.92);
      this.brazo = pieza(1.05, 0.88);
      this._numeros();
    }

    _numeros() {
      if (!this.e) return;
      this.numeros?.forEach((s) => this.e.escena.remove(s));
      this.numeros = [1, 2, 3, 4, 5].map((n) => {
        const s = this.e.letrero(String(n), { color: '#12151c', fondo: this.mano === 'R' ? '#ff9f1c' : '#00d2ff', alto: 0.62 });
        this.e.escena.add(s);
        return s;
      });
    }

    _cuadro(dt) {
      const { THREE } = g;
      this.reloj += dt;
      const V = (x, y, z) => new THREE.Vector3(this.mano === 'R' ? x : 4 - x, y, z);
      const h = this.altura; // 0.5 es la altura correcta
      let corrido = 0;
      let xPulgar = 0;
      let bajo = 0; // cuánto se mete el pulgar bajo la palma
      const pulsa = [0, 0, 0, 0, 0];
      const presion = (t, n) => suave((t - n) * 5) * (1 - suave((t - n - 0.85) * 5));
      if (this.modo === 'dedos') {
        const t = (this.reloj * 1.4) % 9;
        [0, 1, 2, 3, 4, 3, 2, 1].forEach((d, n) => { pulsa[d] = Math.max(pulsa[d], presion(t, n)); });
      } else if (this.modo === 'pulgar') {
        const t = (this.reloj * 1.1) % 10;
        const vuelta = suave((t - 8.4) / 1.2);
        xPulgar = 3 * suave((t - 1.15) / 1.6) * (1 - vuelta);
        corrido = 3 * suave((t - 2.95) / 1.1) * (1 - vuelta);
        bajo = suave((t - 1.15) / 1) * (1 - suave((t - 3.1) / 1));
        [0, 1, 2, 0, 1, 2, 3, 4].forEach((d, n) => { pulsa[d] = Math.max(pulsa[d], presion(t, n)); });
      }
      const caida = pulsa.map((p) => p * 0.24);
      const xs = [xPulgar, 1 + corrido, 2 + corrido, 3 + corrido, 4 + corrido];
      const nudoY = 1.75 + (h - 0.5) * 1.7;
      const muneca = V(2 + corrido + bajo * 0.25, 1.55 + (h - 0.5) * 5, 7.4);
      const curva = 1 - Math.max(0, h - 0.6) * 1.7;
      const unir = (m, a, b) => {
        const d = b.clone().sub(a);
        m.position.copy(a).addScaledVector(d, 0.5);
        m.scale.set(1, d.length(), 1);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      };
      const nudos = this.dedos.map((dedo, i) => {
        const y = 0.3 - caida[i];
        let p;
        if (i === 0) {
          const base = V(0.75 + corrido, nudoY - 0.35, 5.5);
          const punta = V(xs[0], y + 0.04, 1.95);
          const lado = -0.42 * (1 - bajo);
          p = [base, base.clone().lerp(punta, 0.36), base.clone().lerp(punta, 0.72), punta];
          p[1].x += lado * (this.mano === 'R' ? 1 : -1);
          p[2].x += lado * 0.75 * (this.mano === 'R' ? 1 : -1);
          p[1].y += 0.12 - bajo * 0.25;
          p[2].y += 0.1;
        } else {
          const nudo = V(0.72 + i * 0.83 + corrido - 0.12, nudoY - Math.abs(i - 2) * 0.09, 3.75 + Math.abs(i - 2) * 0.16);
          const punta = V(xs[i], y, [0, 1.05, 0.75, 0.95, 1.5][i]);
          p = [nudo, nudo.clone().lerp(punta, 0.44), nudo.clone().lerp(punta, 0.8), punta];
          p[1].y += 0.62 * curva + 0.12;
          p[2].y += 0.55 * curva;
        }
        dedo.nudos.forEach((b, j) => b.position.copy(p[j]));
        dedo.falanges.forEach((f, j) => unir(f, p[j], p[j + 1]));
        this.numeros[i].position.copy(p[2]).add(new THREE.Vector3(0, 0.85, 0));
        return p[0];
      });
      this.palma.forEach((m, i) => unir(m, muneca.clone().lerp(nudos[i], 0.05), nudos[i]));
      this.muneca.position.copy(muneca);
      unir(this.brazo, muneca.clone().add(new THREE.Vector3(0, (0.5 - h) * 1.5, 6)), muneca);
      for (const [i, k] of this.teclas) {
        const x = this.mano === 'R' ? i : 4 - i;
        const baja = Math.max(0, ...xs.map((v, d) => (Math.abs(v - x) < 0.45 ? caida[d] : 0)));
        k.position.y = -0.3 - baja;
      }
    }
  }
  PS.Postura = Postura;
})(globalThis);
