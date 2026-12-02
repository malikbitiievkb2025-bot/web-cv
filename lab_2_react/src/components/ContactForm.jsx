import { useEffect, useState } from 'react';
import { FORMSPREE_ENDPOINT } from '../config';

const DELAY = 60000; // 1 хвилина

// Модальне вікно з формою зворотного зв'язку: відкривається через 1 хвилину
function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Якщо користувач уже закрив вікно в цій сесії – більше не показуємо
    if (sessionStorage.getItem('contactClosed')) return;
    const timer = setTimeout(() => setIsOpen(true), DELAY);
    return () => clearTimeout(timer); // прибираємо таймер при розмонтуванні
  }, []);

  const close = () => {
    setIsOpen(false);
    sessionStorage.setItem('contactClosed', 'yes');
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed right-5 bottom-5 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-brand-800"
      >
        ✉ Написати мені
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-3 right-4 text-2xl text-slate-400 hover:text-slate-700"
              aria-label="Закрити"
            >
              ×
            </button>
            <h2 className="text-xl font-bold text-brand-900 dark:text-sky-300">Зворотний зв'язок</h2>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Повідомлення надійде мені на e-mail.</p>
            <form action={FORMSPREE_ENDPOINT} method="POST" className="space-y-3">
              <input className={inputClass} type="text" name="name" placeholder="Ім'я" required />
              <input className={inputClass} type="email" name="email" placeholder="Email" required />
              <input className={inputClass} type="tel" name="phone" placeholder="Номер телефону" />
              <textarea className={inputClass} name="message" rows="4" placeholder="Повідомлення" required />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-brand-600 py-2.5 font-semibold text-white hover:bg-brand-800"
                >
                  Надіслати
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
