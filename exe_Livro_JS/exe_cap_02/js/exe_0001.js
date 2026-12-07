const frm = document.querySelector("form")
const resp1 = document.querySelector("h3")
const resp2 = document.querySelector("h4")

frm.addEventListener("submit",(e) =>{
    
    const produto = frm.inProduto.value
    const preco = Number(frm.inpreco.value)

    resp1.innerText = produto
    resp2.innerText = preco
})