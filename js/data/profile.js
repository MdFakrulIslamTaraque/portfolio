// Who I am. The ID card, the header, the contact section and the CV page all read from here.
// Change a fact once and it changes everywhere. Update `checked` whenever you re-check this file against the CV.
export const profile = {
  checked: '2027-01-01',
  name: 'Md Fakrul Islam Taraque',
  role: 'Data engineer',
  company: 'Vivasoft Limited',
  city: 'Dhaka, Bangladesh',
  languages: 'English and Bengali',
  email: '98fakrulislam@gmail.com',
  links: {
    LinkedIn: 'https://www.linkedin.com/in/md-fakrul-islam-taraque',
    GitHub: 'https://github.com/MdFakrulIslamTaraque',
  },
  summary:
    'Data engineer building production data platforms on Google Cloud and on-prem. Took over and rebuilt a marketing ' +
    'analytics platform alone: refresh moved from daily to every 15 minutes, and the monthly cloud bill fell about 80%.',
};

// The two sides of the ID card. `icon` is a name from js/lib/sketches.js.
export const card = {
  front: [
    ['Works at', 'Vivasoft, Dhaka'],
    ['In data since', 'April 2024'],
    ['Speaks', 'English and Bengali'],
  ],
  back: [
    { icon: 'flow', title: 'Build pipelines', text: 'Fresh data every 15 minutes' },
    { icon: 'coin', title: 'Cut cloud bills', text: 'About 80% lower, Oct to Dec 2026' },
    { icon: 'rack', title: 'Run on-prem', text: 'A 3-node ClickHouse cluster' },
    { icon: 'shield', title: 'Steer AI tools', text: 'My rules, my final say' },
  ],
};
