
const frm = document.querySelector("form")
const resp = document.querySelector("h3")

frm.addEventListener("submit", (e) => {

    e.preventDefault()

    const horaBrasil = Number(frm.inHoraBrasil.value)

    // Calcula o horário da França
    let horaFranca = horaBrasil + 5

    // Verifica se ultrapassou 24 horas
    if (horaFranca >= 24) {
        horaFranca -= 24
    }

    // Apresenta o resultado
    resp.innerText = `Hora na França: ${horaFranca.toFixed(2)}`

})
