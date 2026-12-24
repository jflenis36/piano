# Conservatorio Yamaha PSR-E383

App para aprender piano con un Yamaha PSR-E383. Funciona por completo en el navegador, sin servidor ni base de datos.

Para usarla, abre https://jflenis36.github.io/piano/ o el archivo `index.html`. No hay que instalar nada.

- **Hoy**: el día de iniciación que toca, los repasos pendientes y la siguiente lección.
- **Currículo**: 18 etapas y 78 lecciones, cada una en seis pasos: comprender, ver y oír, practicar con ayuda, sin ayuda, llevarlo al piano y comprobar.
- **Repertorio**: piezas por secciones y manos, importador de `.mid` y análisis.
- **Estudio Libre**: panel, dedos, laboratorio 3D, gimnasio y cuaderno de ideas.
- **Progreso**: estado de 57 habilidades, con sus evidencias y lo que falta para dominarlas.

## Estructura

- `motor/`: el motor base (`PianoStudioEngine`) y las pantallas. No contiene lecciones ni canciones.
- `curriculo/`: competencias y lecciones por etapa. Ver `docs/curriculo.md`.
- `cartuchos/`: los 30 días de iniciación, ejercicios, estudios originales y canciones.
- `librerias/`: Three.js r159 (3D) y VexFlow 4.2.5 (pentagrama), con sus licencias.
- `docs/curriculo.md`: etapas, criterios de dominio, repaso, datos y límites.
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
- Sin `versiones`, el motor crea las versiones 1 (Esencia Melódica), 2 (Acompañamiento Armónico) y 3 (Arreglo Completo) quitando notas del original. Para escribirlas: `versiones: [{ nivel, nombre, notas }]`. Con `unaVersion: true` no se crean.
- `pendiente: true` anuncia una obra sin notas, que se completa en la app con un `.mid`.
- `PianoStudio.leerNotas('ini:dur:nota[:dedo] …')` permite escribir las notas de forma compacta; hay ejemplos en `cartuchos/`.

El motor rechaza notas fuera de las 61 teclas o de los compases, y canciones sin `fuente`.

- `improvisa: { acordes: [{ grado, nombre, notas }], escala, consejo }` convierte un ejercicio en base para improvisar (`notas` y `escala` de 0 a 11, con Do = 0).

### Lección o día de la ruta

```js
PianoStudio.registrar({
  id: 'dia_31', tipo: 'leccion', titulo: 'Título', nivel: 5,
  secciones: [{ titulo: 'Subtítulo', texto: 'Una **octava** son doce [[semitono|semitonos]].' }],
  escena: { tipo: 'ondas', notas: [60, 72] },             // ondas, teclado, postura, pentagrama o ritmo
  pruebas: [{ rotulo: 'Do4 y Sol4', notas: [60, 67] }],   // botones que cambian la escena
  preguntas: [{ texto: '…', opciones: ['a', 'b'], correcta: 1, porque: '…' }],
  // Con lo siguiente, además es un día de la ruta:
  dia: 31, objetivo: 'Qué lograrás hoy.', minutos: [1, 10, 10, 10, 15],
  setup: ['piano', ['tempo', 60]],                        // pasos de motor/panel.js
  calentamiento: [{ ejercicio: 'ejercicio_arpegio', bpm: 60, reps: 3 }],
  gimnasio: [{ tipo: 'sniper', meta: 10, teclas: 't', zona: 5, ver: 'ciego' }], // o lectura, oido, improvisa
  pieza: { obra: 'cancion_x', version: 2, tramos: [[1, 4]], ritmo: 60, reps: 2 },
});
```

- Los días van seguidos y sin huecos. Para sumar el 31 basta su archivo y una línea en `indice.js`; los niveles 5 a 10 ya tienen nombre.
- `[[clave|texto]]` enlaza con el glosario (`motor/glosario.js`).
- Si la obra espera su `.mid`, `pieza.suplente` y `pieza.tramosSuplente` dicen qué practicar mientras tanto.

## Dispositivos

Pensada para iPad horizontal en Modo Atril, sin cable. USB-MIDI necesita WebMIDI (Chrome o Edge en computadora); Safari en iPad no lo ofrece.
