// Single source of truth for portfolio copy. Replace placeholders with your own details.

export type Project = {
  slug: string
  title: string
  discipline: string
  year: string
  summary: string
  stack: string[]
  image?: string
}

export type Chapter = {
  title: string
  kicker: string
  body: string
}

export type Education = {
  degree: string
  field?: string
  institution: string
  period: string
  startYear: string
  endYear: string
  status?: string
  result?: string
  featured?: boolean
}

export type SkillGroup = {
  code: string
  category: string
  note: string
  skills: string[]
  layout: 'display' | 'list' | 'feature' | 'inline'
}

export const siteContent = {
  name: {
    first: 'Pushpendra',
    last: 'Shah',
    full: 'Pushpendra Kumar Shah',
  },
  role: 'Aspiring Software Developer',
  location: 'Bhopal',
  availability: 'Open to selected collaborations',
  email: 'pushpendra7725@gmail.com',

  nav: [
    { label: 'Story', href: '#story' },
    { label: 'Education', href: '#education', desktopOnly: true },
    { label: 'Skills', href: '#skills', desktopOnly: true },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],

  intro: {
    lead: 'A developer who believes software is, first and last, a human artifact — built by people, for people.',
    body: [
      'I design and build digital products with an eye for structure and a care for the people who use them. My work sits where engineering rigor meets considered interface design.',
      'This space is a working record: the thinking behind the code, the questions that shape each decision, and the projects that came out of them.',
    ],
  },

  chapters: [
    {
      kicker: 'Origin',
      title: 'Curiosity before syntax.',
      body: 'Every system I build starts with a question rather than a framework. Understanding the problem — and the person facing it — comes before a single line is written.',
    },
    {
      kicker: 'Craft',
      title: 'Precision as a form of respect.',
      body: 'Readable code, accessible interfaces, and performance budgets are not extras. They are how care for the end user shows up in the work itself.',
    },
    {
      kicker: 'Collaboration',
      title: 'Software is a team sport.',
      body: 'The best outcomes come from clear communication with designers, product owners, and fellow engineers. I write code that others can pick up, question, and improve.',
    },
    {
      kicker: 'Direction',
      title: 'Building what lasts.',
      body: 'I aim for systems that age well: simple at their core, documented with intent, and flexible enough to grow with the people who depend on them.',
    },
  ] satisfies Chapter[],

  education: [
    {
      degree: 'Secondary Education',
      institution: 'Saraswati Higher Secondary School, Waidhan, Singrauli',
      period: '2019 — 2020',
      startYear: '2019',
      endYear: '2020',
      result: '77%',
    },
    {
      degree: 'Higher Secondary Education',
      field: 'Physics, Chemistry, Mathematics',
      institution: 'Saraswati Higher Secondary School, Waidhan, Singrauli',
      period: '2021 — 2022',
      startYear: '2021',
      endYear: '2022',
      result: '71.8%',
    },
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science and Engineering — Data Science',
      institution: 'Technocrats Institute of Technology, Bhopal',
      period: 'Jul 2023 — Jul 2027',
      startYear: '2023',
      endYear: '2027',
      status: 'Currently pursuing',
      featured: true,
    },
  ] satisfies Education[],

  skillGroups: [
    {
      code: 'SK.01',
      category: 'Programming',
      note: 'Languages I think in.',
      skills: ['Java', 'JavaScript', 'SQL'],
      layout: 'display',
    },
    {
      code: 'SK.02',
      category: 'Frontend',
      note: 'Interfaces, built to be felt.',
      skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
      layout: 'list',
    },
    {
      code: 'SK.03',
      category: 'Backend',
      note: 'The systems behind the surface.',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Authentication & Authorization'],
      layout: 'inline',
    },
    {
      code: 'SK.04',
      category: 'Database & State',
      note: 'Where data lives and moves.',
      skills: ['MongoDB', 'Redux Toolkit', 'LocalStorage'],
      layout: 'list',
    },
    {
      code: 'SK.05',
      category: 'Enterprise Technology',
      note: 'Building on enterprise platforms.',
      skills: ['SAP ABAP Cloud'],
      layout: 'feature',
    },
    {
      code: 'SK.06',
      category: 'Cloud & Tools',
      note: 'Shipping and collaborating.',
      skills: ['Google Cloud', 'Microsoft Azure', 'Git', 'GitHub'],
      layout: 'list',
    },
    {
      code: 'SK.07',
      category: 'CS Fundamentals',
      note: 'The ground everything stands on.',
      skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Problem-solving'],
      layout: 'list',
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      slug: 'project-one',
      title: 'Project One',
      discipline: 'Web Application',
      year: '—',
      summary:
        'Placeholder for a selected case study. Describe the problem, your role, the key decisions, and the outcome.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      image: '/images/digital-human.png',
    },
    {
      slug: 'project-two',
      title: 'Project Two',
      discipline: 'Interface System',
      year: '—',
      summary:
        'Placeholder for a selected case study. Summarize the context and what made the engineering interesting.',
      stack: ['React', 'TypeScript'],
      image: '/images/chrome-texture.png',
    },
    {
      slug: 'project-three',
      title: 'Project Three',
      discipline: 'Open Source',
      year: '—',
      summary:
        'Placeholder for a selected case study. Share the motivation, the architecture, and what you learned.',
      stack: ['Node.js', 'TypeScript'],
    },
  ] satisfies Project[],

  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Email', href: 'mailto:hello@yourdomain.com' },
  ],
}
