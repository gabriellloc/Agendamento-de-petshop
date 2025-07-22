// Informações do formulário


// Botões para fazer o modal aparecer
const modal = document.querySelector("dialog")
const newSchedule = document.querySelector(".bnt")

// Evento do modal.
newSchedule.addEventListener("click", () => {
    modal.showModal()
})