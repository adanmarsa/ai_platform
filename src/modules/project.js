// modules/project.js
import { saveData, loadData } from "./storage.js";

export function handleProjectSubmission() {
  const form = document.getElementById("projectForm");
  const projects = loadData("projects");

  const projectList = document.getElementById("projectList");

  // Render projects
  function renderProjects() {
    projectList.innerHTML = projects
      .map(
        (p, i) => `
      <div class="project-card">
        <h3>${p.name}</h3>
        <p><strong>Field:</strong> ${p.field}</p>
        <p>${p.description}</p>
      </div>
    `
      )
      .join("");
  }

  renderProjects(); // initial render

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const field = form.querySelector("select").value;
    const description = form.querySelector("textarea").value.trim();

    if (!name || !field || !description) return;

    projects.push({ name, field, description });
    saveData("projects", projects);
    renderProjects();
    const filterField = document.getElementById("filterField");

    filterField.addEventListener("change", () => {
      const value = filterField.value;
      const filtered =
        value === "all" ? projects : projects.filter((p) => p.field === value);

      projectList.innerHTML = filtered
        .map(
          (p) => `
    <div class="project-card">
      <h3>${p.name}</h3>
      <p><strong>Field:</strong> ${p.field}</p>
      <p>${p.description}</p>
    </div>
  `
        )
        .join("");
    }); // re-render on new submission
    form.reset();
  });
}
