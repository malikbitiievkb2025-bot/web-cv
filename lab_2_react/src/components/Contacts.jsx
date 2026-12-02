import Section from './Section';

// Розділ «Контакти» (контактні дані вигадані)
function Contacts() {
  return (
    <Section id="contacts" title="Контакти">
      <address className="space-y-2 not-italic">
        <a href="mailto:malik.bitiiev@example.com" className="block font-semibold text-brand-600 hover:underline dark:text-sky-400">
          ✉ malik.bitiiev@example.com
        </a>
        <a href="tel:+380670000000" className="block font-semibold text-brand-600 hover:underline dark:text-sky-400">
          ☎ +380 67 000 00 00
        </a>
        <a href="https://github.com/malikbitiievkb2025-bot/web-cv" className="block text-brand-600 hover:underline dark:text-sky-400">
          ⌘ github.com/malikbitiievkb2025-bot
        </a>
      </address>
    </Section>
  );
}

export default Contacts;
