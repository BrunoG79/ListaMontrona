const prompt = require('prompt-sync')()

    const idade = parseInt(prompt("Qual sua idade? "))
    if (idade >= 60){
        console.log ("Você tem desconto!")
    }
    else (console.log ("Você não tem desconto!"))

    const estudante = prompt("Você é estudante? ")
    if (estudante == (estudante == "Sim" || estudante == "sim" || "SIM")){
        console.log ("Você tem desconto! ")
    }
    else (console.log ("Você não tem desconto!"))