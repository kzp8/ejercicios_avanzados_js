function rollDice(faces) {
  // Genera un número aleatorio entre 1 y el número de caras (incluido)
  return Math.floor(Math.random() * faces) + 1;
}

// Ejemplos de uso:
console.log(rollDice(6));  // Dado de 6 caras
console.log(rollDice(20)); // Dado de 20 caras
console.log(rollDice(100)); // Dado de 100 caras
