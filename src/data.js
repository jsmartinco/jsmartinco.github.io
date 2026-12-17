// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Juan Sebastian Martinez',
  shortName: 'Juan Martinez',
  role: 'Software Engineer',
  location: 'Melbourne',
  email: 'juan.semarti@gmail.com',
  github: 'https://github.com/jsmartinco',
  linkedin: 'https://www.linkedin.com/in/juansebastianmartinz',
  cv: '/cv.pdf',
  eyebrow: 'Software Engineer · AI & ML · Melbourne',
  headline: ['Backend engineer', 'teaching software', 'to learn from data.'],
  highlightFrom: 1, // headline lines from this index on are shown in the accent colour
  intro:
    "I'm Juan. I spent three years building enterprise Java systems at one of Colombia's largest insurers, and now I'm doing a Master's in Software Engineering with an AI specialisation at Torrens University. I combine solid Spring Boot backends with machine learning in Python.",
};

export const stats = [
  { value: '3 yrs', label: 'building enterprise Java & Spring Boot services' },
  { value: '~70%', label: 'less time on billing after automating it with Flowable', accent: true },
  { value: '8,000', label: 'labelled reviews behind my sentiment classifier' },
  { value: '2027', label: 'MSc Software Engineering (AI), Torrens University' },
];

export const buildingNow = [
  {
    tag: 'Computer vision',
    title: 'AUSLAN sign recognition',
    body: 'A Python model that recognises Australian Sign Language hand gestures, from collecting landmark data to training and live prediction.',
    link: 'https://github.com/jsmartinco/Hand-gesture',
    linkLabel: 'See the repo',
  },
  {
    tag: 'NLP',
    title: 'Review Pulse',
    body: 'A multi-domain sentiment classifier trained on 8,000 Amazon reviews across Books, DVDs, Electronics and Kitchen. Compares classic models against a fine-tuned transformer.',
    link: 'https://github.com/jsmartinco/review-pulse',
    linkLabel: 'See the repo',
  },
  {
    tag: "Master's",
    title: 'Fine-tuning transformers',
    body: 'My current study project: fine-tuning BERT for text classification and explaining its predictions, building on earlier scikit-learn baselines.',
    link: 'https://github.com/jsmartinco/NLP2',
    linkLabel: 'See the ML work',
  },
];

export const howIWork = {
  title: 'How I build',
  paragraphs: [
    'For machine learning I follow CRISP-DM: understand the problem first, then the data, and only then pick a model. Every project ends with an evaluation I can explain, not just an accuracy number.',
    'On the backend side I bring the habits of an enterprise team: REST APIs with clear contracts, tested services (JUnit, Mockito), tuned SQL, and Agile/Scrum delivery.',
  ],
  steps: [
    ['business', 'understand'],
    ['data', 'explore'],
    ['preparation', 'clean · SMOTE'],
    ['modelling', 'train · tune'],
    ['evaluation', 'SHAP · metrics'],
    ['deployment', 'API · Docker'],
  ],
};

export const skills = [
  {
    title: 'Backend systems',
    tagline: 'Where I have shipped to production',
    items: ['Java', 'Spring Boot', 'Hibernate / JPA', 'REST APIs', 'Microservices', 'Flowable', 'JUnit', 'Mockito'],
  },
  {
    title: 'Machine learning',
    tagline: 'Models I can build and explain',
    items: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'BERT', 'pandas', 'NumPy', 'SHAP', 'GridSearchCV'],
  },
  {
    title: 'Data',
    tagline: 'Databases and queries',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'PL/SQL', 'SQL tuning'],
  },
  {
    title: 'Delivery & tools',
    tagline: 'How it gets out the door',
    items: ['Git', 'Docker', 'AWS', 'N8N', 'TypeScript', 'Angular', 'Agile / Scrum', 'CRISP-DM'],
  },
];

export const projects = [
  {
    title: 'Hand-gesture',
    desc: 'AUSLAN sign recognition with Python.',
    tech: ['Python', 'Computer vision'],
    url: 'https://github.com/jsmartinco/Hand-gesture',
  },
  {
    title: 'review-pulse',
    desc: 'Multi-domain Amazon review sentiment classifier.',
    tech: ['Python', 'NLP', 'scikit-learn'],
    url: 'https://github.com/jsmartinco/review-pulse',
  },
  {
    title: 'Wine quality regression',
    desc: 'Predicts white wine quality from physicochemical properties with linear, Ridge and polynomial regression.',
    tech: ['Jupyter', 'Regression'],
    url: 'https://github.com/jsmartinco/Wine-predictive-linear-regression',
  },
  {
    title: 'ktor-smartwaste',
    desc: 'Backend for a university smart-waste app.',
    tech: ['Kotlin', 'Ktor'],
    url: 'https://github.com/jsmartinco/ktor-smartwaste',
  },
  {
    title: 'mvbooking',
    desc: 'Booking system built for practice with Java.',
    tech: ['Java', 'Spring'],
    url: 'https://github.com/jsmartinco/mvbooking',
  },
  {
    title: 'DinePOS',
    desc: 'Point-of-sale application for restaurants.',
    tech: ['TypeScript'],
    url: 'https://github.com/jsmartinco/DinePOS',
  },
];

export const timeline = [
  {
    period: '2019 – 2021',
    title: 'Customer Success Representative · Acsendo (Crehana)',
    body: 'Diagnosed incidents for clients across LATAM with database queries, customised HTML forms and platform features, and onboarded new clients.',
    chips: ['SQL', 'HTML', 'Support'],
  },
  {
    period: '2021',
    title: 'Bachelor of Systems Engineering · UNIMINUTO',
    body: 'Graduated in Bogotá, Colombia.',
    chips: ['Degree'],
  },
  {
    period: '2021 – 2024',
    title: 'Software Developer · Seguros Bolívar',
    body: 'Built a Flowable app that turned a manual multi-step SAP upload into one file submission (~70% less time). Developed Spring Boot services and REST APIs, stabilised a payment order application, and coordinated a SAP database migration with vendors and QA.',
    chips: ['Spring Boot', 'Flowable', 'SAP', 'PL/SQL'],
  },
  {
    period: '2025 – 2027',
    title: 'MSc Software Engineering (AI) · Torrens University Australia',
    body: 'Specialising in AI in Melbourne. Available for full-time work through the Work Integrated Learning program.',
    chips: ['Machine learning', 'NLP', 'Deep learning'],
  },
];
