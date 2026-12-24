// Ejecutar con: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
for (const m of ['notas', 'transporte', 'progreso', 'cartuchos', 'midi', 'midi_archivo', 'digitacion', 'arreglos', 'evaluador', 'generador', 'glosario']) require(`../motor/${m}.js`);
const PS = globalThis.PianoStudio;

const memoria = (inicial = {}) => {
  const d = { ...inicial };
  return { d, getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
};

test('61 teclas: 36 blancas y 25 negras, de C2 a C7', () => {
  const t = PS.notas.geometria();
  assert.equal(t.length, 61);
  assert.equal(t.filter((k) => !k.negra).length, 36);
  assert.equal(PS.notas.nombre(t[0].midi), 'C2');
  assert.equal(PS.notas.nombre(t.at(-1).midi), 'C7');
});

test('nombres y frecuencias conocidas', () => {
  assert.equal(PS.notas.nombre(60, 'latino'), 'Do4');
  assert.equal(PS.notas.frecuencia(69), 440);
  assert.ok(Math.abs(PS.notas.frecuencia(60) - 261.6256) < 0.001);
});

test('los cambios de compás mueven los inicios', () => {
  const m = PS.notas.mapaCompases([4, 4], 4, [{ compas: 2, tipo: [3, 4] }, { compas: 4, tipo: [6, 8] }]);
  assert.deepEqual(m.map((c) => c.inicio), [0, 4, 7, 10]);
  assert.equal(m[3].duracion, 3);
});

test('el transporte no repite ni pierde pulsos al cambiar de velocidad', () => {
  let t = 0;
  const vistos = [];
  const tr = new PS.Transporte({
    ahora: () => t, bpm: 120,
    alProgramar: (a, b, tiempo) => PS.pulsosEntre(a, b, [4, 4], null).forEach((p) => vistos.push([p.pos, tiempo(p.pos)])),
  });
  tr.iniciar(-4);
  for (let i = 0; i < 400; i++) {
    t += 0.02;
    if (i === 150) tr.cambiarBpm(60);
    tr.revisar();
  }
  tr.detener();
  assert.deepEqual(vistos.map((v) => v[0]), vistos.map((_, i) => i - 4));
  const pasos = vistos.slice(1).map((v, i) => v[1] - vistos[i][1]);
  assert.ok(Math.abs(pasos[0] - 0.5) < 1e-6 && Math.abs(pasos.at(-1) - 1) < 1e-6);
  assert.ok(pasos.every((p) => p > 0.49 && p < 1.01));
});

test('6/8 tiene seis pulsos por compás', () => {
  const p = PS.pulsosEntre(0, 6, [6, 8], null);
  assert.equal(p.length, 12);
  assert.deepEqual(p.filter((x) => x.fuerte).map((x) => x.pos), [0, 3]);
});

test('el bucle repite el mismo tramo de la pieza', () => {
  assert.deepEqual(PS.tramosDeBucle(3, 9, 8, 12), [
    { desde: 11, hasta: 12, suma: -8 },
    { desde: 8, hasta: 12, suma: -4 },
    { desde: 8, hasta: 9, suma: 0 },
  ]);
});

test('el progreso sobrevive a recargar y cuenta la racha', () => {
  const a = memoria();
  let dia = 1;
  const hoy = () => new Date(2026, 0, dia, 23, 30);
  const p = new PS.Progreso(a, hoy);
  p.sumarPractica(60, 10);
  dia = 2;
  p.sumarPractica(30, 5);
  p.registrarResultado('x', 0.8);
  p.registrarResultado('x', 0.5);
  dia = 3;
  const q = new PS.Progreso(a, hoy);
  assert.equal(q.racha(), 2);
  assert.deepEqual(q.datos.cartuchos.x, { veces: 2, mejor: 0.8, ultima: 0.5 });
  dia = 5;
  assert.equal(q.racha(), 0);
});

test('un progreso dañado se respalda, y una copia inválida no pisa nada', () => {
  const a = memoria({ 'pianoStudio.progreso': '{roto' });
  const p = new PS.Progreso(a);
  assert.equal(a.d['pianoStudio.progreso.ilegible'], '{roto');
  p.desbloquear(2);
  assert.throws(() => p.importar('{"version":1}'));
  assert.equal(p.datos.nivel, 2);
});

test('sin localStorage sigue funcionando y lo informa', () => {
  const p = new PS.Progreso(null);
  p.sumarPractica(1, 1);
  assert.equal(p.persistente, false);
});

test('los cartuchos del índice son válidos', () => {
  require('../cartuchos/indice.js');
  for (const f of PS.indice) require(`../cartuchos/${f}`);
});

test('rechaza notas fuera del teclado y canciones sin fuente', () => {
  const base = { id: 'a', tipo: 'ejercicio', titulo: 'A', nivel: 0, bpm: 60, compas: [4, 4], compases: 1 };
  const nota = { midi: 60, inicio: 0, duracion: 1, mano: 'R' };
  assert.deepEqual(PS.validarCartucho({ ...base, notas: [nota] }), []);
  assert.equal(PS.validarCartucho({ ...base, notas: [{ ...nota, midi: 97 }] }).length, 1);
  assert.equal(PS.validarCartucho({ ...base, notas: [{ ...nota, inicio: 3.5 }] }).length, 1);
  assert.match(PS.validarCartucho({ ...base, tipo: 'cancion', notas: [nota] })[0], /fuente/);
});

test('MIDI: velocidad 0 equivale a soltar y se ignora lo que no es nota', () => {
  assert.equal(PS.leerMensajeMidi([0x90, 60, 100]).pulsa, true);
  assert.equal(PS.leerMensajeMidi([0x90, 60, 0]).pulsa, false);
  assert.equal(PS.leerMensajeMidi([0xfe]), null);
  assert.equal(PS.leerMensajeMidi([0xb0, 64, 127]), null);
});

test('las lecciones solo usan términos que existen en el glosario', () => {
  const ids = PS.indice.filter((f) => f.startsWith('leccion'));
  assert.equal(ids.length, 9);
  for (const f of ids) {
    const texto = require('node:fs').readFileSync(`${__dirname}/../cartuchos/${f}`, 'utf8');
    for (const [, clave] of texto.matchAll(/\[\[([^\]|]+)/g)) assert.ok(PS.glosario[clave], `${f}: ${clave}`);
  }
});

test('los fragmentos caben en el compás, no se repiten y traen salto y alteración', () => {
  const vistos = new Set();
  for (let semilla = 1; semilla <= 300; semilla++) {
    const dificultad = 1 + (semilla % 3);
    const manos = ['R', 'L', 'LR'][semilla % 3];
    const f = PS.generarFragmento({ semilla, dificultad, manos });
    assert.deepEqual(PS.validarCartucho(f), []);
    assert.ok(f.notas.some((n) => n.alterada));
    for (const n of f.notas) assert.equal(PS.notas.midiDe(n.escrita), n.midi);
    for (const m of manos) {
      const suma = f.notas.filter((n) => n.mano === m).reduce((s, n) => s + n.duracion, 0);
      assert.equal(suma, 4 * f.compas[0]);
    }
    vistos.add(JSON.stringify(f.notas));
  }
  assert.equal(vistos.size, 300);
});

const enCurso = (pieza, extra = {}) => ({ vuelta: 0, pieza, lineal: pieza, ...extra });
test('el evaluador mide aciertos, tiempo, duración y notas de más', () => {
  const notas = [60, 62, 64].map((midi, inicio) => ({ midi, inicio, duracion: 1, mano: 'R' }));
  const e = new PS.Evaluador(notas, { a: 0, b: 4 }, () => 60, 0);
  assert.equal(e.pulsar(60, 0.5, enCurso(0.05)), true);
  e.soltar(60, enCurso(1));
  assert.equal(e.pulsar(62, 0.7, enCurso(1.3)), true); // dentro del margen, pero tarde
  e.soltar(62, enCurso(1.5));
  assert.equal(e.pulsar(65, 0.5, enCurso(2)), false);
  const r = e.resultado(true);
  assert.deepEqual([r.pedidas, r.acertadas, r.aTiempo, r.duracionBien, r.deMas], [3, 2, 1, 1, 1]);
  assert.equal(new PS.Evaluador(notas, { a: 0, b: 4 }, () => 60, 0).resultado(true), null);
});

// Archivo .mid mínimo: 480 divisiones por negra, 3/4, 90 BPM y dos pistas.
const pista = (...b) => [0x4d, 0x54, 0x72, 0x6b, 0, 0, 0, b.length + 4, ...b, 0, 0xff, 0x2f, 0];
const midi = Uint8Array.from([
  0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, 0, 3, 1, 0xe0,
  ...pista(0, 0xff, 0x58, 4, 3, 2, 24, 8, 0, 0xff, 0x51, 3, 0x0a, 0x2c, 0x2b, 0, 0xff, 0x59, 2, 1, 0),
  ...pista(0, 0x90, 67, 80, 0x83, 0x60, 67, 0, 0, 69, 80, 0x83, 0x60, 69, 0), // estado corrido y velocidad 0
  ...pista(0, 0x91, 24, 80, 0x87, 0x40, 0x81, 24, 0),
]).buffer;
test('lee un .mid y lo convierte en cartucho dentro de las 61 teclas', () => {
  const d = PS.midiArchivo.leer(midi);
  assert.equal(Math.round(d.bpm), 90);
  assert.equal(d.tonalidad, 'G');
  assert.deepEqual(PS.midiArchivo.repartoInicial(d.pistas), ['R', 'L']);
  const { cartucho, avisos } = PS.midiArchivo.aCartucho(d, ['R', 'L'], { id: 'x', titulo: 'X', autor: '', archivo: 'x.mid' });
  assert.deepEqual(PS.validarCartucho(cartucho), []);
  assert.deepEqual(cartucho.compas, [3, 4]);
  assert.equal(avisos.length, 1);
  assert.deepEqual(cartucho.notas.map((n) => [n.midi, n.inicio, n.duracion, n.mano]), [[36, 0, 2, 'L'], [67, 0, 1, 'R'], [69, 1, 1, 'R']]);
  assert.throws(() => PS.midiArchivo.leer(new Uint8Array(20).buffer), /MIDI/);
});

test('los arreglos fáciles solo contienen notas del original', () => {
  const d = PS.midiArchivo.leer(midi);
  const { cartucho } = PS.midiArchivo.aCartucho(d, ['R', 'L'], { id: 'x', titulo: 'X', autor: '', archivo: 'x.mid' });
  const clave = (n) => `${n.midi}@${n.inicio}${n.mano}`;
  const original = new Set(cartucho.notas.map(clave));
  const v = PS.versiones(cartucho);
  assert.deepEqual(v.map((x) => x.nivel), [1, 3, 5]);
  for (const x of v) assert.ok(x.notas.every((n) => original.has(clave(n))));
});

test('la digitación sugerida respeta la escrita y resuelve cinco dedos', () => {
  const n = [60, 62, 64, 65, 67].map((m, inicio) => ({ midi: m, inicio, duracion: 1, mano: 'R' }));
  assert.deepEqual(PS.sugerirDedos(n).map((x) => x.dedo), [1, 2, 3, 4, 5]);
  const e = [{ midi: 60, inicio: 0, duracion: 1, mano: 'R', dedo: 3 }, { midi: 62, inicio: 1, duracion: 1, mano: 'R' }];
  assert.equal(PS.sugerirDedos(e)[0].dedo, 3);
});
