// All portfolio content lives here. Edit this file; the UI picks it up.
// Source: resume PDF. Items marked TODO are not in the resume and need your input.

export const profile = {
  name: 'Navin Badode',
  initials: 'NB',
  headline: 'I train machine-learning models and build the web apps that put them to use.',
  intro:
    'B.Tech student in AI & Data Science at IES College of Technology, Bhopal (graduating 2027). I work mostly in Python and Java, and I like projects where a model, an API and a real interface all have to work together.',
  email: 'navinbadode19@gmail.com',
  resume: '/resume.pdf',
  interests: ['Deep learning', 'Computer vision', 'Data analysis', 'Full-stack development'],
  about: [
    'I am in my final year of B.Tech in Computer Science & Engineering (AI & Data Science), with a CGPA of 7.81. My strongest work so far is AgriGuard, a crop disease classifier I trained, debugged and wrapped in a Flask app.',
    'I have solved 500+ problems on LeetCode, which is where I practise data structures, dynamic programming and thinking through edge cases. DBMS, operating systems and networks round out my CS fundamentals.',
    'I am looking for an AI/ML Engineer or Data Science role, and I am equally comfortable on a software engineering team that ships full-stack products.',
  ],
}

export const social = [
  { label: 'LinkedIn', url: 'https://linkedin.com/in/navinbadode' },
  { label: 'GitHub', url: 'https://github.com/navinbadode19-glitch' },
  { label: 'LeetCode', url: 'https://leetcode.com/u/navin_badode/' },
]

