import "./style.css";
import { handleRegistration } from "./modules/registration.js";
import { handleProjectSubmission } from "./modules/project.js";

// Countdown logic
const countdownEl = document.getElementById("countdown");
const deadline = new Date();
deadline.setDate(deadline.getDate() + 10);

function updateCountdown() {
  const now = new Date();
  const diff = deadline - now;

  if (diff <= 0) {
    countdownEl.textContent = "Deadline reached!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Initialize forms
handleRegistration();
handleProjectSubmission();
