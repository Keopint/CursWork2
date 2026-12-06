// Альтернативные сцены можно открыть при повторном прохождении.
const state = loadState();
const list = document.getElementById("map-list");
const ids = Object.keys(STORY);
const visited = new Set(state.visited);
document.getElementById("progress").textContent =
  ids.filter((id) => visited.has(id)).length + " / " + ids.length;
ids.forEach((id, index) => {
  const li = document.createElement("li");
  li.className = "map__item";
  const name = document.createElement("span");
  name.className = "map__name";
  name.textContent =
    String(index + 1).padStart(2, "0") + "  " + STORY[id].title;
  const mark = document.createElement("span");
  mark.className = visited.has(id) ? "map__mark map__mark--done" : "map__mark";
  mark.textContent = visited.has(id) ? "✓ Пройдено" : "Не пройдено";
  li.append(name, mark);
  list.append(li);
});
