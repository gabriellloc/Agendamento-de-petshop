import { apiConfig } from "./api-config.js";

export async function scheduleNew(name, pet, phone, descrpt, day, time) {
    try {
        await fetch(`${apiConfig.baseURL}/schedules`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({name, pet, phone, descrpt, day, time})
        })

        alert("Agendamento realizado com sucesso!")
    } catch(error){
        console.log(error)
        alert("Não foi possível agendar.")
    }
}