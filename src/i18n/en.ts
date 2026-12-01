export const en = {
  nav: {
    home: 'Home',
    about: 'About',
    education: 'Education',
    achievements: 'Achievements',
    projects: 'Projects',
    skills: 'Learning & Skills',
    beyond: 'Beyond Technology',
    plans: 'Future Plans',
    contact: 'Contact',
  },
  hero: {
    name: 'Ayaulym Shaimerden',
    role: 'Information Systems Student',
    intro:
      'I am an Information Systems student. This website is a small, honest overview of who I am, what I study, what I build, and where I am heading.',
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    aboutTitle: 'About',
    aboutText:
      'A short biography goes here. Write a few sentences about who you are, where you are from, what drew you to information systems, and what you care about. Keep it honest and specific — recruiters and fellow students read this to understand the person behind the projects.',
  },
  sections: {
    education: 'Education',
    achievements: 'Achievements',
    projects: 'Projects',
    skills: 'Learning & Skills',
    beyond: 'Beyond Technology',
    plans: 'Future Plans',
    contact: 'Contact',
  },
  education: {
    universityLabel: 'University',
    university: 'University Name',
    universityDetail: 'Bachelor of Information Systems · 2023 — 2027 (expected)',
    majorLabel: 'Major',
    major: 'Information Systems',
    majorDetail:
      'Describe your focus: the areas of the field you are concentrating on and why they interest you.',
    schoolLabel: 'Previous School',
    school: 'School Name',
    schoolDetail: 'Where and what you studied before university, 20XX — 20XX.',
  },
  projects: {
    description:
      'Coursework, personal experiments, and small tools. Each entry lists what it does, what it was built with, and a link when one exists.',
    empty: 'A short description of the project goes here.',
    techLabel: 'Built with',
    viewLabel: 'Open project',
    items: [
      {
        title: 'Project One',
        description: 'A short description of the project goes here.',
        tech: ['Technology', 'Tool', 'Language'],
        link: '',
      },
      {
        title: 'Project Two',
        description: 'A short description of the project goes here.',
        tech: ['Technology', 'Tool'],
        link: '',
      },
      {
        title: 'Project Three',
        description: 'A short description of the project goes here.',
        tech: ['Technology', 'Tool', 'Language'],
        link: '',
      },
    ],
  },
  achievements: {
    description:
      'A selection of academic results, awards, certificates, and milestones. This section is being prepared.',
    items: [] as { year: string; title: string; description: string }[],
  },
  skills: {
    technicalLabel: 'Technical skills',
    technical: [
      'Skill or language',
      'Skill or framework',
      'Tool or technology',
      'Tool or method',
    ],
    completedLabel: 'Completed subjects',
    completed: ['Subject', 'Subject', 'Subject', 'Subject'],
    studyingLabel: 'Currently studying',
    studying: ['Topic', 'Topic', 'Topic'],
  },
  beyond: {
    description:
      'Work is only part of the picture. A few words about life outside of technology.',
    items: [
      {
        title: 'Hobby or interest',
        description: 'One or two sentences about this interest and what it gives you.',
      },
      {
        title: 'Activity or community',
        description: 'Clubs, sports, volunteering, or other activities you take part in.',
      },
      {
        title: 'Something else',
        description: 'Anything else that shapes how you think and work.',
      },
    ],
  },
  plans: {
    academicLabel: 'Academic',
    academic: ['A goal for your studies', 'A goal for your studies'],
    professionalLabel: 'Professional',
    professional: ['A goal for your career', 'A goal for your career'],
    personalLabel: 'Personal',
    personal: ['A personal goal', 'A personal goal'],
  },
  contact: {
    description:
      'The best way to reach me is by email. I am also on the platforms below.',
    emailLabel: 'Email',
    email: 'your.email@example.com',
    linksLabel: 'Elsewhere',
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yourusername' },
      { label: 'Telegram', url: 'https://t.me/yourusername' },
    ],
  },
  footer: {
    tagline: 'A personal website, built simply.',
    navLabel: 'Navigation',
    topLabel: 'Back to top',
    copyright: 'All rights reserved.',
  },
  a11y: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageSwitcher: 'Change language',
  },
};
