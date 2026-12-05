// ====== НАСТРОЙКИ ======
const WHATSAPP_NUMBER = "77089843007"; // без плюса и пробелов

// График работы: индекс = день недели в JavaScript (0 = воскресенье)
const SCHEDULE = [
  { name: "Воскресенье", open: 11, close: 18 },
  { name: "Понедельник", open: 10, close: 21 },
  { name: "Вторник",     open: 10, close: 21 },
  { name: "Среда",       open: 10, close: 21 },
  { name: "Четверг",     open: 10, close: 21 },
  { name: "Пятница",     open: 10, close: 21 },
  { name: "Суббота",     open: 10, close: 20 },
];

const LENGTHS = {
  short:  { title: "Короткие", hint: "до ушей",           text: "короткие волосы" },
  medium: { title: "Средние",  hint: "до плеч",           text: "средние волосы" },
  long:   { title: "Длинные",  hint: "ниже плеч и длиннее", text: "длинные волосы" },
};

// Стрижки: [название, цена в тенге, ссылка на фото (необязательно)]
// Чтобы добавить настоящее фото, положи его в папку и впиши путь, например "img/fade.jpg"
const HAIRCUTS = {
  men: {
    short: [
      ["Классический фейд", 5000], ["Скин-фейд", 5500], ["Кроп", 4500],
      ["Бокс", 4000], ["Полубокс", 4000], ["Канадка", 4500],
      ["Андеркат", 5000], ["Ёжик", 3500], ["Тейпер", 5000],
      ["Кроп с текстурой", 5500],
    ],
    medium: [
      ["Помпадур", 6500], ["Квифф", 6500], ["Британка", 6000],
      ["Сайд-парт", 6000], ["Слик-бэк", 6500], ["Текстурный верх", 6000],
      ["Андеркат с зачёсом", 7000], ["Французский кроп", 6000],
      ["Мужской каскад", 6500], ["Мид-фейд с объёмом", 7000],
    ],
    long: [
      ["Мужской боб", 7500], ["Мэн-бан", 7000], ["Лонг слик-бэк", 7500],
      ["Лонг-каскад", 8000], ["Лонг с андеркатом", 8500], ["Волнистый лонг", 8000],
      ["Мужская лесенка", 7500], ["Хвост с фейдом", 8500], ["Прямой лонг", 7000],
      ["Лонг с чёлкой", 7500],
    ],
  },
  women: {
    short: [
      ["Пикси", 6000], ["Классический боб", 6500], ["Каре", 6500],
      ["Гарсон", 5500], ["Асимметричный боб", 7000], ["Короткая итальянка", 6500],
      ["Боб с чёлкой", 7000], ["Короткая лесенка", 6500],
      ["Удлинённый пикси", 6500], ["Женский андеркат", 7000],
    ],
    medium: [
      ["Лоб (длинный боб)", 8000], ["Каскад", 8000], ["Лесенка", 7500],
      ["Каре на удлинение", 7500], ["Шегги", 8500], ["Итальянка", 8000],
      ["Рапсодия", 8500], ["Аврора", 8500], ["Прямой срез", 7000],
      ["Градуированное каре", 8000],
    ],
    long: [
      ["Длинный каскад", 9500], ["Длинная лесенка", 9000], ["Прямой срез", 8000],
      ["Рапсодия на длинные", 10000], ["Аврора на длинные", 10000],
      ["Многослойная стрижка", 10000], ["Чёлка-шторка", 8500], ["V-срез", 9000],
      ["U-срез", 8500], ["Лёгкие слои", 9500],
    ],
  },
};

const HAIR_COLORS = ["#2b1d14", "#4a3222", "#1a1a1a", "#6b4a2f", "#8a5a35", "#b8864b", "#3a2a3a", "#5c3a21", "#222831", "#7a4b2a"];

