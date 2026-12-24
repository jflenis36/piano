// Escena de ritmo: péndulo y carriles de figuras, sincronizados con el reloj de audio.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const cada = (largo, cuantas, desde = 0) => Array.from({ length: cuantas }, (_, i) => [desde + i * largo, largo]);
  // Carriles disponibles. golpes: [inicio, duración] en negras; se recortan al compás.
  const CARRILES = {
    redonda: ['Redonda: 4 pulsos', 0xb8a1ff, 48, cada(4, 1)],
    blanca: ['Blanca: 2 pulsos', 0xe8c15a, 55, cada(2, 2)],
    blanca_puntillo: ['Blanca con puntillo: 3 pulsos', 0xe8c15a, 55, cada(3, 1)],
    negra: ['Negra: 1 pulso', 0xf1f3f5, 60, cada(1, 4)],
    corchea: ['Corchea: medio pulso', 0x2ecc71, 72, cada(0.5, 8)],
    silencio: ['Negra y silencio', 0xf1f3f5, 60, [[0, 1], [2, 1]]],
    sincopa: ['Síncopa: entre pulsos', 0xff8fb3, 67, [[0, 0.5], [0.5, 1], [1.5, 1], [2.5, 1], [3.5, 0.5]]],
    izquierda: ['Mano izquierda (L)', 0x00d2ff, 48, cada(2, 2)],
    derecha: ['Mano derecha (R)', 0xff9f1c, 64, cada(1, 4)],
    derecha_corcheas: ['Mano derecha (R)', 0xff9f1c, 64, [[0, 1], [1, 0.5], [1.5, 0.5], [2, 1], [3, 0.5], [3.5, 0.5]]],
  };

  class Ritmo3D {
    constructor(raiz, motor) {
      Object.assign(this, { raiz, motor, fase: 0, bpm: 60, suena: false });
      raiz.innerHTML = `
        <div class="fila"><button type="button" class="principal r3-play">Oír el ritmo</button>
          <label class="tempo"><output>60</output><input type="range" min="40" max="120" value="60" aria-label="Velocidad en BPM"><span>BPM</span></label></div>
        <div class="fila r3-carriles" role="group" aria-label="Figuras que suenan"></div>
        <div class="escena"><p class="tenue ayuda">Arrastra para girar. Pellizca para acercar.</p></div>
        <div class="lab-pie"><div class="veredicto" role="status"><h3></h3><p></p></div></div>`;
      raiz.querySelector('.r3-play').onclick = () => (this.suena ? this._callar() : this.oir());
      raiz.querySelector('.tempo input').oninput = (e) => {
        this.bpm = +e.target.value;
        raiz.querySelector('.tempo output').value = this.bpm;
        this._anclar();
      };
    }

    // { carriles: ['negra', …], pulsos: 4, titulo, texto }
    poner({ carriles = ['redonda', 'blanca', 'negra', 'corchea'], pulsos = 4, titulo, texto } = {}) {
      this._callar();
      this.pulsos = pulsos;
      this.carriles = carriles.map((id) => {
        const [rotulo, color, midi, golpes] = CARRILES[id];
        return { rotulo, color, midi, activo: true, golpes: golpes.filter(([t]) => t < pulsos).map(([t, d]) => [t, Math.min(d, pulsos - t)]) };
      });
      const caja = this.raiz.querySelector('.r3-carriles');
      caja.replaceChildren(...this.carriles.map((c) => {
        const l = document.createElement('label');
        l.className = 'llave';
        l.innerHTML = '<input type="checkbox" checked><span></span>';
        l.lastChild.textContent = c.rotulo.split(':')[0];
        l.firstChild.onchange = (e) => { c.activo = e.target.checked; };
        return l;
      }));
      this.raiz.querySelector('.veredicto h3').textContent = titulo || 'El péndulo marca el pulso';
      this.raiz.querySelector('.veredicto p').textContent = texto || 'Cada carril reparte el mismo compás en trozos distintos. El largo del bloque es lo que dura el sonido.';
      if (this.e) this._decorar();
    }

    async oir() {
      this.motor.detener();
      await this.motor.audio.despertar();
      this.motor.audio.silenciar();
      this.suena = true;
      this.fase = 0;
      this._anclar(0.12);
      this.raiz.querySelector('.r3-play').textContent = 'Detener';
    }

    _callar() {
      if (this.suena) this.motor.audio.silenciar();
      this.suena = false;
      this.raiz.querySelector('.r3-play').textContent = 'Oír el ritmo';
    }

    // Fija la relación entre el reloj de audio y la posición musical; se renueva al cambiar la velocidad.
    _anclar(espera = 0) {
      this.t0 = this.motor.audio.ahora() + espera;
      this.p0 = this.fase;
      this.hasta = this.fase - 1e-6;
    }

    async activar() {
      await PS.cargarThree();
      if (!this.e) this._crear();
      this.e.activar((t, dt) => this._cuadro(dt));
    }

    pausar() {
      this._callar();
      this.e?.pausar();
    }

    _crear() {
      const { THREE } = g;
      const e = (this.e = new PS.Escena(this.raiz.querySelector('.escena'), { radio: 11.5, giro: 0.3, altura: 0.55, centro: [0, 1.4, -0.6] }));
      e.render.domElement.setAttribute('aria-label', 'Péndulo y carriles de figuras rítmicas');
      const luz = new THREE.DirectionalLight(0xffffff, 2);
      luz.position.set(-4, 9, 8);
      e.escena.add(new THREE.HemisphereLight(0xdfe8f5, 0x1a1f28, 2), luz);
      this.pendulo = new THREE.Group();
      const vara = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.4, 12), new THREE.MeshStandardMaterial({ color: 0xa7b0be, metalness: 0.6, roughness: 0.3 }));
      vara.position.y = 2.2;
      const pesa = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 28), new THREE.MeshStandardMaterial({ color: 0xe8c15a, metalness: 0.4, roughness: 0.35 }));
      pesa.rotation.x = Math.PI / 2;
      pesa.position.y = 3.5;
      this.pendulo.add(vara, pesa);
      this.pendulo.position.set(0, 0, -4.2);
      this.linea = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 1), new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0.8 }));
      e.escena.add(this.pendulo, this.linea);
      this.adornos = [];
      this._decorar();
    }

    _decorar() {
      const { THREE } = g;
      this.adornos.forEach((o) => { this.e.escena.remove(o); o.material?.map?.dispose(); o.material?.dispose(); o.geometry?.dispose?.(); });
      this.adornos = [];
      const poner = (o, x, y, z) => { o.position.set(x, y, z); this.e.escena.add(o); this.adornos.push(o); return o; };
      const u = (this.u = 10 / this.pulsos);
      const n = this.carriles.length;
      const z = (i) => -2.4 + (i * 5) / Math.max(3, n - 1);
      this.fondo = z(n - 1) + 0.8;
      for (let k = 0; k <= this.pulsos; k++) {
        poner(new THREE.Mesh(new THREE.BoxGeometry(k % this.pulsos ? 0.03 : 0.07, 0.02, this.fondo + 3.2), new THREE.MeshBasicMaterial({ color: 0x5c677a })), -5 + k * u, 0, (this.fondo - 3.2) / 2);
        if (k < this.pulsos) poner(this.e.letrero(String(k + 1), { color: k ? '#a7b0be' : '#f1f3f5', alto: 0.7 }), -5 + k * u + 0.1, 0.5, this.fondo + 0.4);
      }
      this.bloques = this.carriles.flatMap((c, i) => c.golpes.map(([t, d]) => {
        const malla = poner(new THREE.Mesh(new THREE.BoxGeometry(d * u - 0.12, 0.4, 0.75), new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.4, emissive: c.color, emissiveIntensity: 0 })), -5 + (t + d / 2) * u, 0.22, z(i));
        return { c, t, d, malla };
      }));
      this.linea.scale.z = this.fondo + 3.2;
    }

    _cuadro(dt) {
      const { audio } = this.motor;
      const pulso = this.bpm / 60;
      if (this.suena) {
        this.fase = this.p0 + Math.max(0, audio.ahora() - this.t0) * pulso;
        // Programa con antelación lo que cae en los próximos 150 ms.
        const meta = this.fase + 0.15 * pulso;
        const cuando = (p) => this.t0 + (p - this.p0) / pulso;
        const primera = Math.floor(this.hasta / this.pulsos);
        for (let v = primera; v * this.pulsos < meta; v++) {
          const base = v * this.pulsos;
          for (let k = 0; k < this.pulsos; k++) if (base + k > this.hasta && base + k <= meta) audio.clic(Math.max(audio.ahora(), cuando(base + k)), !k);
          for (const c of this.carriles) if (c.activo) for (const [t, d] of c.golpes) {
            if (base + t > this.hasta && base + t <= meta) audio.tocar(c.midi, 0.5, Math.max(audio.ahora(), cuando(base + t)), (d * 0.9) / pulso);
          }
        }
        this.hasta = Math.max(this.hasta, meta);
      } else this.fase += dt * pulso;
      this.pendulo.rotation.z = 0.5 * Math.cos(Math.PI * this.fase);
      const p = this.fase % this.pulsos;
      this.linea.position.set(-5 + p * this.u, 0.45, (this.fondo - 3.2) / 2);
      for (const b of this.bloques) {
        const dentro = p >= b.t && p < b.t + b.d && b.c.activo;
        b.malla.material.emissiveIntensity = dentro ? 0.55 : 0;
        b.malla.position.y = dentro ? 0.36 : 0.22;
        b.malla.material.transparent = !b.c.activo;
        b.malla.material.opacity = b.c.activo ? 1 : 0.25;
      }
    }
  }
  PS.carrilesRitmo = CARRILES;
  PS.Ritmo3D = Ritmo3D;
})(globalThis);
