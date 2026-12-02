import Section from './Section';

// Розділ «Про мене»
function About() {
  return (
    <Section id="about" title="Про мене">
      <p className="leading-relaxed text-slate-700 dark:text-slate-300">
        Студент 4 курсу заочної форми навчання Національного університету «Львівська політехніка»
        за спеціальністю <strong className="text-brand-800 dark:text-sky-300">125 «Кібербезпека»</strong>. Цікавлюся захистом
        комп'ютерних мереж, безпекою вебзастосунків і баз даних.
      </p>
      <p className="mt-3 rounded-lg bg-brand-50 p-3 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
        Шукаю позицію <em className="font-semibold">Junior SOC Analyst</em> або{' '}
        <em className="font-semibold">Junior Network Engineer</em>.
      </p>
    </Section>
  );
}

export default About;
