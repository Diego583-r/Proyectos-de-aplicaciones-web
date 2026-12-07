import { createTitle, createDescription } from "./createTaskElements.js";
export function createTask(title, description) {
  const SECTION_LIST = document.querySelector("#tareas > ul");
  const TASK = document.createElement("li");
  // añado los elementos
  TASK.appendChild(createTitle(title));
  TASK.appendChild(createDescription(description));
  // Añado la tarea en la lista
  SECTION_LIST.appendChild(TASK);
}