export const modelCard = [
  ['Base model', 'MobileNetV2'],
  ['Dataset', 'PlantVillage, ~54,000 images'],
  ['Classes', '38 across 14 crops'],
  ['Validation accuracy', '89.6%'],
  ['Validation loss', '0.3048'],
]

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript (ES6+)', 'SQL'] },
  { group: 'AI / Machine Learning', items: ['Machine Learning', 'Deep Learning', 'CNN', 'Transfer Learning', 'Computer Vision', 'Image Classification', 'LLM API Integration'] },
  { group: 'ML & Data Libraries', items: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React (Vite)', 'Redux Toolkit'] },
  { group: 'Backend & Deployment', items: ['Flask', 'Node.js', 'Express.js', 'REST APIs', 'Docker', 'AWS'] },
  { group: 'Databases & BI', items: ['MySQL', 'Oracle', 'MongoDB', 'SQLite', 'Data Visualization', 'Lumenore BI'] },
  { group: 'Core CS', items: ['Data Structures & Algorithms', 'Dynamic Programming', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'SDLC', 'Agile'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter'] },
]

export const projects = [
  {
    id: 'agriguard',
    title: 'AgriGuard',
    subtitle: 'AI-powered crop disease detection and advisory system',
    summary:
      'Upload a leaf photo and get a diagnosis, severity, treatment advice and a 21-day recovery timeline. A local CNN handles most images offline and an LLM vision API covers the uncertain ones.',
    metric: '89.6% validation accuracy, 38 classes',
    problem: 'Farmers often cannot identify a crop disease early or know what to do about it. The goal was a tool that turns a leaf photo into a diagnosis and an actionable plan.',
    solution:
      'A MobileNetV2 transfer-learning classifier gives fast offline predictions. When its confidence is low, the app falls back to the Groq LLM Vision API, which returns structured JSON with symptoms, severity, treatment and recovery steps.',
    workflow: ['Upload leaf image', 'Local MobileNetV2 CNN predicts', 'Confidence low? Fall back to Groq Vision API', 'Structured result: symptoms, severity, treatment, 21-day recovery'],
    details: [
      'Frozen ImageNet base, global average pooling, Dropout 0.3 and a softmax head, trained with Adam and data augmentation on an 80/20 split.',
      'Expanded the model from 15 to 38 classes and retrained on the full PlantVillage dataset.',
      'Found and fixed a double-preprocessing bug (Rescaling layer plus preprocess_input) that made the model report ~99% Tomato Late Blight for every input. Wrote verification and CLI prediction scripts.',
      'Flask app with a context-aware chatbot (LLaMA 3.3 70B), weather-based advisories, a soil nutrient planner, a five-language interface, and authentication with per-user scan history in SQLite.',
    ],
    contributions: ['Model training and evaluation', 'Data preprocessing and augmentation', 'Debugging the preprocessing pipeline', 'LLM integration and Flask deployment'],
    stack: ['Python', 'TensorFlow/Keras', 'MobileNetV2', 'Groq API (LLaMA 4 Scout, LLaMA 3.3)', 'Flask', 'SQLite', 'NumPy', 'Pillow'],
    github: 'https://github.com/navinbadode19-glitch/Plant_Disease_Project',
    liveDemo: null,
    screenshots: 'https://drive.google.com/drive/folders/14wzirp6Pc7ToFDsg6qx5QgVlxumhL9_Q',
  },
  {
    id: 'storerate',
    title: 'StoreRate',
    subtitle: 'Role-based store rating platform',
    summary: 'A full-stack app where users rate stores, with separate access for admins, normal users and store owners. The REST API has 13 endpoints.',
    metric: '3 roles, 13 REST endpoints',
    problem: 'A rating platform has to show each kind of user only what they are allowed to see and do, while keeping store ratings accurate.',
    solution: 'A React frontend talks to an Express REST API backed by MySQL. Role-based authorization middleware decides what admins, users and store owners can access.',
    workflow: ['React (Vite) + Redux Toolkit frontend', 'Express.js REST API (13 endpoints)', 'JWT auth and role-based middleware', 'MySQL via Sequelize ORM'],
    details: [
      'JWT authentication, bcrypt password hashing and Joi request validation.',
      'Admin dashboard with statistics, filtering and sorting.',
      'Average-rating aggregation for each store.',
    ],
    contributions: ['Frontend, API and database layers', 'Authentication and role-based authorization', 'Admin dashboard statistics and rating aggregation'],
    stack: ['React (Vite)', 'Redux Toolkit', 'Node.js', 'Express.js', 'MySQL', 'Sequelize ORM', 'JWT', 'bcrypt', 'Joi'],
    github: 'https://github.com/navinbadode19-glitch/store-rating-app',
    liveDemo: null,
    screenshots: 'https://drive.google.com/drive/folders/1e8505O91p1_Tizuv1WZsKbUCJxU6YZau',
  },
]

// Titles come from the resume (in order). You gave 6 links for 5 certificates:
// TODO: confirm each title matches its link, and add issue years.
export const certifications = [
  { title: 'Data Analytics with Python', issuer: 'NPTEL', year: null, category: 'Data', driveUrl: 'https://drive.google.com/file/d/1kPd8uUWxrXhE-lw1og_N5LBDSF1V-sTU/view?usp=drivesdk' },
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte', year: null, category: 'Data', driveUrl: 'https://drive.google.com/file/d/18-HjQKethuUDtjIJTVHP3CVSiqXsFg3w/view?usp=drivesdk' },
  { title: 'Lumenore BI Tool', issuer: 'Netlink Software', year: null, category: 'Business Intelligence', driveUrl: 'https://drive.google.com/file/d/1FHf5-iKHO-PYNtxAgM0Aj0n-_sjJ3pny/view?usp=drivesdk' },
  { title: 'Database Management System', issuer: 'NPTEL', year: null, category: 'Core CS', driveUrl: 'https://drive.google.com/file/d/1byRf9dmmxexwVxTgkh1leyXccJXJvXFH/view?usp=drivesdk' },
  { title: 'Programming in Java', issuer: 'NPTEL', year: null, category: 'Programming', driveUrl: 'https://drive.google.com/file/d/1cmC4jfMSb4Rp51Nm_edX8uHahZWOmT-4/view?usp=drivesdk' },
  { title: 'Java Certification', issuer: 'Wipro', year: null, category: 'Programming', driveUrl: 'https://drive.google.com/file/d/1a7GOIsplbVVE2sY-Q-aUTVSthFWxceXv/view?usp=drivesdk' },
]

export const education = {
  degree: 'B.Tech in Computer Science & Engineering (AI & Data Science)',
  college: 'IES College of Technology, Bhopal',
  graduation: 'Expected 2027',
  cgpa: '7.81',
}

export const achievements = ['Solved 500+ Data Structures & Algorithms problems on LeetCode.']
