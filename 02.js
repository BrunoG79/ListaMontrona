const prompt = require('prompt-sync')()

const idade = parseInt (prompt ("Qual sua idade?"))
let conversão = (idade*365)

console.log (`Olá voce tem ${conversão} dias de vida`)