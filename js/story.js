// Сюжет, настройки и общие функции сохранения.
const STORY = {
  start: {
    title: "Берег",
    text: "Шторм выбросил вашу лодку на остров. На вершине стоит погасший маяк. До рассвета нужно найти помощь.",
    choices: [{ text: "Идти к маяку", next: "crossroads" }],
  },
  crossroads: {
    title: "Развилка",
    text: "Слева виднеется дом смотрителя, справа — сигнальная станция. Прямо ведёт тропа к маяку.",
    choices: [
      { text: "К дому", next: "house" },
      { text: "К станции", next: "station" },
      { text: "К маяку", next: "door" },
    ],
  },
  house: {
    title: "Дом смотрителя",
    text: "В доме пахнет солью. На столе лежит дневник, а у стены стоит старый ящик.",
    choices: [
      { text: "Прочитать дневник", next: "diary" },
      { text: "Осмотреть ящик", next: "box" },
      { text: "Вернуться к развилке", next: "crossroads" },
    ],
  },
  diary: {
    title: "Дневник",
    text: "«Чтобы зажечь маяк, включи генератор на станции», — написано на последней странице. Между страниц лежит латунный ключ.",
    choices: [
      { text: "Взять ключ", next: "house", action: "addItem:key" },
      { text: "Оставить ключ", next: "house" },
    ],
  },
  box: {
    title: "Старый ящик",
    text: "Внутри записка: «Свет нужен не только кораблям, но и тем, кто остался на берегу».",
    choices: [{ text: "Вернуться в дом", next: "house" }],
  },
  station: {
    title: "Сигнальная станция",
    text: "Под навесом стоит генератор с рычагом аварийного питания. На крыше скрипит антенна.",
    choices: [
      {
        text: "Включить генератор",
        next: "generator",
        action: "setFlag:powerOn",
      },
      { text: "Осмотреть антенну", next: "antenna" },
      { text: "Вернуться к развилке", next: "crossroads" },
    ],
  },
  generator: {
    title: "Генератор",
    text: "Мотор просыпается, и в окнах маяка загорается слабый свет. Теперь к линзе подаётся питание.",
    choices: [
      { text: "Вернуться к станции", next: "station" },
      { text: "Идти к маяку", next: "door" },
    ],
  },
  antenna: {
    title: "Антенна",
    text: "На табличке написано: «Сигнал спасателям отправляется из фонарной комнаты». В море мелькает огонёк.",
    choices: [{ text: "Вернуться к станции", next: "station" }],
  },
  door: {
    title: "Дверь маяка",
    text: "Тяжёлая дверь заперта. Рядом узкий лаз ведёт в подвал, а на замке виден латунный след.",
    choices: [
      { text: "Открыть дверь ключом", next: "hall", requires: "item:key" },
      { text: "Пробраться через подвал", next: "cellar" },
      { text: "Вернуться к развилке", next: "crossroads" },
    ],
  },
  cellar: {
    title: "Подвал",
    text: "Вы протискиваетесь между ящиками. Лестница наверх цела, хотя каждая ступенька скрипит.",
    choices: [
      { text: "Подняться в зал", next: "hall" },
      { text: "Вернуться к двери", next: "door" },
    ],
  },
  hall: {
    title: "Зал маяка",
    text: "На стене фотография смотрителя с дочерью и подпись: «Свет всегда приведёт тебя домой».",
    choices: [
      { text: "Подняться по лестнице", next: "stairs" },
      { text: "Выйти к двери", next: "door" },
    ],
  },
  stairs: {
    title: "Винтовая лестница",
    text: "Ступени уходят высоко вверх. Сквозь щели слышен рокот волн.",
    choices: [
      { text: "Войти в фонарную комнату", next: "lantern" },
      { text: "Спуститься в зал", next: "hall" },
    ],
  },
  lantern: {
    title: "Фонарная комната",
    text: "Огромная линза смотрит на море. Пульт готов послать сигнал, но для света необходимо питание генератора.",
    choices: [
      {
        text: "Зажечь маяк и отправить сигнал",
        next: "beacon",
        requires: "flag:powerOn",
      },
      { text: "Подать сигнал зеркалом", next: "mirror" },
      { text: "Спуститься в зал", next: "hall" },
    ],
  },
  beacon: {
    title: "Огонь в ночи",
    text: "Линза вспыхивает. Луч рассекает шторм, а сигнальная лампа отвечает кораблю. Вскоре внизу раздаётся гудок катера.",
    choices: [{ text: "Спуститься к спасателям", next: "ending" }],
  },
  mirror: {
    title: "Сигнал в темноте",
    text: "Вы направляете отблеск луны на далёкий огонёк. После ожидания корабль отвечает вспышкой и меняет курс.",
    choices: [
      { text: "Спуститься к берегу", next: "ending" },
      { text: "Вернуться к пульту", next: "lantern" },
    ],
  },
  ending: {
    title: "Дорога домой",
    text: "На рассвете спасатели забирают вас с острова. История смотрителя напоминает: даже один луч способен указать путь домой.",
    choices: [],
  },
};
const STORAGE_KEY = "quietLighthouseState";
const ITEM_NAMES = { key: "Латунный ключ" };
const FLAG_NAMES = { powerOn: "Генератор включён" };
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
