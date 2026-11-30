// Objetos idénticos y permutación circular: se cuenta como si todo fuera distinto y se divide entre lo que no se distingue.
(() => {
  const datos = (f) => ({ f, j: 'Datos' });

  ESTUDIO.actividad({
    id: 'identicos',
    titulo: 'Objetos idénticos y permutación circular',
    corto: 'Idénticos y circular',
    tipo: 'problemas',
    descripcion: 'Arreglos donde algunos cambios no se notan: letras o bolas repetidas (se divide entre sus factoriales) y mesas redondas (rotar no cuenta).',
    instrucciones: [
      'Objetos repetidos: ordena todo como si fuera distinto (n!) y divide entre el factorial de cada grupo de iguales: n! / (n₁! · n₂! · …).',
      'Mesa redonda o círculo: fija a una persona y ordena a las demás: (n − 1)!.',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Divide entre lo que no se distingue.',
    problemas: [
      {
        id: 'p36c', origen: 'Problema 36c', valor: 120,
        enunciado: '¿De cuántas maneras pueden acomodarse 6 personas alrededor de una mesa redonda de 6 sillas?',
        pista: 'Palabras clave: «alrededor de una mesa redonda» → permutación circular.',
        solucion: { tecnica: 'Permutación circular (n − 1)!', cierre: false, pasos: [
          datos('6 personas en círculo'),
          { f: 'se fija a una persona en una silla', j: 'Rotar a todos una silla no cambia quién está junto a quién' },
          { f: '(6 − 1)! = 5!', j: 'Se ordenan las otras 5' },
        ], nota: 'En fila sería 6!; en círculo cada acomodo aparece 6 veces (una por rotación), así que 6! / 6 = 5!.' },
      },
      {
        id: 'p45', origen: 'Problema 45', valor: 24,
        enunciado: '¿De cuántas formas distintas se pueden sentar cinco personas alrededor de una mesa circular?',
        pista: 'Palabras clave: «alrededor de una mesa circular».',
        solucion: { tecnica: 'Permutación circular (n − 1)!', cierre: false, pasos: [
          datos('5 personas en círculo'),
          { f: 'se fija a una persona en una silla', j: 'Las rotaciones no cuentan' },
          { f: '(5 − 1)! = 4!', j: 'Se ordenan las otras 4' },
        ] },
      },
      {
        id: 'p48', origen: 'Problema 48', valor: 277200,
        enunciado: 'En una urna hay tres bolas rojas, tres verdes, cuatro negras y dos azules.\n¿De cuántas maneras distintas pueden sacarse, bola a bola, de la urna?',
        pista: ['Palabras clave: «bola a bola» → importa el orden; las bolas del mismo color no se distinguen.', 'Vocabulary: urna = urn (a container you draw balls from).'],
        solucion: { tecnica: 'Permutación con objetos idénticos', cierre: false, pasos: [
          datos('12 bolas: 3 rojas, 3 verdes, 4 negras, 2 azules'),
          { f: '12!', j: 'Si todas las bolas fueran distintas' },
          { f: 'cambiar dos bolas del mismo color no se nota', j: 'Se divide entre los órdenes de cada color' },
          { f: '12! / (3! · 3! · 4! · 2!)', j: 'Multinomial' },
        ] },
      },
      {
        id: 'p50', origen: 'Problema 50', valor: 1663200,
        enunciado: '¿Cuántas palabras distintas se pueden formar con las letras de la palabra MATEMATICAS?',
        pista: 'Palabras clave: «palabras distintas» → intercambiar dos A (o dos M, o dos T) no cambia la palabra.',
        solucion: { tecnica: 'Permutación con objetos idénticos', cierre: false, pasos: [
          datos('11 letras: M ×2, A ×3, T ×2, E, I, C, S'),
          { f: '11!', j: 'Si todas las letras fueran distintas' },
          { f: '11! / (2! · 3! · 2!)', j: 'Se divide entre los órdenes de las M, las A y las T' },
        ], nota: 'Las letras que aparecen una sola vez dividen entre 1! = 1, así que no se escriben.' },
      },
      {
        id: 'p55d', origen: 'Problema 55d', valor: 120,
        enunciado: '¿De cuántas maneras pueden ordenarse 6 libros en un estante si tres libros son iguales entre sí?',
        pista: 'Palabras clave: «iguales entre sí» → intercambiar esos 3 no se nota.',
        solucion: { tecnica: 'Permutación con objetos idénticos', cierre: false, pasos: [
          datos('6 libros: 3 iguales y 3 distintos'),
          { f: '6!', j: 'Si todos fueran distintos' },
          { f: '6! / 3!', j: 'Se divide entre los 3! órdenes de los libros iguales' },
        ] },
      },
      {
        id: 'p39b', origen: 'Problema 39b', valor: 64064,
        enunciado: '¿Cuántas quinielas de 14 resultados debemos sellar para estar seguros de obtener 14 aciertos,\nsi ponemos nueve «1»?',
        pista: ['Palabras clave: «ponemos nueve 1» → sabemos que hay nueve 1, pero no en qué partidos. Los otros 5 partidos son X o 2.',
          'Vocabulary: sellar (una quiniela) = to submit/stamp a betting slip; acierto = correct prediction.'],
        solucion: { tecnica: 'Combinación + permutación con repetición', cierre: false, pasos: [
          datos('14 partidos: 9 llevan 1; los otros 5 llevan X o 2'),
          { f: 'C(14, 9)', j: 'En qué 9 partidos van los 1 (el orden de los 1 entre sí no importa: son iguales)' },
          { f: '2⁵', j: 'Cada uno de los otros 5 partidos: X o 2' },
          { f: 'C(14, 9) · 2⁵', j: 'Se multiplica' },
        ], nota: 'Tus notas decían 3⁵, como si los 1 ya estuvieran en partidos fijos (eso sería como el 39a). Pero el problema solo dice CUÁNTOS 1 hay, no dónde; y los otros 5 no pueden ser 1, así que tienen 2 opciones, no 3.' },
      },
      {
        id: 'p39c', origen: 'Problema 39c', valor: 45045,
        enunciado: '¿Cuántas quinielas de 14 resultados debemos sellar para estar seguros de obtener 14 aciertos,\nsi ponemos ocho «1», cuatro «X» y dos «2»?',
        pista: 'Palabras clave: «ocho 1, cuatro X y dos 2» → sabemos cuántos hay de cada uno, pero no en qué partidos: es ordenar 14 símbolos con repetidos.',
        solucion: { tecnica: 'Permutación con objetos idénticos', cierre: false, pasos: [
          datos('14 símbolos: 1 ×8, X ×4, 2 ×2'),
          { f: '14!', j: 'Si todos los símbolos fueran distintos' },
          { f: '14! / (8! · 4! · 2!)', j: 'Se divide entre los órdenes de cada símbolo repetido (como MATEMATICAS)' },
        ], nota: 'Tus notas decían 3⁰ = 1, como si ya supiéramos el resultado de cada partido. El problema dice cuántos 1, X y 2 hay, no en qué partido va cada uno: hay que acomodarlos.' },
      },
    ],
  });
})();
