// Альтернативные сцены можно открыть при повторном прохождении.
const state = loadState();
const list = document.getElementById('map-list');
const ids = Object.keys(STORY);
const visited = new Set(state.visited);
document.getElementById('progress').textContent = ids.filter(id => visited.has(id)).length + ' / ' + ids.length;
ids.forEach((id, index) => {
  const li = document.createElement('li'); li.className = 'map-item';
  const name = document.createElement('span'); name.textContent = String(index + 1).padStart(2, '0') + '  ' + STORY[id].title;
  const mark = document.createElement('span'); mark.className = visited.has(id) ? 'mark done' : 'mark'; mark.textContent = visited.has(id) ? '✓ Пройдено' : 'Не пройдено';
  li.append(name, mark); list.append(li);
});
