// Показываем предметы и только установленные флаги.
const state = loadState();
function showList(id, entries, names, emptyText) {
  const container = document.getElementById(id);
  if (!entries.length) {
    container.textContent = emptyText;
    container.className = "notice";
    return;
  }
  const list = document.createElement("ul");
  list.className = "item-list";
  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "item-list__item";
    li.textContent = names[entry] || entry;
    list.append(li);
  });
  container.append(list);
}
showList(
  "inventory-list",
  state.inventory,
  ITEM_NAMES,
  "Пока здесь пусто. Исследуйте станцию, чтобы найти предметы.",
);
showList(
  "flags-list",
  Object.keys(state.flags).filter((key) => state.flags[key] === true),
  FLAG_NAMES,
  "Пока нет активных событий.",
);
