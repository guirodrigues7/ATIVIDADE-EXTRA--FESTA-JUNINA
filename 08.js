const prompt = require ('prompt-sync')()
const nome = prompt ("Digite seu nome: ")
console.log (`Olá aluno ${nome}`)

const nota1 =parseFloat(prompt("Digite a sua primeira nota : "))
const nota2 =parseFloat(prompt("Digite a sua segunda nota : "))
const nota3 =parseFloat(prompt("Digite a sua terceira nota : "))
const nota4 =parseFloat(prompt("Digite a sua quarta nota : "))

let media = (nota1+nota2+nota3+nota4)/4
if (media >10){
    console.log ("Notas somente entre 0 e 10 !")
}else if (media >7 ){
    console.log ("Você esta aprovado!")
}else{
    console.log ("Por favor, me forneça a sua nota no exame. ")
}

let notaExame= Number(prompt("Digite a sua nota no exame: "));

if (notaExame > 5) {
    console.log("Você está aprovado por exame!");
} else {
    console.log("Você está reprovado por exame!");
}