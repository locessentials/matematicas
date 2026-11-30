// Tarjetas de la hoja "Conteo": terminología, principios, fórmulas base, variantes y palabras clave.
// Campos: cat (categoría), nombre, formula (varias líneas con \n), nota (opcional).
ESTUDIO.actividad({
  id: 'flashcards',
  titulo: 'Flashcards de conteo',
  corto: 'Flashcards',
  tipo: 'tarjetas',
  descripcion:
    'Las fórmulas de la hoja de conteo y las palabras clave que delatan cuál usar. ' +
    'En cada fórmula: qué cuenta, si importa el orden y si se permite repetir.',
  tarjetas: [
    // ---------- Terminología ----------
    { cat: 'Terminología', nombre: 'Combinatoria', formula: 'contar, ordenar y seleccionar\nelementos de conjuntos finitos',
      nota: 'Combinatorics. En este curso: factorial, permutaciones y combinaciones.' },

    // ---------- Principios básicos ----------
    { cat: 'Principios', nombre: 'Principio multiplicativo', formula: 'n₁ · n₂ · …\nPython: n1 * n2 * …',
      nota: 'Una tarea que se hace en pasos: paso 1 Y paso 2 → se multiplica. Ej.: 2 camisas y 3 pantalones → 2 · 3 = 6 combinaciones.' },
    { cat: 'Principios', nombre: 'Principio aditivo', formula: 'n₁ + n₂ + …\nPython: n1 + n2 + …',
      nota: 'Se elige UNA opción de grupos separados: grupo 1 O grupo 2 → se suma. Ej.: 1 libro entre 3 de mates y 4 de historia → 3 + 4 = 7.' },

    // ---------- Fórmulas base ----------
    { cat: 'Fórmulas base', nombre: 'Factorial', formula: 'n! = n · (n − 1) · … · 1\nPython: math.factorial(n)\norden: sí · repetición: no',
      nota: 'Maneras de ordenar TODOS los n objetos. Ej.: ordenar A, B, C: ABC, ACB, BAC, BCA, CAB, CBA → 3! = 6.' },
    { cat: 'Fórmulas base', nombre: 'Permutación', formula: 'P(n, r) = n! / (n − r)!\nPython: math.perm(n, r)\norden: sí · repetición: no',
      nota: 'Seleccionar Y ordenar r de n objetos. Ej.: 2 de A, B, C: AB, BA, AC, CA, BC, CB → 6.' },
    { cat: 'Fórmulas base', nombre: 'Combinación', formula: 'C(n, r) = n! / ((n − r)! · r!)\nPython: math.comb(n, r)\norden: no · repetición: no',
      nota: 'Seleccionar r de n como un grupo. Ej.: 2 de A, B, C: {A, B}, {A, C}, {B, C} → 3. Es la permutación dividida entre r!, porque cada grupo se contó r! veces.' },

    // ---------- Variantes ----------
    { cat: 'Variantes', nombre: 'Permutación con repetición', formula: 'nʳ\nPython: n ** r\norden: sí · repetición: sí',
      nota: 'Llenar r lugares, cada uno con cualquiera de n opciones. Ej.: 2 letras de A, B, C pudiendo repetir: AA, AB, AC, BA, BB, BC, CA, CB, CC → 3² = 9.' },
    { cat: 'Variantes', nombre: 'Permutación con objetos idénticos (multinomial)', formula: 'n! / (n₁! · n₂! · …)\nPython: math.factorial(n) // (math.factorial(n1) * math.factorial(n2) * …)\norden: sí · hay objetos idénticos',
      nota: 'Ordenar n objetos donde hay grupos de objetos iguales: se divide entre los órdenes que no se notan. Ej.: AABB: AABB, ABAB, ABBA, BAAB, BABA, BBAA → 4! / (2! · 2!) = 6.' },
    { cat: 'Variantes', nombre: 'Permutación circular', formula: '(n − 1)!\nPython: math.factorial(n - 1)\norden: sí · repetición: no',
      nota: 'Ordenar n objetos en un círculo: se fija uno y se ordenan los demás, porque rotar no crea un arreglo nuevo. Ej.: 3 personas en una mesa redonda: (3 − 1)! = 2 (ABC y ACB).' },
    { cat: 'Variantes', nombre: 'Combinación con repetición', formula: 'C(n + r − 1, r) = (n + r − 1)! / (r! · (n − 1)!)\nPython: math.comb(n + r - 1, r)\norden: no · repetición: sí',
      nota: 'Elegir r de n como grupo, pudiendo repetir. Ej.: 2 de A, B, C: {A, A}, {A, B}, {A, C}, {B, B}, {B, C}, {C, C} → C(4, 2) = 6.' },

    // ---------- Palabras clave ----------
    { cat: 'Palabras clave', nombre: '«alrededor de una mesa» / «en círculo»', formula: '(n − 1)!',
      nota: 'Permutación circular.' },
    { cat: 'Palabras clave', nombre: '«grupo», «comité», «equipo», «seleccionar», «determinar»', formula: 'C(n, r)',
      nota: 'Combinación: el orden no importa.' },
    { cat: 'Palabras clave', nombre: '«distintas» / «sin repetir»', formula: 'no se permiten repeticiones',
      nota: 'Cada lugar tiene una opción menos que el anterior: n · (n − 1) · …' },
    { cat: 'Palabras clave', nombre: '«juntos»', formula: 'bloque · orden dentro del bloque\nk! · (unidades)!',
      nota: 'El grupo que va junto cuenta como un solo objeto; luego se multiplica por las formas de ordenar a los de adentro.' },
    { cat: 'Palabras clave', nombre: '«no juntos» / «no al lado»', formula: 'total − casos «juntos»',
      nota: 'Es más fácil contar lo contrario y restarlo.' },
    { cat: 'Palabras clave', nombre: '«al menos»', formula: 'total − caso «ninguno»',
      nota: 'Se cuenta lo que NO cumple y se resta del total.' },
    { cat: 'Palabras clave', nombre: '«matrícula», «contraseña», «cifras»', formula: 'nʳ',
      nota: 'Permutación con repetición: cada lugar puede repetir (si no dice «distintas»).' },
    { cat: 'Palabras clave', nombre: '«apuestas» / «quiniela»', formula: 'nʳ',
      nota: 'Permutación con repetición: cada partido tiene 3 resultados (1, X, 2), así que 3ʳ.' },
    { cat: 'Palabras clave', nombre: '«apretones», «saludos», «partidos», «intersecciones»', formula: 'C(n, 2) = n! / (2! · (n − 2)!) = n(n − 1) / 2',
      nota: 'Combinación de 2 en 2: cada pareja cuenta una vez.' },
  ],
});
