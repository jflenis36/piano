// Gimnasia de dedos, nivel 1: ritmo, saltos e independencia. Ejercicios genéricos, no son canciones.
(function () {
  const PS = PianoStudio;
  const ambas = (derecha) => [
    ...PS.porDedos('L', derecha.replace(/([1-5])(?=[^ ]*:)/g, (d) => 6 - d)),
    ...PS.porDedos('R', derecha),
  ];
  const ejercicio = (id, titulo, descripcion, bpm, notas, mas = {}) => PS.registrar({
    id: `ejercicio_${id}`, tipo: 'ejercicio', titulo, descripcion, nivel: 1, bpm, compas: [4, 4], compases: 4, notas, ...mas,
  });

  ejercicio('corcheas', 'Corcheas parejas', 'Dos notas por pulso, iguales en volumen y en largo. Cuenta «uno y dos y».', 50,
    ambas('1:0.5 2:0.5 3:0.5 4:0.5 5:1 3:1 5:0.5 4:0.5 3:0.5 2:0.5 1:1 3:1 1:0.5 3:0.5 2:0.5 4:0.5 3:1 5:1 1:4'));
  ejercicio('silencios', 'Notas y silencios', 'Levanta el dedo a tiempo: el silencio también se cuenta.', 60,
    ambas('1:1 0:1 3:1 0:1 5:1 4:1 0:1 3:1 2:1 0:1 4:1 2:1 1:4'));
  ejercicio('pasos_saltos', 'Pasos y saltos', 'Antes de tocar, mira si la nota siguiente es vecina o se brinca una.', 60,
    ambas('1:1 2:1 4:1 2:1 3:1 5:1 3:1 1:1 2:1 4:1 5:1 2:1 1:4'));
  ejercicio('independencia', 'Blancas contra negras', 'La izquierda sostiene dos pulsos mientras la derecha camina.', 50, [
    ...PS.porDedos('L', '5:2 1:2 4:2 1:2 5:2 3:2 5:4'),
    ...PS.porDedos('R', '1:1 2:1 3:1 5:1 4:1 3:1 2:1 4:1 3:1 5:1 4:1 2:1 1:4'),
  ]);
  ejercicio('independencia_corcheas', 'Negras contra corcheas', 'La izquierda es el reloj. La derecha pone dos notas en cada golpe.', 44, [
    ...PS.porDedos('L', '5:1 3:1 1:1 3:1 4:1 2:1 1:1 2:1 5:1 3:1 1:1 3:1 5:4'),
    ...PS.porDedos('R', '1:0.5 2:0.5 3:0.5 4:0.5 5:0.5 4:0.5 3:0.5 2:0.5 4:0.5 3:0.5 2:0.5 3:0.5 4:0.5 5:0.5 4:0.5 2:0.5 3:0.5 4:0.5 5:0.5 4:0.5 3:0.5 2:0.5 1:0.5 2:0.5 1:4'),
  ]);
  ejercicio('vals', 'Compás de 3/4', 'Izquierda: bajo en el UNO y dos notas ligeras en el dos y el tres.', 66, [
    ...PS.porDedos('L', '5:1 3+1:1 3+1:1 4:1 2+1:1 2+1:1 5:1 3+1:1 3+1:1 5:3'),
    ...PS.porDedos('R', '3:2 5:1 4:2 2:1 3:1 2:1 3:1 1:3'),
  ], { compas: [3, 4] });
})();
