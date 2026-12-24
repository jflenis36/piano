// Formación: teoría, dominio, repaso, migración, currículo y análisis. Ejecutar con: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
for (const m of ['notas', 'teoria', 'transporte', 'progreso', 'aprendizaje', 'cartuchos', 'midi_archivo', 'digitacion', 'generador', 'analisis', 'arreglos', 'glosario', 'retos', 'curriculo', 'cuaderno', 'aula', 'tablero']) require(`../motor/${m}.js`);
const PS = globalThis.PianoStudio;
require('../curriculo/competencias.js');
for (let i = 1; i <= 18; i++) require(`../curriculo/etapa_${String(i).padStart(2, '0')}.js`);
require('../cartuchos/indice.js');
const obras = new Map();
const { registrar } = PS;
PS.registrar = (c) => obras.set(c.id, c);
for (const f of PS.indice) require(`../cartuchos/${f}`);
PS.registrar = registrar;
PS.cartuchos = obras;
PS.unirCurriculo(new Map([...obras.values()].filter((c) => c.dia).map((c) => [c.dia, c])));

const memoria = (d = {}) => ({ d, getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } });
const CLAVE = 'pianoStudio.progreso';
const alumno = () => {
  const reloj = { dia: 1 };
  const hoy = () => new Date(2026, 0, reloj.dia, 20);
  return { reloj, a: new PS.Aprendizaje(new PS.Progreso(memoria(), hoy), PS.competencias, hoy) };
};
let caso = 0;
const ronda = (a, id, { n = 10, ok = n, ayuda = false } = {}) => {
  const tipos = [...new Set(PS.competencias.get(id).retos.map((r) => r[0]))];
  for (let i = 0; i < n; i++) a.responder(id, { ok: i < ok, ayuda, tipo: tipos[i % tipos.length], item: `caso${caso++}` });
  if (!ayuda) a.cerrarSesion(id, { ok, n });
};
const estado = (a, id) => PS.estadosAprendizaje[a.ver(id).estado];

test('el currículo tiene 18 etapas, cubre los 30 días y no tiene errores', () => {
  assert.equal(PS.etapas.size, 18);
  assert.deepEqual(PS.revisarCurriculo(), []);
  for (let d = 1; d <= 30; d++) assert.ok(PS.leccionDelDia(d), `día ${d}`);
});

test('cada competencia tiene una lección y cada área tiene contenido', () => {
  const vistas = new Set([...PS.lecciones.values()].flatMap((l) => l.comp));
  for (const [id, c] of PS.competencias) {
    assert.ok(vistas.has(id), id);
    assert.ok(PS.areas[c.area], c.area);
    for (const r of c.requiere) assert.ok(PS.competencias.has(r), `${id} pide ${r}`);
  }
  assert.equal(new Set([...PS.competencias.values()].map((c) => c.area)).size, Object.keys(PS.areas).length);
});

test('todos los retos generados tienen una respuesta válida y sin opciones repetidas', () => {
  const pedidos = [...[...PS.lecciones.values()].flatMap((l) => [...l.guiada, ...l.sola]), ...[...PS.competencias.values()].flatMap((c) => c.retos)];
  const tipos = new Set();
  for (const [tipo, params] of pedidos) {
    if (tipo === 'concepto') continue;
    tipos.add(tipo);
    for (let i = 0; i < 25; i++) {
      const { respuesta: a } = PS.generarReto([tipo, params]);
      if (a.modo === 'opciones') {
        assert.ok(a.opciones.length >= 2 && a.correcta >= 0 && a.correcta < a.opciones.length, tipo);
        assert.equal(new Set(a.opciones.map((x) => JSON.stringify(x))).size, a.opciones.length, tipo);
      } else if (a.modo === 'teclas') for (const m of a.metas) assert.ok(m >= 36 && m <= 96, `${tipo}: ${m}`);
    }
  }
  assert.deepEqual([...tipos].sort(), [...PS.tiposDeReto].filter((t) => t !== 'concepto').sort());
});

