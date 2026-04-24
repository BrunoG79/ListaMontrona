const prompt = require('prompt-sync')()

let quantidade = Number(prompt("Quantas notas você quer inserir?"));
let soma = 0;

for (let i = 1; i <= quantidade; i++) {
  let nota = Number(prompt("Digite a nota " + i + ":"));
  soma += nota;
}

let media = soma / quantidade;

console.log("Média: " + media);
