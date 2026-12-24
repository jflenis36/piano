# Yamaha PSR-E383: controles comprobados

Fuente: [manual de instrucciones oficial en español](https://es.yamaha.com/files/download/other_assets/4/2289104/PSR-E383_OM_Es_A0_web.pdf) y [manual de referencia](https://es.yamaha.com/files/download/other_assets/2/2301402/PSR-E383_reference_manual_Es_B0_web.pdf), consultados el 24 de diciembre de 2026 a través de un extracto de texto.

La posición de los botones se leyó en la [foto oficial del producto](https://es.yamaha.com/es/files/PSR-E383_a_0001_tcm121-2275861.jpg).

## Nombres pedidos y cómo son en realidad

| Pedido | En el teclado |
| --- | --- |
| `VOICE` | No es un botón único: son botones de categoría de VOICE. |
| `STYLE`, `SONG` | Un botón blanco rotulado [SONG]/[STYLE] cambia de modo; hay además botones de categoría SONG/STYLE. |
| `LESSON` | No existe con ese nombre. Son [KEYS TO SUCCESS] y [3-STEP LESSON], en modo canción. |
| `METRONOME` | Existe: [METRONOME]. |
| `TEMPO/TAP` | Existe: [TEMPO/TAP]. |
| `TOUCH` | No existe como botón. Es la función 004, Touch Response. |
| `SPLIT`, `DUAL` | Existen: [SPLIT] y [DUAL]. |
| `TRANSPOSE` | No existe como botón. Es la función 001. |
| `FUNCTION` | Existe: [FUNCTION]. |
| Teclado numérico | No hay uno dedicado. Los botones de categoría sirven como números al introducir valores. |

Otros controles: [MASTER VOLUME], [ARTICULATION], [REC], [DSP], [HARMONY/ARPEGGIO], [DUO], PART [L/2] y [R/1], [PORTABLE GRAND], [REGIST MEMORY], [SHIFT], [+]/[-], [+/YES]/[-/NO].

## Distribución del panel

De izquierda a derecha y de arriba abajo. En los botones dobles, el texto rojo rige en modo SONG y el azul en modo STYLE.

**A la izquierda de la pantalla**

- Columna del borde: rueda MASTER VOLUME, encendido, ARTICULATION.
- Fila 1: REC, METRONOME, TEMPO/TAP; grupo SOUND CONTROL: DSP, HARMONY/ARPEGGIO, DUAL, SPLIT, DUO.
- Fila 2 (rojo / azul): KEYS TO SUCCESS / ON/OFF, 3-STEP LESSON / SELECT, PART L/2 / FINGERING TYPE, PART R/1 / STYLE KEY. ON/OFF y SELECT forman AUTO CHORD PLAY. Al final de la fila, SHIFT.
- Fila 3 (rojo / azul): A-B REPEAT / ACMP ON/OFF, REW / INTRO/ENDING/rit., FF / MAIN/AUTO FILL, PAUSE / SYNC START, START/STOP. Al final, el botón blanco SONG/STYLE.

**A la derecha de la pantalla**

- VOICE, fila 1: PIANO, ORGAN, GUITAR & BASS, STRINGS, BRASS.
- VOICE, fila 2: WOODWIND, WORLD, SYNTH, PERC & DRUMS, ARP & XG/etc.
- SONG/STYLE, fila 1 (rojo / azul): FAVORITE / POP, TRADITIONAL / JAZZ & R&B, INST. MASTER / ROCK, PIANO ENSEMBLE / ENTERTAINMENT, PIANO SOLO / LATIN.
- SONG/STYLE, fila 2 (rojo / azul): LEARN TO PLAY / WORLD 1, FAV. WITH STYLE / WORLD 2, DUET / DANCE, RHYTHM & TOUCH / PIANIST, USER & STORAGE / STORAGE.
- Columna siguiente: +, -, +/YES, -/NO. Pulsar los dos de un par a la vez restablece el valor (RESET).
- Última columna: PORTABLE GRAND (blanco), FUNCTION, REGIST MEMORY, SHIFT.

Hay dos botones SHIFT. El rótulo pequeño del último botón de VOICE no se lee con seguridad en la foto; confirmarlo antes de dibujarlo.

## Procedimientos

- **Piano de cola:** [PORTABLE GRAND] elige la voz 001.
- **Metrónomo:** [METRONOME] lo inicia y lo detiene.
- **Tempo:** [TEMPO/TAP] y luego [+/YES] o [-/NO]. Rango de 11 a 280.
- **Funciones:** [FUNCTION], elegir con [+] o [-], cambiar el valor con [+/YES] o [-/NO], salir con [FUNCTION] o [SHIFT].
  - 001 Transpose: de -12 a 12, inicial 0.
  - 003 Split Point: inicial 54 (F#2).
  - 004 Touch Response: Soft, Medium, Hard u Off, inicial Medium.
  - 036 Volumen del metrónomo: inicial 100.
- **Quitar DUAL o SPLIT:** pulsar de nuevo el mismo botón.

## USB

Puerto [USB TO HOST]. El manual pide un cable USB de tipo AB de menos de 3 metros y dice que no sirven los cables USB 3.0.

## Octavas

El manual llama F#2 a la nota 54, así que su Do central (nota 60) es C3. La app usa la convención científica, donde el Do central es C4. Es la misma tecla.
