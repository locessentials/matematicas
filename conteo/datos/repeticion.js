// Permutación con repetición: r lugares, cada uno con cualquiera de n opciones → nʳ.
(() => {
  const datos = (f) => ({ f, j: 'Datos' });
  const SI_SI = (por) => ({ f: '¿Importa el orden? sí · ¿Se repite? sí', j: por });

  ESTUDIO.actividad({
    id: 'repeticion',
    titulo: 'Permutación con repetición',
    corto: 'Con repetición',
    tipo: 'problemas',
    descripcion: 'Cada lugar se llena con cualquiera de las n opciones, aunque ya se haya usado: dados, quinielas, matrículas, cifras que se pueden repetir.',
    instrucciones: [
      'Cuenta los lugares (r) y las opciones por lugar (n): son nʳ.',
      'Fíjate en qué es lugar y qué es opción: en una quiniela los lugares son los partidos y las opciones son 1, X, 2.',
      'Si cada lugar tiene un número distinto de opciones (letras y números), multiplica: 26³ · 10³.',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Orden sí, repetición sí: nʳ.',
    problemas: [
      {
        id: 'p1b', origen: 'Problema 1b', valor: 125,
        enunciado: 'Se distribuyen tres regalos distintos entre cinco chicos.\n¿De cuántas formas, si a cada chico le puede tocar más de un regalo?',
        pista: 'Palabras clave: «le puede tocar más de un regalo» → el mismo chico se puede repetir.',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 3 regalos · opciones: 5 chicos'),
          SI_SI('Los regalos son distintos; un chico puede recibir varios'),
          { f: '5 · 5 · 5 = 5³', j: 'Cada regalo puede ir a cualquiera de los 5' },
        ], nota: 'Los lugares son los regalos (cada regalo «elige» un chico), no los chicos. Por eso es 5³ y no 3⁵.' },
      },
      {
        id: 'p10', origen: 'Problema 10', valor: 1296,
        enunciado: '¿Cuántos resultados distintos pueden aparecer al lanzar un dado 4 veces?',
        pista: 'Palabras clave: «lanzar 4 veces» → 4 lugares; un número puede volver a salir.',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 4 lanzamientos · opciones: 6 caras'),
          SI_SI('(1, 2, …) ≠ (2, 1, …) y un número puede salir varias veces'),
          { f: '6⁴ = 6 · 6 · 6 · 6', j: 'Permutación con repetición' },
        ] },
      },
      {
        id: 'p15', origen: 'Problema 15', valor: 100000,
        enunciado: 'Una cafetería vende 10 tipos de café diferentes. Cinco amigos quieren tomar cada uno un café.\n¿Cuántas formas posibles tienen de hacerlo?',
        pista: 'Palabras clave: «cada uno un café» → cada amigo elige; dos amigos pueden pedir el mismo tipo.',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 5 amigos · opciones: 10 cafés'),
          SI_SI('Importa qué amigo pide qué; un tipo de café se puede repetir'),
          { f: '10⁵', j: 'Cada amigo tiene 10 opciones' },
        ] },
      },
      {
        id: 'p16a', origen: 'Problema 16a', valor: 729,
        enunciado: '¿Cuántos números de 6 cifras puedes escribir con los dígitos 1, 2 y 3?',
        pista: 'Palabras clave: «cifras» sin decir «distintas» → se pueden repetir (con 3 dígitos y 6 cifras, tienen que repetirse).',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 6 cifras · opciones: 3 dígitos'),
          SI_SI('Es un número; los dígitos se repiten'),
          { f: '3⁶', j: 'Cada cifra tiene 3 opciones' },
        ], nota: 'La parte b («al menos una vez») está en «Principios».' },
      },
      {
        id: 'p21a', origen: 'Problema 21a', valor: 64,
        enunciado: 'Con los números 2, 5, 7 y 9:\n¿cuántos números de tres cifras puedes formar?',
        pista: 'Palabras clave: «tres cifras» sin «distintas» → se pueden repetir (por ejemplo 557).',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 3 cifras · opciones: 4 dígitos'),
          SI_SI('No dice «distintas»'),
          { f: '4³', j: 'Cada cifra tiene 4 opciones' },
        ], nota: 'Compáralo con el 21b, que dice «cifras distintas»: 4 · 3 · 2.' },
      },
      {
        id: 'p22', origen: 'Problema 22', valor: 14348907,
        enunciado: '¿Cuántas columnas tenemos que cubrir para acertar seguro una quiniela?\nCada columna tiene 15 resultados a elegir entre 1, X, 2.',
        pista: ['Palabras clave: «quiniela» → cada partido es un lugar con 3 opciones (1, X, 2).',
          'Vocabulary: quiniela = football pools (a betting card where you predict 15 match results); columna = one full set of predictions; acertar seguro = to guarantee a win.'],
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 15 partidos · opciones: 1, X, 2'),
          SI_SI('Cada partido es distinto; el mismo resultado puede salir en muchos partidos'),
          { f: '3¹⁵', j: 'Una columna por cada combinación posible de resultados' },
        ] },
      },
      {
        id: 'p33b', origen: 'Problema 33b', valor: 64,
        enunciado: 'Con los dígitos 1, 3, 5 y 7, ¿cuántos números de tres cifras se pueden formar si se pueden repetir las cifras?',
        pista: 'Palabras clave: «se pueden repetir».',
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 3 cifras · opciones: 4 dígitos'),
          SI_SI('Lo dice el problema'),
          { f: '4³', j: 'Cada cifra tiene 4 opciones' },
        ] },
      },
      {
        id: 'p39a', origen: 'Problema 39a', valor: 19683,
        enunciado: '¿Cuántas quinielas de 14 resultados debemos sellar para estar seguros de obtener 14 aciertos,\nsupuestos 5 resultados fijos?',
        pista: ['Palabras clave: «5 resultados fijos» → esos 5 partidos ya los sabemos; solo quedan 14 − 5 = 9 partidos con 3 opciones.',
          'Vocabulary: sellar (una quiniela) = to submit/stamp a betting slip; acierto = correct prediction.'],
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('14 partidos, 5 ya fijos → 9 lugares · opciones: 1, X, 2'),
          SI_SI('Como en toda quiniela'),
          { f: '3⁹', j: 'Los 5 fijos tienen 1 sola opción: 1⁵ · 3⁹' },
        ] },
      },
      {
        id: 'p41', origen: 'Problema 41', valor: 17576000,
        enunciado: 'Las nuevas matrículas de los coches están formadas por tres letras seguidas de tres números, repetidos o no.\n¿Cuántos coches se podrán matricular por este sistema? (El alfabeto tiene 26 letras.)',
        pista: ['Palabras clave: «matrículas», «repetidos o no» → con repetición; letras y números tienen distinto número de opciones.', 'Vocabulary: matrícula = license plate.'],
        solucion: { tecnica: 'Permutación con repetición + principio multiplicativo', cierre: false, pasos: [
          datos('3 lugares con 26 letras, 3 lugares con 10 dígitos'),
          SI_SI('ABC ≠ CBA; se puede repetir (AAA 111)'),
          { f: '26³ · 10³ = 26 · 26 · 26 · 10 · 10 · 10', j: 'Las letras Y los números: se multiplican' },
        ] },
      },
      {
        id: 'p60', origen: 'Problema 60', valor: 729,
        enunciado: '¿Cuántas apuestas hay que rellenar en las quinielas de fútbol para tener la seguridad de acertar seis resultados, aparte del complementario?',
        pista: ['Palabras clave: «quinielas», «seguridad de acertar seis resultados» → 6 lugares con 3 opciones.',
          'Vocabulary: complementario = the bonus pick, a separate extra result that is not part of the main six.'],
        solucion: { tecnica: 'Permutación con repetición nʳ', cierre: false, pasos: [
          datos('lugares: 6 resultados · opciones: 1, X, 2'),
          SI_SI('Como en toda quiniela'),
          { f: '3⁶', j: 'Una apuesta por cada combinación de resultados' },
        ], nota: 'Hay una versión de este problema con la Lotería Primitiva (acertar 6 números de 49): entonces se elige un grupo de números y es C(49, 6), como el #23. Lee bien si son partidos (1, X, 2) o números de un bombo.' },
      },
    ],
  });
})();
