function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
    return -1;  // Devuelve -1 si no se encuentra el elemento
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log(findArrayIndex(mainCharacters, "Han Solo"));
console.log(findArrayIndex(mainCharacters, "Rey"));
console.log(findArrayIndex(mainCharacters, "Anakin"));
console.log(findArrayIndex(mainCharacters, "Obi-Wan"));
console.log(findArrayIndex(mainCharacters, "C-3PO")); // Ejemplo de un caso no existente devuelve -1

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

// Ejemplos de uso:
let characters1 = [...mainCharacters];
console.log(removeItem(characters1, "Han Solo")); // Elimina "Han Solo"

let characters2 = [...mainCharacters];
console.log(removeItem(characters2, "Rey")); // Elimina "Rey"

let characters3 = [...mainCharacters];
console.log(removeItem(characters3, "C-3PO")); // No elimina nada, retorna el array igual

let characters4 = [...mainCharacters];
console.log(removeItem(characters4, "Leia")); // Elimina "Leia"