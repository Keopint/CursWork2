// Сюжет, настройки и общие функции сохранения.
const STORY = {};
// Космический сюжет использует прежние идентификаторы переходов.
Object.assign(STORY, {
  start: { title: 'Пробуждение', text: 'Вы приходите в себя в капсуле на орбитальной станции «Аврора». Гравитация отключена, запас кислорода тает, а экипаж не отвечает.', choices: [{ text: 'Покинуть капсулу', next: 'crossroads' }] },
  crossroads: { title: 'Центральный коридор', text: 'Аварийные огни подсвечивают каюты экипажа, энергетический отсек и закрытый командный модуль.', choices: [{ text: 'В каюты', next: 'house' }, { text: 'В энергетический отсек', next: 'station' }, { text: 'К командному модулю', next: 'door' }] },
  house: { title: 'Каюты экипажа', text: 'В невесомости вращаются фотографии. На терминале мигает запись, рядом закреплён ящик.', choices: [{ text: 'Прочитать запись', next: 'diary' }, { text: 'Осмотреть ящик', next: 'box' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  diary: { title: 'Журнал капитана', text: '«После удара метеорита экипаж эвакуирован. Чтобы запустить передатчик, включите резервный реактор». Под терминалом лежит карта доступа.', choices: [{ text: 'Взять карту доступа', next: 'house', action: 'addItem:key' }, { text: 'Оставить карту', next: 'house' }] },
  box: { title: 'Личный ящик', text: 'Внутри детский рисунок станции и записка: «Даже среди звёзд помни дорогу домой».', choices: [{ text: 'Вернуться в каюты', next: 'house' }] },
  station: { title: 'Энергетический отсек', text: 'За защитным стеклом темнеет реактор. На пульте кнопка запуска, рядом — схема связи.', choices: [{ text: 'Запустить реактор', next: 'generator', action: 'setFlag:powerOn' }, { text: 'Изучить схему связи', next: 'antenna' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  generator: { title: 'Резервный реактор', text: 'Реактор оживает. По коридорам пробегает свет, на пульте связи появляется индикатор питания.', choices: [{ text: 'Вернуться к пульту реактора', next: 'station' }, { text: 'К командному модулю', next: 'door' }] },
  antenna: { title: 'Схема связи', text: 'Аварийный сигнал отправляется из командного модуля. Без питания остаётся ручной оптический маяк.', choices: [{ text: 'Вернуться к реактору', next: 'station' }] },
  door: { title: 'Шлюз командного модуля', text: 'Герметичная дверь закрыта. Считыватель ждёт карту доступа; рядом открыт узкий технический канал.', choices: [{ text: 'Открыть шлюз картой', next: 'hall', requires: 'item:key' }, { text: 'Пролезть по техническому каналу', next: 'cellar' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  cellar: { title: 'Технический канал', text: 'Вы осторожно протискиваетесь между кабелями. В конце канала виден аварийный люк командного модуля.', choices: [{ text: 'Открыть люк', next: 'hall' }, { text: 'Вернуться к шлюзу', next: 'door' }] },
  hall: { title: 'Командный модуль', text: 'Пустые кресла обращены к панорамному иллюминатору. Внизу медленно вращается голубая планета.', choices: [{ text: 'Направиться к рубке связи', next: 'stairs' }, { text: 'Вернуться к шлюзу', next: 'door' }] },
  stairs: { title: 'Переход к рубке связи', text: 'Поручни ведут к небольшой рубке. Сквозь иллюминатор виден далёкий огонёк корабля.', choices: [{ text: 'Войти в рубку связи', next: 'lantern' }, { text: 'Вернуться в модуль', next: 'hall' }] },
  lantern: { title: 'Рубка связи', text: 'Аварийный передатчик готов к работе при включённом реакторе. Рядом закреплён ручной оптический маяк.', choices: [{ text: 'Отправить радиосигнал', next: 'beacon', requires: 'flag:powerOn' }, { text: 'Включить оптический маяк', next: 'mirror' }, { text: 'Вернуться в модуль', next: 'hall' }] },
  beacon: { title: 'Сигнал сквозь пустоту', text: 'Передатчик отправляет координаты. Динамик оживает: «Аврора, мы приняли сигнал. Идём к вам».', choices: [{ text: 'Направиться к стыковочному шлюзу', next: 'ending' }] },
  mirror: { title: 'Оптический маяк', text: 'Ручной маяк посылает серию вспышек. Далёкий корабль отвечает огнями и меняет курс к станции.', choices: [{ text: 'Направиться к стыковочному шлюзу', next: 'ending' }, { text: 'Вернуться к передатчику', next: 'lantern' }] },
  ending: { title: 'Дорога домой', text: 'Спасательный корабль стыкуется с «Авророй». Вы покидаете станцию и видите родную планету: даже в космической тишине сигнал способен привести домой.', choices: [] }
});
// Иллюстрации сцен: замените путь и описание на свои.
// Пути указываются от папки проекта (рядом с game.html).
// Например: { src: 'images/my-cabin.jpg', alt: 'Капсула пробуждения' }.
const SCENE_IMAGES = {
  start:      { src: 'images/station.svg', alt: 'Станция «Аврора» над планетой' }, // Пробуждение
  crossroads: { src: 'images/crossroads.jpg', alt: 'Внутренний отсек станции' }, // Центральный коридор
  house:      { src: 'images/house.jpg', alt: 'Внутренний отсек станции' }, // Каюты экипажа
  diary:      { src: 'images/bridge.svg', alt: 'Внутренний отсек станции' }, // Журнал капитана
  box:        { src: 'images/bridge.svg', alt: 'Внутренний отсек станции' }, // Личный ящик
  station:    { src: 'images/energo.jpg', alt: 'Внутренний отсек станции' }, // Энергетический отсек
  generator:  { src: 'images/reserve_energo.jpg', alt: 'Внутренний отсек станции' }, // Резервный реактор
  antenna:    { src: 'images/antena.jpg', alt: 'Внутренний отсек станции' }, // Схема связи
  door:       { src: 'images/door.jpg', alt: 'Внутренний отсек станции' }, // Шлюз
  cellar:     { src: 'images/cellar.jpg', alt: 'Внутренний отсек станции' }, // Технический канал
  hall:       { src: 'images/hall.jpg', alt: 'Командный модуль станции' }, // Командный модуль
  stairs:     { src: 'images/stairs.jpg', alt: 'Командный модуль станции' }, // Переход к рубке
  lantern:    { src: 'images/lantern.jpg', alt: 'Командный модуль станции' }, // Рубка связи
  beacon:     { src: 'images/station.svg', alt: 'Станция «Аврора» над планетой' }, // Радиосигнал
  mirror:     { src: 'images/mirror.jpg', alt: 'Станция «Аврора» над планетой' }, // Оптический маяк
  ending:     { src: 'images/ending.jpg', alt: 'Станция «Аврора» над планетой' } // Дорога домой
};
// Прогресс старого сюжета не смешивается с новым.
const STORAGE_KEY = "auroraStationState";
const ITEM_NAMES = { key: "Карта доступа" };
const FLAG_NAMES = { powerOn: "Резервный реактор запущен" };
function initialState() {
  return {
    currentScene: "start",
    inventory: [],
    flags: {},
    visited: ["start"],
  };
}
// Ошибка или повреждение хранилища не должны останавливать игру.
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const data = JSON.parse(raw);
    if (
      !data ||
      !Object.prototype.hasOwnProperty.call(STORY, data.currentScene) ||
      !Array.isArray(data.inventory) ||
      !data.flags ||
      typeof data.flags !== "object" ||
      Array.isArray(data.flags) ||
      !Array.isArray(data.visited)
    )
      return initialState();
    return {
      currentScene: data.currentScene,
      inventory: data.inventory.filter((x) => typeof x === "string"),
      flags: data.flags,
      visited: data.visited.filter(
        (x) =>
          typeof x === "string" &&
          Object.prototype.hasOwnProperty.call(STORY, x),
      ),
    };
  } catch (error) {
    return initialState();
  }
}
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}
// Поддерживаются условия наличия предмета и установленного флага.
function availableChoices(scene, state) {
  return scene.choices.filter((choice) => {
    if (!choice.requires) return true;
    const [type, name] = choice.requires.split(":");
    if (type === "item") return state.inventory.includes(name);
    if (type === "flag") return state.flags[name] === true;
    return false;
  });
}
