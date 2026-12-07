
// Cria referência ao formulário e ao elemento h3
const frm = document.querySelector("form")
const resp = document.querySelector("h3")

// Adiciona um ouvinte de evento
frm.addEventListener("submit", (e) => {

    const nome = frm.inNome.value

    resp.innerText = `Olá ${nome}`

    e.preventDefault()
})
