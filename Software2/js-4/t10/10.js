const form = document.getElementById("source");
const firstNameInput = document.querySelector('input[name="firstname"]');
const lastNameInput = document.querySelector('input[name="lastname"]');
const target = document.getElementById("target");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  target.textContent = `Your name is ${firstNameInput.value} ${lastNameInput.value}`
});