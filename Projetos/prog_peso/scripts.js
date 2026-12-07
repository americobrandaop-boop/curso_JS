
const frm = document.querySelector("form")
const resp = document.querySelector("#outResp")

frm.addEventListener("submit", (e) => {

    e.preventDefault()

    // Obtém os valores do formulário
    const nome = frm.inNome.value
    const masculino = frm.inMasculino.checked
    const altura = Number(frm.inAltura.value)

    let peso

    // Calcula o peso ideal conforme o sexo selecionado
    if (masculino) {
        peso = 22 * Math.pow(altura, 2)
    } else {
        peso = 21 * Math.pow(altura, 2)
    }

    // Apresenta a resposta na página
    resp.innerText = `${nome}: Seu peso ideal é ${peso.toFixed(3)} kg`

})
