// Одне місце роботи. Дані надходять від батьківського компонента через props
function Job({ title, company, period, duties, tag }) {
  return (
    <article className="relative border-l-4 border-brand-100 pl-5 dark:border-slate-600 transition hover:border-brand-500">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
        {tag && (
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">{tag}</span>
        )}
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-600 dark:text-slate-300">{company}</span> · {period}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 marker:text-brand-500 dark:text-slate-300">
        {duties.map((duty) => (
          <li key={duty}>{duty}</li>
        ))}
      </ul>
    </article>
  );
}

export default Job;
