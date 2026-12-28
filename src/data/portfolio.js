export const profile = {
  name: 'Rishabh Rathore',
  role: 'Data science, applied ML and GenAI',
  email: 'rishabhrthr10092004@gmail.com',
  phone: '+91 8851971268',
  linkedin: 'https://www.linkedin.com/in/rishabh-rathore-8339681a0',
  github: 'https://github.com/RishabhRathore-creator',
  location: 'Delhi, India',
  availability: 'Seeking data science and analytics roles',
  resume: '/Rishabh_Resume.pdf',
  intro: 'Computer science postgraduate seeking data science and analytics roles.',
  about:
    'Computer science postgraduate with hands-on experience in MIS reporting, SQL, Excel, Tableau, Python-based predictive modelling, and generative AI.',
  aboutSecond:
    'Led a 10-member data team and improved processing efficiency by 30%. Built ML and GenAI projects, including a car price predictor and an AI maths tutor.'
};

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export const projects = [
  {
    title: 'Car price predictor',
    description:
      'An end-to-end machine learning pipeline that cleans vehicle data, reduces multicollinearity with VIF analysis, and tunes a decision tree regressor with GridSearchCV.',
    tags: ['Python', 'scikit-learn', 'GridSearchCV', 'VIF'],
    link: '#contact'
  },
  {
    title: 'EduSolver STEM solver',
    description:
      'An AI maths tutor for CBSE students, built with a full-stack architecture, MySQL storage, secure Clerk login, and Vercel CI/CD.',
    tags: ['Generative AI', 'Next.js', 'MySQL', 'Vercel'],
    link: '#contact'
  },
  {
    title: 'Kojo Hindi localisation',
    description:
      'Led English-to-Hindi localisation of an open-source interface and system content, merging updates through Git/GitHub and outlining data requirements for a future chatbot.',
    tags: ['Open Source', 'Git/GitHub', 'Localisation', 'Chatbot'],
    link: '#contact'
  }
];

export const skillGroups = [
  {
    title: 'Data science & ML',
    skills: [
      'Statistical modelling',
      'Machine learning',
      'scikit-learn',
      'PyTorch',
      'Keras',
      'GridSearchCV',
      'VIF analysis',
      'Generative AI & LLMs'
    ]
  },
  {
    title: 'Programming & data',
    skills: ['Python', 'SQL', 'MySQL', 'Data cleaning', 'Power BI', 'Tableau', 'MS Excel']
  },
  {
    title: 'Finance & quantitative',
    skills: [
      'Financial modelling in Excel',
      'Macroeconomic analysis',
      'Banking mechanisms (repo rates, RD structures)',
      'Quantitative risk assessment'
    ]
  },
  {
    title: 'Tools & web',
    skills: ['Git/GitHub', 'REST APIs & Postman', 'Next.js', 'Tailwind CSS', 'Vercel']
  },
  {
    title: 'Soft skills',
    skills: [
      'Team leadership & mentoring',
      'Analytical thinking',
      'Project planning & delivery',
      'Problem solving'
    ]
  }
];

export const experience = [
  {
    period: '10/2022 to 01/2024',
    role: 'MIS analyst at M/S Suntec Web Services',
    description:
      'Built and led a 10-member data team, defined roles and workflows, and optimised Excel and Power BI pipelines to improve processing efficiency by 30%.'
  },
  {
    period: '03/2022 to 08/2022',
    role: 'Market analyst and community influencing intern at InAmigos Foundation',
    description:
      'Tracked campaign metrics in Excel, improving engagement rates by 45%, and documented advertising strategies and outreach reports while designing marketing collateral in Canva.'
  },
  {
    period: '01/2022 to 02/2022',
    role: 'Project intern at Picshort Pvt Ltd',
    description:
      'Directed a 6-member team on a client project, managing planning and content delivery to deadlines.'
  }
];

export const education = [
  {
    period: '08/2026 to 07/2027',
    role: 'M.Sc. computer science at Delhi University',
    description: 'Pursuing an advanced postgraduate degree in computer science.'
  },
  {
    period: '01/2026 to 12/2026',
    role: 'Post graduation in data science with GenAI at Imarticus Learning',
    description: 'Applied training in data science, machine learning, and generative AI.'
  },
  {
    period: '11/2022 to 07/2026',
    role: 'B.Sc. (Hons.) computer science at Keshav Mahavidyalaya, Delhi University',
    description: 'Completed an honours degree in computer science.'
  },
  {
    period: '02 Jul 2025',
    role: 'Autonomous vehicles & computer vision workshop',
    description: 'RoboLearnIndia LLP, Startup India, Startup Punjab.'
  },
  {
    period: '08 Jul 2025',
    role: 'Build weather app using APIs and JavaScript',
    description: 'LetsUpgrade, NSDC, GDG MAD.'
  }
];
