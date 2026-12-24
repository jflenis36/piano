// Lo que un pianista sabe hacer, dividido en competencias que avanzan en paralelo.
// requiere: lo que conviene tener firme antes; avisa, no bloquea.
// retos: tipos de pregunta que la comprueban (motor/retos.js). ejecucion: se demuestra tocando, no respondiendo.
(function () {
  const PS = PianoStudio;
  PS.areas = {
    sonido: 'Sonido', teclado: 'Teclado', ritmo: 'Ritmo', lectura: 'Lectura', intervalos: 'Intervalos', tonalidad: 'Escalas y tonalidades', armonia: 'Acordes y armonía',
    tecnica: 'Técnica', coordinacion: 'Coordinación', oido: 'Oído', memoria: 'Memoria', interpretacion: 'Interpretación', creacion: 'Creación', analisis: 'Análisis y cultura',
  };
  PS.competencias = new Map();
  const c = (id, area, titulo, requiere, retos, mas = {}) => PS.competencias.set(id, { id, area, titulo, requiere: requiere.split(' ').filter(Boolean), retos, ...mas });
  const toca = { ejecucion: true };

  c('acustica', 'sonido', 'Explicar frecuencia, altura, intensidad y timbre', '', [['frecuencia', { armonicos: true }], ['altura_oido', { min: 2 }]]);
  c('afinacion', 'sonido', 'Entender por qué se afina como se afina', 'acustica intervalos', [['concepto']], { variedad: 5 });

  c('notas_teclado', 'teclado', 'Nombrar y encontrar cualquier tecla blanca', '', [['nota_tecla', { de: 36, a: 96 }], ['encontrar', {}]]);
  c('orientacion', 'teclado', 'Ubicar una nota en su octava exacta', 'notas_teclado', [['encontrar', { octava: true, negras: true }], ['nota_tecla', { negras: true, de: 36, a: 96 }]]);
  c('alteraciones', 'teclado', 'Usar sostenidos, bemoles y nombres enarmónicos', 'notas_teclado', [['enarmonico', { dobles: true }], ['encontrar', { negras: true }]]);

  c('pulso', 'ritmo', 'Mantener el pulso y sentir el acento', '', [['ritmo_tocar', { nivel: 1 }], ['compas_oido', {}]], { variedad: 9 });
  c('figuras', 'ritmo', 'Conocer el valor de cada figura y silencio', '', [['figura_valor', { figuras: 7 }], ['completa_compas', { nivel: 3, compases: [[4, 4], [3, 4], [2, 4], [6, 8]] }]]);
  c('compas', 'ritmo', 'Entender y reconocer los compases', 'figuras', [['compas_tipo', {}], ['compas_oido', {}], ['completa_compas', { nivel: 2, compases: [[4, 4], [3, 4], [2, 4], [6, 8]] }]]);
  c('subdivision', 'ritmo', 'Tocar y reconocer corcheas, puntillos y semicorcheas', 'pulso figuras', [['ritmo_tocar', { nivel: 3 }], ['ritmo_oido', { nivel: 4 }], ['subdivision_oido', {}]]);
  c('sincopas', 'ritmo', 'Tocar síncopas, contratiempos y tresillos sin perder el pulso', 'subdivision', [['ritmo_tocar', { nivel: 5 }], ['ritmo_oido', { nivel: 5 }], ['ritmo_tocar', { nivel: 6 }]]);
  c('polirritmia', 'ritmo', 'Reconocer y construir polirritmias', 'sincopas', [['polirritmia_oido', {}], ['concepto']], { variedad: 5 });

  c('clave_sol', 'lectura', 'Leer en clave de Sol', 'notas_teclado', [['nota_pentagrama', { clave: 'sol', de: 28, a: 38 }], ['leer_tecla', { clave: 'sol', de: 28, a: 38 }]]);
  c('clave_fa', 'lectura', 'Leer en clave de Fa', 'notas_teclado', [['nota_pentagrama', { clave: 'fa', de: 18, a: 28 }], ['leer_tecla', { clave: 'fa', de: 18, a: 28 }]]);
  c('contorno', 'lectura', 'Leer por pasos y saltos, no letra por letra', 'clave_sol', [['pasos', { clave: 'sol' }], ['pasos', { clave: 'fa' }], ['intervalo_ver', { numero: true, cuales: ['M2', 'M3', 'P4', 'P5', 'P8'] }]]);
  c('adicionales', 'lectura', 'Leer líneas adicionales y alteraciones', 'clave_sol clave_fa alteraciones', [['nota_pentagrama', { clave: 'sol', de: 25, a: 43, alteradas: true }], ['leer_tecla', { clave: 'fa', de: 14, a: 30, alteradas: true }]]);
  c('signos', 'lectura', 'Entender dinámicas, articulaciones, tempo y expresión', '', [['signo', { grupo: 'dinamica' }], ['signo', { grupo: 'articulacion' }], ['signo', { grupo: 'tempo' }], ['signo', { grupo: 'expresion' }]]);
  c('recorrido', 'lectura', 'Seguir repeticiones, casillas, D.C., D.S. y coda', '', [['recorrido', {}]], { variedad: 6 });
  c('primera_vista', 'lectura', 'Leer fragmentos nuevos sin detenerte', 'contorno figuras', [], toca);

  c('intervalos', 'intervalos', 'Nombrar, calcular y construir intervalos', 'alteraciones semitonos', [['intervalo_ver', { cuales: ['m2', 'M2', 'm3', 'M3', 'P4', 'A4', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'] }], ['intervalo_construir', { cuales: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5', 'm6', 'M6', 'm7', 'M7'], abajo: true }], ['intervalo_invertir', {}]]);
  c('intervalos_oido', 'intervalos', 'Reconocer intervalos de oído', 'semitonos', [['intervalo_oido', { cuales: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5', 'P8'] }], ['intervalo_oido', { cuales: ['m3', 'M3', 'P5', 'm6', 'M6', 'm7', 'P8'], modo: 'arm' }]]);
  c('semitonos', 'intervalos', 'Medir en tonos y semitonos', 'notas_teclado', [['semitonos', { max: 7 }], ['semitonos', { max: 2 }]]);

  c('escala_mayor', 'tonalidad', 'Construir la escala mayor desde cualquier nota', 'semitonos alteraciones', [['escala_construir', { tipos: ['mayor'], nivel: 3 }], ['escala_falta', { tipos: ['mayor'], nivel: 3 }], ['grado_nota', { nivel: 3 }]]);
  c('escalas_menores', 'tonalidad', 'Construir y distinguir las tres menores', 'escala_mayor', [['escala_construir', { tipos: ['menor', 'armonica', 'melodica'], nivel: 2 }], ['escala_falta', { tipos: ['menor', 'armonica', 'melodica'], nivel: 2 }], ['escala_oido', { tipos: ['mayor', 'menor', 'armonica', 'melodica'] }]]);
  c('armaduras', 'tonalidad', 'Leer armaduras, relativas y vecinas', 'escala_mayor', [['armadura', { nivel: 4 }], ['armadura', { nivel: 3, menor: true }], ['relativa', { nivel: 4 }], ['vecina', {}]]);
  c('transposicion', 'tonalidad', 'Transportar una idea a otra tonalidad', 'escala_mayor', [['transponer', { nivel: 3 }]]);
  c('otras_escalas', 'tonalidad', 'Usar pentatónicas, blues y cromática', 'escala_mayor', [['escala_construir', { tipos: ['penta', 'pentamenor', 'blues'], nivel: 1 }], ['escala_oido', { tipos: ['mayor', 'penta', 'pentamenor', 'blues'] }]]);
  c('modos', 'tonalidad', 'Construir y reconocer modos y escalas simétricas', 'escalas_menores', [['escala_construir', { tipos: ['dorica', 'frigia', 'lidia', 'mixolidia', 'locria', 'tonos'], nivel: 1 }], ['escala_oido', { tipos: ['dorica', 'frigia', 'lidia', 'mixolidia', 'tonos'] }]]);
  c('modulacion', 'tonalidad', 'Entender y preparar una modulación', 'armaduras funciones', [['modulacion', { nivel: 3 }], ['vecina', {}]]);

  c('triadas', 'armonia', 'Construir y leer tríadas', 'semitonos', [['acorde_construir', { tipos: ['', 'm', 'dim', 'aug'], nivel: 2 }], ['acorde_ver', { tipos: ['', 'm', 'dim', 'aug'], nivel: 2 }]]);
  c('acordes_oido', 'armonia', 'Reconocer tipos de acorde de oído', 'triadas', [['acorde_oido', { tipos: ['', 'm', 'dim', 'aug'] }], ['acorde_oido', { tipos: ['', 'm', '7', 'maj7', 'm7'] }]]);
  c('inversiones', 'armonia', 'Identificar y tocar inversiones', 'triadas', [['inversion', {}], ['acorde_construir', { tipos: ['', 'm'], nivel: 1, inversiones: [0, 1, 2] }]]);
  c('cifrado', 'armonia', 'Traducir cifrado americano a notas', 'triadas', [['cifrado', { tipos: ['', 'm', 'dim', 'sus2', 'sus4', 'add9', '6'], nivel: 2 }]]);
  c('septimas', 'armonia', 'Construir y usar acordes de séptima', 'cifrado', [['cifrado', { tipos: ['7', 'maj7', 'm7', 'm7b5', 'dim7'], nivel: 2 }], ['acorde_construir', { tipos: ['7', 'maj7', 'm7'], nivel: 2 }], ['acorde_oido', { tipos: ['7', 'maj7', 'm7'] }]]);
  c('funciones', 'armonia', 'Reconocer grados, funciones y cadencias', 'triadas escala_mayor', [['grado_acorde', { nivel: 3 }], ['funcion', { nivel: 2 }], ['cadencia_oido', {}]]);
  c('progresiones', 'armonia', 'Reconocer progresiones y enlazarlas', 'funciones inversiones', [['progresion_oido', { cuales: [0, 1, 2, 3, 4, 5] }], ['voces', { nivel: 2 }]]);
  c('extensiones', 'armonia', 'Leer y construir novenas y tensiones', 'septimas', [['cifrado', { tipos: ['9', 'maj9', 'm9', 'add9'], nivel: 2 }], ['concepto']]);
  c('cromatica', 'armonia', 'Usar dominantes secundarias y acordes prestados', 'funciones septimas', [['dominante_sec', { nivel: 2 }], ['prestado', { nivel: 2 }]]);

  c('postura', 'tecnica', 'Sentarte y tocar sin tensión', '', [['concepto']], { variedad: 5 });
  c('cinco_dedos', 'tecnica', 'Tocar parejo en posición de cinco dedos', 'postura', [], toca);
  c('articulacion', 'tecnica', 'Tocar legato, staccato y portato', 'cinco_dedos', [['articulacion_oido', {}], ['concepto']], { variedad: 5 });
  c('escalas_tecnica', 'tecnica', 'Tocar escalas con paso del pulgar', 'cinco_dedos escala_mayor', [], toca);
  c('arpegios', 'tecnica', 'Tocar acordes, arpegios y saltos', 'triadas cinco_dedos', [], toca);
  c('dinamica', 'tecnica', 'Controlar el volumen con la velocidad de la tecla', 'cinco_dedos', [], toca);

  c('manos_juntas', 'coordinacion', 'Tocar a dos manos movimientos simultáneos', 'cinco_dedos', [], toca);
  c('independencia', 'coordinacion', 'Llevar un ritmo distinto en cada mano', 'manos_juntas', [], toca);
  c('acompanamiento', 'coordinacion', 'Acompañar una melodía con acordes', 'independencia funciones', [], toca);

  c('melodia_oido', 'oido', 'Repetir melodías que acabas de oír', 'notas_teclado', [['dictado', { n: 4, saltos: 2 }], ['dictado', { n: 5, saltos: 3, tono: 'G' }]]);
  c('tonalidad_oido', 'oido', 'Sentir la casa, el modo y los grados', 'escala_mayor', [['modo_oido', {}], ['grado_oido', { grados: [1, 2, 3, 4, 5, 6, 7] }]]);
  c('errores_oido', 'oido', 'Detectar errores entre lo escrito y lo que suena', 'contorno', [['error_oido', {}]]);

  c('memoria', 'memoria', 'Memorizar frases por su estructura', 'notas_teclado', [['memoria', { n: 4 }], ['memoria', { n: 6, segundos: 8, tono: 'F' }]]);

  c('expresion', 'interpretacion', 'Dar forma a una frase con dinámica y respiración', 'signos', [['dinamica_oido', {}], ['signo', { grupo: 'expresion' }], ['concepto']]);
  c('pedal_estilo', 'interpretacion', 'Usar pedal, rubato y estilo con criterio', 'expresion', [['concepto']], { variedad: 5 });

  c('improvisacion', 'creacion', 'Improvisar frases sobre acordes', 'otras_escalas funciones', [], { ejecucion: true, sinMedida: true });
  c('composicion', 'creacion', 'Desarrollar un motivo hasta una pieza', 'improvisacion forma', [], { ejecucion: true, sinMedida: true });

  c('forma', 'analisis', 'Reconocer motivos, frases y formas', '', [['forma', {}], ['concepto']]);
  c('analisis', 'analisis', 'Explicar cómo está hecha una pieza', 'forma funciones', [['concepto']], { variedad: 6 });
  c('estilos', 'analisis', 'Situar una obra en su época y estilo', '', [['concepto']], { variedad: 6 });

  // Qué trabaja cada ejercicio, estudio u obra. Los .mid que cargues se analizan solos (motor/analisis.js).
  PS.trabajan = {
    ejercicio_notas_largas: ['cinco_dedos', 'manos_juntas'], ejercicio_cinco_dedos: ['cinco_dedos', 'manos_juntas'], ejercicio_terceras: ['cinco_dedos', 'manos_juntas'], ejercicio_anular_menique: ['cinco_dedos'], ejercicio_figuras: ['cinco_dedos', 'manos_juntas'],
    ejercicio_corcheas: ['cinco_dedos', 'manos_juntas'], ejercicio_silencios: ['cinco_dedos', 'manos_juntas'], ejercicio_pasos_saltos: ['cinco_dedos', 'manos_juntas'], ejercicio_independencia: ['independencia'], ejercicio_independencia_corcheas: ['independencia'], ejercicio_vals: ['independencia', 'acompanamiento'],
    ejercicio_cromatico: ['escalas_tecnica'], ejercicio_fuera_de_patron: ['cinco_dedos'], ejercicio_pulgar_corto: ['escalas_tecnica'], ejercicio_paso_pulgar: ['escalas_tecnica'], ejercicio_escala_sol: ['escalas_tecnica'], ejercicio_escala_fa: ['escalas_tecnica'], ejercicio_escala_re: ['escalas_tecnica'],
    ejercicio_triadas: ['arpegios'], ejercicio_mayor_menor: ['arpegios'], ejercicio_inversiones: ['arpegios'], ejercicio_bajo_acorde: ['acompanamiento', 'arpegios'], ejercicio_arpegio: ['arpegios', 'acompanamiento'], ejercicio_pentatonica: ['escalas_tecnica'],
    ejercicio_la_menor: ['escalas_tecnica'], ejercicio_la_menor_armonica: ['escalas_tecnica'], ejercicio_sincopa: ['independencia'], ejercicio_contratiempo: ['independencia'], ejercicio_dinamica: ['dinamica'], ejercicio_contrario: ['escalas_tecnica', 'manos_juntas'],
    estudio_amanecer: ['manos_juntas'], estudio_marea: ['independencia'], estudio_cuatro_acordes: ['acompanamiento'], estudio_luz_de_noche: ['acompanamiento', 'arpegios'],
    cancion_preludio_bach: ['arpegios'], cancion_gymnopedie_1: ['acompanamiento', 'dinamica'],
    gimnasio_lectura: ['primera_vista'],
  };
})();
