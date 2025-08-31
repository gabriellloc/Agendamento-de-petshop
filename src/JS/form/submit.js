import dayjs from "dayjs"
import { scheduleNew } from "../../services/schedule-new"

const modal = document.querySelector("dialog")
const novoAgend = document.querySelector("#NovoAgend")
const form = document.querySelector("form")
const selectedDate = document.querySelector("#date")
const day = document.querySelector("#day")
const time = document.querySelector("#time")

const nameTutor = document.querySelector("#nameTutor")

const inputToday = dayjs(new Date()).format("YYYY-MM-DD")
selectedDate.value = inputToday
selectedDate.min = inputToday
day.value = inputToday
day.min = inputToday

const inputHour = dayjs(new Date()).format("HH:mm")
time.value = inputHour

novoAgend.addEventListener("click", () => modal.showModal())

form.addEventListener("submit", (event) => {
    event.preventDefault()

    const name = nameTutor.value.trim()
    if (!name){
        return alert("Informe o nome do cliente!")
    }

    const namePet = document.querySelector("#namePet")
    const pet = namePet.value.trim()
    if (!namePet.value){
        return alert("Informe o nome do Pet!")
    }

    const cell = document.querySelector("#phone")
    if (cell.value == "" || cell.value == undefined){
        cell.value = "Número não informado"
    }

    const descrp = document.querySelector("#description")
    if(!descrp.value){
        return alert("Informe a descricao do problema.")
    }

    scheduleNew(name, pet, cell.value, descrp.value, day.value, time.value)
    modal.close()
})