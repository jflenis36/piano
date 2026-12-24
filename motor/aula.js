// Aula: recorre una lección del currículo en seis pasos. Los pasos se abren en cualquier orden.
// Terminar la comprobación completa la lección; el dominio lo decide motor/aprendizaje.js con evidencias de varios días.
(function (g) {
  const PS = (g.PianoStudio = g.PianoStudio || {});
  const PASOS = [['comprender', 'Comprender'], ['explorar', 'Ver y oír'], ['guiada', 'Con ayuda'], ['sola', 'Sin ayuda'], ['aplicar', 'Al piano'], ['comprobar', 'Comprobar']];
  const REMEDIO = {
    conceptual: 'Fallaste sobre todo en ideas. Vuelve a «Comprender» y explica el patrón con tus palabras.',
    auditivo: 'Fallaste sobre todo de oído. Canta por dentro antes de responder y usa «Ver y oír».',
    visual: 'Fallaste sobre todo leyendo. Busca un faro y cuenta desde ahí, sin prisa.',
    ritmico: 'Fallaste sobre todo en el ritmo. Cuenta en voz alta y marca el pulso con el pie.',
    ejecucion: 'Fallaste sobre todo al tocar. Baja la velocidad y revisa la mano.',
  };
  const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const mezclar = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

  // Competencia que evalúa cada práctica: la indicada o la primera de la lección que usa ese tipo de reto.
  PS.competenciaDe = (l, [tipo, , comp]) => comp || l.comp.find((c) => PS.competencias.get(c).retos.some((r) => r[0] === tipo)) || l.comp[0];

  // n preguntas distintas a partir de la lista de prácticas de una lección.
  PS.armarPractica = (l, lista, n) => {
    const vistas = new Set();
    const salida = [];
    for (let k = 0; k < n * 4 && salida.length < n; k++) {
      const p = lista[k % lista.length];
      const comp = PS.competenciaDe(l, p);
      let reto;
      if (p[0] === 'concepto') {
        const [q] = mezclar(PS.preguntasDe(comp).filter((x) => x[0] === l.id && !vistas.has(`${x[0]}#${x[1]}`)));
        if (!q) continue;
        reto = PS.retoConcepto(...q);
      } else reto = PS.generarReto(p);
      const clave = reto.tipo === 'concepto' ? reto.item : `${reto.tipo}:${reto.item}`;
      if (vistas.has(clave)) continue;
      vistas.add(clave);
      salida.push({ comp, reto });
    }
    return salida;
  };
  // Comprobación: ideas de la lección y casos nuevos, mezclados.
  PS.armarComprobacion = (l, n = 8) => {
    const ideas = mezclar(l.preguntas.map((q, k) => ({ comp: q[4] || l.comp[0], reto: PS.retoConcepto(l.id, k, q) })));
    const casos = PS.armarPractica(l, l.sola.filter((p) => p[0] !== 'concepto').length ? l.sola.filter((p) => p[0] !== 'concepto') : l.sola, 4);
    const usa = casos.filter((c) => c.reto.tipo !== 'concepto');
    return mezclar([...ideas.slice(0, Math.max(3, n - usa.length)), ...usa]).slice(0, n);
  };

  class Aula {
    // alAplicar(uso, leccion): abre el ejercicio, la obra, el gimnasio o el cuaderno que pide la lección.
    constructor({ motor, escenario, entrenador, marcoTeclado, alAplicar }) {
      Object.assign(this, { motor, escenario, entrenador, marcoTeclado, alAplicar });
      const raiz = (this.raiz = document.createElement('div'));
      raiz.className = 'aula';
      raiz.innerHTML = `
        <nav class="pasos" aria-label="Pasos de la lección">${PASOS.map(([id, t], i) => `<button type="button" data-paso="${id}"><i>${i + 1}</i>${t}</button>`).join('')}</nav>
        <div class="a-estudio teoria"><article class="tarjeta leccion"><div class="texto-leccion"></div><div class="fila pie-leccion"></div></article></div>
        <div class="sitio-teclado a-teclado"></div>
        <div class="a-practica"></div>
        <div class="a-mensaje"></div>`;
      this.$ = (s) => raiz.querySelector(s);
      raiz.querySelectorAll('[data-paso]').forEach((b) => { b.onclick = () => this.ir(b.dataset.paso); });
    }

    // opciones: { paso, alTerminar({ bien, n }) , cierre: rótulo del botón final, alCerrar }
    abrir(l, { paso, alTerminar, alCerrar, cierre = 'Volver al currículo', demostrar = false } = {}) {
      this.salir();
      Object.assign(this, { l, alTerminar, alCerrar, cierre, demostrar });
      const van = this.motor.aprendizaje.verLeccion(l.id).pasos;
      this.ir(paso || (demostrar ? 'comprobar' : PASOS.find(([p]) => !van.includes(p))?.[0] || 'comprender'));
    }

    salir() {
      this.entrenador.desactivar();
      this.escenario.pausar();
      this.motor.detener();
      this.paso = null;
    }

    _hecho(paso) {
      const f = this.motor.aprendizaje.leccion(this.l.id);
      if (!f.pasos.includes(paso)) f.pasos.push(paso);
      this.motor.progreso.guardar();
      this._barra();
    }

    _barra() {
      const { pasos } = this.motor.aprendizaje.verLeccion(this.l.id);
      this.raiz.querySelectorAll('[data-paso]').forEach((b) => {
        if (b.dataset.paso === this.paso) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
        b.classList.toggle('hecho', pasos.includes(b.dataset.paso));
      });
    }

    ir(paso) {
      this.salir();
      this.paso = paso;
      const estudio = paso === 'comprender' || paso === 'explorar';
      this.$('.a-estudio').hidden = !estudio;
      this.$('.a-teclado').hidden = paso !== 'explorar';
      this.$('.a-practica').hidden = estudio || paso === 'aplicar';
      this.$('.a-mensaje').hidden = paso !== 'aplicar';
      this._barra();
      this[`_${paso}`]();
    }

    _siguiente(paso) {
      return PASOS[PASOS.findIndex(([p]) => p === paso) + 1]?.[0];
    }

    // --- 1. Comprender ---
    _comprender() {
      const { l } = this;
      const { aprendizaje } = this.motor;
      aprendizaje.introducir(l.comp);
      const antes = [...new Set(l.comp.flatMap((c) => PS.competencias.get(c).requiere))].filter((c) => !l.comp.includes(c) && !aprendizaje.listo(c));
      const p = (t) => PS.conGlosario(t);
      this.$('.texto-leccion').innerHTML = `
        <h2>${seguro(l.titulo)}</h2>
        <div class="proposito"><p><b>Qué vas a aprender.</b> ${p(l.meta)}</p><p><b>Para qué sirve.</b> ${p(l.porque)}</p></div>
        ${antes.length ? `<p class="aviso-previo">Te ayudará tener firme: ${antes.map((c) => seguro(PS.competencias.get(c).titulo.toLowerCase())).join('; ')}. Puedes seguir igual.</p>` : ''}
        ${l.resumen ? `<h3 class="parte">La idea desde cero</h3>${l.resumen.map((s) => `<h3>${seguro(s.titulo)}</h3><p>${p(s.texto)}</p>`).join('')}<h3 class="parte">Un paso más</h3>` : ''}
        ${l.secciones.map(([t, x]) => `<h3>${seguro(t)}</h3><p>${p(x)}</p>`).join('')}
        <div class="patron"><h3>El patrón</h3><p>${p(l.patron)}</p></div>
        <h3 class="parte">Hasta dónde vale</h3>
        ${l.matices.map(([k, x]) => `<p class="matiz"><b>${PS.matices[k]}</b> ${p(x)}</p>`).join('')}`;
      this.$('.texto-leccion').scrollTop = 0;
      this._pie([['Ya lo sé: demostrarlo', () => { this.demostrar = true; this.ir('comprobar'); }], ['Verlo y oírlo', () => { this._hecho('comprender'); this.ir('explorar'); }, 'principal']]);
      this._escena();
    }

    // --- 2. Ver y oír ---
    _explorar() {
      const { l, motor } = this;
      this.$('.texto-leccion').innerHTML = `
        <h2>Ver y oír</h2>
        ${l.ejemplos.length ? `<h3>Escucha</h3><p class="tenue">Las teclas se encienden abajo mientras suenan.</p><div class="ejemplos">${l.ejemplos.map(([t], k) => `<button type="button" data-oir="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>${seguro(t)}</button>`).join('')}</div>` : ''}
        ${l.pruebas.length ? `<div class="pruebas"><h3>Míralo en 3D</h3>${l.pruebas.map((x, k) => `<button type="button" data-prueba="${k}">${seguro(x.rotulo)}</button>`).join('')}</div>` : ''}
        ${l.explora ? `<h3>Explora</h3><p>${PS.conGlosario(l.explora)}</p>` : ''}`;
      this.$('.texto-leccion').scrollTop = 0;
      this.$('.a-teclado').append(this.marcoTeclado);
      motor.teclado.ampliar(false);
      motor.teclado.rotular(motor.progreso.datos.ajustes.nombres || 'letra');
      const probar = () => { motor.aprendizaje.explorar(l.comp); this._hecho('explorar'); };
      this.raiz.querySelectorAll('.texto-leccion [data-oir]').forEach((b) => {
        b.onclick = () => {
          const [, texto, bpm] = l.ejemplos[b.dataset.oir];
          motor.sonar(PS.secuencia(texto, bpm));
          probar();
        };
      });
      this.raiz.querySelectorAll('.texto-leccion [data-prueba]').forEach((b) => {
        b.onclick = () => {
          const { rotulo, titulo, texto, ...cambio } = l.pruebas[b.dataset.prueba];
          motor.detener();
          this.escenario.mostrar({ ...(cambio.tipo ? {} : l.escena), ...cambio, ...(titulo ? { titulo, texto } : {}) });
          this.escenario.oir();
          this.raiz.querySelectorAll('.texto-leccion [data-prueba]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          probar();
        };
      });
      this._pie([['Practicar con ayuda', () => { probar(); this.ir('guiada'); }, 'principal']]);
      this._escena();
    }

    _escena() {
      this.escenario.mudar(this.$('.a-estudio'), false);
      this.escenario.mostrar(this.l.escena);
      this.escenario.activar();
    }

    _pie(botones) {
      this.$('.pie-leccion').replaceChildren(...this._botones(botones));
    }

    _botones(lista) {
      return lista.map(([t, fn, clase = '']) => Object.assign(document.createElement('button'), { type: 'button', textContent: t, className: clase, onclick: fn }));
    }

    // --- 3, 4 y 6: preguntas ---
    _preguntar(preguntas, guiada, alTerminar) {
      this.$('.a-practica').hidden = false;
      this.$('.a-mensaje').hidden = true;
      this.$('.a-practica').append(this.entrenador.raiz);
      this.entrenador.empezar({ preguntas, guiada, alTerminar });
    }

    _guiada() {
      this._preguntar(PS.armarPractica(this.l, this.l.guiada, 6), true, ({ bien, n }) => {
        this._hecho('guiada');
        this._mensaje(`${bien} de ${n} a la primera`, bien / n >= 0.7 ? 'Ya reconoces el patrón. Ahora sin pistas ni nombres en las teclas.' : 'Vas entendiendo. Haz otra ronda con casos nuevos antes de quitar la ayuda.',
          [['Otra ronda con ayuda', () => this.ir('guiada'), bien / n >= 0.7 ? '' : 'principal'], ['Probar sin ayuda', () => this.ir('sola'), bien / n >= 0.7 ? 'principal' : '']]);
      });
    }

    _sola() {
      this._preguntar(PS.armarPractica(this.l, this.l.sola, 8), false, ({ bien, n, peor }) => {
        this._hecho('sola');
        const bueno = bien / n >= 0.75;
        this._mensaje(`${bien} de ${n} sin ayuda`, bueno ? 'Lo haces por tu cuenta. Llévalo al piano.' : REMEDIO[peor] || 'Todavía no está firme, y es normal. Repite con casos nuevos.',
          [['Volver a la explicación', () => this.ir('comprender')], ['Otra ronda', () => this.ir('sola'), bueno ? '' : 'principal'], ['Llevarlo al piano', () => this.ir('aplicar'), bueno ? 'principal' : '']]);
      });
    }

    // --- 5. Al piano ---
    _aplicar() {
      const { l } = this;
      const u = l.aplica;
      const caja = this.$('.a-mensaje');
      const nombre = u && (u.ejercicio || u.obra) ? PS.cartuchos.get(u.ejercicio || u.obra).titulo : { sniper: 'Sniper Táctil', lectura: 'Lectura a primera vista', oido: 'Oído Interno', improvisa: 'Improvisación' }[u?.gimnasio] || (u?.cuaderno ? 'Cuaderno de ideas' : '');
      caja.innerHTML = `<div class="tarjeta"><h2>Llévalo a tu Yamaha</h2><p>${PS.conGlosario(l.piano)}</p>
        ${u ? `<div class="uso"><h3>${seguro(nombre)}</h3><p>${seguro(u.texto)}</p></div>` : ''}
        <p class="tenue">Sin cable la app no te oye, así que esto queda anotado como exploración, no como prueba de dominio.</p><div class="fila"></div></div>`;
      caja.querySelector('.fila').append(...this._botones([
        ...(u ? [[`Abrir ${nombre}`, () => { this._hecho('aplicar'); this.motor.aprendizaje.explorar(l.comp); this.alAplicar(u, l); }]] : []),
        ['Ya lo toqué: comprobar', () => { this._hecho('aplicar'); this.motor.aprendizaje.explorar(l.comp); this.ir('comprobar'); }, 'principal'],
      ]));
    }

    // --- 6. Comprobar ---
    _comprobar() {
      const { l, demostrar } = this;
      this._preguntar(PS.armarComprobacion(l), false, ({ bien, n, peor }) => {
        const { aprendizaje } = this.motor;
        this._hecho('comprobar');
        const logro = bien / n;
        const f = aprendizaje.leccion(l.id);
        const demostrada = demostrar && logro >= 0.875;
        // Un intento de «ya lo sé» que no llega no completa la lección: solo muestra por dónde seguir.
        const completa = demostrada || (!demostrar && logro >= 0.6);
        if (completa) aprendizaje.completar(l.id, { mejor: Math.max(f.mejor || 0, logro), ultima: logro, ...(demostrada ? { demostrada: true } : {}) });
        this.demostrar = false;
        const vuelve = Math.min(...l.comp.map((c) => aprendizaje.ver(c).prox ?? 99));
        const cuando = vuelve < 99 ? ` Volverá a tus repasos ${vuelve <= 0 ? 'hoy' : vuelve === 1 ? 'mañana' : `en ${vuelve} días`}.` : '';
        const estados = l.comp.map((c) => `<li>${seguro(PS.competencias.get(c).titulo)}: <b>${PS.estadosAprendizaje[aprendizaje.ver(c).estado]}</b></li>`).join('');
        this._mensaje(`${bien} de ${n}`, completa ? `${demostrada ? 'Demostraste que ya lo sabías.' : 'Lección completada.'} Completar no es dominar: el dominio llega al recordarlo en días distintos.${cuando}` : REMEDIO[peor] || 'Aún hay dudas. Repasa la explicación y prueba con preguntas nuevas.', [
          ['Repasar la explicación', () => this.ir('comprender')], ['Comprobar otra vez', () => this.ir('comprobar'), completa ? '' : 'principal'],
          ...(completa ? [[this.cierre, () => this.alCerrar?.({ bien, n }), 'principal']] : []),
        ], `<ul class="estados">${estados}</ul>`);
        if (completa) this.alTerminar?.({ bien, n });
      });
    }

    _mensaje(titulo, texto, botones, extra = '') {
      this.$('.a-practica').hidden = true;
      const caja = this.$('.a-mensaje');
      caja.hidden = false;
      caja.innerHTML = `<div class="tarjeta"><h2>${seguro(titulo)}</h2><p>${seguro(texto)}</p>${extra}<div class="fila"></div></div>`;
      caja.querySelector('.fila').append(...this._botones(botones));
    }
  }

  PS.remedios = REMEDIO;
  PS.pasosLeccion = PASOS;
  PS.Aula = Aula;
})(globalThis);
