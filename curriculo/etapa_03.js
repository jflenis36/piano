PianoStudio.etapa(3, 'Ritmo y pulso', 'Sentir un pulso estable, leer ritmos y ejecutarlos a tiempo.', (L) => {
  L('pulso_figuras', 'Pulso y primeras figuras', {
    dia: 5, comp: 'pulso figuras', por: 'Una nota equivocada en su sitio se perdona; una nota correcta a destiempo rompe la música.',
    sec: [
      ['Pulso, ritmo y tempo', 'El [[pulso]] es la cuadrícula regular. El **ritmo** es el dibujo de largos y cortos que pones encima. El **tempo** es la velocidad del pulso, en [[bpm]]. Puedes cambiar el tempo sin cambiar el ritmo, igual que puedes decir una frase más rápido.'],
      ['Leer el dibujo', 'Cabeza hueca sin palito: [[redonda]]. Cabeza hueca con **plica** (el palito): [[blanca]]. Cabeza llena con plica: [[negra]]. La plica va hacia arriba o hacia abajo según la altura de la nota; no cambia la duración.'],
      ['El metrónomo es un espejo', 'No enseña a tocar: muestra si te adelantas. Prueba este orden: escucha cuatro golpes, marca con el pie, cuenta en voz alta y solo entonces toca.'],
    ],
    patron: 'Cada figura vale la mitad de la anterior: redonda 4, blanca 2, negra 1.',
    matiz: [['simplificacion', 'Decimos «la negra dura un pulso». Es cierto en 4/4, 3/4 y 2/4. En otros compases el pulso puede ser una blanca o una negra con puntillo.']],
    oye: [['Redonda, blancas y negras', 'C4:4 C4:2 C4:2 C4 C4 C4 C4', 80], ['Mismo ritmo, más rápido', 'C4:2 C4 C4 C4:4', 120]],
    explora: 'Cambia los BPM de la escena. ¿Cambia el dibujo del ritmo o solo su velocidad?',
    guia: [['figura_valor', { figuras: 3 }], ['ritmo_tocar', { nivel: 1, bpm: 60 }, 'pulso']], sola: [['figura_valor', { figuras: 3 }], ['ritmo_tocar', { nivel: 1 }, 'pulso'], ['completa_compas', { nivel: 1 }]],
    piano: 'Enciende METRONOME en 60. Camina en el sitio con él, luego toca Do en negras, blancas y redondas sin dejar de marcar.',
    usa: { ejercicio: 'ejercicio_figuras', texto: 'Redonda, blanca y negra con cinco dedos.' },
    q: [['Subes el metrónomo de 60 a 90. ¿Qué cambia?', ['El ritmo escrito', 'El tempo', 'El compás'], 1, 'Las proporciones entre notas siguen iguales.'], ['La plica de una negra apunta hacia abajo. ¿Dura distinto?', ['Dura la mitad', 'Dura lo mismo', 'Es un silencio'], 1, 'La dirección es cuestión de claridad en el papel.']],
  });
  L('compas', 'Compás, acento y métrica', {
    comp: 'compas pulso', meta: 'Entender qué dicen los dos números del compás y sentir dónde cae el acento.',
    por: 'El compás organiza el pulso en grupos. Saber dónde está el UNO es saber dónde estás.',
    sec: [
      ['Los dos números', 'El de **abajo** dice qué figura se cuenta: 2 = blanca, 4 = negra, 8 = corchea. El de **arriba**, cuántas caben. 3/4 son tres negras; 6/8, seis corcheas. No es una fracción que se simplifique: 6/8 no es 3/4.'],
      ['El acento', 'El primer tiempo suele pesar más. En 4/4: fuerte, débil, medio fuerte, débil. En 3/4: fuerte, débil, débil. El acento es una sensación, no una orden de golpear.'],
      ['Compases simples y compuestos', 'En los **simples** (2/4, 3/4, 4/4) cada pulso se parte en dos. En los **compuestos** (6/8, 9/8, 12/8) cada pulso se parte en tres. En 6/8 normalmente sientes **dos** pulsos, no seis: «UNO-dos-tres CUATRO-cinco-seis».'],
      ['Anacrusa', 'Muchas melodías empiezan antes del primer UNO, como quien toma impulso. Esas notas previas son la [[anacrusa]]. El primer compás queda incompleto y el último suele completarlo.'],
    ],
    patron: 'Abajo, la unidad; arriba, la cantidad. Después pregúntate: ¿cada pulso se divide en dos o en tres?',
    matiz: [['contexto', 'Un 6/8 muy lento sí puede sentirse en seis. El tempo decide.'], ['excepcion', '5/4 y 7/8 mezclan grupos de 2 y de 3. Se cuentan como 3+2 o 2+2+3 según la pieza.'], ['estilo', 'En mucho pop, rock y jazz se marcan los tiempos 2 y 4 con la caja o las palmas, aunque el 1 siga siendo el apoyo.']],
    escena: { tipo: 'ritmo' }, pruebas: [],
    oye: [['4/4', 'C3!:1/.4 G4?:1/.4 G4:1/.4 G4?:1/.4 C3!:1/.4 G4?:1/.4 G4:1/.4 G4?:1/.4', 100], ['3/4', 'C3!:1/.4 G4?:1/.4 G4?:1/.4 C3!:1/.4 G4?:1/.4 G4?:1/.4', 110], ['6/8: dos pulsos de tres', 'C3!:.5/.3 G4?:.5/.3 G4?:.5/.3 E3:.5/.3 G4?:.5/.3 G4?:.5/.3 C3!:.5/.3 G4?:.5/.3 G4?:.5/.3 E3:.5/.3 G4?:.5/.3 G4?:.5/.3', 90]],
    explora: 'Oye los tres ejemplos marcando con la mano solo el golpe grave. ¿Cada cuánto vuelve?',
    guia: [['compas_oido', {}], ['compas_tipo', {}], ['completa_compas', { nivel: 1, compases: [[4, 4], [3, 4], [2, 4]] }]], sola: [['compas_oido', {}], ['compas_tipo', {}], ['completa_compas', { nivel: 2, compases: [[4, 4], [3, 4], [6, 8]] }]],
    piano: 'Toca un mismo Do acentuando cada 2, cada 3 y cada 4. Después escucha una canción que te guste y busca su UNO.',
    usa: { ejercicio: 'ejercicio_vals', texto: 'Siente el 3/4 con las dos manos.' },
    q: [['¿Qué significa el 8 en 6/8?', ['Ocho pulsos por compás', 'Que la unidad que se cuenta es la corchea', 'Que va al doble de rápido'], 1, 'Y el 6 dice que caben seis.'], ['6/8 y 3/4 duran seis corcheas. ¿Qué los distingue?', ['Nada', 'La agrupación: 6/8 en dos grupos de tres y 3/4 en tres de dos', 'La velocidad'], 1, 'Cambia dónde caen los acentos.'], ['¿Qué es una anacrusa?', ['Un silencio final', 'Notas que preceden al primer tiempo fuerte', 'Un compás de cinco'], 1, 'Es el impulso antes del UNO.']],
  });
  L('corcheas_silencios', 'Corcheas, semicorcheas y silencios', {
    dia: 8, comp: 'figuras subdivision', por: 'Dividir el pulso con precisión es lo que hace que un ritmo «camine».',
    sec: [
      ['Una división más', 'La **semicorchea** dura un cuarto de pulso: caben cuatro en una negra. Lleva dos corchetes o dos barras. Se cuenta «u-no-y-a» o «ta-ka-di-mi». Siguen la fusa (tres corchetes) y la semifusa (cuatro): siempre mitades.'],
      ['Cuenta la división, no solo el pulso', 'Si solo piensas «1, 2, 3, 4», las corcheas se apelotonan. Piensa siempre **un nivel más pequeño** que lo que tocas: para corcheas parejas, siente semicorcheas por dentro.'],
      ['Los silencios se ejecutan', 'Un silencio tiene comienzo y final. Practícalo soltando la tecla justo en su sitio, como si soltar también hiciera ruido.'],
    ],
    patron: 'Corchea ½, semicorchea ¼, fusa ⅛ de pulso. El puntillo suma la mitad: negra con puntillo = 1 + ½.',
    matiz: [['estilo', 'En el swing del jazz, dos corcheas escritas iguales se tocan larga-corta. Es una convención del estilo que el papel suele indicar solo con la palabra «swing».']],
    oye: [['Negras, corcheas, semicorcheas', 'C4 C4 E4:.5 E4:.5 E4:.5 E4:.5 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 C5:2', 66], ['Parejas y con swing', 'G4:.5 G4:.5 G4:.5 G4:.5 .:1 G4:.667 G4:.333 G4:.667 G4:.333', 90]],
    explora: 'Activa negras y corcheas en la escena. Aplaude con un carril y luego con el otro sin cambiar los BPM.',
    guia: [['figura_valor', { figuras: 5 }], ['ritmo_oido', { nivel: 2 }], ['ritmo_tocar', { nivel: 2 }]], sola: [['ritmo_tocar', { nivel: 2 }], ['ritmo_oido', { nivel: 3 }], ['completa_compas', { nivel: 3 }]],
    piano: 'Con metrónomo en 60 toca una nota por pulso, luego dos y luego cuatro. Vuelve a dos y a una sin acelerar.',
    usa: { ejercicio: 'ejercicio_corcheas', texto: 'Corcheas parejas con cinco dedos.' },
    q: [['¿Cuántas semicorcheas caben en una blanca?', ['4', '8', '16'], 1, 'Cuatro por pulso, dos pulsos.'], ['Tus corcheas salen desiguales. ¿Qué ayuda más?', ['Tocar más fuerte', 'Sentir por dentro una división más pequeña', 'Quitar el metrónomo'], 1, 'Una cuadrícula más fina deja menos margen al error.']],
  });
  L('puntillo_ligadura', 'Tres por cuatro, puntillos y ligaduras', {
    dia: 12, comp: 'figuras compas', por: 'Con puntillos y ligaduras se pueden escribir duraciones que no caben en una sola figura.',
    sec: [
      ['Puntillo o ligadura', 'El [[puntillo]] agrega la mitad de la figura. La [[ligadura]] suma dos figuras cualesquiera. Una blanca con puntillo y una blanca ligada a una negra suenan igual: tres pulsos. La ligadura es obligatoria cuando la nota **cruza la barra**.'],
      ['Doble puntillo', 'Un segundo punto agrega la mitad del primero: blanca con doble puntillo = 2 + 1 + ½. Es poco frecuente y suena muy marcado.'],
      ['El ritmo «largo-corto»', 'Negra con puntillo y corchea: «uno… y». La corchea cae en la «y» del segundo pulso. El error típico es tocarla antes. Cuenta «uno y **dos** y» y deja caer la corta en la última.'],
    ],
    patron: 'Puntillo = valor + mitad. Ligadura = suma de valores, un solo ataque.',
    matiz: [['regla', 'La alteración de una nota ligada se mantiene a través de la barra mientras dure la ligadura.']],
    oye: [['Negra con puntillo y corchea', 'G4:1.5 A4:.5 B4:1 G4:1 .:.5 G4:1.5 A4:.5 B4:2', 76], ['Ligada sobre la barra', 'C4:1 E4:1 G4:4 E4:2', 76]],
    explora: 'Compara los carriles de blanca con puntillo y negra. ¿Dónde coinciden?',
    guia: [['figura_valor', { figuras: 7 }], ['completa_compas', { nivel: 3, compases: [[3, 4]] }]], sola: [['figura_valor', { figuras: 7 }], ['completa_compas', { nivel: 3 }], ['ritmo_oido', { nivel: 3, compas: [3, 4] }, 'subdivision']],
    piano: 'Toca Sol durante una negra con puntillo y La durante una corchea, contando en voz alta. Ocho veces.',
    usa: { obra: 'cancion_gymnopedie_1', texto: 'Mira cuántas notas ligadas sostiene Satie sobre la barra.' },
    q: [['Una blanca con doble puntillo dura…', ['3 pulsos', '3 pulsos y medio', '4 pulsos'], 1, '2 + 1 + ½.'], ['¿Cuándo no puede el puntillo sustituir a la ligadura?', ['Cuando la nota cruza la barra de compás', 'Nunca', 'En clave de Fa'], 0, 'Una figura no puede ocupar dos compases.']],
  });
  L('subdivision', 'Dos o tres: subdivisión y tresillos', {
    comp: 'subdivision sincopas', meta: 'Dividir un mismo pulso en dos, tres o cuatro partes iguales sin mover el pulso.',
    por: 'Los tresillos dan ese balanceo de muchas baladas y del blues. Confundirlos con corcheas es uno de los errores más comunes.',
    sec: [
      ['Binario y ternario', 'La subdivisión **binaria** parte el pulso en 2 o 4. La **ternaria**, en 3 o 6. El pulso no se mueve; cambia lo que ocurre dentro.'],
      ['El tresillo', 'Cuando el compás es simple y quieres tres notas iguales en el lugar de dos, se escribe un [[tresillo]]: tres corcheas con un **3** encima. Cada una dura un tercio de pulso: ni corchea ni semicorchea.'],
      ['Otros grupos irregulares', 'El mismo truco sirve para otras cantidades: cinco notas en el lugar de cuatro (quintillo), seis en el de cuatro (seisillo). El número dice cuántas se reparten por igual.'],
      ['Palabras que ayudan', 'Dos: «ca-sa». Tres: «mú-si-ca». Cuatro: «ma-ri-po-sa». Dilas pegadas al clic y luego tócalas.'],
    ],
    patron: 'Primero el pulso, después la cantidad de partes iguales. El tresillo es «tres en el espacio de dos».',
    matiz: [['excepcion', 'En 6/8 las tres corcheas por pulso son lo normal y **no** llevan número. Ahí lo irregular es el dosillo: dos en el lugar de tres.']],
    escena: { tipo: 'ritmo' }, pruebas: [],
    oye: [['Dos, tres y cuatro por pulso', 'C4!:.5 C4:.5 C4!:.5 C4:.5 E4!:.3333 E4:.3333 E4:.3334 E4!:.3333 E4:.3333 E4:.3334 G4!:.25 G4:.25 G4:.25 G4:.25 G4!:.25 G4:.25 G4:.25 G4:.25 C5:2', 60], ['Arpegio en tresillos', 'A3:.3333 C4:.3333 E4:.3334 A3:.3333 C4:.3333 E4:.3334 F3:.3333 A3:.3333 C4:.3334 F3:.3333 A3:.3333 C4:.3334 G3:2', 66]],
    explora: 'Pon tu metrónomo en 60 y di las tres palabras, cada una en un pulso, cambiando sin parar.',
    guia: [['subdivision_oido', {}, 'subdivision'], ['ritmo_tocar', { nivel: 6, bpm: 58 }, 'sincopas'], ['ritmo_oido', { nivel: 6 }, 'sincopas']], sola: [['subdivision_oido', {}, 'subdivision'], ['ritmo_oido', { nivel: 6 }, 'sincopas'], ['ritmo_tocar', { nivel: 6 }, 'sincopas'], ['ritmo_tocar', { nivel: 4 }, 'subdivision']],
    piano: 'Con cinco dedos en Do, toca Do-Re-Mi-Fa-Sol en corcheas y luego en tresillos con el mismo metrónomo.',
    q: [['Un tresillo de corcheas dura en total…', ['Un pulso y medio', 'Un pulso', 'Tres pulsos'], 1, 'Tres en el espacio de dos corcheas.'], ['En 6/8, tres corcheas por pulso…', ['Llevan siempre un 3', 'Son lo normal: no llevan número', 'No existen'], 1, 'El compás ya es ternario por dentro.']],
  });
  L('sincopas', 'Síncopa y contratiempo', {
    dia: 27, comp: 'sincopas', por: 'La sorpresa rítmica es media canción. Pero solo funciona si el pulso está tan firme que se puede contradecir.',
    sec: [
      ['Síncopa y contratiempo no son lo mismo', 'La [[sincopa]] empieza en parte débil y **se prolonga** sobre la fuerte. El [[contratiempo]] también cae en parte débil, pero en la fuerte hay **silencio**. La primera se estira; el segundo rebota.'],
      ['Cómo se escribe', 'La síncopa aparece como corchea-negra-corchea, o con una ligadura que cruza el pulso. La ligadura ayuda a ver el pulso escondido. Si dudas, reescribe la síncopa como corcheas ligadas y cuéntala.'],
      ['Método de tres pasadas', 'Uno: toca todas las corcheas parejas. Dos: acentúa solo las que tienen nota. Tres: quita las demás. El ritmo queda en su sitio porque la cuadrícula nunca se fue.'],
    ],
    patron: 'El cuerpo mantiene el UNO; las manos lo evitan. Sin pulso interno no hay síncopa: solo desorden.',
    matiz: [['estilo', 'En el son, la bossa, el funk o el ragtime la síncopa es lo habitual, no lo raro. Cada estilo tiene las suyas.']],
    oye: [['Sin síncopa y con síncopa', 'E4:1 E4:1 E4:1 E4:1 E4:.5 E4:1 E4:1 E4:1 E4:.5 C4:2', 88], ['Contratiempo sobre bajo', 'C3:.5 E4+G4:.5 C3:.5 E4+G4:.5 F3:.5 A4+C5:.5 G3:.5 B4+D5:.5 C3+E4+G4:2', 80]],
    explora: 'Marca el pulso con el pie y aplaude el carril de síncopa. Después cámbialos.',
    guia: [['ritmo_tocar', { nivel: 5, bpm: 58 }], ['ritmo_oido', { nivel: 5 }]], sola: [['ritmo_tocar', { nivel: 5 }], ['ritmo_oido', { nivel: 5 }]],
    piano: 'Pie en el pulso, mano derecha solo en las «y». Un minuto sin que el pie dude.',
    usa: { ejercicio: 'ejercicio_contratiempo', texto: 'Contratiempo sobre una armonía de La menor.' },
    q: [['En un contratiempo, la parte fuerte tiene…', ['Una nota larga', 'Un silencio', 'Un acento'], 1, 'Por eso rebota.'], ['¿Qué necesitas antes de sincopar?', ['Tocar rápido', 'Un pulso interno firme', 'Leer clave de Fa'], 1, 'La síncopa se apoya en lo que no suena.']],
  });
});
