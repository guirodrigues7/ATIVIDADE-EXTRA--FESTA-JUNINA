const prompt = require ('prompt-sync') ()

const temperatura= parseFloat(prompt ("Indique a temperatura em fahrenheit: "))
const operacao= ((temperatura - 32) * 5/9)
console.log(`Seu valor final será ${operacao}`)
