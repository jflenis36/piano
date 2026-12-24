// Escena del pentagrama: cada línea y espacio unido con un haz a su tecla exacta.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const COLOR = { L: 0x00d2ff, R: 0xff9f1c };
  const PASO = 0.44; // altura de un grado
  const GRADO = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
  const LINEAS = { R: [64, 67, 71, 74, 77], L: [43, 47, 50, 53, 57] };
  const DE = { R: ['primera', 'segunda', 'tercera', 'cuarta', 'quinta'] };
  const grado = (m) => PS.notas.octava(m) * 7 + GRADO[m % 12];
  const alto = (m) => 2.6 + (grado(m) - grado(43)) * PASO;

  // Dónde se escribe una nota: 'segunda línea de la clave de Sol'.
  function lugarEscrito(m, mano) {
    const clave = mano === 'R' ? 'Sol' : 'Fa';
    const k = grado(m) - grado(LINEAS[mano][0]);
    if (k >= 0 && k <= 8) return `${k % 2 ? ['primer', 'segundo', 'tercer', 'cuarto'][(k - 1) / 2] + ' espacio' : DE.R[k / 2] + ' línea'} de la clave de ${clave}`;
    const fuera = k < 0 ? -k : k - 8;
    const lado = k < 0 ? 'debajo' : 'encima';
    if (fuera === 1) return `pegada por ${lado} al pentagrama de ${clave}`;
    return fuera % 2 ? `con líneas adicionales por ${lado} del pentagrama de ${clave}` : `en una línea adicional por ${lado} del pentagrama de ${clave}`;
  }

  class Pentagrama3D {
    constructor(raiz, motor) {
      Object.assign(this, { raiz, motor, golpes: new Map() });
      raiz.innerHTML = `
        <div class="fila"><button type="button" class="principal p3-oir">Oír y seguir las notas</button>
          <div class="segmentos" role="group" aria-label="Clave"><button type="button" data-clave="R">Clave de Sol</button><button type="button" data-clave="L">Clave de Fa</button><button type="button" data-clave="LR">Las dos</button></div></div>
        <div class="escena"><p class="tenue ayuda">Toca una nota o una tecla. Arrastra para girar.</p></div>
        <div class="lab-pie"><div class="veredicto" role="status"><h3></h3><p></p></div></div>`;
      raiz.querySelector('.p3-oir').onclick = () => this.oir();
      raiz.querySelectorAll('[data-clave]').forEach((b) => { b.onclick = () => this.poner({ manos: b.dataset.clave }); });
    }

    // { manos: 'R' | 'L' | 'LR', notas: [midi], titulo, texto }. Sin notas muestra todas las de cada clave.
    poner(config = {}) {
      const manos = config.manos || 'LR';
      const todas = { R: [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77], L: [43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60] };
      this.notas = [];
      for (const mano of ['L', 'R']) if (manos.includes(mano)) {
        const lista = config.notas ? config.notas.filter((m) => manos.length === 1 || (mano === 'R' ? m >= 60 : m < 60)) : todas[mano];
        lista.forEach((midi) => this.notas.push({ midi, mano }));
      }
      this.manos = manos;
      this.raiz.querySelectorAll('[data-clave]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.clave === manos));
      this._decir(config.titulo || 'Más arriba en el papel, más a la derecha en el piano', config.texto || 'Cada haz une una línea o un espacio con su única tecla.');
      if (this.e) this._decorar();
    }

    _decir(titulo, texto) {
      this.raiz.querySelector('.veredicto h3').textContent = titulo;
      this.raiz.querySelector('.veredicto p').textContent = texto;
    }

    async oir() {
      const { audio } = this.motor;
      this.motor.detener();
      await audio.despertar();
      audio.silenciar();
      const paso = 0.55;
      const t0 = audio.ahora() + 0.05;
      this.notas.forEach((n, i) => {
        audio.tocar(n.midi, 0.6, t0 + i * paso, paso * 1.3);
        this.golpes.set(n, performance.now() / 1000 + 0.05 + i * paso);
      });
    }

    async activar() {
      await PS.cargarThree();
      if (!this.e) this._crear();
      this.e.activar(() => this._cuadro());
    }

    pausar() {
      this.e?.pausar();
    }

    _crear() {
      const e = (this.e = new PS.Escena(this.raiz.querySelector('.escena'), { radio: 26, giro: 0.25, altura: 0.42, centro: [0, 3.6, -1] }));
      e.render.domElement.setAttribute('aria-label', 'Pentagrama en tres dimensiones unido a las teclas');
      this.teclas = e.teclado(41, 79);
      e.alTocar = async ({ userData: { midi, nota } }) => {
        const n = nota || this.notas.find((x) => x.midi === midi);
        if (n) {
          this.golpes.set(n, performance.now() / 1000);
          this._explicar(n);
        } else this._decir(PS.notas.nombre(midi, 'latino'), 'Esta tecla no está entre las notas dibujadas.');
        await this.motor.audio.despertar();
        this.motor.audio.tocar(midi ?? n.midi, 0.6, this.motor.audio.ahora() + 0.01, 1.2);
      };
      this.adornos = [];
      this._decorar();
    }

    _explicar({ midi, mano }) {
      this._decir(`${PS.notas.nombre(midi, 'latino')} · ${PS.notas.nombre(midi)}`, `Se escribe en: ${lugarEscrito(midi, mano)}. ${PS.pistaTecla(midi)}.`);
    }

    _decorar() {
      const { THREE } = g;
      this.adornos.forEach((o) => { this.e.escena.remove(o); o.material?.map?.dispose(); o.material?.dispose(); });
      this.adornos = [];
      const poner = (o, x, y, z) => { o.position.set(x, y, z); this.e.escena.add(o); this.adornos.push(o); return o; };
      const Z = -4.2;
      const xs = [...this.teclas.values()].map((t) => t.x);
      const [x0, x1] = [Math.min(...xs) - 1, Math.max(...xs) + 1];
      for (const mano of ['L', 'R']) {
        if (!this.manos.includes(mano)) continue;
        for (const m of LINEAS[mano]) poner(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: 0xc9d0da })), (x0 + x1) / 2, alto(m), Z);
        const s = this.e.letrero(mano === 'R' ? 'Clave de Sol' : 'Clave de Fa', { color: mano === 'R' ? '#ff9f1c' : '#00d2ff', alto: 0.85 });
        poner(s, mano === 'R' ? x0 + s.scale.x / 2 : x1 - s.scale.x / 2, alto(LINEAS[mano][4]) + 0.75 - (mano === 'L' ? 1.9 : 0), Z);
      }
      for (const [m, t] of this.teclas) {
        const n = this.notas.find((x) => x.midi === m);
        t.malla.material.color.set(n ? COLOR[n.mano] : t.negra ? 0x15181e : 0xe9ebee);
      }
      const esfera = new THREE.SphereGeometry(0.27, 18, 14);
      this.bolas = this.notas.map((n) => {
        const { x } = this.teclas.get(n.midi);
        const y = alto(n.midi);
        const color = COLOR[n.mano];
        const bola = poner(new THREE.Mesh(esfera, new THREE.MeshBasicMaterial({ color })), x, y, Z);
        bola.scale.set(1.25, 0.8, 0.8);
        bola.userData = { nota: n, midi: n.midi };
        // Fuera de las cinco líneas, su propia línea adicional.
        const k = grado(n.midi) - grado(LINEAS[n.mano][0]);
        if ((k < -1 || k > 9) && k % 2 === 0) poner(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: 0xc9d0da })), x, y, Z);
        const haz = poner(new THREE.Mesh(new THREE.BoxGeometry(0.05, y, 0.05), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })), x, y / 2, Z);
        const pie = poner(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 6.4), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })), x, 0.06, Z + 3.2);
        const s = poner(this.e.letrero(PS.notas.nombre(n.midi).replace(/\d/, ''), { alto: 0.62 }), x - 0.02, y + 0.6, Z + 0.1);
        return { n, bola, haz, pie, s };
      });
      this.e.tocables = [...this.bolas.map((b) => b.bola), ...[...this.teclas.values()].map((t) => t.malla)];
    }

    _cuadro() {
      const ahora = performance.now() / 1000;
      for (const { n, bola, haz, pie } of this.bolas) {
        const d = ahora - (this.golpes.get(n) ?? -9);
        const k = d >= 0 && d < 0.55 ? 1 - d / 0.55 : 0;
        if (k && this.ultima !== n) { this.ultima = n; this._explicar(n); }
        bola.scale.set(1.25 + k * 0.7, 0.8 + k * 0.5, 0.8 + k * 0.5);
        haz.material.opacity = pie.material.opacity = 0.4 + k * 0.6;
        haz.scale.x = haz.scale.z = 1 + k * 2.5;
        const t = this.teclas.get(n.midi);
        t.malla.position.y = t.malla.userData.y - k * 0.28;
      }
    }
  }
  PS.lugarEscrito = lugarEscrito;
  PS.Pentagrama3D = Pentagrama3D;
})(globalThis);
