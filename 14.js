const prompt = require('prompt-sync')()

let numero = Number(prompt("Digite um número:"));
let resultado = 1;

for (let i = numero; i > 1; i--) {
  resultado *= i;
}

console.log("Fatorial de " + numero + " é: " + resultado);