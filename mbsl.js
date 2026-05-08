const prompt = require("prompt-sync")();

// infos
let saldo = 100
let money = 50

function inicio() {
    console.log("1. Consultar saldo\n2. Sacar\n3. Depositar\n4. Cadastrar cartão de crédito\n\n0. Sair")
    let saq = Number(prompt("> ").trim());
    if (Number.isNaN(saq)) {
        console.log("Tente utilizar um numero.\n")
        inicio()
    }
    response(saq)
}


function response(text) {
    if (text === 1) {
        console.log(`\nOlá, seu saldo bancário: ${saldo}, em mão: ${money}\n`)
        inicio()
    } else if (text == 2) {
        console.log(`\nSessão de saque iniciada, quanto deseja sacar?`)
        let saque = Number(prompt("> ").trim());
        if (saque > saldo) {
            console.log("Saldo insuficiente..")
            response(2)
        } else {
            console.log(`Sacando: ${saque} reais.`)
            money += saque
            saldo -= saque
            console.log(`Saldo bancario: ${saldo}, dinheiro em mão: ${money}\n`)
            inicio()
        }
    } else if (text == 3) {
        console.log("Sessão de depósito acessado, quanto deseja depositar?")
        let depo = Number(prompt("> ").trim());
        if (depo > money) {
            console.log("\nDinheiro em mão insuficiente.\n")
            response(3)
        } else {
            console.log(`Depositando: ${depo} reais...\n`)
            money -= depo
            saldo += depo
            console.log(`Saldo bancario: ${saldo}, dinheiro em mão: ${money}`)
            inicio()
        }
    } else if (text == 4) {
        console.log("\nSessão de cartão iniciada, DIGITE A SUA IDADE")
        let age = Number(prompt("> ").trim())
        if (age >= 18) {
            console.log("\nMaior de idade! Agora deseja criar o seu cartão?(s/n)")
            let queste = prompt(">").trim()
            if (queste === "s") {
                let key = Math.floor(Math.random() * 1000000);

                console.log("Certo. Criando dados do cartão.")
                dateofcard = 2027
                cvv = 443
                numberkeycard = key
                console.log(`\nCartão criado!!!\n\nData de expiração: ${dateofcard}\nNúmero chave: ${numberkeycard}\nCvv: ${cvv}\n`)
                console.log("Liberar saldo no cartão?(1. Sim - 2. Não")
                let quest3 = Number(prompt("> ").trim())
                if (quest3 === 1) {
                    console.log("iberando saldo...")
                    let renda = Number(prompt("Digite sua renda: "))
                    if (renda <= 100) {
                        console.log("200 Reais de credito adicionado ao seu banco.\n")
                        saldo += 200
                        inicio()
                    } else if (renda >= 200) {
                        console.log("450 Reais de crédito adicionado ao seu banco.\n")
                        saldo += 450
                        inicio()
                    } else if (renda > 200) {
                        console.log("Como nosso app ainda está em construção, 200 de renda é o valor máximo.")
                        response(4)
                    } else {
                        console.log("Become intruse error")
                        response(4)
                    }
                }
            } else {
                console.log("Voltando...\n")
                inicio()
            }
        } else if (text == 0) {
            console.log("Adeus")
        } else {
            console.log("Muito novo!")
            inicio()
        }
    } else {
        console.log("\nDigite um número da lista!\n")
        inicio()
    }
}

inicio()