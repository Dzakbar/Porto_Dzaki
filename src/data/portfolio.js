export const profile = {
  name: 'Dzaki Ikbaar',
  fullName: 'Dzaki Ikbaar Fadhilah Rizky',
  initials: 'DI',
  headline: 'Building clear interfaces, AI-driven frontends, and reliable web systems.',
  subheadline:
    'Software Engineering student at IPB University working across software infrastructure, front-end AI engineering, and data-informed web products.',
  roles: ['Software Engineer', 'Front-End AI Engineer', 'Data Analyst'],
  location: 'Bogor, West Java, Indonesia',
  education: {
    institution: 'Vocational School, IPB University',
    program: 'Software Engineering',
    period: '2023 – Present',
    gpa: '3.18 / 4.00',
  },
  availability: 'Open to Software & Front-End AI opportunities',
  email: 'ikbaarrizky@gmail.com',
  phone: '+62 821-1435-2721',
  cvUrl: '/cv.pdf',
  photo: '/dzaki.jpg',
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dzakiikbaar',
      handle: 'dzakiikbaar',
    },
    {
      name: 'GitHub',
      href: 'https://github.com/Dzakbar',
      handle: 'Dzakbar',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/ikbar_rizky',
      handle: '@ikbar_rizky',
    },
  ],
};

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Capabilities', href: '#tools' },
  { name: 'Career', href: '#career' },
  { name: 'Projects', href: '#projects' },
  { name: 'Activities', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const bentoCapabilities = [
  {
    index: '01',
    title: 'Front-End & AI Engineering',
    description:
      'Translating AI workflows and complex product requirements into fast, accessible React and Next.js interfaces.',
  },
  {
    index: '02',
    title: 'Web Architecture & Integration',
    description:
      'Connecting modern frontends with Laravel, REST APIs, and modular CMS or logistics dashboards.',
  },
  {
    index: '03',
    title: 'Data Analysis & Communication',
    description:
      'Turning datasets into clear visual insights with Python, SQL, and Power BI—and presenting ideas clearly on stage.',
  },
];

export const toolGroups = [
  {
    label: 'Frontend & Web',
    items: [
      { name: 'Next.js', id: 'nextjs' },
      { name: 'React', id: 'react' },
      { name: 'JavaScript', id: 'javascript' },
      { name: 'Tailwind CSS', id: 'tailwind' },
      { name: 'Bootstrap', id: 'bootstrap' },
    ],
  },
  {
    label: 'Data & Analytics',
    items: [
      { name: 'Python', id: 'python' },
      { name: 'Pandas', id: 'pandas' },
      { name: 'NumPy', id: 'numpy' },
      { name: 'Matplotlib', id: 'matplotlib' },
      { name: 'SQL', id: 'sql' },
    ],
  },
  {
    label: 'Design & Ecosystem',
    items: [
      { name: 'Figma', id: 'figma' },
      { name: 'Unity', id: 'unity' },
      { name: 'GitHub', id: 'github' },
    ],
  },
];

export const career = [
  {
    id: 'kuantum',
    company: 'PT Kuantum Solusi Teknologi',
    role: 'Software Engineer',
    type: 'Internship',
    period: 'Jul 2026 – Present',
    location: 'Kota Bogor, West Java',
    workMode: 'On-site',
    summary:
      'Contributing to software infrastructure and front-end development for production web systems in an on-site engineering team.',
    skills: ['Software Infrastructure', 'Front-End Development', 'Web Systems'],
    current: true,
  },
  {
    id: 'flyrank',
    company: 'FlyRank AI',
    role: 'Front-End AI Engineer',
    type: 'Internship',
    period: 'Jun 2026 – Present',
    location: 'Bogor, West Java',
    workMode: 'Remote',
    summary:
      'Working remotely as an AI engineering intern focused on Front-End AI Engineering—building responsive user interfaces for AI-powered product workflows.',
    skills: ['Front-End AI Engineering', 'React / Next.js', 'AI Product UI'],
    current: true,
  },
  {
    id: 'bilcode',
    company: 'Bilcode Technology',
    role: 'Software Engineer',
    type: 'Freelance',
    period: 'Jul 2026 – Nov 2026',
    location: 'Bogor, West Java',
    workMode: 'Remote',
    summary:
      'Delivered freelance software engineering solutions remotely, collaborating on client web applications from interface implementation to API integration.',
    skills: ['Software Engineering', 'Client Delivery', 'Full-Cycle Web'],
    current: false,
  },
];

export const projectCategories = ['All', 'Web & Systems', 'Mobile & AR', 'UI/UX'];

export const projects = [
  {
    id: 'mjp',
    title: 'PT Mitra Jasa Power — Company Profile & Logistics System',
    category: 'Web Application & Dashboard',
    filterGroup: 'Web & Systems',
    year: '2025',
    role: 'Front-End Developer',
    summary:
      'Company profile paired with a live logistics monitoring dashboard and interactive delivery-marker map.',
    description:
      'Company profile website paired with an operational logistics monitoring dashboard. Built responsive Next.js views with reusable components, interactive map markers for strategic delivery tracking, and REST API integration connecting the public site and Laravel admin panel.',
    highlights: [
      'Interactive map tracking strategic delivery markers in real time',
      'Reusable Next.js UI architecture synced with Laravel REST APIs',
      'Cross-device performance optimization for field and admin teams',
    ],
    techStack: ['Next.js', 'React', 'Laravel', 'REST API', 'Interactive Maps'],
    image: '/mjp.png',
    featured: true,
  },
  {
    id: 'wigra',
    title: 'Wigra Production House — Company Profile & CMS',
    category: 'CMS & Web Platform',
    filterGroup: 'Web & Systems',
    year: '2025',
    role: 'Front-End Developer',
    summary:
      'React company profile and modular CMS views backed by Laravel API microservices.',
    description:
      'Built the React front-end views for Wigra Production House’s Laravel CMS dashboard, then developed a dedicated company profile frontend that consumes dynamic portfolio and editorial content through API microservices.',
    highlights: [
      'Modular React dashboard views inside a Laravel CMS workflow',
      'Decoupled public portfolio consuming microservice content APIs',
    ],
    techStack: ['React', 'Laravel', 'REST API', 'CMS', 'Microservices'],
    image: '/wigra.png',
    featured: false,
  },
  {
    id: 'iquarium',
    title: 'iQuarium — E-Learning & E-Commerce Ecosystem',
    category: 'Mobile & Web Ecosystem',
    filterGroup: 'Mobile & AR',
    year: '2024',
    role: 'Front-End & Mobile Developer',
    summary:
      'Connected Android app, web storefront, and Laravel admin panel for ornamental fish communities.',
    description:
      'Multi-module ecosystem (FishPedia, FishMart, Training) for ornamental fish enthusiasts. Combined an Android Studio (Java) mobile application, responsive web portal, and Laravel admin dashboard synchronized via REST APIs.',
    highlights: [
      'Unified FishPedia, FishMart, and Training experiences across web & mobile',
      'Synchronized Android (Java) client with Laravel backend REST APIs',
    ],
    techStack: ['Android Studio', 'Java', 'Bootstrap', 'Laravel', 'REST API'],
    image: '/iQuarium Mobile & Webiste.png',
    featured: false,
  },
  {
    id: 'ar-board-game',
    title: 'Mix & Juice — Augmented Reality Board Game',
    category: 'AR Product & Game Design',
    filterGroup: 'Mobile & AR',
    year: '2024',
    role: 'Game Product & Card Designer',
    summary:
      'Physical-to-digital AR board game built with Unity, custom printed cards, and cohesive packaging.',
    description:
      'Interactive augmented reality board game blending physical cards with real-time digital AR tracking in Unity. Designed the complete card deck, packaging identity, and gameplay guide aligned with the 3D application assets.',
    highlights: [
      'Custom physical card deck & packaging paired with Unity AR tracking',
      'Cohesive visual asset pipeline from print layout to 3D gameplay',
    ],
    techStack: ['Unity', 'AR Tracking', 'C#', 'Card & Packaging Design', '3D Modeling'],
    image: '/ar.png',
    featured: false,
  },
  {
    id: 'hafidz-catering',
    title: 'Hafidz Catering — Mobile App UI/UX',
    category: 'UI/UX Case Study',
    filterGroup: 'UI/UX',
    year: '2024',
    role: 'UI/UX Designer',
    summary:
      'End-to-end mobile ordering experience covering user research, wireframes, and interactive Figma prototypes.',
    description:
      'Mobile application UI/UX design for a catering service serving individuals, schools, and events. Produced user research, information architecture, wireframes, reusable design tokens, and interactive prototypes in Figma.',
    highlights: [
      'End-to-end UCD workflow from user interviews to interactive Figma prototype',
      'Structured component kit tailored for individual, school, and event orders',
    ],
    techStack: ['Figma', 'User Research', 'Wireframing', 'Design System', 'Prototyping'],
    image: '/ui_ux.png',
    featured: false,
  },
];

export const activities = [
  {
    id: 'china-exchange',
    shortLabel: 'Guangdong Exchange',
    badge: 'Fully Funded Exchange',
    title: 'Student Exchange Program — Guangdong Construction Polytechnic',
    period: 'Oct 2025',
    location: 'Guangdong, China',
    description:
      'Selected for a fully funded international academic exchange program from IPB University. Completed hands-on coursework in data analysis and visualization with Power BI, explored drone technology, and built 3D modeling and motion graphics projects alongside international peers.',
    highlights: [
      'Applied data analysis and dashboard visualization using Power BI',
      'Explored drone technology, motion graphics, and foundational 3D modeling',
      'Collaborated in cross-cultural academic discussions and presentations',
      'Strengthened international communication and adaptability in Guangdong, China',
    ],
    photos: ['/china1.jpg', '/china2.jpg', '/china3.jpg', '/china4.jpg'],
    tags: ['International Exchange', 'Power BI', 'Data Visualization', '3D & Motion', 'Drone Tech'],
  },
  {
    id: 'gathering-yatim',
    shortLabel: 'Sahabat Berbagi',
    badge: 'Community Leadership',
    title: 'Gathering Yatim Part 3 — Head of Decoration & Equipment',
    period: '2022, 2024, 2025',
    location: 'Puncak, Bogor',
    description:
      'Led the Decoration & Equipment Division for Sahabat Berbagi’s annual charity gathering welcoming 50+ orphans. Directed the visual theme, coordinated cross-functional logistics, and managed materials within a tight community budget.',
    highlights: [
      'Directed the cohesive event visual theme and physical decoration execution',
      'Led and coordinated division volunteers from preparation through event day',
      'Managed equipment inventory and budget allocation without sacrificing quality',
      'Created a welcoming, joyful venue experience for 50+ participating children',
    ],
    photos: ['/gy3.1.JPG', '/gy3.2.JPG', '/gy3.4.JPG', '/gy3.5.JPG'],
    tags: ['Leadership', 'Event Direction', 'Budget Planning', 'Volunteering'],
  },
];

export const otherActivities = [
  {
    org: 'BRIEFF 8.0 — IPB University',
    role: 'Head of Logistics & Equipment Division',
    period: '2024',
    detail: 'Led task distribution, equipment inventory tracking, and cross-division event readiness.',
  },
  {
    org: 'HIMAVO Micro IT & Obscura Photography Club',
    role: 'Master of Ceremony (Public Speaking)',
    period: '2024 – 2025',
    detail: 'Hosted campus technology and creative events, guiding audience engagement and stage flow.',
  },
];
