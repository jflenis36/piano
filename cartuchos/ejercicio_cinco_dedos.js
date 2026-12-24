// Cinco notas seguidas, un dedo por tecla. Ejercicio genérico, no es una canción.
(function () {
  const subir = [0, 2, 4, 5, 7, 5, 4, 2]; // Do Re Mi Fa Sol Fa Mi Re, en semitonos desde Do
  const dedoR = [1, 2, 3, 4, 5, 4, 3, 2];

  function frase(mano, base, compas) {
    const inicio = (compas - 1) * 4;
    const notas = subir.map((s, i) => ({
      midi: base + s, inicio: inicio + i, duracion: 1, mano,
      dedo: mano === 'R' ? dedoR[i] : 6 - dedoR[i],
    }));
    notas.push({ midi: base, inicio: inicio + 8, duracion: 4, mano, dedo: mano === 'R' ? 1 : 5 });
    return notas;
  }

  PianoStudio.registrar({
    id: 'ejercicio_cinco_dedos',
    tipo: 'ejercicio',
    titulo: 'Cinco dedos: Do a Sol',
    descripcion: 'Izquierda en los compases 1 a 3, derecha en 4 a 6, juntas en 7 a 9.',
    nivel: 0,
    bpm: 60,
    compas: [4, 4],
    compases: 9,
    notas: [
      ...frase('L', 48, 1),
      ...frase('R', 60, 4),
      ...frase('L', 48, 7),
      ...frase('R', 60, 7),
    ],
  });
})();
