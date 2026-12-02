// Шапка резюме: фото, ім'я, посада та навігація (стилі – утилітарні класи Tailwind)
const links = [
  ['#about', 'Про мене'],
  ['#experience', 'Досвід'],
  ['#reviews', 'Відгуки'],
  ['#education', 'Освіта'],
  ['#skills', 'Навички'],
  ['#contacts', 'Контакти'],
];

function Header({ theme, onToggleTheme }) {
  return (
    <header className="rounded-3xl bg-gradient-to-br from-brand-900 via-brand-600 to-sky-500 dark:from-slate-900 dark:via-brand-900 dark:to-slate-800 p-8 text-white shadow-xl">
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <img
          src="/photo.svg"
          alt="Фото Бітієва Маліка"
          className="h-28 w-28 rounded-full border-4 border-white/60 shadow-lg transition duration-300 hover:scale-105"
        />
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Бітієв Малік Асланович</h1>
          <p className="mt-1 text-lg text-blue-100">Студент спеціальності «Кібербезпека»</p>
          <p className="text-sm tracking-wide text-blue-200 uppercase">Junior-фахівець з інформаційної безпеки · Львів</p>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-full border border-white/60 bg-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white/30 sm:ml-auto sm:self-start"
        >
          {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
        </button>
      </div>
      <nav className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
        {links.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-medium transition hover:bg-white hover:text-brand-900"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
