# Yamaha PSR-E383: controles comprobados

Fuente: [manual de instrucciones oficial en español](https://es.yamaha.com/files/download/other_assets/4/2289104/PSR-E383_OM_Es_A0_web.pdf) y [manual de referencia](https://es.yamaha.com/files/download/other_assets/2/2301402/PSR-E383_reference_manual_Es_B0_web.pdf), consultados el 24 de diciembre de 2026 a través de un extracto de texto.

**Falta comprobar:** el dibujo del panel (posición física de cada botón). El extracto no incluye imágenes. No dibujar el diagrama sin verlo.

## Nombres pedidos y cómo son en realidad

| Pedido | En el teclado |
| --- | --- |
| `VOICE` | No es un botón único: son botones de categoría de VOICE. |
| `STYLE`, `SONG` | Un control rotulado [SONG]/[STYLE] cambia de modo; hay además botones de categoría SONG/STYLE. |
| `LESSON` | No existe con ese nombre. Son [KEYS TO SUCCESS] y [3-STEP LESSON], en modo canción. |
| `METRONOME` | Existe: [METRONOME]. |
| `TEMPO/TAP` | Existe: [TEMPO/TAP]. |
| `TOUCH` | No existe como botón. Es la función 004, Touch Response. |
| `SPLIT`, `DUAL` | Existen: [SPLIT] y [DUAL]. |
| `TRANSPOSE` | No existe como botón. Es la función 001. |
| `FUNCTION` | Existe: [FUNCTION]. |
| Teclado numérico | No hay uno dedicado. Los botones de categoría sirven como números al introducir valores. |

Otros controles: [MASTER VOLUME], [ARTICULATION], [REC], [DSP], [HARMONY/ARPEGGIO], [DUO], PART [L/2] y [R/1], [PORTABLE GRAND], [REGIST MEMORY], [SHIFT], [+]/[-], [+/YES]/[-/NO].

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
