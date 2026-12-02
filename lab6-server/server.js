// =========================================================
//  server.js – бекенд сайту-резюме на Node.js + Express
//  Лабораторна робота № 6, «Технології веб-програмування»
//  Варіант 1: фреймворк Express, додаткове поле phone
//  (необов'язкове; якщо заповнене – лише +, цифри, пробіли, ( ) і -)
// =========================================================
const path = require('node:path');
const { mkdir, appendFile } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const express = require('express');

const HOST = '0.0.0.0';                                   // приймати з'єднання з усіх мережевих інтерфейсів
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');        // статичні файли сайту
const DATA_DIR = path.join(__dirname, 'data');            // звернення – ПОЗА public/
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl');

// Обмеження довжини полів
const LIMITS = { name: 100, email: 254, subject: 150, message: 2000, phone: 20 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s()-]+$/;                          // лише +, цифри, пробіли, ( ) і -

const app = express();

// Читання JSON із тіла запиту, розмір тіла – не більше 10 КБ
app.use(express.json({ limit: '10kb' }));

// Роздача статичного сайту засобами фреймворку (без власної обробки шляхів)
app.use(express.static(PUBLIC_DIR));

// Перевірка даних форми. Повертає текст помилки або null, якщо все правильно
function validate(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'Request body must be a JSON object.';
  }
  const { name, email, subject, message, phone } = body;

  for (const [field, value] of Object.entries({ name, email, subject, message })) {
    if (typeof value !== 'string') return `Field "${field}" must be a string.`;
    if (value.trim() === '') return `Field "${field}" is required.`;
    if (value.trim().length > LIMITS[field]) return `Field "${field}" is too long (max ${LIMITS[field]} characters).`;
  }
  if (!EMAIL_RE.test(email.trim())) return 'A valid email address is required.';

  // Додаткове поле варіанта 1: phone – необов'язкове
  if (phone !== undefined && phone !== null) {
    if (typeof phone !== 'string') return 'Field "phone" must be a string.';
    const p = phone.trim();
    if (p.length > LIMITS.phone) return `Field "phone" is too long (max ${LIMITS.phone} characters).`;
    if (p !== '' && !PHONE_RE.test(p)) {
      return 'Phone may contain only digits, spaces, "+", "(", ")" and "-".';
    }
  }
  return null;
}

// API-ендпоінт для форми зворотного зв'язку
app.post('/api/contact', async (req, res) => {
  const error = validate(req.body);
  if (error) {
    return res.status(400).json({ ok: false, error });
  }

  const { name, email, subject, message, phone } = req.body;
  // id і createdAt створює сервер, значення від браузера не приймаються
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    phone: typeof phone === 'string' ? phone.trim() : '',
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(FEEDBACK_FILE, JSON.stringify(record) + '\n', 'utf8');
    console.log(`[${record.createdAt}] feedback saved: ${record.id}`);
    return res.status(201).json({ ok: true, message: 'Feedback saved locally.', id: record.id });
  } catch (err) {
    console.error('Failed to save feedback:', err);           // технічна помилка – лише в журнал сервера
    return res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

// Невідомі маршрути API – 404 у форматі JSON
app.use('/api', (req, res) => {
  res.status(404).json({ ok: false, error: 'Not found.' });
});

// Обробник помилок розбору тіла запиту (некоректний JSON, завеликий запит)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'Malformed JSON.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'Request body is too large (max 10 KB).' });
  }
  console.error('Unexpected error:', err);
  return res.status(500).json({ ok: false, error: 'Internal server error.' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
  console.log(`In local network:  http://<IP of this computer>:${PORT}`);
});
