// Base común de las escenas 3D: carga de Three.js bajo demanda, cámara giratoria y dibujo solo cuando se ve.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  let carga;
  PS.cargarThree = () => (carga ||= new Promise((listo, fallo) => {
    if (g.THREE) return listo();
    const s = document.createElement('script');
    s.src = 'librerias/three.min.js';
    s.onload = listo;
    s.onerror = () => { carga = null; fallo(new Error('No se pudo cargar el motor 3D.')); };
    document.head.append(s);
  }));

  class Escena {
    constructor(caja, { radio, giro, altura, centro = [0, 0, 0] }) {
      const { THREE } = g;
      this.caja = caja;
      Object.assign(this, { radio, radio0: radio, giro, altura });
      this.centro = new THREE.Vector3(...centro);
      this.escena = new THREE.Scene();
      this.camara = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
      this.render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.render.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      caja.prepend(this.render.domElement);
      const lienzo = this.render.domElement;
      lienzo.setAttribute('role', 'img');
      const dedos = new Map();
      let separacion = 0;
      lienzo.addEventListener('pointerdown', (e) => { lienzo.setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); separacion = 0; });
      lienzo.addEventListener('pointermove', (e) => {
        const antes = dedos.get(e.pointerId);
        if (!antes) return;
        if (dedos.size === 1) {
          this.giro -= (e.clientX - antes[0]) * 0.008;
          this.altura = Math.max(0.05, Math.min(1.45, this.altura + (e.clientY - antes[1]) * 0.006));
        }
        dedos.set(e.pointerId, [e.clientX, e.clientY]);
        if (dedos.size === 2) {
          const [a, b] = [...dedos.values()];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (separacion) this._zoom(separacion / d);
          separacion = d;
        }
      });
      for (const f of ['pointerup', 'pointercancel']) lienzo.addEventListener(f, (e) => { dedos.delete(e.pointerId); separacion = 0; });
      lienzo.addEventListener('wheel', (e) => { e.preventDefault(); this._zoom(1 + e.deltaY * 0.001); }, { passive: false });
    }

    _zoom(k) {
      this.radio = Math.max(this.radio0 * 0.5, Math.min(this.radio0 * 1.6, this.radio * k));
    }

    // cuadro(segundos, delta) se llama en cada fotograma mientras la escena esté activa.
    activar(cuadro) {
      if (this.activa) return;
      this.activa = true;
      let previo = performance.now();
      const paso = (t) => {
        if (!this.activa) return;
        const dt = Math.min(0.1, (t - previo) / 1000);
        previo = t;
        const w = this.caja.clientWidth;
        const h = this.caja.clientHeight;
        if (w && h) {
          if (this._w !== w || this._h !== h) {
            this.render.setSize(w, h);
            this.camara.aspect = w / h;
            this.camara.updateProjectionMatrix();
            [this._w, this._h] = [w, h];
          }
          cuadro(t / 1000, dt);
          const r = this.radio * Math.max(1, 1.45 / this.camara.aspect);
          this.camara.position.set(
            this.centro.x + r * Math.cos(this.altura) * Math.sin(this.giro),
            this.centro.y + r * Math.sin(this.altura),
            this.centro.z + r * Math.cos(this.altura) * Math.cos(this.giro),
          );
          this.camara.lookAt(this.centro);
          this.render.render(this.escena, this.camara);
        }
        requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }

    pausar() {
      this.activa = false;
    }

    // Texto que siempre mira a la cámara.
    letrero(texto, { color = '#f1f3f5', fondo = null, alto = 0.6 } = {}) {
      const { THREE } = g;
      const c = document.createElement('canvas');
      const x = c.getContext('2d');
      x.font = '700 64px system-ui';
      const w = Math.max(96, Math.ceil(x.measureText(texto).width) + 32);
      c.width = w;
      c.height = 96;
      if (fondo) {
        x.fillStyle = fondo;
        x.beginPath();
        x.roundRect(0, 0, w, 96, 48);
        x.fill();
      }
      x.font = '700 64px system-ui';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = color;
      x.fillText(texto, w / 2, 51);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
      s.scale.set((alto * w) / 96, alto, 1);
      s.renderOrder = 5;
      return s;
    }
  }
  PS.Escena = Escena;
})(globalThis);
