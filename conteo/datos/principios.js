// Principios multiplicativo y aditivo: problemas que se arman con varios pasos (×) o varios casos (+).
// Cada solución: datos → ¿importa el orden? / ¿se repite? → la cuenta planteada.
// "valor" es la respuesta: la página no la muestra; tools/verificar.mjs revisa que la cuenta dé eso.
(() => {
  const datos = (f) => ({ f, j: 'Datos' });
  const clase = (orden, repite, por) => ({ f: `¿Importa el orden? ${orden} · ¿Se repite? ${repite}`, j: por });

  ESTUDIO.actividad({
    id: 'principios',
    titulo: 'Principios: multiplicar y sumar',
    corto: 'Principios',
    tipo: 'problemas',
    descripcion: 'Problemas que se parten en pasos (Y → multiplicar) o en casos separados (O → sumar), a veces con una fórmula en cada parte.',
    instrucciones: [
      '¿Se hace en pasos, uno Y luego otro? Multiplica las opciones de cada paso.',
      '¿Son casos separados, uno O el otro? Suma lo que da cada caso.',
      '«Al menos»: cuenta el total y resta los casos que no cumplen.',
      'No hace falta llegar al número final: lo importante es plantear la cuenta.',
    ],
    instruccionCorta: 'Parte el problema en pasos (×) o en casos (+).',
    problemas: [
      {
        id: 'p2', origen: 'Problema 2', valor: 60,
        enunciado: 'Una persona tiene 6 chamarras y 10 pantalones.\n¿De cuántas formas distintas puede combinar estas prendas?',
        pista: 'Palabras clave: «combinar» prendas de tipos distintos → una de cada tipo.',
        solucion: { tecnica: 'Principio multiplicativo', cierre: false, pasos: [
          datos('6 chamarras, 10 pantalones'),
          { f: 'paso 1: chamarra · paso 2: pantalón', j: 'Se elige una chamarra Y un pantalón' },
          { f: '6 · 10', j: 'Cada chamarra va con cada pantalón' },
        ] },
      },
      {
        id: 'p9b', origen: 'Problema 9b', valor: 4,
        enunciado: 'Con los números 3, 5, 6, 7 y 9 se multiplican dos de ellos.\n¿Cuántos de los productos son múltiplos de 2?',
        pista: 'Palabras clave: «múltiplos de 2» = pares. ¿Qué números de la lista son pares?',
        solucion: { tecnica: 'Principio multiplicativo', cierre: false, pasos: [
          datos('pares: solo el 6 · impares: 3, 5, 7, 9'),
          { f: 'impar · impar = impar', j: 'Sin el 6 el producto nunca es par' },
          { f: 'par · cualquiera = par', j: 'Basta que uno de los dos sea el 6' },
          { f: '1 · C(4, 1)', j: 'El 6, por uno de los otros 4 números' },
        ], nota: 'Son 6 · 3, 6 · 5, 6 · 7 y 6 · 9.' },
      },
      {
        id: 'p12', origen: 'Problema 12', valor: 30,
        enunciado: 'El alfabeto Morse utiliza los signos . y –.\nUtilizando como máximo cuatro de estos signos, ¿cuántas secuencias distintas puedes formar?',
        pista: 'Palabras clave: «como máximo cuatro» → secuencias de 1, 2, 3 o 4 signos: son casos separados.',
        solucion: { tecnica: 'Principio aditivo + permutación con repetición', cierre: false, pasos: [
          datos('2 signos; largo 1, 2, 3 o 4'),
          clase('sí', 'sí', '.– no es –. y un signo se puede repetir'),
          { f: '2¹ + 2² + 2³ + 2⁴', j: 'Un caso por cada largo (2ʳ cada uno), y se suman' },
        ], nota: 'Cada largo es un caso aparte (una secuencia tiene un largo O el otro), por eso se suman.' },
      },
      {
        id: 'p14', origen: 'Problema 14', valor: 970,
        enunciado: 'A un congreso asisten 60 personas, de las cuales 40 sólo hablan inglés y 20 sólo alemán.\n¿Cuántos diálogos pueden establecerse sin intérprete?',
        pista: ['Palabras clave: «sin intérprete» → solo hablan entre sí los del mismo idioma. Un «diálogo» es entre 2 personas.'],
        solucion: { tecnica: 'Principio aditivo + combinación', cierre: false, pasos: [
          datos('40 en inglés, 20 en alemán; diálogos de 2 en 2'),
          clase('no', 'no', 'A habla con B es lo mismo que B habla con A'),
          { f: 'C(40, 2)', j: 'Diálogos en inglés' },
          { f: 'C(20, 2)', j: 'Diálogos en alemán' },
          { f: 'C(40, 2) + C(20, 2)', j: 'Un diálogo es en inglés O en alemán: se suman' },
        ] },
      },
      {
        id: 'p16b', origen: 'Problema 16b', valor: 540,
        enunciado: 'Con los dígitos 1, 2 y 3 se escriben números de 6 cifras.\n¿Cuántos de ellos contienen los dígitos 1, 2 y 3 al menos una vez?',
        pista: 'Palabras clave: «al menos una vez» → total menos los que NO tienen algún dígito.',
        solucion: { tecnica: '«Al menos»: total menos lo que no cumple', cierre: false, pasos: [
          { f: '3⁶', j: 'Total: 6 cifras, cada una con 3 opciones' },
          { f: '2⁶', j: 'Sin 1s (solo 2 y 3). Igual sin 2s y sin 3s: 3 · 2⁶' },
          { f: 'les faltan dos dígitos: 111111, 222222, 333333', j: 'Cada uno no tiene DOS dígitos: está en dos de esos grupos y se restó dos veces' },
          { f: '3⁶ − (3 · 2⁶) + 3', j: 'Se restan los 3 grupos y se suman otra vez los 3 que se restaron de más' },
        ], nota: 'Error común: restar 3 más (3⁶ − 3 · 2⁶ − 3). Esos tres números solo se debían quitar UNA vez, pero al restar 3 · 2⁶ ya se quitaron dos veces; por eso se suman de regreso. Es el principio de inclusión y exclusión.' },
      },
      {
        id: 'p29', origen: 'Problema 29', valor: 45,
        enunciado: 'En una estantería hay 6 libros de matemáticas y 3 de física.\nQueremos coger 2 de cada. ¿De cuántas maneras podemos hacerlo?',
        pista: 'Palabras clave: «2 de cada» → dos elecciones: 2 de matemáticas Y 2 de física.',
        solucion: { tecnica: 'Principio multiplicativo + combinación', cierre: false, pasos: [
          datos('6 de matemáticas, 3 de física; 2 de cada uno'),
          clase('no', 'no', 'Se toman los libros como grupo'),
          { f: 'C(6, 2)', j: 'Los 2 de matemáticas' },
          { f: 'C(3, 2)', j: 'Los 2 de física' },
          { f: 'C(6, 2) · C(3, 2)', j: 'Una elección Y la otra: se multiplican' },
        ] },
      },
      {
        id: 'p49b', origen: 'Problema 49b', valor: 225,
        enunciado: 'En una clase hay 10 niños y 5 niñas. El profesor escoge un grupo de 3 alumnos.\n¿En cuántos grupos habrá una sola niña?',
        pista: 'Palabras clave: «una sola niña» → el grupo es 1 niña Y 2 niños.',
        solucion: { tecnica: 'Principio multiplicativo + combinación', cierre: false, pasos: [
          datos('5 niñas, 10 niños; grupo de 3 con exactamente 1 niña'),
          clase('no', 'no', 'Es un «grupo»'),
          { f: 'C(5, 1)', j: 'La niña: 5 opciones' },
          { f: 'C(10, 2) = 10 · 9 / 2', j: 'Los 2 niños, sin importar el orden' },
          { f: 'C(5, 1) · C(10, 2)', j: 'Se multiplican' },
        ] },
      },
      {
        id: 'p57', origen: 'Problema 57', valor: 1254400,
        enunciado: 'En un centro escolar hay 40 alumnos en 1º de ESO, 35 en 2º, 32 en 3º y 28 en 4º.\nSe quiere formar una comisión con un alumno de cada curso. ¿Cuántas comisiones se pueden formar?',
        pista: 'Palabras clave: «un alumno de cada curso» → 4 pasos, uno por curso.',
        solucion: { tecnica: 'Principio multiplicativo', cierre: false, pasos: [
          datos('40, 35, 32 y 28 alumnos; 1 de cada curso'),
          { f: '40 · 35 · 32 · 28', j: 'Un alumno de 1º Y uno de 2º Y uno de 3º Y uno de 4º' },
        ] },
      },
    ],
  });
})();
