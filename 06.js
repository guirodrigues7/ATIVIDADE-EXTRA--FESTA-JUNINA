const prompt = require ('prompt-sync') ()

const numeroInteiro= parseInt(prompt ("Por favor, insira um valor numérico inteiro: "))

if (numeroInteiro > 0) {
    console.log("Seu número é positivo!");
} else if (numeroInteiro === 0) {
    console.log("Seu número é neutro!");
} else {
    console.log("Seu número é negativo!");
}