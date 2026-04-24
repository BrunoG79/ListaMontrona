const prompt = require('prompt-sync')()

const idade = parseInt (prompt ("Qual sua idade?"))
 
if (idade >=18){
    console.log (`Você pode entrar`)
}else{
    console.log (`entrada proibida`)
}

