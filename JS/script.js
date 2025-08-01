// Informações do formulário
const form = document.querySelector("form")
// Pegando os dados
const nameTutor = document.querySelector("#nameTutor")
const namePet = document.querySelector("#namePet")
const phone = document.querySelector("#phone")
const description = document.querySelector("#description")
const date = document.querySelector("#date")
const time = document.querySelector("#time")

const bntRemove = document.querySelector(".remove")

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
    if ((newClient.time < "09:00") || (newClient.time > "12:00" && newClient.time < "13:00") || (newClient.time > "21:00" && newClient.time < "09:00") || (newClient.time < "19:00" && newClient.time > "18:00") ){
        return alert("O horário de funcionamento é das 09:00 as 12:00, das 13:00 as 18:00 e das 19:00 as 21:00.")
    }

    // Condição das 09:00 até as 12:00
    if(newClient.time >= "09:00" && newClient.time < "12:00"){
        try {
            const manha = document.querySelector("#manha")

            const newList = document.createElement("section")
            newList.setAttribute("class", "list")

            // Parte do Horário
            const hour = document.createElement("div")
            hour.setAttribute("class", "horario")
            const clock = document.createElement("h1")
            clock.textContent = newClient.time
            hour.append(clock)

            // Parte dos nomes(pet e tutor)
            const names = document.createElement("div")
            names.setAttribute("class", "nomes")
            const pet = document.createElement("h1")
            pet.textContent = newClient.namePet            
            const tutor = document.createElement("h2")
            tutor.textContent = "/"+newClient.nameTutor
            names.append(pet, tutor)

            // Tipo do atendimento
            const type = document.createElement("div")
            type.setAttribute("class", "tipo")
            const typeName = document.createElement("h2")
            typeName.textContent = newClient.description
            type.append(typeName)

            // Botão de remover agendamento
            const bnt = document.createElement("button")
            bnt.setAttribute("class", "remover")
            bnt.textContent = "Remover agendamento"
            bnt.setAttribute("onclick", "remover()")

            // Adicionando os elementos
            newList.append(hour, names, type, bnt)
            manha.append(newList)
            manha.classList.remove("hide")
        } catch (error) {
            console.log(error)
        }
    }

    // Condição das 13:00 até as 18:00
    if(newClient.time >= "13:00" && newClient.time < "18:00"){
        try {
            // Pegando o local que vai ficar a section da tarde
            const allTarde = document.querySelector("#tarde")

            // Criando os elementos.
            const listTarde = document.createElement("section")
            listTarde.classList.add("listTarde")

            // Horário
            const horarioTarde = document.createElement("div")
            horarioTarde.classList.add("horarioTarde")
            const tardeHour = document.createElement("h1")
            tardeHour.textContent = newClient.time
            horarioTarde.append(tardeHour)

            // Nomes
            const nomesTarde = document.createElement("div")
            nomesTarde.classList.add("nomesTarde")
            const petTarde = document.createElement("h1")
            petTarde.textContent = newClient.namePet
            const tutorTarde = document.createElement("h2")
            tutorTarde.textContent = "/" + newClient.nameTutor
            nomesTarde.append(petTarde, tutorTarde)

            // tipo
            const tipoTarde = document.createElement("div")
            tipoTarde.classList.add("tipoTarde")
            const nameTipo = document.createElement("h2")
            nameTipo.textContent = newClient.description
            tipoTarde.append(nameTipo)

            // botão
            const bnt = document.createElement("button")
            bnt.classList.add("remover")
            bnt.textContent = "Remover agendamento"
            bnt.setAttribute("onclick", "remover()")

            // Colocando os elementos na allTarde
            listTarde.append(horarioTarde, nomesTarde, tipoTarde, bnt)
            allTarde.append(listTarde)

            allTarde.classList.remove("hide")
        } catch (error){
            console.log(error)
        }
    }

    // Condição das 19:00 até as 21:00
    if(newClient.time >= "19:00" && newClient.time < "21:00"){
        try {
            // Pegando o local que vai ficar a section da tarde
            const allTarde = document.querySelector("#noite")

            // Criando os elementos.
            const listTarde = document.createElement("section")
            listTarde.classList.add("listTarde")

            // Horário
            const horarioTarde = document.createElement("div")
            horarioTarde.classList.add("horarioTarde")
            const tardeHour = document.createElement("h1")
            tardeHour.textContent = newClient.time
            horarioTarde.append(tardeHour)

            // Nomes
            const nomesTarde = document.createElement("div")
            nomesTarde.classList.add("nomesTarde")
            const petTarde = document.createElement("h1")
            petTarde.textContent = newClient.namePet
            const tutorTarde = document.createElement("h2")
            tutorTarde.textContent = "/" + newClient.nameTutor
            nomesTarde.append(petTarde, tutorTarde)

            // tipo
            const tipoTarde = document.createElement("div")
            tipoTarde.classList.add("tipoTarde")
            const nameTipo = document.createElement("h2")
            nameTipo.textContent = newClient.description
            tipoTarde.append(nameTipo)

            // botão
            const bnt = document.createElement("button")
            bnt.classList.add("remover")
            bnt.textContent = "Remover agendamento"
            bnt.setAttribute("onclick", "remover()")

            // Colocando os elementos na allTarde
            listTarde.append(horarioTarde, nomesTarde, tipoTarde, bnt)
            allTarde.append(listTarde)

            allTarde.classList.remove("hide")

            
        } catch (error){
            console.log(error)
        }
    }

    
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

    // Retorna formatado.
    return format.toLocaleDateString("pt-br", {
        timeZone: "UTC"
    })
}


// Botão de remover(ainda não funcional)
function remover() {
    const selection = document.querySelector(".list")
    selection.remove()
}