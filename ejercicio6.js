function swap(array, index1, index2) {
  // Intercambia los valores de los índices indicados
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;
  return array;
}

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

// Ejemplo de uso:
console.log(swap([...fantasticFour], 0, 3)); // Intercambia el primero y el último
console.log(swap([...fantasticFour], 1, 2)); // Intercambia el segundo y el tercero
