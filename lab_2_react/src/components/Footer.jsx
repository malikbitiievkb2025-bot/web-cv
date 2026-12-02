import { useEffect, useState } from 'react';

// Нижній колонтитул: системна інформація зберігається в localStorage і виводиться на сторінці
function Footer() {
  const [systemInfo, setSystemInfo] = useState({});

  useEffect(() => {
    // Виконується один раз після монтування компонента
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      screen: `${window.screen.width} × ${window.screen.height}`,
      savedAt: new Date().toLocaleString('uk-UA'),
    };
    localStorage.setItem('systemInfo', JSON.stringify(info));

    // Зчитуємо дані назад з localStorage і кладемо в стан для відображення
    const stored = JSON.parse(localStorage.getItem('systemInfo') || '{}');
    setSystemInfo(stored);
  }, []);

  const labels = {
    userAgent: 'User-Agent',
    platform: 'Платформа',
    language: 'Мова',
    screen: 'Екран',
    savedAt: 'Збережено',
  };

  return (
    <footer className="mt-8 border-t border-slate-200 py-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
      <div className="mx-auto mb-4 max-w-3xl rounded-xl border border-dashed border-slate-300 p-4 dark:border-slate-600">
        <h3 className="mb-2 font-semibold text-slate-700 dark:text-slate-200">Системна інформація (localStorage)</h3>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {Object.entries(systemInfo).map(([key, value]) => (
            <div key={key} className="contents">
              <dt className="font-medium text-slate-600 dark:text-slate-300">{labels[key] || key}</dt>
              <dd className="break-all">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="text-center">
        © {new Date().getFullYear()} Бітієв Малік. Резюме створено в межах лабораторної роботи з дисципліни
        «Технології веб-програмування».
      </p>
    </footer>
  );
}

export default Footer;
