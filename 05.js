const prompt = require ('prompt-sync') ()

//pediir o nome do usuário do sistema

//pedir quanto você tem

//cotação atual do dolar

//calcular quantos dólares equivale

let nome = prompt ("Qual é o seu nome ? ")
let saldo = parseFloat(prompt ("Quantos dólares você tem? "))

let valorfinal= saldo*5.10
console.log(`Seu valor em reais será de: ${valorfinal}`)