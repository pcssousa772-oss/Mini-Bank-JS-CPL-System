const prompt = require("prompt-sync")();

// infos
let saldo = 100
let money = 50

function inicio() {
    console.log("1. Consultar saldo\n2. Sacar\n3. Depositar\n\n0. Sair")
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
    } else if (text == 0) {
        console.log("\n'0' Nós consideramos como exit. Adeus!")
    } else {
        console.log("\nDigite um número da lista!\n")
        inicio()
    }
}

inicio()