// ====== ВСПОМОГАТЕЛЬНОЕ ======
const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("ru-RU") + " ₸";
const pad = (n) => String(n).padStart(2, "0");
const genderText = (g) => (g === "men" ? "мужская" : "женская");

const state = { gender: null, length: null, style: null };

$("year").textContent = new Date().getFullYear();

// Рисуем голову с причёской нужной длины (пока нет настоящих фото)
function headSVG(length, gender, color) {
  const behind = {
    short: "",
    medium: `<path d="M26 60 C26 18 94 18 94 60 L98 100 C98 106 88 108 84 100 L36 100 C32 108 22 106 22 100 Z" fill="${color}"/>`,
    long: `<path d="M22 60 C22 12 98 12 98 60 L106 140 L14 140 Z" fill="${color}"/>`,
  }[length];
  const top = {
    short: `<path d="M34 56 C32 24 88 24 86 56 C80 42 40 42 34 56 Z" fill="${color}"/>`,
    medium: `<path d="M32 58 C28 20 92 20 88 58 C80 38 44 36 32 58 Z" fill="${color}"/>`,
    long: `<path d="M32 58 C28 18 92 18 88 58 C76 34 50 34 32 58 Z" fill="${color}"/>`,
  }[length];
  const mouth = gender === "women" ? "#c4455a" : "#9a5a45";
  return `
  <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${behind}
    <path d="M22 140 C22 110 98 110 98 140 Z" fill="#2b2f3a"/>
    <rect x="52" y="86" width="16" height="18" fill="#dcae88"/>
    <ellipse cx="60" cy="62" rx="26" ry="30" fill="#f0c9a4"/>
    ${top}
    <circle cx="50" cy="63" r="2.2" fill="#2a1a10"/>
    <circle cx="70" cy="63" r="2.2" fill="#2a1a10"/>
    <path d="M52 76 Q60 82 68 76" stroke="${mouth}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// ====== ПЕРЕХОДЫ МЕЖДУ ЭКРАНАМИ ======
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (go) show(go.dataset.go);
});

// ====== 1. ВЫБОР: МУЖЧИНА / ЖЕНЩИНА ======
document.querySelectorAll("[data-gender]").forEach((card) => {
  card.addEventListener("click", () => {
    state.gender = card.dataset.gender;
    renderLengths();
    show("length");
  });
});

// ====== 2. ДЛИНА ВОЛОС ======
function renderLengths() {
  $("lengthGrid").innerHTML = Object.entries(LENGTHS)
    .map(([key, l], i) => `
      <article class="len" data-length="${key}">
        ${headSVG(key, state.gender, HAIR_COLORS[(i * 3) % HAIR_COLORS.length])}
        <h3>${l.title}</h3>
        <p>${l.hint}</p>
      </article>`)
    .join("");
}

$("lengthGrid").addEventListener("click", (e) => {
  const card = e.target.closest("[data-length]");
  if (!card) return;
  state.length = card.dataset.length;
  renderStyles();
  show("styles");
});

// ====== 3. 10 СТРИЖЕК ======
function renderStyles() {
  const list = HAIRCUTS[state.gender][state.length];
  const who = state.gender === "men" ? "Мужские" : "Женские";
  $("stylesTitle").innerHTML = `${who} стрижки · <em>${LENGTHS[state.length].title.toLowerCase()} волосы</em>`;

  $("stylesGrid").innerHTML = list
    .map(([name, price, img], i) => `
      <article class="cut">
        <div class="cut__art">
          <span class="cut__num">${pad(i + 1)}</span>
          ${img ? `<img src="${img}" alt="${name}" loading="lazy">` : headSVG(state.length, state.gender, HAIR_COLORS[i % HAIR_COLORS.length])}
        </div>
        <div class="cut__body">
          <div class="cut__name">${name}</div>
          <div class="cut__price">${fmt(price)}</div>
          <button class="btn" type="button" data-pick="${i}">Выбрать</button>
        </div>
      </article>`)
    .join("");
}

$("stylesGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pick]");
  if (!btn) return;
  const i = Number(btn.dataset.pick);
  const [name, price, img] = HAIRCUTS[state.gender][state.length][i];
  state.style = { name, price, img, index: i };
  renderBooking();
  show("booking");
});

// ====== 4. ЗАПИСЬ ======
function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function maxISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function dayOf(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function renderBooking() {
  const s = state.style;
  $("bookPick").innerHTML = `
    <div class="cut__art">
      ${s.img ? `<img src="${s.img}" alt="${s.name}">` : headSVG(state.length, state.gender, HAIR_COLORS[s.index % HAIR_COLORS.length])}
    </div>
    <h3>${s.name}</h3>
    <p class="tag">${genderText(state.gender)} стрижка · ${LENGTHS[state.length].text}</p>
    <div class="price">${fmt(s.price)}</div>`;

  $("date").min = todayISO();
  $("date").max = maxISO(30);
  if (!$("date").value || $("date").value < todayISO()) $("date").value = todayISO();
  $("error").textContent = "";
  updateTimes();
}

// Свободное время по графику выбранного дня (каждый час)
function updateTimes() {
  const dateStr = $("date").value;
  if (!dateStr) return;

  const date = dayOf(dateStr);
  const day = SCHEDULE[date.getDay()];
  $("hoursNote").textContent = `${day.name}: ${pad(day.open)}:00 – ${pad(day.close)}:00`;

  const now = new Date();
  const isToday = dateStr === todayISO();
  const slots = [];
  for (let h = day.open; h < day.close; h++) {
    if (isToday && h * 60 <= now.getHours() * 60 + now.getMinutes()) continue;
    slots.push(`${pad(h)}:00`);
  }

  const sel = $("time");
  if (slots.length === 0) {
    sel.innerHTML = `<option value="">На этот день времени нет</option>`;
    sel.disabled = true;
  } else {
    sel.innerHTML = slots.map((t) => `<option value="${t}">${t}</option>`).join("");
    sel.disabled = false;
  }
}

$("date").addEventListener("change", updateTimes);

// Отправка в WhatsApp
$("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("error").textContent = "";

  if (!$("date").value) {
    $("error").textContent = "Выбери дату.";
    return;
  }
  if (!$("time").value) {
    $("error").textContent = "Выбери другой день: на этот нет свободного времени.";
    return;
  }

  const s = state.style;
  const dateText = dayOf($("date").value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });
  const name = $("name").value.trim();

  const lines = [
    "Здравствуйте! Я хочу записаться на стрижку.",
    `Стрижка: «${s.name}» (${genderText(state.gender)}, ${LENGTHS[state.length].text})`,
    `Цена: ${fmt(s.price)}`,
    `Дата: ${dateText}`,
    `Время: ${$("time").value}`,
  ];
  if (name) lines.push(`Имя: ${name}`);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

// ====== ГРАФИК РАБОТЫ (окно) ======
function renderSchedule() {
  const todayIdx = new Date().getDay();
  // Показываем с понедельника до воскресенья
  const order = [1, 2, 3, 4, 5, 6, 0];
  $("scheduleBody").innerHTML = order
    .map((i) => {
      const d = SCHEDULE[i];
      return `<tr class="${i === todayIdx ? "today" : ""}">
        <td>${d.name}${i === todayIdx ? " (сегодня)" : ""}</td>
        <td>${pad(d.open)}:00 – ${pad(d.close)}:00</td>
      </tr>`;
    })
    .join("");
}

function openModal() {
  renderSchedule();
  $("scheduleModal").classList.add("open");
  $("scheduleModal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  $("scheduleModal").classList.remove("open");
  $("scheduleModal").setAttribute("aria-hidden", "true");
}

$("scheduleBtn").addEventListener("click", openModal);
$("closeModal").addEventListener("click", closeModal);
$("scheduleModal").addEventListener("click", (e) => {
  if (e.target === $("scheduleModal")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
