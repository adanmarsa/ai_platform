// modules/registration.js
import { saveData, loadData } from "./storage.js";

export function handleRegistration() {
  const form = document.getElementById("registerForm");
  const users = loadData("users");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();

    if (!name || !email) return;

    users.push({ name, email });
    saveData("users", users);

    alert(`User ${name} registered successfully!`);
    form.reset();
  });
}
