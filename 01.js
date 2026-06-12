const prompt = require ('prompt-sync') ()

const temperatura= parseFloat(prompt ("Indique a temperatura em graus: "))
const operacao= (temperatura * 9/5 + 32)
console.log(`Seu valor final será ${operacao}`)