const prompt = require('prompt-sync')()

let nota = Number(prompt("Digite uma nota entre 0 e 10:"));

while (nota < 0 || nota > 10 || isNaN(nota)) {
  nota = Number(prompt("Valor inválido! Digite uma nota entre 0 e 10:"));
}

console.log("Nota válida: " + nota);