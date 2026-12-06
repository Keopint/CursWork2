// Игровое состояние сохраняется после каждого выбора.
let state = loadState();
const title = document.getElementById("scene-title");
const text = document.getElementById("scene-text");
const choices = document.getElementById("choices");
const status = document.getElementById("save-status");
// Изображения задаются для каждой сцены в SCENE_IMAGES в story.js.
const illustration = document.createElement("img");
illustration.className = "story-card__illustration";
illustration.width = 1200;
illustration.height = 520;
document.getElementById("scene").before(illustration);
const fallbackImage = "images/station.svg";
illustration.addEventListener("error", () => {
  // Если отсутствует и запасное изображение, скрываем элемент без зацикливания.
  if (illustration.getAttribute("src") === fallbackImage) {
    illustration.hidden = true;
    return;
  }
  illustration.alt = "Станция «Аврора» над планетой";
  illustration.src = fallbackImage;
});
function persist() {
  status.textContent = saveState(state)
    ? "Прогресс сохраняется автоматически."
    : "Сохранение недоступно: прогресс будет потерян при переходе на другую страницу.";
}
function restart() {
  if (!confirm("Начать историю заново? Текущий прогресс будет удалён.")) return;
  state = initialState();
  persist();
  render();
}
function render() {
  const scene = STORY[state.currentScene];
  const image = SCENE_IMAGES[state.currentScene];
  illustration.hidden = false;
  illustration.alt = image?.alt || "Станция «Аврора» над планетой";
  illustration.src = image?.src || fallbackImage;
  title.textContent = scene.title;
  text.textContent = scene.text;
  document.getElementById("scene-number").textContent =
    scene.title.toUpperCase();
  choices.replaceChildren();
  availableChoices(scene, state).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button--choice";
    button.textContent = choice.text + " →";
    button.addEventListener("click", () => {
      if (choice.action) {
        const [type, value] = choice.action.split(":");
        if (type === "addItem" && !state.inventory.includes(value))
          state.inventory.push(value);
        if (type === "setFlag") state.flags[value] = true;
      }
      state.currentScene = choice.next;
      if (!state.visited.includes(choice.next)) state.visited.push(choice.next);
      persist();
      render();
      title.focus();
    });
    choices.append(button);
  });
  if (!scene.choices.length) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button--primary";
    button.textContent = "Пройти заново ↺";
    button.addEventListener("click", restart);
    choices.append(button);
  }
}
title.tabIndex = -1;
document.getElementById("reset").addEventListener("click", restart);
persist();
render();