test('el dominio exige días distintos y recuerdo a largo plazo; nunca una sola sesión', () => {
  const { a, reloj } = alumno();
  assert.equal(estado(a, 'semitonos'), 'No iniciado');
  a.introducir(['semitonos']);
  assert.equal(estado(a, 'semitonos'), 'Introducido');
  ronda(a, 'semitonos', { n: 4, ayuda: true });
  assert.equal(estado(a, 'semitonos'), 'Practicado con ayuda');
  ronda(a, 'semitonos', { n: 40 });
  assert.equal(estado(a, 'semitonos'), 'Practicado sin ayuda');
  reloj.dia = 2;
  ronda(a, 'semitonos');
  assert.equal(estado(a, 'semitonos'), 'En consolidación');
  reloj.dia = 5;
  ronda(a, 'semitonos');
  assert.notEqual(estado(a, 'semitonos'), 'Dominado');
  reloj.dia = 12;
  ronda(a, 'semitonos');
  assert.equal(estado(a, 'semitonos'), 'Dominado');
  reloj.dia = 200;
  assert.equal(estado(a, 'semitonos'), 'Requiere repaso');
  assert.deepEqual(a.porRepasar(), ['semitonos']);
});

test('con pistas no se avanza más allá de «con ayuda» y lo que falla vuelve mañana', () => {
  const { a } = alumno();
  ronda(a, 'triadas', { n: 40, ayuda: true });
  assert.equal(estado(a, 'triadas'), 'Practicado con ayuda');
  ronda(a, 'intervalos', { n: 10, ok: 3 });
  assert.equal(a.ficha('intervalos').prox, a.dia + 1);
});

test('el repaso se aleja solo cuando toca', () => {
  const { a, reloj } = alumno();
  const esperas = [];
  for (let k = 0; k < 4; k++) {
    ronda(a, 'clave_sol');
    const f = a.ficha('clave_sol');
    esperas.push(f.prox - a.dia);
    ronda(a, 'clave_sol');
    assert.equal(f.prox - a.dia, esperas.at(-1), 'repetir el mismo día no adelanta el repaso');
    reloj.dia += esperas.at(-1);
  }
  assert.deepEqual(esperas, PS.intervalosRepaso.slice(0, 4));
});

test('la autoevaluación nunca llega a «Dominado»; lo medido por USB-MIDI sí', () => {
  const tocar = (fuente, id = 'cinco_dedos') => {
    const { a, reloj } = alumno();
    for (const d of [1, 2, 3, 10, 11, 12, 20]) {
      reloj.dia = d;
      a.tocar([id], { valor: 1, fuente, obra: `obra_${d % 3}` });
    }
    return [estado(a, id), a.ver(id).declarado];
  };
  assert.deepEqual(tocar('propia'), ['En consolidación', true]);
  assert.deepEqual(tocar('midi'), ['Dominado', false]);
  assert.equal(tocar('midi', 'improvisacion')[0], 'En consolidación');
});

test('una ejecución sin valor medido se rechaza en vez de guardarse', () => {
  const { a } = alumno();
  for (const valor of [undefined, NaN, 2]) assert.throws(() => a.tocar(['cinco_dedos'], { valor, fuente: 'midi', obra: 'x' }));
  assert.equal(estado(a, 'cinco_dedos'), 'No iniciado');
});

const viejo = {
  version: 1, nivel: 1, dias: { '2026-01-02': { segundos: 600, notas: 50 } }, cartuchos: { x: { veces: 2, mejor: 0.9 } },
  ajustes: { nombres: 'latino' }, secciones: { s: { L: 2, R: 1, LR: 0 } }, ruta: { dias: { 1: { hechos: [1, 2, 3, 4, 5], avance: {} }, 2: { hechos: [1], avance: {} } } },
};

