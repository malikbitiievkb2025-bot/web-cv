import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Education from './components/Education';
import Skills from './components/Skills';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

// Тема за часом доби: денна з 07:00 до 21:00, нічна – в інший час
function themeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

// Головний компонент: макет, стан теми та всі розділи резюме
function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичне перемикання при першому завантаженні
  useEffect(() => {
    setTheme(themeByTime());
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 font-sans text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <Header theme={theme} onToggleTheme={toggleTheme} />
          <main className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <About />
              <Experience />
              <Reviews />
              <Education />
            </div>
            <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
              <Skills />
              <Contacts />
            </aside>
          </main>
          <Footer />
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

export default App;
