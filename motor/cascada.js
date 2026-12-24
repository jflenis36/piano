// Canal de barras que caen hacia su tecla, con nombre de nota y dedo dentro.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const COLOR = { L: ['#00d2ff', '#0aa9d0', '#04222b'], R: ['#ff9f1c', '#d98312', '#2b1900'] };

  class Cascada {
    constructor(lienzo, teclado) {
      this.lienzo = lienzo;
      this.teclado = teclado;
      this.ctx = lienzo.getContext('2d');
    }

    preparar(cartucho, mapa) {
      this.cartucho = cartucho;
      this.mapa = mapa;
      // Escala vertical: que en la nota corta típica quepa su nombre, sin perder anticipación.
      const cortas = cartucho.notas.map((n) => n.duracion).sort((a, b) => a - b);
      this.tipica = cortas[Math.floor(cortas.length * 0.1)] || 1;
      this.etiquetas = new Map(cartucho.notas.map((n) => [n, n.escrita ? n.escrita.replace(/-?\d$/, '').replace(/#/g, '♯').replace(/b/g, '♭') : PS.notas.nombre(n.midi).replace(/\d$/, '')]));
    }

    dibujar(posicion, manos) {
      const { lienzo, ctx } = this;
      const w = lienzo.clientWidth;
      const h = lienzo.clientHeight;
      if (!w || !h || !this.cartucho || !posicion) return;
      const dpr = Math.min(2, g.devicePixelRatio || 1);
      if (lienzo.width !== Math.round(w * dpr) || lienzo.height !== Math.round(h * dpr)) {
        lienzo.width = Math.round(w * dpr);
        lienzo.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const { lineal, a, b, vuelta, suena } = posicion;
      this.suena = suena;
      const px = Math.max(h / 6, Math.min(h / 2.2, 32 / this.tipica));
      const largo = b - a;
      const y = (t) => h - (t - lineal) * px;

      // Carriles: una línea por octava y las negras sombreadas.
      for (let m = PS.notas.PRIMERA; m <= PS.notas.ULTIMA; m++) {
        const l = this.teclado.lugar(m);
        if (l.x > w || l.x + l.ancho < 0) continue;
        if (l.negra) {
          ctx.fillStyle = 'rgba(0,0,0,.22)';
          ctx.fillRect(l.x, 0, l.ancho, h);
        } else if (m % 12 === 0 || m % 12 === 5) {
          ctx.fillStyle = m % 12 ? 'rgba(255,255,255,.035)' : 'rgba(255,255,255,.1)';
          ctx.fillRect(l.x, 0, 1, h);
        }
      }

      // Con bucle se dibuja también la vuelta siguiente, para no perder la anticipación.
      const vueltas = suena && this.repite ? [vuelta, vuelta + 1] : [vuelta];
      ctx.font = '12px system-ui';
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      for (const v of vueltas) {
        const base = v * largo - a;
        for (const c of this.mapa) {
          if (c.inicio < a || c.inicio >= b) continue;
          for (let t = 0; t < c.duracion; t += 4 / c.tipo[1]) {
            const yy = y(c.inicio + t + base);
            if (yy < 0 || yy > h) continue;
            ctx.fillStyle = t ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.2)';
            ctx.fillRect(0, yy, w, 1);
            if (!t) {
              ctx.fillStyle = '#8d97a8';
              ctx.fillText(String(c.numero), 6, yy - 5);
            }
          }
        }
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const negras of [false, true]) {
        for (const v of vueltas) {
          const base = v * largo - a;
          for (const n of this.cartucho.notas) {
            if (n.inicio < a || n.inicio >= b || PS.notas.esNegra(n.midi) !== negras) continue;
            const abajo = y(n.inicio + base);
            const arriba = y(Math.min(n.inicio + n.duracion, b) + base);
            if (abajo < 0 || arriba > h) continue;
            this._barra(n, arriba, abajo, h, manos[n.mano]);
          }
        }
      }
      ctx.fillStyle = '#ff4d5e';
      ctx.fillRect(0, h - 2, w, 2);
    }

    _barra(n, arriba, abajo, h, activa) {
      const { ctx } = this;
      const l = this.teclado.lugar(n.midi);
      const [clara, oscura, tinta] = COLOR[n.mano];
      const x = l.x + 1.5;
      const w = l.ancho - 3;
      const alto = Math.max(4, abajo - arriba - 2);
      const sonando = this.suena && abajo >= h && arriba < h;
      ctx.globalAlpha = activa ? 1 : 0.16;
      ctx.fillStyle = l.negra ? oscura : clara;
      ctx.beginPath();
      ctx.roundRect(x, arriba + 1, w, alto, Math.min(5, alto / 2));
      ctx.fill();
      if (sonando && activa) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      if (activa && alto >= 13) {
        // El texto se queda dentro de la parte visible de la barra.
        const pie = Math.min(abajo - 2, h - 4);
        const cabe = pie - Math.max(arriba, 0);
        const nombre = this.etiquetas.get(n);
        const letra = Math.min(17, Math.max(10, w * (nombre.length > 1 ? 0.52 : 0.62)));
        ctx.fillStyle = tinta;
        if (n.dedo && cabe >= letra * 2.3) {
          ctx.font = `700 ${letra}px system-ui`;
          ctx.fillText(nombre, x + w / 2, pie - letra * 1.72);
          ctx.font = `600 ${letra * 0.95}px system-ui`;
          ctx.fillText(n.dedo, x + w / 2, pie - letra * 0.68);
        } else if (cabe >= 12) {
          const linea = n.dedo ? `${nombre} ${n.dedo}` : nombre;
          let t = Math.min(letra, cabe * 0.85);
          ctx.font = `700 ${t}px system-ui`;
          const medida = ctx.measureText(linea).width;
          if (medida > w - 2) ctx.font = `700 ${(t = (t * (w - 2)) / medida)}px system-ui`;
          ctx.fillText(linea, x + w / 2, pie - Math.min(cabe / 2, letra * 0.8));
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  PS.Cascada = Cascada;
})(globalThis);
