// Обгортка-картка для розділів резюме: заголовок + вміст (children)
function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <h2 className="mb-4 border-b-2 border-brand-100 pb-2 text-xl font-bold text-brand-900 dark:border-slate-700 dark:text-sky-300">{title}</h2>
      {children}
    </section>
  );
}

export default Section;
