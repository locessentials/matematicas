// Factorial y permutaciones: el orden sí importa y no se repite.
// n! cuando se ordenan todos; P(n, r) = n! / (n − r)! cuando se eligen y ordenan r de n.
(() => {
  const datos = (f) => ({ f, j: 'Datos' });
  const clase = (orden, repite, por) => ({ f: `¿Importa el orden? ${orden} · ¿Se repite? ${repite}`, j: por });
  const SI_NO = (por) => clase('sí', 'no', por);

  ESTUDIO.actividad({
    id: 'permutaciones',
    titulo: 'Factorial y permutaciones',
    corto: 'Permutaciones',
    tipo: 'problemas',
    descripcion: 'El orden sí importa y nada se repite: puestos distintos, premios distintos, filas, palabras, números con cifras distintas.',
    instrucciones: [
      '¿Se ordenan TODOS los objetos? → n!',
      '¿Se eligen r de n y el orden importa (puestos, premios o lugares distintos)? → P(n, r) = n! / (n − r)! = n · (n − 1) · … (r factores).',
      'Pista para saber si importa el orden: si intercambias a dos, ¿cambia el resultado?',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Orden sí, repetición no: n! o P(n, r).',
    problemas: [
      {
        id: 'p1a', origen: 'Problema 1a', valor: 60,
        enunciado: 'Se distribuyen tres regalos distintos entre cinco chicos.\n¿De cuántas formas, si cada chico sólo puede recibir un regalo?',
        pista: 'Palabras clave: «regalos distintos» → importa quién recibe cuál. «Sólo un regalo» → no se repite chico.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 5 chicos, r = 3 regalos'),
          SI_NO('Los regalos son distintos; un chico no recibe dos'),
          { f: 'P(5, 3) = 5! / (5 − 3)! = 5 · 4 · 3', j: '5 chicos para el 1er regalo, 4 para el 2º, 3 para el 3º' },
        ] },
      },
      {
        id: 'p7a', origen: 'Problema 7a', valor: 120,
        enunciado: 'Una familia, formada por los padres y tres hijos, va al cine y se sientan en cinco butacas consecutivas.\n¿De cuántas maneras distintas pueden sentarse?',
        pista: ['Palabras clave: «cinco butacas» para cinco personas → se ordenan todos.', 'Vocabulary: butaca = seat (theater seat).'],
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('5 personas, 5 butacas'),
          SI_NO('Cambiar a dos de lugar da otro acomodo'),
          { f: '5!', j: 'Se ordenan las 5 personas' },
        ] },
      },
      {
        id: 'p9c', origen: 'Problema 9c', valor: 20,
        enunciado: 'Con los números 3, 5, 6, 7 y 9:\n¿cuántos cocientes distintos se pueden obtener dividiendo dos de estos números?',
        pista: ['Palabras clave: «cocientes» → en una división sí importa el orden: 3 / 5 ≠ 5 / 3.', 'Vocabulary: cociente = quotient (the result of a division).'],
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 5 números, r = 2 (dividendo y divisor)'),
          SI_NO('a / b ≠ b / a, y no se divide un número entre sí mismo'),
          { f: 'P(5, 2) = 5 · 4', j: 'Dividendo: 5 opciones; divisor: 4' },
          { f: 'sin repetidos: ningún par de divisiones da el mismo cociente', j: 'Por ejemplo 3 / 6 = 1/2 y no hay otro par que dé 1/2' },
        ], nota: 'Compáralo con el 9a: para el producto el orden no importa (3 · 5 = 5 · 3) y es C(5, 2); para el cociente sí importa y es P(5, 2).' },
      },
      {
        id: 'p13', origen: 'Problema 13', valor: 5040,
        enunciado: 'Un barco tiene diez banderas diferentes para hacer señales; cada señal se forma colocando 4 banderas en un mástil.\n¿Cuántas señales distintas pueden hacer desde el barco?',
        pista: ['Palabras clave: «colocando en un mástil» → una arriba de otra: importa el orden. «Diez banderas diferentes» → una bandera no se usa dos veces.', 'Vocabulary: mástil = mast (flagpole on a ship).'],
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 10 banderas, r = 4 lugares en el mástil'),
          SI_NO('Otro orden de las banderas es otra señal; cada bandera se usa una vez'),
          { f: 'P(10, 4) = 10! / 6! = 10 · 9 · 8 · 7', j: 'Permutación' },
        ] },
      },
      {
        id: 'p20', origen: 'Problema 20', valor: 120,
        enunciado: '¿De cuántas formas se pueden sentar tres personas en seis sillas?',
        pista: 'Palabras clave: personas en sillas → cada persona elige silla, y dos personas no se sientan en la misma.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 6 sillas, r = 3 personas'),
          SI_NO('Las personas son distintas; cada silla es para una persona'),
          { f: 'P(6, 3) = 6! / 3! = 6 · 5 · 4', j: 'Persona 1: 6 sillas, persona 2: 5, persona 3: 4' },
        ] },
      },
      {
        id: 'p21b', origen: 'Problema 21b', valor: 24,
        enunciado: 'Con los números 2, 5, 7 y 9:\n¿cuántos números de tres cifras distintas puedes formar?',
        pista: 'Palabras clave: «cifras distintas» → no se repite. En un número el orden de las cifras importa: 257 ≠ 752.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 4 dígitos, r = 3 cifras'),
          SI_NO('257 ≠ 752; «distintas»'),
          { f: 'P(4, 3) = 4 · 3 · 2', j: 'Centenas: 4, decenas: 3, unidades: 2' },
        ] },
      },
      {
        id: 'p21c', origen: 'Problema 21c', valor: 24,
        enunciado: 'Con los números 2, 5, 7 y 9:\n¿cuántos números de cuatro cifras distintas puedes formar?',
        pista: 'Palabras clave: «cuatro cifras distintas» con 4 dígitos → se usan todos.',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('4 dígitos, 4 cifras'),
          SI_NO('Se ordenan los 4 dígitos'),
          { f: '4! = 4 · 3 · 2 · 1', j: 'Ordenar todos' },
        ], },
      },
      {
        id: 'p24', origen: 'Problema 24', valor: 90,
        enunciado: '¿De cuántas formas se pueden cubrir los puestos de Presidente y Secretario de una comunidad de vecinos, contando con 10 vecinos para ello?',
        pista: ['Palabras clave: «puestos» distintos (Presidente, Secretario) → importa quién queda en cuál.', 'Vocabulary: comunidad de vecinos = homeowners’ / residents’ association.'],
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 10 vecinos, r = 2 puestos'),
          SI_NO('Ana presidenta y Luis secretario ≠ Luis presidente y Ana secretaria'),
          { f: 'P(10, 2) = 10 · 9', j: 'Permutación' },
        ] },
      },
      {
        id: 'p26', origen: 'Problema 26', valor: 120,
        enunciado: '¿Cuántas palabras se pueden escribir con las letras de SOBRE, sin repetir ninguna?',
        pista: 'Palabras clave: «sin repetir» y usar las letras de SOBRE → se ordenan las 5 letras (todas distintas).',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('5 letras distintas: S, O, B, R, E'),
          SI_NO('Otro orden es otra palabra'),
          { f: '5!', j: 'Ordenar todas' },
        ], nota: 'Aquí no hay letras repetidas. Compáralo con MATEMATICAS (#50), donde sí hay y se divide.' },
      },
      {
        id: 'p28', origen: 'Problema 28', valor: 720,
        enunciado: 'En una carrera compiten 10 caballos. En los boletos hay que indicar el nombre del 1º, 2º y 3º.\n¿Cuántos deberemos rellenar para asegurarnos de que ganaremos?',
        pista: ['Palabras clave: «1º, 2º y 3º» → lugares distintos: importa el orden. Vocabulary: boleto = (betting) ticket.'],
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 10 caballos, r = 3 lugares'),
          SI_NO('A 1º y B 2º ≠ B 1º y A 2º'),
          { f: 'P(10, 3) = 10! / 7! = 10 · 9 · 8', j: 'Un boleto por cada podio posible' },
        ] },
      },
      {
        id: 'p30', origen: 'Problema 30', valor: 6840,
        enunciado: 'En una clase de 20 alumnos se van a conceder 3 premios: uno al más destacado en matemáticas, otro al mejor en historia y otro al mejor deportista.\n¿De cuántas formas distintas podemos hacerlo?',
        pista: 'Palabras clave: premios distintos (matemáticas, historia, deporte) → importa quién recibe cuál.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 20 alumnos, r = 3 premios distintos'),
          SI_NO('Los premios son distintos; aquí se supone que un alumno recibe un solo premio'),
          { f: 'P(20, 3) = 20 · 19 · 18', j: 'Permutación' },
        ], nota: 'Si un mismo alumno pudiera ganar varios premios, sería 20³ (con repetición). Fíjate en qué supone el problema.' },
      },
      {
        id: 'p32b', origen: 'Problema 32b', valor: 720,
        enunciado: 'Se juega un torneo entre 10 equipos por el sistema de liga, a una sola vuelta.\nSi reciben trofeo los tres primeros, ¿de cuántas formas pueden repartirse los trofeos si son distintos?',
        pista: 'Palabras clave: «trofeos distintos» → 1º, 2º y 3º: importa el orden.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 10 equipos, r = 3 trofeos distintos'),
          SI_NO('Quedar 1º no es lo mismo que quedar 3º'),
          { f: 'P(10, 3) = 10 · 9 · 8', j: 'Permutación' },
        ], nota: 'Compáralo con el 32a (partidos): ahí es C(10, 2) porque un partido A–B es lo mismo que B–A.' },
      },
      {
        id: 'p33a', origen: 'Problema 33a', valor: 24,
        enunciado: 'Con los dígitos 1, 3, 5 y 7, ¿cuántos números de tres cifras distintas se pueden formar?',
        pista: 'Palabras clave: «cifras distintas» → no se repite.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 4 dígitos, r = 3 cifras'),
          SI_NO('Es un número: el orden importa; «distintas»'),
          { f: 'P(4, 3) = 4 · 3 · 2', j: 'Permutación' },
        ], nota: 'La segunda pregunta (pudiendo repetir) está en «Con repetición»: 4³.' },
      },
      {
        id: 'p34', origen: 'Problema 34', valor: 1320,
        enunciado: 'En un campeonato de fútbol participan 12 equipos.\n¿De cuántas maneras se pueden ocupar los tres primeros puestos?',
        pista: 'Palabras clave: «tres primeros puestos» → 1º, 2º, 3º: importa el orden.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 12 equipos, r = 3 puestos'),
          SI_NO('Cada puesto es distinto'),
          { f: 'P(12, 3) = 12 · 11 · 10', j: '1º: 12 opciones, 2º: 11, 3º: 10' },
        ] },
      },
      {
        id: 'p35a', origen: 'Problema 35a', valor: 720,
        enunciado: '¿De cuántas formas diferentes se pueden cubrir los puestos de presidente, secretario y tesorero de un club deportivo, sabiendo que hay 10 candidatos?',
        pista: 'Palabras clave: «puestos» con nombre → importa quién ocupa cuál.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 10 candidatos, r = 3 puestos'),
          SI_NO('Presidente ≠ tesorero; una persona ocupa un solo puesto'),
          { f: 'P(10, 3) = 10 · 9 · 8', j: 'Permutación' },
        ] },
      },
      {
        id: 'p36a', origen: 'Problema 36a', valor: 720,
        enunciado: '¿De cuántas maneras pueden acomodarse 6 personas en una fila de 5 sillas?',
        pista: 'Palabras clave: 6 personas y solo 5 sillas → se eligen 5 de las 6 y se ordenan (una se queda de pie).',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 6 personas, r = 5 sillas'),
          SI_NO('Cambiar a dos de silla da otro acomodo'),
          { f: 'P(6, 5) = 6! / 1! = 6 · 5 · 4 · 3 · 2', j: 'Silla 1: 6 opciones, silla 2: 5, … silla 5: 2' },
        ], nota: 'Da lo mismo que 6! (#36b): quien se queda de pie queda decidido al llenar la última silla.' },
      },
      {
        id: 'p36b', origen: 'Problema 36b', valor: 720,
        enunciado: '¿De cuántas maneras pueden acomodarse 6 personas en una fila de 6 sillas?',
        pista: 'Palabras clave: «fila» y tantas sillas como personas → se ordenan todos.',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('6 personas, 6 sillas en fila'),
          SI_NO('En una fila cada lugar es distinto'),
          { f: '6!', j: 'Ordenar todos' },
        ], nota: 'Compáralo con el 36c (mesa redonda): ahí es (6 − 1)! porque rotar no cambia el acomodo.' },
      },
      {
        id: 'p38a', origen: 'Problema 38a', valor: 24,
        enunciado: '¿Cuántos números de tres cifras se pueden formar con las cifras 1, 2, 3 y 4 sin que se repita ninguna?',
        pista: 'Palabras clave: «sin que se repita ninguna».',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 4 cifras, r = 3 lugares'),
          SI_NO('Es un número; «sin que se repita»'),
          { f: 'P(4, 3) = 4 · 3 · 2', j: 'Permutación' },
        ] },
      },
      {
        id: 'p40', origen: 'Problema 40', valor: 24360,
        enunciado: 'En una carrera ciclista participan 30 corredores; al llegar a la meta se entregan tres premios distintos a distintos corredores.\n¿De cuántas formas se podrá realizar la entrega?',
        pista: 'Palabras clave: «premios distintos» → importa el orden; «a distintos corredores» → no se repite.',
        solucion: { tecnica: 'Permutación P(n, r)', cierre: false, pasos: [
          datos('n = 30 corredores, r = 3 premios'),
          SI_NO('Premios distintos, a corredores distintos'),
          { f: 'P(30, 3) = 30 · 29 · 28', j: 'Permutación' },
        ] },
      },
      {
        id: 'p43a', origen: 'Problema 43a', valor: 5040,
        enunciado: 'Con las letras de la palabra PARTIDO, ¿cuántas ordenaciones distintas se pueden hacer?',
        pista: 'Palabras clave: «ordenaciones» de todas las letras; las 7 letras de PARTIDO son distintas.',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('7 letras distintas'),
          SI_NO('Otro orden es otra palabra'),
          { f: '7!', j: 'Ordenar todas' },
        ], nota: 'Las partes b y c (empiezan por P, por PAR) están en «Restricciones».' },
      },
      {
        id: 'p44', origen: 'Problema 44', valor: 120,
        enunciado: '¿De cuántas formas se pueden sentar cinco personas en una fila de butacas de un cine?',
        pista: 'Palabras clave: «fila» → cada lugar es distinto (no es círculo).',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('5 personas en fila'),
          SI_NO('Cada butaca es distinta'),
          { f: '5!', j: 'Ordenar todos' },
        ], nota: 'Compáralo con una mesa circular): (5 − 1)!.' },
      },
      {
        id: 'p51', origen: 'Problema 51', valor: 120,
        enunciado: '¿De cuántas formas distintas pueden llegar a la meta cinco atletas en una carrera?',
        pista: 'Palabras clave: «llegar a la meta» → el orden de llegada.',
        solucion: { tecnica: 'Factorial n!', cierre: false, pasos: [
          datos('5 atletas, 5 lugares de llegada'),
          SI_NO('Llegar 1º no es lo mismo que llegar 5º'),
          { f: '5!', j: 'Ordenar todos' },
        ] },
      },
    ],
  });
})();