test('el progreso del esquema 1 se migra sin perder nada y deja copia', () => {
  const texto = JSON.stringify(viejo);
  const m = memoria({ [CLAVE]: texto });
  const { datos } = new PS.Progreso(m);
  assert.equal(datos.version, 2);
  for (const k of ['nivel', 'dias', 'cartuchos', 'ajustes', 'secciones', 'ruta']) assert.deepEqual(datos[k], viejo[k], k);
  assert.deepEqual(datos.porMigrar, [1]);
  assert.deepEqual(datos.aprendizaje.competencias, {}, 'no se inventa dominio');
  assert.equal(m.d[`${CLAVE}.v1`], texto);
  assert.deepEqual(new PS.Progreso(m).datos, datos);
});

test('sin espacio para la copia, el progreso se conserva y lo ilegible no se pisa', () => {
  const lleno = (texto) => {
    const m = memoria({ [CLAVE]: texto });
    const { setItem } = m;
    m.setItem = (k, v) => { if (k !== CLAVE) throw new Error('lleno'); setItem(k, v); };
    return m;
  };
  assert.deepEqual(new PS.Progreso(lleno(JSON.stringify(viejo))).datos.ruta, viejo.ruta);
  const roto = lleno('{roto');
  const p = new PS.Progreso(roto);
  p.fijarNivel(3);
  assert.equal(roto.d[CLAVE], '{roto');
});

test('la copia de seguridad va y vuelve, acepta las antiguas y rechaza las ajenas', () => {
  const p = new PS.Progreso(memoria());
  p.fijarNivel(4);
  const copia = p.exportar([{ id: 'mi_obra' }]);
  const m = memoria();
  const q = new PS.Progreso(m);
  q.fijarNivel(1);
  assert.deepEqual(q.importar(copia), [{ id: 'mi_obra' }]);
  assert.equal(q.datos.nivel, 4);
  assert.equal(JSON.parse(m.d[`${CLAVE}.anterior`]).nivel, 1);
  assert.equal(q.importar(JSON.stringify(viejo)), null);
  assert.equal(q.datos.nivel, 1);
  for (const mala of ['', '[]', '{"version":2}', '{"respaldo":"conservatorio","progreso":{}}', JSON.stringify({ ...viejo, version: 9 })]) assert.throws(() => q.importar(mala));
  assert.equal(q.datos.nivel, 1);
});

test('el análisis separa lo leído de lo estimado y acierta en obras conocidas', () => {
  const bach = PS.analizar(obras.get('cancion_preludio_bach'));
  assert.match(JSON.stringify(bach.estimado), /Do mayor/);
  assert.doesNotMatch(JSON.stringify(bach.leido), /Do mayor/);
  for (const c of obras.values()) if (c.tipo === 'cancion' && !c.pendiente) assert.ok(PS.competenciasDePieza(c).length, c.id);
});

test('las transformaciones del cuaderno son las musicales', () => {
  const n = [60, 64, 67].map((midi, i) => ({ midi, inicio: i, duracion: 1 }));
  const midis = (cual) => PS.transformar(n, cual, 4).map((x) => x.midi);
  assert.deepEqual(midis('secuencia'), [62, 65, 69]);
  assert.deepEqual(midis('inversion'), [60, 57, 53]);
  assert.deepEqual(midis('retrogradacion'), [67, 64, 60]);
  assert.deepEqual(PS.transformar(n, 'aumentacion', 4).map((x) => x.inicio), [0, 2, 4]);
  assert.deepEqual(PS.cuantizar([{ midi: 60, inicio: 0.04, duracion: 0.93 }, { midi: 62, inicio: 1.1, duracion: 2 }], 4), [{ midi: 60, inicio: 0, duracion: 1 }, { midi: 62, inicio: 1, duracion: 2 }]);
});

test('el juez de ritmo tolera poco y no regala aciertos', () => {
  const pide = [0, 0.5, 1, 1.5];
  assert.ok(PS.juzgarRitmo([0.03, 0.52, 0.98, 1.55], pide).ok);
  assert.ok(!PS.juzgarRitmo([0, 0.5], pide).ok);
  assert.ok(!PS.juzgarRitmo([0, 0.25, 0.5, 0.75, 1, 1.25, 1.5], pide).ok);
});
