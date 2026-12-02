/* =========================================================
   script.js – інтерактивність сайту-резюме
   Лабораторна робота № 4, «Технології веб-програмування»
   1. Збереження даних про ОС і браузер у localStorage та вивід у футері
   2. Завантаження відгуків з сервера (JSONPlaceholder, варіант 1)
   3. Модальне вікно з формою зворотного зв'язку через 1 хвилину;
      форма надсилається на власний Node.js-сервер (POST /api/contact) – ЛР6
   4. Денна / нічна тема: автоматично за часом і вручну
   ========================================================= */

const VARIANT = 1;                 // номер варіанта (порядковий номер у журналі)
const MODAL_DELAY = 60 * 1000;     // 1 хвилина в мілісекундах

/* ---------- 1. localStorage: інформація про ОС і браузер ---------- */

// Визначення назви операційної системи за рядком userAgent
function detectOS(ua) {
    if (/Windows NT 10/.test(ua)) return "Windows 10/11";
    if (/Windows/.test(ua)) return "Windows";
    if (/Android/.test(ua)) return "Android";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Mac OS X/.test(ua)) return "macOS";
    if (/Linux/.test(ua)) return "Linux";
    return "Невідома";
}

// Визначення браузера та його версії
function detectBrowser(ua) {
    const rules = [
        ["Edge", /Edg\/([\d.]+)/],
        ["Opera", /OPR\/([\d.]+)/],
        ["Chrome", /Chrome\/([\d.]+)/],
        ["Firefox", /Firefox\/([\d.]+)/],
        ["Safari", /Version\/([\d.]+).*Safari/]
    ];
    for (const [name, re] of rules) {
        const m = ua.match(re);
        if (m) return name + " " + m[1];
    }
    return "Невідомий";
}

function saveSystemInfo() {
    const ua = navigator.userAgent;
    const info = {
        "Операційна система": detectOS(ua),
        "Платформа": navigator.platform || "—",
        "Браузер": detectBrowser(ua),
        "User-Agent": ua,
        "Мова браузера": navigator.language,
        "Мови користувача": (navigator.languages || []).join(", "),
        "Cookie увімкнені": navigator.cookieEnabled ? "так" : "ні",
        "Онлайн": navigator.onLine ? "так" : "ні",
        "Розмір екрана": screen.width + " × " + screen.height,
        "Глибина кольору": screen.colorDepth + " біт",
        "Ядер процесора": navigator.hardwareConcurrency || "—",
        "Часовий пояс": Intl.DateTimeFormat().resolvedOptions().timeZone,
        "Дата збереження": new Date().toLocaleString("uk-UA")
    };
    // localStorage зберігає лише рядки, тому кожне значення записуємо окремим ключем,
    // а весь об'єкт – ще й у вигляді JSON
    for (const [key, value] of Object.entries(info)) {
        localStorage.setItem(key, String(value));
    }
    localStorage.setItem("systemInfo", JSON.stringify(info));
}

function showLocalStorage() {
    const list = document.getElementById("storage-info");
    list.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key === "systemInfo") continue;        // JSON-копію не дублюємо у списку
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = key;
        dd.textContent = localStorage.getItem(key);
        list.append(dt, dd);
    }
}

/* ---------- 2. Відгуки з сервера (Fetch API) ---------- */

async function loadReviews() {
    const status = document.getElementById("reviews-status");
    const list = document.getElementById("reviews-list");
    const url = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("HTTP " + response.status);
        const comments = await response.json();
        status.textContent = `Отримано відгуків: ${comments.length} (джерело: ${url})`;
        // Виводимо коментарі в порядку їх отримання
        comments.forEach((c, index) => {
            const card = document.createElement("article");
            card.className = "review";
            const title = document.createElement("h3");
            title.textContent = `${index + 1}. ${c.name}`;
            const author = document.createElement("p");
            author.className = "review-author";
            author.textContent = c.email;
            const text = document.createElement("p");
            text.textContent = c.body;
            card.append(title, author, text);
            list.append(card);
        });
    } catch (error) {
        console.error("Помилка завантаження відгуків:", error);
        status.textContent = "Не вдалося завантажити відгуки. Спробуйте пізніше.";
    }
}

/* ---------- 3. Модальне вікно зворотного зв'язку ---------- */

const modal = document.getElementById("contact-modal");

function openModal() {
    modal.hidden = false;
    document.getElementById("cf-name").focus();
}

function closeModal() {
    modal.hidden = true;
    // Запам'ятовуємо, що користувач закрив вікно, щоб не показувати його повторно в цій сесії
    sessionStorage.setItem("contactModalClosed", "yes");
}

function initModal() {
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("open-contact").addEventListener("click", openModal);
    // Закриття кліком по затемненому фону та клавішею Esc
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

    if (!sessionStorage.getItem("contactModalClosed")) {
        setTimeout(openModal, MODAL_DELAY);       // показати через 1 хвилину
    }
}

/* ---------- 3а. Надсилання форми на власний сервер (ЛР6) ---------- */

function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();                       // не перезавантажувати сторінку
        const data = Object.fromEntries(new FormData(form));   // name, email, phone, subject, message
        status.className = "form-status";
        status.textContent = "Надсилання…";
        try {
            // Відносна адреса: працює і через localhost, і через IP у локальній мережі
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (response.ok && result.ok) {
                status.classList.add("success");
                status.textContent = `Дякую! Звернення збережено (${response.status}). ID: ${result.id}`;
                form.reset();                          // очищуємо форму лише після успіху
            } else {
                status.classList.add("error");
                status.textContent = `Помилка ${response.status}: ${result.error}`;
            }
        } catch (error) {
            status.classList.add("error");
            status.textContent = "Сервер недоступний. Спробуйте пізніше.";
        }
    });
}

/* ---------- 4. Денна / нічна тема ---------- */

const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeButton.textContent = theme === "dark" ? "☀️ Денна тема" : "🌙 Нічна тема";
}

function themeByTime() {
    const hours = new Date().getHours();
    // Денна тема з 07:00 до 21:00, нічна – в увесь інший час
    return hours >= 7 && hours < 21 ? "light" : "dark";
}

function initTheme() {
    applyTheme(themeByTime());
    themeButton.addEventListener("click", () => {
        const next = document.body.classList.contains("dark") ? "light" : "dark";
        applyTheme(next);
    });
}

/* ---------- Запуск після завантаження сторінки ---------- */
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    saveSystemInfo();
    showLocalStorage();
    loadReviews();
    initModal();
    initContactForm();
});
