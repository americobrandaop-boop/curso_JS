
const frm = document.querySelector("form")
const resp1 = document.querySelector("#outResp1")
const resp2 = document.querySelector("#outResp2")
const resp3 = document.querySelector("#outResp3")

frm.addEventListener("submit", (e) => {

    const produto = frm.inProduto.value
    const preco = Number(frm.inPreco.value)

    const desconto = preco * 0.50
    const terceiro = preco - desconto
    const total = preco + preco + terceiro

    resp1.innerText = `Promoção: ${produto}`
    resp2.innerText = `O 3º produto custa apenas R$: ${terceiro.toFixed(2)}`
    resp3.innerText = `Total dos 3 produtos: R$: ${total.toFixed(2)}`

    e.preventDefault()
})

