// Combinaciones: se elige un grupo; el orden no importa y nada se repite → C(n, r) = n! / ((n − r)! · r!).
(() => {
  const datos = (f) => ({ f, j: 'Datos' });
  const NO_NO = (por) => ({ f: '¿Importa el orden? no · ¿Se repite? no', j: por });

  ESTUDIO.actividad({
    id: 'combinaciones',
    titulo: 'Combinaciones',
    corto: 'Combinaciones',
    tipo: 'problemas',
    descripcion: 'Se elige un grupo y el orden no importa: comités, equipos, manos de cartas, apretones de manos, rectas y planos.',
    instrucciones: [
      'Si intercambias a dos elegidos y el resultado es el mismo, el orden no importa: C(n, r) = n! / ((n − r)! · r!).',
      'C(n, r) = P(n, r) / r!: se cuenta en orden y se divide entre las r! formas de ordenar el mismo grupo.',
      'De 2 en 2 (apretones, partidos, segmentos, intersecciones): C(n, 2) = n(n − 1) / 2.',
      'Al revés (te dan el total y piden n): n(n − 1) = 2 · total; busca dos números seguidos que multiplicados den eso.',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Orden no, repetición no: C(n, r).',
    problemas: [
      {
        id: 'p1c', origen: 'Problema 1c', valor: 10,
        enunciado: 'Se distribuyen tres regalos entre cinco chicos.\n¿De cuántas formas, si cada chico sólo puede recibir un regalo pero los tres regalos son idénticos?',
        pista: 'Palabras clave: «idénticos» → no importa quién recibe cuál, solo QUIÉNES reciben.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 5 chicos, r = 3 reciben regalo'),
          NO_NO('Los regalos son iguales: solo importa el grupo de 3 chicos'),
          { f: 'P(5, 3) / 3! = 5 · 4 · 3 / 6', j: 'Contar como en el 1a y dividir entre las 3! formas de repartir los mismos regalos' },
          { f: 'C(5, 3) = 5! / (2! · 3!)', j: 'Combinación' },
        ], nota: 'Compara los tres: 1a (distintos, uno por chico) = P(5, 3); 1b (distintos, puede repetir) = 5³; 1c (idénticos, uno por chico) = C(5, 3).' },
      },
      {
        id: 'p3', origen: 'Problema 3', valor: 105,
        enunciado: 'Un amigo le quiere regalar a otro dos libros y los quiere elegir entre los 15 que le gustan.\n¿De cuántas formas puede hacerlo?',
        pista: 'Palabras clave: «elegir» dos libros para regalar juntos → el orden no importa.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 15 libros, r = 2'),
          NO_NO('Regalar {A, B} es lo mismo que {B, A}'),
          { f: 'C(15, 2) = 15 · 14 / 2', j: 'En orden serían 15 · 14; cada pareja se contó 2 veces' },
        ] },
      },
      {
        id: 'p4', origen: 'Problema 4', valor: 20,
        enunciado: '¿Cuántos planos distintos determinan 6 puntos en el espacio, si nunca hay más de 3 en un mismo plano?\n(Tres puntos determinan un plano.)',
        pista: 'Palabras clave: «determinan» y «tres puntos determinan un plano» → cada grupo de 3 puntos da un plano distinto.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 6 puntos, r = 3 por plano'),
          NO_NO('Los puntos A, B, C dan el mismo plano en cualquier orden'),
          { f: 'C(6, 3) = 6! / (3! · 3!)', j: 'Combinación' },
        ], nota: '«Nunca hay más de 3 en un mismo plano» garantiza que dos grupos distintos no den el mismo plano.' },
      },
      {
        id: 'p5', origen: 'Problema 5', valor: 5,
        enunciado: '¿Cuántos cuadriláteros se pueden formar con los vértices de un pentágono regular?',
        pista: ['Palabras clave: «cuadriláteros» → 4 vértices; «pentágono» → 5 vértices.', 'Vocabulary: cuadrilátero = quadrilateral (4 vertices); pentágono = pentagon (5 vertices).'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 5 vértices, r = 4'),
          NO_NO('Los mismos 4 vértices dan el mismo cuadrilátero'),
          { f: 'C(5, 4) = 5! / (1! · 4!)', j: 'Combinación' },
        ], nota: 'Atajo: elegir 4 de 5 es lo mismo que elegir cuál vértice se queda fuera: 5.' },
      },
      {
        id: 'p6', origen: 'Problema 6', valor: 705432,
        enunciado: 'Un entrenador dispone de 22 jugadores para formar un equipo de fútbol.\n¿Cuántas alineaciones de 11 jugadores puede hacer?',
        pista: ['Palabras clave: «equipo», «alineación» de 11 → un grupo; no hay puestos distintos.', 'Vocabulary: alineación = lineup.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 22 jugadores, r = 11'),
          NO_NO('Solo importa quiénes juegan'),
          { f: 'C(22, 11) = 22! / (11! · 11!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p8', origen: 'Problema 8', valor: 20,
        enunciado: '¿Cuántas opciones tienes si debes escoger tres asignaturas entre seis optativas?',
        pista: ['Palabras clave: «escoger» tres → un grupo.', 'Vocabulary: asignatura optativa = elective course.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 6 optativas, r = 3'),
          NO_NO('Las mismas 3 materias en otro orden son la misma elección'),
          { f: 'C(6, 3) = 6! / (3! · 3!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p9a', origen: 'Problema 9a', valor: 10,
        enunciado: 'Con los números 3, 5, 6, 7 y 9:\n¿cuántos productos distintos se pueden obtener multiplicando dos de estos números?',
        pista: 'Palabras clave: «productos» → multiplicar es conmutativo: 3 · 5 = 5 · 3.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 5 números, r = 2'),
          NO_NO('3 · 5 = 5 · 3; no se multiplica un número por sí mismo'),
          { f: 'C(5, 2) = 5 · 4 / 2', j: 'Combinación' },
          { f: 'sin repetidos: no hay dos parejas con el mismo producto', j: 'Hay que revisarlo porque la pregunta dice «distintos»' },
        ], nota: 'Compáralo con el 9c (cocientes): ahí el orden sí importa y es P(5, 2).' },
      },
      {
        id: 'p17', origen: 'Problema 17', valor: 21,
        enunciado: 'En un plano hay rectas que no son paralelas, ni concurren tres en un mismo punto.\nSi el número de intersecciones es 21, ¿cuántas rectas hay?',
        pista: ['Palabras clave: «intersecciones» → cada pareja de rectas da un punto: C(n, 2). Aquí te dan el resultado y piden n.',
          'Vocabulary: concurrir = to meet at the same point; «no concurren tres en un mismo punto» = no three lines meet at the same point.'],
        solucion: { tecnica: 'Combinación al revés: C(n, 2) = total', cierre: false, pasos: [
          { f: 'C(n, 2) = n(n − 1) / 2 = 21', j: 'Fórmula para memorizar: cada par de rectas da una intersección' },
          { f: 'n(n − 1) = 42', j: 'Se multiplica por 2' },
          { f: '7 · 6 = 42', j: 'Dos números seguidos que multiplicados dan 42' },
          { f: 'C(7, 2) = 7 · 6 / 2 = 21', j: 'Comprobación: n = 7 rectas' },
        ], nota: 'Para memorizar: si te dan el total T de parejas, busca n con n · (n − 1) = 2T.' },
      },
      {
        id: 'p18', origen: 'Problema 18', valor: 105,
        enunciado: 'Todas las personas que asisten a una reunión se estrechan la mano.\nSi hubo 105 apretones, ¿cuántas personas asistieron?',
        pista: ['Palabras clave: «apretones» → cada pareja se da la mano una vez: C(n, 2). Te dan el resultado y piden n.',
          'Vocabulary: estrecharse la mano = to shake hands; apretón (de manos) = handshake.'],
        solucion: { tecnica: 'Combinación al revés: C(n, 2) = total', cierre: false, pasos: [
          { f: 'C(n, 2) = n(n − 1) / 2 = 105', j: 'Fórmula para memorizar: un apretón por cada pareja' },
          { f: 'n(n − 1) = 210', j: 'Se multiplica por 2' },
          { f: '15 · 14 = 210', j: 'Dos números seguidos que multiplicados dan 210' },
          { f: 'C(15, 2) = 15 · 14 / 2 = 105', j: 'Comprobación: n = 15 personas' },
        ], nota: 'Para encontrar los dos números seguidos: empieza cerca de la raíz cuadrada de 2T (√210 ≈ 14.5, así que 15 · 14).' },
      },
      {
        id: 'p19', origen: 'Problema 19', valor: 120,
        enunciado: '¿Cuántos triángulos quedan determinados por 10 puntos si tres cualesquiera no están alineados?',
        pista: ['Palabras clave: «determinados» por puntos y «triángulo» → grupos de 3 puntos.',
          'Vocabulary: alineados = collinear; «tres cualesquiera no están alineados» = no three points lie on the same straight line.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 10 puntos, r = 3 vértices'),
          NO_NO('Los mismos 3 puntos dan el mismo triángulo'),
          { f: 'C(10, 3) = 10! / (7! · 3!)', j: 'Combinación' },
        ], nota: '«No alineados» garantiza que cada grupo de 3 sí forme un triángulo.' },
      },
      {
        id: 'p23', origen: 'Problema 23', valor: 13983816,
        enunciado: 'Para hacer una apuesta en la lotería primitiva hay que marcar con cruces seis números (del 1 al 49).\n¿De cuántas formas diferentes puede marcar una persona?',
        pista: ['Palabras clave: «marcar seis números» → se elige un grupo; no hay primero ni segundo.', 'Vocabulary: lotería primitiva = the Spanish national lottery (6 numbers out of 49).'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 49 números, r = 6'),
          NO_NO('Marcar 3 y luego 7 es lo mismo que 7 y luego 3'),
          { f: 'C(49, 6) = 49! / (43! · 6!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p25', origen: 'Problema 25', valor: 20,
        enunciado: 'Te enseñan 6 discos para que elijas 3 como regalo.\n¿De cuántas formas puedes elegir?',
        pista: 'Palabras clave: «elijas 3» → un grupo.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 6 discos, r = 3'),
          NO_NO('Solo importa qué 3 discos te llevas'),
          { f: 'C(6, 3) = 6! / (3! · 3!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p32a', origen: 'Problema 32a', valor: 45,
        enunciado: 'Se juega un torneo entre 10 equipos por el sistema de liga, a una sola vuelta.\n¿Cuántos partidos habrán de jugarse en total?',
        pista: ['Palabras clave: «partidos» → de 2 en 2. «A una sola vuelta» → cada pareja juega una vez.',
          'Vocabulary: sistema de liga = round-robin (every team plays every other team); a una sola vuelta = each pair plays only once.'],
        solucion: { tecnica: 'Combinación C(n, 2)', cierre: false, pasos: [
          datos('n = 10 equipos, partidos de 2'),
          NO_NO('A contra B es el mismo partido que B contra A'),
          { f: 'C(10, 2) = 10 · 9 / 2', j: 'Combinación de 2 en 2' },
        ], nota: 'A doble vuelta (ida y vuelta) sí importaría quién es local: sería P(10, 2) = 10 · 9.' },
      },
      {
        id: 'p42', origen: 'Problema 42', valor: 45,
        enunciado: 'Si se tienen 10 puntos no alineados, ¿cuántos segmentos habrán de trazarse para unirlos todos, dos a dos?',
        pista: ['Palabras clave: «dos a dos» → cada pareja de puntos da un segmento.', 'Vocabulary: trazar = to draw (a line); segmento = line segment.'],
        solucion: { tecnica: 'Combinación C(n, 2)', cierre: false, pasos: [
          datos('n = 10 puntos, segmentos de 2 puntos'),
          NO_NO('El segmento AB es el mismo que BA'),
          { f: 'C(10, 2) = 10 · 9 / 2', j: 'Combinación de 2 en 2' },
        ] },
      },
      {
        id: 'p46', origen: 'Problema 46', valor: 252,
        enunciado: 'Un matrimonio quiere invitar a sus amigos a cenar, pero solo puede invitar a 5 a la vez.\nSi quieren invitar a 10 amigos, ¿de cuántas maneras pueden invitar a 5 de ellos?',
        pista: 'Palabras clave: «invitar a 5» → un grupo de invitados.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 10 amigos, r = 5'),
          NO_NO('Solo importa quiénes vienen'),
          { f: 'C(10, 5) = 10 · 9 · 8 · 7 · 6 / 5!', j: 'En orden serían 10 · 9 · 8 · 7 · 6; se divide entre 5!' },
        ] },
      },
      {
        id: 'p49a', origen: 'Problema 49a', valor: 455,
        enunciado: 'En una clase hay 10 niños y 5 niñas.\n¿De cuántas maneras puede escoger el profesor un grupo de 3 alumnos?',
        pista: 'Palabras clave: «grupo» → combinación. Aquí no importa si son niños o niñas: son 15 alumnos.',
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 15 alumnos, r = 3'),
          NO_NO('Es un grupo'),
          { f: 'C(15, 3) = 15! / (12! · 3!)', j: 'Combinación' },
        ], nota: 'La parte b (con una sola niña) está en «Principios».' },
      },
      {
        id: 'p53', origen: 'Problema 53', valor: 210,
        enunciado: 'En un programa de televisión intervienen cuatro presentadores. Si en la emisora trabajan 10 presentadores,\n¿de cuántas formas distintas se puede presentar el programa?',
        pista: ['Palabras clave: no hay papeles distintos entre los 4 presentadores → solo importa el grupo.', 'Vocabulary: emisora = TV/radio station.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 10 presentadores, r = 4'),
          NO_NO('Los 4 presentan juntos, sin puestos distintos'),
          { f: 'C(10, 4) = 10 · 9 · 8 · 7 / 4!', j: 'Combinación' },
        ] },
      },
      {
        id: 'p54', origen: 'Problema 54', valor: 658008,
        enunciado: '¿Cuántas jugadas diferentes se pueden obtener si se sacan cinco cartas de una baraja de 40 cartas?',
        pista: ['Palabras clave: una mano de cartas → se elige un grupo de 5.', 'Vocabulary: jugada = hand (a combination of cards); baraja = deck of cards.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 40 cartas, r = 5'),
          NO_NO('La misma mano en otro orden es la misma jugada'),
          { f: 'C(40, 5) = 40! / (35! · 5!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p56', origen: 'Problema 56', valor: 35,
        enunciado: 'Se quiere preparar una salsa con tres ingredientes. Si disponemos de siete ingredientes en la despensa,\n¿cuántas salsas distintas se podrían preparar?',
        pista: ['Palabras clave: los ingredientes se mezclan → el orden no importa.', 'Vocabulary: despensa = pantry.'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 7 ingredientes, r = 3'),
          NO_NO('La misma mezcla en otro orden es la misma salsa'),
          { f: 'C(7, 3) = 7! / (4! · 3!)', j: 'Combinación' },
        ] },
      },
      {
        id: 'p58', origen: 'Problema 58', valor: 105,
        enunciado: 'A una reunión asisten 15 personas y se intercambian saludos entre todos.\n¿Cuántos saludos se han intercambiado?',
        pista: 'Palabras clave: «saludos» entre todos → de 2 en 2 (problema de los apretones).',
        solucion: { tecnica: 'Combinación C(n, 2)', cierre: false, pasos: [
          datos('n = 15 personas, saludos de 2'),
          NO_NO('A saluda a B es el mismo saludo que B a A'),
          { f: 'C(15, 2) = 15 · 14 / 2', j: 'Combinación de 2 en 2' },
        ], nota: 'Es el #18 al derecho: allá te daban 105 y pedían 15.' },
      },
      {
        id: 'p59', origen: 'Problema 59', valor: 495,
        enunciado: '¿De cuántas maneras se pueden distribuir las ocho últimas localidades de un partido de fútbol entre los doce aficionados que aún esperan en la cola de entrada?',
        pista: ['Palabras clave: las 8 localidades son iguales (entradas) → solo importa QUIÉNES entran.',
          'Vocabulary: localidad = ticket/seat (for an event); aficionado = fan; cola = line (queue).'],
        solucion: { tecnica: 'Combinación C(n, r)', cierre: false, pasos: [
          datos('n = 12 aficionados, r = 8 entradas'),
          NO_NO('Las entradas son iguales'),
          { f: 'C(12, 8) = 12! / (4! · 8!)', j: 'Combinación' },
          { f: 'C(12, 8) = C(12, 4)', j: 'Elegir los 8 que entran es lo mismo que elegir los 4 que se quedan fuera' },
        ] },
      },
    ],
  });
})();
