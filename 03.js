const prompt = require ('prompt-sync') ()

// Entrada
let A = prompt("Digite o valor de A:");
let B = prompt("Digite o valor de B:");

// Antes
console.log("Antes da troca:");
console.log("A =", A);
console.log("B =", B);

// Processamento
let temp = A;
A = B;
B = temp;

// Depois
console.log("Depois da troca:");
console.log("A =", A);
console.log("B =", B);