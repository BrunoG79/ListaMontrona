const prompt = require('prompt-sync')()



const  notafinal = parseFloat(prompt("qual é a nota final?"))
const frequencia = parseFloat(prompt("qual sua frequencia?"))


if(notafinal>=7){
    if (frequencia >=75){console.log("Voce está aprovado")
    }else {
        console.log("Você esta aprovado em nota,mas reprovou em faltas")
    }
}else if (notafinal >=4 && notafinal <7){
    console.log("você está de exame!")
}else {
    console.log ("Você está de exame!")
}


        

