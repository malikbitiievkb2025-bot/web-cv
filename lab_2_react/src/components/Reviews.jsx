import { useEffect, useState } from 'react';
import Section from './Section';
import { VARIANT } from '../config';

// Відгуки попередніх роботодавців, отримані з JSONPlaceholder
function Reviews() {
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | done | error

  useEffect(() => {
    // Порожній масив залежностей: запит виконується один раз при монтуванні
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setComments(data);
        setStatus('done');
      })
      .catch((error) => {
        console.error('Помилка завантаження відгуків:', error);
        setStatus('error');
      });
  }, []);

  return (
    <Section id="reviews" title="Відгуки попередніх роботодавців">
      {status === 'loading' && <p className="text-slate-500">Завантаження відгуків…</p>}
      {status === 'error' && <p className="text-red-600">Не вдалося завантажити відгуки.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {comments.map((c, index) => (
          <article
            key={c.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
          >
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">
              {index + 1}. {c.name}
            </h3>
            <p className="text-sm text-brand-600 dark:text-sky-400">{c.email}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{c.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Reviews;
