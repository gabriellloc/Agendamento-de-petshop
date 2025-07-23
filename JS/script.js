// Informações do formulário
const form = document.querySelector("form")
// Pegando os dados
const nameTutor = document.querySelector("#nameTutor")
const namePet = document.querySelector("#namePet")
const phone = document.querySelector("#phone")
const description = document.querySelector("#description")
const date = document.querySelector("#date")
const time = document.querySelector("#time")

// Botões para fazer o modal aparecer
const modal = document.querySelector("dialog")
const newSchedule = document.querySelector(".bnt")

// Evento do modal.
newSchedule.addEventListener("click", () => {
    modal.showModal()
})

// Evento de submit
form.addEventListener("submit", (event)=> {
    // Não recarregar a página
    event.preventDefault()

    // Fechar o modal
    modal.close()

    // Estruturando o newClient
    const newClient = {
        nameTutor: nameTutor.value,
        namePet: namePet.value,
        phone: phone.value,
        description: description.value,
        date: dateFormat(date.value),
        time: time.value,
    }

    // Criando a condição de horário indisponível
    if ((newClient.time < "09:00") || (newClient.time > "12:00" && newClient.time < "13:00") || (newClient.time > "21:00" && newClient.time < "19:00")){
        alert("O horário de funcionamento é das 09:00 as 12:00, das 13:00 as 18:00 e das 19:00 as 21:00.")
        return
    }

    // Condição das 09:00 até as 12:00
    if(newClient.time >= "09:00" && newClient.time < "12:00"){
        try {
            



        } catch {

        }
    }

    console.log(newClient)
})


// Formatando o número de telefone
phone.addEventListener("input", ()=>{
    // Garante que vai ser uma String para conseguir fazer a formatação
    let formatNum = phone.value.toString()

    // Remove todas as letras
    formatNum = formatNum.replace(/\D/g, "")

    formatNum = formatNum.replace(/(\d{2})(\d)/,"($1) $2")

    formatNum = formatNum.replace(/(\d)(\d{4})$/,"$1-$2")

    // Aqui retorna o resultado da formatação
    phone.value = formatNum
})

// Formatando a data para o pt-br
function dateFormat(date){
    const format = new Date(date)

    return format.toLocaleDateString("pt-br", {
        timeZone: "UTC"
    })
}