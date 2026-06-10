const form = document.querySelector(".notify-form");
const note = document.querySelector(".form-note");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const email = String(data.get("email") || "").trim();

  if (!email) {
    return;
  }

  note.textContent = "Merci, votre adresse est prete a etre connectee a la liste d'attente.";
  note.classList.add("is-success");
  form.reset();
});
