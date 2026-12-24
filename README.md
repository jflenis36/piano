# Estudio de Piano

App para aprender piano con un Yamaha PSR-E383. Funciona por completo en el navegador, sin servidor ni base de datos.

Para usarla, abre `index.html`. No hay que instalar nada.

## Estructura

- `motor/`: el motor base (`PianoStudioEngine`). No contiene lecciones ni canciones.
- `cartuchos/`: un archivo por lección, canción o ejercicio.
- `docs/psr-e383.md`: controles del teclado comprobados con el manual oficial.
- `pruebas/`: `node --test`.

## Agregar un cartucho

1. Crea `cartuchos/leccion_X.js` o `cartuchos/cancion_X.js`.
2. Añade su nombre a `cartuchos/indice.js`.

```js
PianoStudio.registrar({
  id: 'leccion_1',            // único: minúsculas, números y guion bajo
  tipo: 'leccion',            // leccion, cancion o ejercicio
  titulo: 'Título visible',
  descripcion: 'Texto breve', // opcional
  nivel: 0,                   // 0 a 10; aparece cerrado hasta alcanzar ese nivel
  bpm: 60,                    // negras por minuto
  compas: [4, 4],
  compases: 2,
  cambiosDeCompas: [{ compas: 2, tipo: [3, 4] }], // opcional
  fuente: 'Partitura o archivo .mid',             // obligatoria en canciones
  notas: [
    // inicio y duracion en negras desde el comienzo; midi 60 = Do central
    { midi: 60, inicio: 0, duracion: 1, mano: 'R', dedo: 1, fuerza: 0.65 }, // dedo y fuerza opcionales
  ],
});
```

El motor rechaza un cartucho con notas fuera de las 61 teclas o de sus compases, y una canción sin `fuente`.

## Dispositivos

El Modo Atril funciona en cualquier navegador actual. USB-MIDI necesita WebMIDI (Chrome o Edge en computadora, Chrome en Android); Safari en iPhone y iPad no lo ofrece.
