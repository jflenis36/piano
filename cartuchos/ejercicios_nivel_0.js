// Gimnasia de dedos, nivel 0: posición de Do. Ejercicios genéricos, no son canciones.
(function () {
  const PS = PianoStudio;
  // Misma melodía en las dos manos: el dedo d de la derecha es el 6 - d de la izquierda.
  const ambas = (derecha) => [
    ...PS.porDedos('L', derecha.replace(/([1-5])(?=[^ ]*:)/g, (d) => 6 - d)),
    ...PS.porDedos('R', derecha),
  ];
  const ejercicio = (id, titulo, descripcion, bpm, notas, mas = {}) => PS.registrar({
    id: `ejercicio_${id}`, tipo: 'ejercicio', titulo, descripcion, nivel: 0, bpm, compas: [4, 4], compases: 4, notas, ...mas,
  });

  ejercicio('notas_largas', 'Notas largas', 'Dos pulsos por nota. Baja la tecla, deja sonar y suelta la muñeca.', 50,
    ambas('1:2 2:2 3:2 4:2 5:2 4:2 3:2 1:2'));
  ejercicio('cinco_dedos', 'Postura y 5 dedos Do-Sol', 'Un dedo por tecla, sin mover la mano. Yemas sobre la tecla y muñeca suelta.', 60,
    ambas('1:1 2:1 3:1 4:1 5:1 4:1 3:1 2:1 1:1 3:1 5:1 3:1 1:4'));
  ejercicio('terceras', 'Saltos de un dedo', 'Un dedo sí y otro no. El que espera se queda apoyado, sin levantarse.', 56,
    ambas('1:1 3:1 2:1 4:1 3:1 5:1 4:1 2:1 1:1 3:1 5:1 3:1 1:4'));
  ejercicio('anular_menique', 'Independencia de Anular y Meñique', 'Los dedos 4 y 5 comparten tendones y tienden a moverse juntos. Despacio y sin tensar.', 50, [
    ...PS.porDedos('L', '5:1 4:1 5:1 4:1 3:1 4:1 5:1 4:1 5:0.5 4:0.5 5:0.5 4:0.5 3:0.5 4:0.5 5:0.5 4:0.5 3:4'),
    ...PS.porDedos('R', '5:1 4:1 5:1 4:1 3:1 4:1 5:1 4:1 5:0.5 4:0.5 5:0.5 4:0.5 3:0.5 4:0.5 5:0.5 4:0.5 3:4'),
  ]);
  ejercicio('figuras', 'Redonda, blanca y negra', 'Cuenta en voz alta. Sostén cada nota todo lo que dura.', 60,
    ambas('1:4 3:2 5:2 4:1 3:1 2:1 3:1 1:4'));
})();
