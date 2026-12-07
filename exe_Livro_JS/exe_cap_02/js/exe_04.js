
const frm = document.querySelector("form")

const resp1 = document.querySelector("#outResp1")
const resp2 = document.querySelector("#outResp2")

frm.addEventListener("submit", (e) => {

    const medicamento = frm.inMedicamento.value
    const preco = Number(frm.inPreco.value)

    const total = preco

    resp1.innerText = `Promoção: ${medicamento}`
    resp2.innerText = `Leve 2 por R$: ${total.toFixed(2)}`

    e.preventDefault()
})
