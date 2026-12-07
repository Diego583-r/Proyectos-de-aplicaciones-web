import { createTask } from "./modules/createTask.js";

const addButton = document.querySelector("header button");

function anadirTarea() {
  const title = prompt("Escribe el título de la tarea:");

  if (title === null) {
    return;
  }

  if (title.trim() === "") {
    alert("El título no puede estar vacío.");
    return;
  }

  const description = prompt("Escribe una descripción:");

  if (description === null) {
    return;
  }

  createTask(
    title.trim(),
    description.trim() || "No se ha establecido una descripción"
  );
}

addButton.addEventListener("click", anadirTarea);