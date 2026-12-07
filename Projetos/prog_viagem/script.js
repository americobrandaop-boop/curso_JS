
const frm = document.querySelector("form")
const resp1 = document.querySelector("#outResp1")
const resp2 = document.querySelector("#outResp2")
const resp3 = document.querySelector("#outResp3")
const resp4 = document.querySelector("#outResp4")
const resp5 = document.querySelector("#outResp5")
const resp6 = document.querySelector("#outResp6")

frm.addEventListener("submit", (e) => {

    e.preventDefault()

    const nome = frm.inNome.value
    const destino = frm.inDestino.value
    const valorPassagem = Number(frm.inValorPassagem.value)
    const qtParcelas = Number(frm.inParcelas.value)
    const estudante = frm.inEstudante.checked

    // Calculando o desconto
    let desconto = 0

    if (estudante) {
        desconto = valorPassagem * 0.10
    }

    // Calculando o valor final
    const valorFinal = valorPassagem - desconto

    // Calculando o valor da parcela
    const valorParcela = valorFinal / qtParcelas

    // Exibindo as informações
    resp1.innerText = `Passageiro: ${nome} | Destino: ${destino}`
    resp2.innerText = `Valor original: R$ ${valorPassagem.toFixed(2)}`
    resp3.innerText = `Valor final: R$ ${valorFinal.toFixed(2)}`
    resp4.innerText = `${qtParcelas}x de R$ ${valorParcela.toFixed(2)}`
    resp5.innerText = `Valor do desconto: R$ ${desconto.toFixed(2)}`

    // Classificando a viagem
    if (valorFinal <= 1000) {
        resp6.innerText = `Categoria: Econômica!`
        resp6.style.color = "blue"
    }
    else if (valorFinal > 1000 && valorFinal <= 3000) {
        resp6.innerText = `Categoria: Intermediária`
        resp6.style.color = "green"
    }
    else {
        resp6.innerText = `Categoria: Premium`
        resp6.style.color = "red"
    }

})
