# Conservatorio Yamaha PSR-E383

App para aprender piano con un Yamaha PSR-E383. Funciona por completo en el navegador, sin servidor ni base de datos.

Para usarla, abre `index.html`. No hay que instalar nada.

## Estructura

- `motor/`: el motor base (`PianoStudioEngine`) y las cinco fases de la sesión. No contiene lecciones ni canciones.
- `cartuchos/`: un archivo por lección, canción o ejercicio.
- `librerias/`: Three.js r159 (3D) y VexFlow 4.2.5 (pentagrama), con sus licencias.
- `docs/psr-e383.md`: controles del teclado comprobados con el manual oficial.
- `pruebas/`: `node --test`.

## Agregar un cartucho

1. Crea `cartuchos/leccion_X.js`, `cartuchos/cancion_X.js` o `cartuchos/ejercicio_X.js`.
2. Añade su nombre a `cartuchos/indice.js`.

### Canción o ejercicio

```js
PianoStudio.registrar({
  id: 'cancion_x',            // único: minúsculas, números y guion bajo
  tipo: 'cancion',            // cancion o ejercicio
  titulo: 'Título visible',
  autor: 'Autor',
  descripcion: 'Texto breve', // opcional
  nivel: 1,                   // 0 a 10
  bpm: 60,                    // negras por minuto
  compas: [4, 4],
  compases: 2,
  tonalidad: 'G',             // armadura; C si falta
  cambiosDeCompas: [{ compas: 2, tipo: [3, 4] }], // opcional
  fuente: 'Partitura o archivo .mid',             // obligatoria en canciones
  notas: [
    // inicio y duracion en negras desde el comienzo; midi 60 = C4, Do central
    // opcionales: dedo (1 a 5), fuerza (0 a 1) y escrita ('F#4') para fijar cómo se lee
    { midi: 60, inicio: 0, duracion: 1, mano: 'R', dedo: 1 },
  ],
});
```

- Sin `dedo`, el motor sugiere uno.
- Sin `versiones`, el motor crea los niveles 1, 3 y 5 quitando notas del original. Para escribirlas: `versiones: [{ nivel, nombre, notas }]`.
- `pendiente: true` anuncia una obra sin notas, que se completa en la app con un `.mid`.
- `PianoStudio.leerNotas('ini:dur:nota[:dedo] …')` permite escribir las notas de forma compacta; hay ejemplos en `cartuchos/`.

El motor rechaza notas fuera de las 61 teclas o de los compases, y canciones sin `fuente`.

### Lección

```js
PianoStudio.registrar({
  id: 'leccion_x', tipo: 'leccion', titulo: 'Título', nivel: 0,
  secciones: [{ titulo: 'Subtítulo', texto: 'Una **octava** son doce [[semitono|semitonos]].' }],
  laboratorio: [60, 72],                                // notas que abre el comparador 3D
  pruebas: [{ rotulo: 'Do4 y Do5', notas: [60, 72] }],  // botones que las hacen sonar
  pregunta: { texto: '…', opciones: ['a', 'b'], correcta: 1, porque: '…' },
});
```

`[[clave|texto]]` enlaza con el glosario (`motor/glosario.js`). Un nivel se abre al responder todas las lecciones del anterior.

## Dispositivos

Pensada para iPad horizontal en Modo Atril, sin cable. USB-MIDI necesita WebMIDI (Chrome o Edge en computadora); Safari en iPad no lo ofrece.
