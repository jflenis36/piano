// Escala de Do mayor en una octava, con la digitación estándar. Ejercicio genérico, no es una canción.
(function () {
  const subir = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
  const escala = (mano, octava, dedosSubir) => {
    const altura = (i) => `${subir[i]}${octava + (i === 7 ? 1 : 0)}`;
    const orden = [0, 1, 2, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3, 2, 1, 0];
    return PianoStudio.leerNotas(orden.map((i, t) => `${t}:1:${altura(i)}:${dedosSubir[i]}`).join(' '), mano);
  };
  PianoStudio.registrar({
    id: 'ejercicio_paso_pulgar',
    tipo: 'ejercicio',
    titulo: 'Paso del Pulgar',
    descripcion: 'Escala de Do mayor. El pulgar viaja bajo la palma mientras suena el dedo 3.',
    nivel: 0,
    orden: 3,
    bpm: 50,
    compas: [4, 4],
    compases: 4,
    notas: [...escala('L', 3, [5, 4, 3, 2, 1, 3, 2, 1]), ...escala('R', 4, [1, 2, 3, 1, 2, 3, 4, 5])],
  });
})();
