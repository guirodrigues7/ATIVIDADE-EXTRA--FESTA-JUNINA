const prompt= require ('prompt-sync')()

let numeroInteiro = parseInt(prompt("Digite um número inteiro:"));

if (numeroInteiro % 2 === 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}