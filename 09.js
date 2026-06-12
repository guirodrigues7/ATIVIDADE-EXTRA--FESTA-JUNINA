const prompt = require ('prompt-sync')()

let n1 = Number(prompt("Digite o primeiro número: "));
let n2 = Number(prompt("Digite o segundo número: "));
let n3 = Number(prompt("Digite o terceiro número: "));

let menor, meio, maior;

//menor
if (n1 <= n2 && n1 <= n3) {
    menor = n1;
} else if (n2 <= n1 && n2 <= n3) {
    menor = n2;
} else {
    menor = n3;
}

// maior
if (n1 >= n2 && n1 >= n3) {
    maior = n1;
} else if (n2 >= n1 && n2 >= n3) {
    maior = n2;
} else {
    maior = n3;
}

// meio
if ((n1 !== menor && n1 !== maior)) {
    meio = n1;
} else if ((n2 !== menor && n2 !== maior)) {
    meio = n2;
} else {
    meio = n3;
}

console.log("Ordem crescente: " + menor + ", " + meio + ", " + maior);