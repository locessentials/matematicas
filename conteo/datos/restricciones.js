// Restricciones: lugares fijos, extremos, bloques que van juntos, posiciones alternadas, condiciones sobre quién va dónde.
// Idea común: primero se acomoda lo que tiene la restricción, después todo lo demás, y se multiplica.
(() => {
  const datos = (f) => ({ f, j: 'Datos' });

  ESTUDIO.actividad({
    id: 'restricciones',
    titulo: 'Restricciones',
    corto: 'Restricciones',
    tipo: 'problemas',
    descripcion: 'Alguien o algo tiene un lugar obligado: en los extremos, juntos, alternados, empezando por cierta letra, terminando en cierta cifra.',
    instrucciones: [
      'Primero acomoda lo que tiene la restricción (lugar fijo, extremos, la primera cifra…).',
      'Después cuenta lo que queda libre con la fórmula de siempre, y multiplica.',
      '«Juntos»: el grupo cuenta como un solo objeto; multiplica por las formas de ordenar a los de adentro.',
      'Un lugar fijo vale 1: «empieza por P» deja solo las demás letras para ordenar.',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Acomoda primero lo restringido y luego lo demás.',
    problemas: [
      {
        id: 'p7b', origen: 'Problema 7b', valor: 12,
        enunciado: 'Una familia, formada por los padres y tres hijos, se sienta en cinco butacas consecutivas del cine.\n¿De cuántas maneras pueden sentarse si los padres se sientan en los extremos?',
        pista: 'Palabras clave: «en los extremos» → las butacas 1 y 5 son de los padres; los hijos van en medio.',
        solucion: { tecnica: 'Restricción: extremos', cierre: false, pasos: [
          datos('padres en las butacas 1 y 5; 3 hijos en las 3 de en medio'),
          { f: '2!', j: 'Los padres: mamá a la izquierda o a la derecha' },
          { f: '3!', j: 'Los hijos se ordenan en el centro' },
          { f: '2! · 3!', j: 'Una cosa Y la otra: se multiplican' },
        ], nota: 'En tus notas decía «2! = 2 x 3! = 12»: la cuenta correcta se escribe 2! · 3! = 2 · 6.' },
      },
      {
        id: 'p11', origen: 'Problema 11', valor: 504,
        enunciado: '¿Cuántos números hay entre 2000 y 3000 que tengan sus cifras diferentes?',
        pista: 'Palabras clave: «entre 2000 y 3000» → la primera cifra es 2. «Cifras diferentes» → las otras tres no pueden ser 2 ni repetirse.',
        solucion: { tecnica: 'Restricción: primera cifra fija', cierre: false, pasos: [
          datos('2 _ _ _ ; 4 cifras distintas'),
          { f: 'primera cifra: solo el 2', j: '1 opción' },
          { f: 'quedan 9 dígitos (0–9 sin el 2) para 3 lugares en orden', j: 'Permutación de lo que sobra' },
          { f: '1 · 9 · 8 · 7 = 1 · P(9, 3)', j: 'Se multiplica' },
        ], nota: 'El 0 sí se puede usar en las otras cifras (2013). 2000 y 3000 no cuentan de todos modos: 2000 repite cifras y 3000 no empieza con 2.' },
      },
      {
        id: 'p21d', origen: 'Problema 21d', valor: 6,
        enunciado: 'Con los números 2, 5, 7 y 9 se forman números de tres cifras distintas.\n¿Cuántos de ellos son pares?',
        pista: 'Palabras clave: «pares» → la última cifra debe ser par, y el único dígito par es el 2.',
        solucion: { tecnica: 'Restricción: última cifra fija', cierre: false, pasos: [
          datos('_ _ 2 ; cifras distintas'),
          { f: 'unidades: solo el 2', j: '1 opción' },
          { f: 'centenas: 3 opciones, decenas: 2', j: 'Los 3 dígitos que quedan, sin repetir' },
          { f: '3 · 2 · 1', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p27a1', origen: 'Problema 27a · solo el coche', valor: 70,
        enunciado: 'Ocho amigos van de viaje en dos coches, 4 en cada coche. Todos tienen licencia de conducir.\nSi solo importa en qué coche va cada uno, ¿de cuántas formas pueden ir?',
        pista: 'Palabras clave: «4 en cada coche» y solo importa el coche → se elige el grupo del coche 1; los demás van en el coche 2.',
        solucion: { tecnica: 'Combinación (repartir en grupos)', cierre: false, pasos: [
          datos('8 amigos; coche 1 y coche 2, 4 en cada uno'),
          { f: '¿Importa el orden? no · ¿Se repite? no', j: 'Dentro de un coche no importa el asiento' },
          { f: 'C(8, 4) = 8! / (4! · 4!)', j: 'Se eligen los 4 del coche 1; los otros 4 ya quedan en el coche 2' },
        ], nota: 'Tus notas decían C(8, 2): el 2 era el número de coches, pero r es cuántos van en cada coche (4). Si los coches fueran iguales (no importa cuál es cuál), se divide entre 2: 70 / 2 = 35.' },
      },
      {
        id: 'p27a2', origen: 'Problema 27a · con asientos', valor: 40320,
        enunciado: 'Ocho amigos van de viaje en dos coches, 4 en cada coche. Todos tienen licencia de conducir.\nSi importa en qué asiento se sienta cada uno, ¿de cuántas formas pueden ir?',
        pista: 'Palabras clave: «importa el asiento» → hay 8 asientos distintos y todos pueden manejar.',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('8 amigos, 8 asientos distintos (4 por coche)'),
          { f: '¿Importa el orden? sí · ¿Se repite? no', j: 'Cada asiento es distinto' },
          { f: '8!', j: 'Como todos pueden manejar, cualquiera va en cualquier asiento' },
        ] },
      },
      {
        id: 'p27b1', origen: 'Problema 27b · solo el coche', valor: 60,
        enunciado: 'Ocho amigos van de viaje en dos coches, 4 en cada coche. Sólo tres tienen licencia de conducir.\nSi solo importa en qué coche va cada uno, ¿de cuántas formas pueden ir?',
        pista: 'Palabras clave: «sólo tres tienen licencia» → cada coche necesita al menos un conductor. Es un «al menos»: total menos los casos que no sirven.',
        solucion: { tecnica: '«Al menos»: total menos lo que no cumple', cierre: false, pasos: [
          datos('3 con licencia, 5 sin licencia; 4 en cada coche'),
          { f: 'C(8, 4)', j: 'Total de repartos, sin fijarse en la licencia (como en 27a)' },
          { f: 'C(5, 4)', j: 'Repartos donde el coche 1 queda sin conductor: sus 4 son de los 5 sin licencia' },
          { f: 'C(5, 4)', j: 'Igual para el coche 2 (no pueden fallar los dos a la vez)' },
          { f: 'C(8, 4) − 2 · C(5, 4)', j: 'Total menos los repartos con un coche sin conductor' },
        ], nota: 'Si además importa QUIÉN maneja cada coche: conductor del coche 1 (3 opciones) · del coche 2 (2) · los otros 6 se reparten 3 y 3: 3 · 2 · C(6, 3) = 120. Tus notas decían C(6, 2): de nuevo r es cuántos van (3 más en cada coche), no el número de coches.' },
      },
      {
        id: 'p27b2', origen: 'Problema 27b · con asientos', valor: 4320,
        enunciado: 'Ocho amigos van de viaje en dos coches, 4 en cada coche. Sólo tres tienen licencia de conducir.\nSi importa en qué asiento se sienta cada uno, ¿de cuántas formas pueden ir?',
        pista: 'Palabras clave: «sólo tres tienen licencia» → los dos asientos de conductor tienen restricción; los otros 6 asientos no.',
        solucion: { tecnica: 'Restricción: asientos de conductor', cierre: false, pasos: [
          datos('3 con licencia; 2 asientos de conductor; 6 asientos más'),
          { f: '3 · 2', j: 'Conductor del coche 1: 3 opciones; del coche 2: 2' },
          { f: '6!', j: 'Las 6 personas que quedan (incluido el tercero con licencia) en los 6 asientos libres' },
          { f: '3 · 2 · 6!', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p31', origen: 'Problema 31', valor: 126,
        enunciado: 'Se quiere formar un equipo de futbol-sala (cinco jugadores) de un total de 10.\nSi sólo tenemos un portero, ¿cuántos equipos distintos podemos formar?',
        pista: ['Palabras clave: «sólo un portero» → el portero va sí o sí; se eligen los otros 4 entre los 9 restantes. «Equipo» → combinación.',
          'Vocabulary: futbol-sala = indoor five-a-side soccer; portero = goalkeeper.'],
        solucion: { tecnica: 'Restricción: un lugar fijo + combinación', cierre: false, pasos: [
          datos('10 jugadores: 1 portero + 9 de campo; equipo de 5'),
          { f: 'portero: 1 opción', j: 'Es el único portero' },
          { f: '¿Importa el orden? no · ¿Se repite? no', j: 'Los 4 de campo forman un grupo' },
          { f: 'C(9, 4) = 9 · 8 · 7 · 6 / 4!', j: 'Se eligen 4 de los 9 de campo' },
        ], nota: 'Tus notas decían 9 · 8 · 7 · 6 = 126, pero 9 · 8 · 7 · 6 = 3024: así se cuentan en orden. Como el orden no importa, se divide entre 4! = 24.' },
      },
      {
        id: 'p35b', origen: 'Problema 35b', valor: 72,
        enunciado: 'Hay 10 candidatos para presidente, secretario y tesorero de un club.\nSi el puesto de presidente ya está asignado a uno de ellos, ¿de cuántas formas se pueden cubrir los otros dos puestos?',
        pista: 'Palabras clave: «ya está asignado» → el presidente es fijo; quedan 9 personas y 2 puestos distintos.',
        solucion: { tecnica: 'Restricción: un lugar fijo + permutación', cierre: false, pasos: [
          datos('presidente fijo; 9 candidatos para 2 puestos'),
          { f: '¿Importa el orden? sí · ¿Se repite? no', j: 'Secretario ≠ tesorero' },
          { f: '1 · P(9, 2) = 1 · 9 · 8', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p37', origen: 'Problema 37', valor: 12,
        enunciado: 'Con las cifras 1, 2, 3, 4 y 5, ¿cuántos números distintos de tres cifras distintas se pueden formar de modo que el 5 ocupe siempre el lugar de las decenas?',
        pista: 'Palabras clave: «el 5 ocupe siempre el lugar de las decenas» → _ 5 _ ; quedan 4 cifras para 2 lugares.',
        solucion: { tecnica: 'Restricción: lugar fijo', cierre: false, pasos: [
          datos('_ 5 _ ; cifras distintas'),
          { f: 'decenas: solo el 5', j: '1 opción' },
          { f: 'centenas: 4 opciones, unidades: 3', j: 'Las 4 cifras que quedan, sin repetir' },
          { f: '4 · 1 · 3', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p38b', origen: 'Problema 38b', valor: 2,
        enunciado: 'Con las cifras 1, 2, 3 y 4 se forman números de tres cifras sin que se repita ninguna.\n¿Cuántos terminan en 34?',
        pista: 'Palabras clave: «terminan en 34» → _ 3 4 ; queda un lugar.',
        solucion: { tecnica: 'Restricción: lugares fijos', cierre: false, pasos: [
          datos('_ 3 4 ; sin repetir'),
          { f: 'centenas: 1 o 2', j: 'El 3 y el 4 ya se usaron' },
          { f: '2 · 1 · 1', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p38c', origen: 'Problema 38c', valor: 12,
        enunciado: 'Con las cifras 1, 2, 3 y 4 se forman números de tres cifras sin que se repita ninguna.\n¿Cuántos son mayores que 300?',
        pista: 'Palabras clave: «mayores que 300» → la primera cifra es 3 o 4.',
        solucion: { tecnica: 'Restricción: primera cifra', cierre: false, pasos: [
          datos('3 _ _  o  4 _ _ ; sin repetir'),
          { f: 'centenas: 2 opciones (3 o 4)', j: 'Lo que pide el problema' },
          { f: 'decenas: 3, unidades: 2', j: 'Las cifras que quedan' },
          { f: '2 · 3 · 2', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p43b', origen: 'Problema 43b', valor: 720,
        enunciado: 'Con las letras de la palabra PARTIDO, ¿cuántas ordenaciones empiezan por P?',
        pista: 'Palabras clave: «empiezan por P» → la P queda fija; se ordenan las otras 6 letras.',
        solucion: { tecnica: 'Restricción: lugar fijo', cierre: false, pasos: [
          datos('P _ _ _ _ _ _'),
          { f: '1 · 6!', j: 'La P fija; A, R, T, I, D, O se ordenan' },
        ] },
      },
      {
        id: 'p43c', origen: 'Problema 43c', valor: 24,
        enunciado: 'Con las letras de la palabra PARTIDO, ¿cuántas ordenaciones empiezan por PAR?',
        pista: 'Palabras clave: «empiezan por PAR» → tres lugares fijos; se ordenan las otras 4 letras.',
        solucion: { tecnica: 'Restricción: lugares fijos', cierre: false, pasos: [
          datos('P A R _ _ _ _'),
          { f: '1 · 1 · 1 · 4!', j: 'P, A, R fijas; T, I, D, O se ordenan' },
        ] },
      },
      {
        id: 'p47', origen: 'Problema 47', valor: 80640,
        enunciado: '¿De cuántas formas se pueden colocar 10 personas en una fila si dos de ellas tienen que estar siempre en los extremos?',
        pista: 'Palabras clave: «en los extremos» → dos personas en los lugares 1 y 10; las otras 8 en medio.',
        solucion: { tecnica: 'Restricción: extremos', cierre: false, pasos: [
          datos('2 personas en los extremos; 8 en medio'),
          { f: '2!', j: 'Las dos de los extremos: quién va a la izquierda' },
          { f: '8!', j: 'Las otras 8 en medio' },
          { f: '2! · 8!', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p52', origen: 'Problema 52', valor: 12,
        enunciado: '¿De cuántas formas distintas pueden sentarse tres chicas y dos chicos en una fila de butacas de un cine, teniendo en cuenta que no pueden estar dos chicos juntos ni dos chicas juntas?',
        pista: 'Palabras clave: «no pueden estar dos chicos juntos ni dos chicas juntas» → tienen que alternarse.',
        solucion: { tecnica: 'Restricción: alternados', cierre: false, pasos: [
          datos('3 chicas (A), 2 chicos (O); alternados'),
          { f: 'A O A O A', j: 'El único patrón posible: con 3 chicas y 2 chicos, las chicas van en los extremos' },
          { f: '3!', j: 'Las chicas en sus 3 lugares' },
          { f: '2!', j: 'Los chicos en sus 2 lugares' },
          { f: '3! · 2!', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p55b', origen: 'Problema 55b', valor: 144,
        enunciado: '¿De cuántas maneras pueden ordenarse 6 libros en un estante si 3 libros determinados deben estar juntos?',
        pista: 'Palabras clave: «juntos» → los 3 libros forman un bloque que cuenta como un solo libro.',
        solucion: { tecnica: 'Restricción: juntos (bloque)', cierre: false, pasos: [
          datos('[3 libros juntos] + 3 libros sueltos = 4 unidades'),
          { f: '4!', j: 'Se ordenan las 4 unidades (el bloque y los 3 sueltos)' },
          { f: '3!', j: 'Se ordenan los 3 libros dentro del bloque' },
          { f: '4! · 3!', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p55c', origen: 'Problema 55c', valor: 48,
        enunciado: '¿De cuántas maneras pueden ordenarse 6 libros en un estante si dos libros determinados deben ocupar los extremos?',
        pista: 'Palabras clave: «ocupar los extremos» → 2 libros en los lugares 1 y 6; 4 en medio.',
        solucion: { tecnica: 'Restricción: extremos', cierre: false, pasos: [
          datos('2 libros en los extremos; 4 en medio'),
          { f: '2!', j: 'Los dos de los extremos: cuál va a la izquierda' },
          { f: '4!', j: 'Los 4 de en medio' },
          { f: '2! · 4!', j: 'Se multiplica' },
        ] },
      },
      {
        id: 'p61', origen: 'Problema 61', valor: 72,
        enunciado: 'Tres matrimonios se reúnen y desean una fotografía en la que estén todos los hombres juntos y también todas las mujeres juntas.\n¿De cuántas formas distintas pueden colocarse?',
        pista: 'Palabras clave: «juntos» (dos veces) → dos bloques: [hombres] y [mujeres].',
        solucion: { tecnica: 'Restricción: juntos (bloques)', cierre: false, pasos: [
          datos('bloque de 3 hombres + bloque de 3 mujeres'),
          { f: '2!', j: 'Orden de los bloques: hombres primero o mujeres primero' },
          { f: '3!', j: 'Los hombres dentro de su bloque' },
          { f: '3!', j: 'Las mujeres dentro de su bloque' },
          { f: '2! · 3! · 3!', j: 'Se multiplica' },
        ] },
      },
    ],
  });
})();
