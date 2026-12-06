
const STORY = {};

Object.assign(STORY, {
  start: { title: 'Пробуждение', text: 'Вы приходите в себя в капсуле на орбитальной станции «Аврора». Гравитация отключена, запас кислорода тает, а экипаж не отвечает.', choices: [{ text: 'Покинуть капсулу', next: 'crossroads' }] },
  crossroads: { title: 'Центральный коридор', text: 'Аварийные огни подсвечивают каюты, энергетический отсек, склад и закрытый командный модуль. На схеме также отмечены медблок и аварийная капсула.', choices: [{ text: 'В каюты', next: 'house' }, { text: 'В энергетический отсек', next: 'station' }, { text: 'На склад', next: 'storage' }, { text: 'В медблок', next: 'medbay' }, { text: 'К командному модулю', next: 'door' }, { text: 'К аварийной капсуле', next: 'escapePod' }] },
  house: { title: 'Каюты экипажа', text: 'В невесомости вращаются фотографии. На терминале мигает запись, рядом закреплён ящик.', choices: [{ text: 'Прочитать запись', next: 'diary' }, { text: 'Осмотреть ящик', next: 'box' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  diary: { title: 'Журнал капитана', text: '«После удара метеорита экипаж эвакуирован. Чтобы запустить передатчик, включите резервный реактор». Под терминалом лежит карта доступа.', choices: [{ text: 'Взять карту доступа', next: 'house', action: 'addItem:key' }, { text: 'Оставить карту', next: 'house' }] },
  box: { title: 'Личный ящик', text: 'Рядом с детским рисунком лежит накопитель с научными данными. На записке: «Не оставляйте результаты экспедиции».', choices: [{ text: 'Взять накопитель', next: 'box', action: 'addItem:data', requires: 'notItem:data' }, { text: 'Вернуться в каюты', next: 'house' }] },
  station: { title: 'Энергетический отсек', text: 'Реактор остановлен: в пульте перегорел предохранитель. На схеме станции отмечен склад запчастей. Обход защиты может разрушить реактор.', choices: [{ text: 'Установить предохранитель и запустить реактор', next: 'generator', action: 'setFlag:powerOn', requires: ['item:fuse', 'notFlag:powerOn'] }, { text: 'Обойти защиту без предохранителя — опасно', next: 'reactorFailure', requires: ['notItem:fuse', 'notFlag:powerOn'] }, { text: 'Проверить работающий реактор', next: 'generator', requires: 'flag:powerOn' }, { text: 'Изучить схему связи', next: 'antenna' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  generator: { title: 'Резервный реактор', text: 'Реактор оживает. По коридорам пробегает свет, на пульте связи появляется индикатор питания.', choices: [{ text: 'Вернуться к пульту реактора', next: 'station' }, { text: 'К командному модулю', next: 'door' }] },
  antenna: { title: 'Схема связи', text: 'Радиопередатчик повреждён: его можно починить инструментом со склада. Для оптического маяка нужны батарея из медблока и координаты из навигационного терминала.', choices: [{ text: 'Вернуться к реактору', next: 'station' }] },
  door: { title: 'Шлюз командного модуля', text: 'Герметичная дверь закрыта. Считыватель ждёт карту доступа; рядом открыт узкий технический канал.', choices: [{ text: 'Открыть шлюз картой', next: 'hall', requires: 'item:key' }, { text: 'Пролезть по техническому каналу', next: 'cellar' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  cellar: { title: 'Технический канал', text: 'Вы осторожно протискиваетесь между кабелями. В конце канала виден аварийный люк командного модуля.', choices: [{ text: 'Открыть люк', next: 'hall' }, { text: 'Вернуться к шлюзу', next: 'door' }] },
  hall: { title: 'Командный модуль', text: 'Пустые кресла обращены к панорамному иллюминатору. Рядом с переходом к связи работает резервный навигационный терминал.', choices: [{ text: 'Направиться к рубке связи', next: 'stairs' }, { text: 'Проверить навигационный терминал', next: 'navigation' }, { text: 'Вернуться к шлюзу', next: 'door' }] },
  stairs: { title: 'Переход к рубке связи', text: 'Поручни ведут к небольшой рубке. Сквозь иллюминатор виден далёкий огонёк корабля.', choices: [{ text: 'Войти в рубку связи', next: 'lantern' }, { text: 'Вернуться в модуль', next: 'hall' }] },
  lantern: { title: 'Рубка связи', text: 'Передатчик повреждён. Для радиосигнала нужны работающий реактор и ремонт. Оптический маяк независим от реактора, но требует батарею и координаты корабля.', choices: [{ text: 'Починить передатчик инструментом', next: 'repair', action: 'setFlag:radioFixed', requires: ['item:tool', 'notFlag:radioFixed'] }, { text: 'Отправить радиосигнал', next: 'beacon', requires: ['flag:powerOn', 'flag:radioFixed'] }, { text: 'Направить оптический маяк', next: 'mirror', requires: ['item:battery', 'flag:coordinates'] }, { text: 'Вернуться в модуль', next: 'hall' }] },
  beacon: { title: 'Сигнал сквозь пустоту', text: 'Передатчик отправляет координаты. Динамик оживает: «Аврора, мы приняли сигнал. Идём к вам». Спасатели готовы эвакуировать вас или помочь сохранить работающую станцию.', choices: [{ text: 'Направиться к стыковочному шлюзу', next: 'ending' }, { text: 'Передать спасателям научные данные', next: 'archiveEnding', requires: 'item:data' }, { text: 'Остаться и помочь восстановить станцию', next: 'stationEnding', requires: 'flag:powerOn' }, { text: 'Вернуться за вещами', next: 'lantern' }] },
  mirror: { title: 'Оптический маяк', text: 'Маяк посылает вспышки по рассчитанным координатам. Далёкий корабль отвечает огнями и меняет курс к станции.', choices: [{ text: 'Направиться к стыковочному шлюзу', next: 'ending' }, { text: 'Передать спасателям научные данные', next: 'archiveEnding', requires: 'item:data' }, { text: 'Вернуться к передатчику', next: 'lantern' }] },
  ending: { title: 'Дорога домой', text: 'Спасательный корабль стыкуется с «Авророй». Вы покидаете станцию и видите родную планету: даже в космической тишине сигнал способен привести домой.', choices: [] },
  storage: { title: 'Склад запчастей', text: 'В незакреплённом контейнере лежат предохранитель для реактора и универсальный ремонтный инструмент. Оба предмета могут пригодиться.', choices: [{ text: 'Взять предохранитель', next: 'storage', action: 'addItem:fuse', requires: 'notItem:fuse' }, { text: 'Взять инструмент', next: 'storage', action: 'addItem:tool', requires: 'notItem:tool' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  medbay: { title: 'Медицинский отсек', text: 'Аварийный шкаф открыт. В переносном приборе сохранилась заряженная батарея, подходящая для ручного маяка.', choices: [{ text: 'Взять батарею', next: 'medbay', action: 'addItem:battery', requires: 'notItem:battery' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  navigation: { title: 'Навигационный терминал', text: 'Резервный терминал показывает траекторию корабля. Если сохранить координаты, можно направить на него оптический сигнал.', choices: [{ text: 'Сохранить координаты', next: 'navigation', action: 'setFlag:coordinates', requires: 'notFlag:coordinates' }, { text: 'Вернуться в командный модуль', next: 'hall' }] },
  repair: { title: 'Ремонт передатчика', text: 'С помощью инструмента вы заменяете повреждённый контакт. Теперь передатчик исправен; для отправки сигнала ему ещё понадобится питание.', choices: [{ text: 'Вернуться к пульту связи', next: 'lantern' }] },
  archiveEnding: { title: 'Спасённая экспедиция', text: 'Спасательный корабль принимает вас и научный накопитель. Дома результаты экспедиции помогут исследователям продолжить работу экипажа «Авроры».', choices: [] },
  escapePod: { title: 'Аварийная капсула', text: 'Автопилоту капсулы нужны координаты и питание станции для расчёта безопасного старта. Ручной запуск без расчёта опасен: капсула может столкнуться с обломками.', choices: [{ text: 'Запустить капсулу по рассчитанному маршруту', next: 'podEnding', requires: ['flag:powerOn', 'flag:coordinates'] }, { text: 'Запустить капсулу вручную — опасно', next: 'podFailure' }, { text: 'Вернуться в коридор', next: 'crossroads' }] },
  podEnding: { title: 'Свой путь домой', text: 'Автопилот выводит капсулу из поля обломков и направляет к ближайшей орбитальной станции. Вы спасаетесь самостоятельно, оставив «Аврору» ждать ремонтную команду.', choices: [] },
  stationEnding: { title: 'Хранитель «Авроры»', text: 'Вы остаетесь на борту и вместе с прибывшими инженерами восстанавливаете системы станции. Вскоре «Аврора» вновь выходит на связь с Землёй.', choices: [] },
  reactorFailure: { title: 'Проигрыш: авария реактора', text: 'Защита была последним барьером: при обходе повреждённый реактор выходит из строя. Станция теряет жизнеобеспечение прежде, чем удаётся вызвать помощь.', choices: [] },
  podFailure: { title: 'Проигрыш: поле обломков', text: 'Без рассчитанного маршрута капсула сталкивается с обломками. Системы навигации отказывают, и выбраться из опасной зоны уже не удаётся.', choices: [] }
});

const SCENE_IMAGES = {
  start:      { src: 'images/start.jpg', alt: 'Станция «Аврора» над планетой' }, // Пробуждение
  crossroads: { src: 'images/crossroads.jpg', alt: 'Внутренний отсек станции' }, // Центральный коридор
  house:      { src: 'images/house.jpg', alt: 'Внутренний отсек станции' }, // Каюты экипажа
  diary:      { src: 'images/diary.jpg', alt: 'Внутренний отсек станции' }, // Журнал капитана
  box:        { src: 'images/box.jpg', alt: 'Внутренний отсек станции' }, // Личный ящик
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
  ending:     { src: 'images/ending.jpg', alt: 'Станция «Аврора» над планетой' }, // Дорога домой
  storage:       { src: 'images/storage.jpg', alt: 'Склад станции' },
  medbay:        { src: 'images/medbay.jpg', alt: 'Медицинский отсек станции' },
  navigation:    { src: 'images/navigation.jpg', alt: 'Навигационный терминал' },
  repair:        { src: 'images/repair.jpg', alt: 'Ремонт передатчика' },
  archiveEnding: { src: 'images/archive.jpg', alt: 'Станция «Аврора» над планетой' },
  escapePod:      { src: 'images/escape_pod.jpg', alt: 'Отсек аварийной капсулы' },
  podEnding:      { src: 'images/station.svg', alt: 'Станция остаётся позади' },
  stationEnding:  { src: 'images/station.svg', alt: 'Станция «Аврора» на орбите' },
  reactorFailure: { src: 'images/reactorFailure.jpg', alt: 'Авария на станции' },
  podFailure:     { src: 'images/podFailure.jpg', alt: 'Станция в космосе' }
};

const STORAGE_KEY = "auroraStationState";
const ITEM_NAMES = { key: "Карта доступа", data: "Научный накопитель", fuse: "Предохранитель", tool: "Ремонтный инструмент", battery: "Заряженная батарея" };
const FLAG_NAMES = { powerOn: "Резервный реактор запущен", radioFixed: "Передатчик отремонтирован", coordinates: "Координаты корабля сохранены" };
function initialState() {
  return {
    currentScene: "start",
    inventory: [],
    flags: {},
    visited: ["start"],
  };
}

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

function availableChoices(scene, state) {
  return scene.choices.filter((choice) => {
    if (!choice.requires) return true;
    const requirements = Array.isArray(choice.requires) ? choice.requires : [choice.requires];
    return requirements.every((requirement) => {
      const [type, name] = requirement.split(":");
      if (type === "item") return state.inventory.includes(name);
      if (type === "notItem") return !state.inventory.includes(name);
      if (type === "flag") return state.flags[name] === true;
      if (type === "notFlag") return state.flags[name] !== true;
      return false;
    });
  });
}
