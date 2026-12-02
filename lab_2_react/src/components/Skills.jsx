import Section from './Section';

// Розділ «Навички»: групи навичок у вигляді «тегів»
const groups = {
  Мережі: ['Cisco', 'VLAN', 'OSPF', 'NAT', 'ACL', 'VPN'],
  'Бази даних': ['MySQL', 'MariaDB', 'SQL'],
  Веб: ['HTML', 'CSS', 'JavaScript', 'PHP', 'React'],
  Інструменти: ['Git', 'Wireshark', 'Linux', 'VS Code'],
};

function Skills() {
  return (
    <Section id="skills" title="Навички">
      <div className="space-y-4">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group}>
            <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-500 uppercase">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-brand-50 px-2.5 py-1 text-sm font-medium text-brand-800 ring-1 ring-brand-100 transition dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-700 hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt-5 mb-1 text-sm font-semibold tracking-wide text-slate-500 uppercase">Мови</h3>
      <p className="text-slate-700 dark:text-slate-300">Українська – рідна · англійська – B1</p>
    </Section>
  );
}

export default Skills;
