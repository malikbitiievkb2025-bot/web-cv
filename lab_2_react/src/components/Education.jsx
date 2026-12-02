import Section from './Section';

// Розділ «Освіта»
const subjects = [
  "Комп'ютерні мережі та їх захист",
  'Бази даних та знань',
  'Кібербезпека IoT-середовища',
  'Технології веб-програмування',
];

function Education() {
  return (
    <Section id="education" title="Освіта">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Національний університет «Львівська політехніка»</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">Бакалавр, спеціальність 125 «Кібербезпека», група КБ-22з · 2022 – 2026</p>
      <p className="mt-3 font-medium text-slate-700 dark:text-slate-300">Ключові дисципліни:</p>
      <ol className="mt-2 grid gap-2 sm:grid-cols-2">
        {subjects.map((s, i) => (
          <li key={s} className="flex items-center gap-3 rounded-lg bg-slate-50 p-2 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      <h3 className="mt-5 text-lg font-semibold text-slate-800 dark:text-slate-100">Онлайн-курси</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
        <li>Prometheus – «Безпека в Інтернеті під час війни: практичний курс»</li>
        <li>Cisco Networking Academy – Introduction to Cybersecurity</li>
      </ul>
    </Section>
  );
}

export default Education;
