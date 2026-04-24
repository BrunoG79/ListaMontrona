const prompt = require('prompt-sync')()


const n1 = parseFloat(prompt(`me informe sua primeira nota`))
const n2 = parseFloat (prompt(`me fala a segunda nota`))
let notafinal = ((n1+n2)/2)

console.log (`Olá sua nota é ${notafinal}`)