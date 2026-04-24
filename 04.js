const prompt = require('prompt-sync')()

const numero = parseFloat (prompt("qual é o número?"))
if (numero%2==0){
    console.log (`Seu numero é par`)
}else{
    console.log (`Seu numero é impar`)
}
