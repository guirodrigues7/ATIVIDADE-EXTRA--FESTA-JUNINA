const prompt = require ('prompt-sync') ()

// Entrada
let A = parseFloat(prompt("Digite o valor de A: "));
let B = parseFloat(prompt("Digite o valor de B: "));

// Processamento
let diferença = A - B;

// Depois
console.log(`A diferença será de ${diferença} `)