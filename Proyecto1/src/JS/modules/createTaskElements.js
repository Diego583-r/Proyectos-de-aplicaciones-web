export function createTitle(title) {
  const TITLE = document.createElement("h2");
  TITLE.textContent = title;
  return TITLE;
}

export function createDescription(description) {
  const PARAGRAPH = document.createElement("p");
  PARAGRAPH.textContent = description;
  return PARAGRAPH;
}
