const prompt = require('prompt-sync')()

const salário = parseFloat (prompt ("Qual seu salário?"))
let aumento = (salário*1.15)

console.log (`Seu salário aumentou para ${aumento}`)

