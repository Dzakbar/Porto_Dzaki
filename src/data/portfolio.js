export const profile = {
  name: 'Dzaki Ikbaar',
  displayName: 'DZAKI IKBAAR',
  fullName: 'Dzaki Ikbaar Fadhilah Rizky',
  initials: 'DI',
  heroNoteLeft: 'BUILD WEB & AI',
  heroNoteRight: 'CARE ABOUT CRAFT',
  roleLeft: 'Software & Front-End AI',
  locationRight: 'Bogor, ID',
  statusLine: 'OPEN TO INTERNSHIP & FREELANCE WORK',
  valuePropLine1: 'I build web interfaces and AI tools',
  valuePropLine2: 'that stay fast and clear to use.',
  aboutLead:
    'I am a Software Engineering student at IPB University who enjoys turning messy workflows into clean web products, dashboards, and practical AI interfaces.',
  aboutBody:
    'Right now I split my time between software infrastructure at PT Kuantum Solusi Teknologi, front-end AI engineering at FlyRank AI, and client web builds. Outside the editor, I analyze datasets with Python and Power BI, join student exchange programs, and host campus events as an MC.',
  education: {
    institution: 'Vocational School, IPB University',
    program: 'Software Engineering',
    period: '2023 - Present',
    gpa: '3.18 / 4.00',
  },
  email: 'ikbaarrizky@gmail.com',
  phone: '+62 821-1435-2721',
  cvUrl: '/cv.pdf',
  photo: '/dzaki.jpg',
  socials: [
    {
      name: 'LINKEDIN',
      href: 'https://www.linkedin.com/in/dzakiikbaar',
      handle: 'dzakiikbaar',
    },
    {
      name: 'GITHUB',
      href: 'https://github.com/Dzakbar',
      handle: 'Dzakbar',
    },
    {
      name: 'INSTAGRAM',
      href: 'https://www.instagram.com/ikbar_rizky',
      handle: '@ikbar_rizky',
    },
  ],
};

export const navLinks = [
  { name: 'HOME', href: '#home', id: 'home' },
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'WORKS', href: '#projects', id: 'projects' },
  { name: 'PLAYGROUND', href: '#playground', id: 'playground' },
];

export const skillStickers = [
  { label: 'Front-End & AI', tone: 'marigold', icon: 'code' },
  { label: 'Web Architecture', tone: 'mint', icon: 'layers' },
  { label: 'Data & Power BI', tone: 'blush', icon: 'chart' },
  { label: 'UI & Motion', tone: 'cobalt', icon: 'cursor' },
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
    period: 'Jul 2026 - Present',
    location: 'Kota Bogor, West Java',
    workMode: 'On-site',
    summary:
      'Build and maintain software infrastructure and front-end web systems with the on-site engineering team.',
    skills: ['Software Infrastructure', 'Front-End Development', 'Web Systems'],
    current: true,
  },
  {
    id: 'flyrank',
    company: 'FlyRank AI',
    role: 'Front-End AI Engineer',
    type: 'Internship',
    period: 'Jun 2026 - Present',
    location: 'Bogor, West Java',
    workMode: 'Remote',
    summary:
      'Develop responsive React and Next.js interfaces for AI workflow products with a remote engineering team.',
    skills: ['Front-End AI Engineering', 'React / Next.js', 'AI Workflow UI'],
    current: true,
  },
  {
    id: 'bilcode',
    company: 'Bilcode Technology',
    role: 'Software Engineer',
    type: 'Freelance',
    period: 'Jul 2026 - Nov 2026',
    location: 'Bogor, West Java',
    workMode: 'Remote',
    summary:
      'Delivered client web applications remotely, handling UI implementation and backend API integration.',
    skills: ['Software Engineering', 'Client Delivery', 'API Integration'],
    current: false,
  },
];

export const projectCategories = ['All', 'Web & Systems', 'Mobile & AR', 'UI/UX'];

export const projects = [
  {
    id: 'mjp',
    code: 'PROJECT 01',
    folderTheme: 'cobalt',
    title: 'PT Mitra Jasa Power',
    subtitle: 'Company profile & logistics monitoring system',
    category: 'Web & Systems',
    year: '2025',
    role: 'Front-End Developer',
    summary:
      'Public company website paired with an operational logistics dashboard and interactive delivery-marker map.',
    description:
      'I built the responsive Next.js front-end for PT Mitra Jasa Power, combining their public company profile with an operational logistics dashboard. The interface displays delivery markers on an interactive map and connects to a Laravel backend through REST APIs.',
    outcomes: [
      { label: 'Interactive Map', detail: 'Live delivery markers for field operations', tone: 'cobalt' },
      { label: 'Next.js + Laravel', detail: 'Reusable UI synced with REST APIs', tone: 'marigold' },
      { label: 'Multi-Device', detail: 'Responsive layout for desktop and mobile teams', tone: 'mint' },
    ],
    techStack: ['Next.js', 'React', 'Laravel', 'REST API', 'Maps'],
    image: '/mjp.png',
  },
  {
    id: 'wigra',
    code: 'PROJECT 02',
    folderTheme: 'charcoal',
    title: 'Wigra Production House',
    subtitle: 'Company profile & modular Laravel CMS',
    category: 'Web & Systems',
    year: '2025',
    role: 'Front-End Developer',
    summary:
      'React front-end views for an internal Laravel CMS plus a decoupled company profile fed by content APIs.',
    description:
      'I created the React views inside Wigra Production House Laravel CMS so their team could publish portfolio items without touching code, then built the public company profile consuming those microservice content APIs.',
    outcomes: [
      { label: 'CMS Views', detail: 'Modular React screens inside Laravel', tone: 'marigold' },
      { label: 'API Driven', detail: 'Public site synced via content microservices', tone: 'mint' },
      { label: 'Editorial Flow', detail: 'Faster portfolio publishing for the team', tone: 'blush' },
    ],
    techStack: ['React', 'Laravel', 'REST API', 'CMS', 'Microservices'],
    image: '/wigra.png',
  },
  {
    id: 'iquarium',
    code: 'PROJECT 03',
    folderTheme: 'marigold',
    title: 'iQuarium Ecosystem',
    subtitle: 'Android app, web portal & Laravel admin',
    category: 'Mobile & AR',
    year: '2024',
    role: 'Front-End & Mobile Developer',
    summary:
      'Connected e-learning and e-commerce platform (FishPedia, FishMart, Training) for ornamental fish keepers.',
    description:
      'Built across three connected modules: an Android Studio (Java) mobile app, a responsive web storefront, and a Laravel admin panel. I worked on the UI screens and collaborated with the backend team to wire dynamic API data.',
    outcomes: [
      { label: '3 Modules', detail: 'FishPedia, FishMart, and Training in one system', tone: 'cobalt' },
      { label: 'Cross-Platform', detail: 'Android Java app + web portal + Laravel admin', tone: 'mint' },
      { label: 'Unified API', detail: 'Shared product and learning data across clients', tone: 'blush' },
    ],
    techStack: ['Android Studio', 'Java', 'Bootstrap', 'Laravel', 'REST API'],
    image: '/iQuarium Mobile & Webiste.png',
  },
  {
    id: 'ar-board-game',
    code: 'PROJECT 04',
    folderTheme: 'cream',
    title: 'Mix & Juice AR Game',
    subtitle: 'Physical cards paired with Unity AR tracking',
    category: 'Mobile & AR',
    year: '2024',
    role: 'Game Product & Card Designer',
    summary:
      'Augmented reality board game combining custom printed game cards, box packaging, and Unity 3D tracking.',
    description:
      'I designed the printed card deck, outer packaging, and gameplay guide for Mix & Juice, aligning every physical card layout with real-time Unity AR image tracking so players trigger 3D assets directly on the table.',
    outcomes: [
      { label: 'Print + 3D', detail: 'Custom cards and box built for AR image targets', tone: 'marigold' },
      { label: 'Unity AR', detail: 'Real-time card scanning on mobile devices', tone: 'cobalt' },
      { label: 'Play Guide', detail: 'Clear rulebook for new players', tone: 'mint' },
    ],
    techStack: ['Unity', 'AR Tracking', 'C#', 'Card Design', '3D Modeling'],
    image: '/ar.png',
  },
  {
    id: 'hafidz-catering',
    code: 'PROJECT 05',
    folderTheme: 'mint',
    title: 'Hafidz Catering App',
    subtitle: 'Mobile ordering UI/UX case study',
    category: 'UI/UX',
    year: '2024',
    role: 'UI/UX Designer',
    summary:
      'End-to-end mobile catering order flow covering user research, wireframes, design tokens, and Figma prototypes.',
    description:
      'I researched how individuals, schools, and event organizers order catering, then mapped the information architecture, wireframes, reusable component kit, and interactive Figma prototype to simplify bulk and daily orders.',
    outcomes: [
      { label: 'User Research', detail: 'Order flows mapped for personal, school, and event needs', tone: 'blush' },
      { label: 'Design Kit', detail: 'Reusable Figma components and spacing tokens', tone: 'cobalt' },
      { label: 'Prototype', detail: 'Clickable end-to-end checkout flow', tone: 'marigold' },
    ],
    techStack: ['Figma', 'User Research', 'Wireframing', 'Design System', 'Prototyping'],
    image: '/ui_ux.png',
  },
];

export const playgroundItems = [
  {
    id: 'china-1',
    group: 'Guangdong China',
    tag: "guangdong '25",
    tapeTone: 'marigold',
    title: 'Student Exchange Program, Guangdong Construction Polytechnic',
    period: 'Oct 2025',
    location: 'Guangdong, China',
    caption: 'fully funded ipb exchange!',
    story:
      'Selected for a fully funded international exchange from IPB University. Completed hands-on labs in Power BI data visualization, drone technology, and 3D motion graphics with peers in Guangdong.',
    photo: '/china1.jpg',
    rotate: -2.4,
  },
  {
    id: 'china-2',
    group: 'Guangdong China',
    tag: 'power bi & 3d',
    tapeTone: 'cobalt',
    title: 'Data Visualization & Motion Labs',
    period: 'Oct 2025',
    location: 'Guangdong, China',
    caption: 'lab sessions in china',
    story:
      'Built analytical dashboards with Power BI and explored foundational 3D modeling and motion graphics workflows during the academic mobility program.',
    photo: '/china2.jpg',
    rotate: 1.8,
  },
  {
    id: 'china-3',
    group: 'Guangdong China',
    tag: 'campus walk',
    tapeTone: 'mint',
    title: 'Cross-Cultural Academic Exchange',
    period: 'Oct 2025',
    location: 'Guangdong, China',
    caption: 'international peers',
    story:
      'Collaborated in cross-cultural classroom discussions, project demos, and campus cultural activities with local students and lecturers.',
    photo: '/china3.jpg',
    rotate: -1.5,
  },
  {
    id: 'china-4',
    group: 'Guangdong China',
    tag: 'drone tech',
    tapeTone: 'blush',
    title: 'Drone & Hardware Exploration',
    period: 'Oct 2025',
    location: 'Guangdong, China',
    caption: 'field demo day',
    story:
      'Observed and practiced applied drone technology sessions alongside engineering students at Guangdong Construction Polytechnic.',
    photo: '/china4.jpg',
    rotate: 2.2,
  },
  {
    id: 'gy-1',
    group: 'Sahabat Berbagi',
    tag: 'puncak bogor',
    tapeTone: 'marigold',
    title: 'Gathering Yatim Part 3, Sahabat Berbagi',
    period: '2022, 2024, 2025',
    location: 'Puncak, Bogor',
    caption: 'head of decoration',
    story:
      'Led the Decoration & Equipment Division for Sahabat Berbagi annual charity gathering welcoming 50+ orphans. Directed the visual theme, logistics, and community budget.',
    photo: '/gy3.1.JPG',
    rotate: 1.6,
  },
  {
    id: 'gy-2',
    group: 'Sahabat Berbagi',
    tag: '50+ kids',
    tapeTone: 'mint',
    title: 'Community Event Execution',
    period: '2024',
    location: 'Puncak, Bogor',
    caption: 'team prep day',
    story:
      'Coordinated division volunteers from material procurement through event-day setup so every activity area stayed safe, bright, and welcoming.',
    photo: '/gy3.2.JPG',
    rotate: -2.1,
  },
  {
    id: 'gy-3',
    group: 'Sahabat Berbagi',
    tag: 'volunteer crew',
    tapeTone: 'blush',
    title: 'Cross-Division Logistics',
    period: '2024',
    location: 'Puncak, Bogor',
    caption: 'sahabat berbagi',
    story:
      'Tracked equipment inventory and shared schedules with event, consumption, and documentation teams across the weekend.',
    photo: '/gy3.4.JPG',
    rotate: 1.4,
  },
  {
    id: 'gy-4',
    group: 'Sahabat Berbagi',
    tag: 'closing moment',
    tapeTone: 'cobalt',
    title: 'Shared Closing Celebration',
    period: '2024',
    location: 'Puncak, Bogor',
    caption: 'good memories :)',
    story:
      'Wrapped up Gathering Yatim Part 3 with group games, gift distribution, and documentation alongside the volunteer crew.',
    photo: '/gy3.5.JPG',
    rotate: -1.8,
  },
];

export const otherActivities = [
  {
    org: 'BRIEFF 8.0, IPB University',
    role: 'Head of Logistics & Equipment Division',
    period: '2024',
    detail: 'Organized division tasks, tracked incoming and outgoing equipment, and kept event venues ready on schedule.',
  },
  {
    org: 'HIMAVO Micro IT & Obscura Photography Club',
    role: 'Master of Ceremony (Public Speaking)',
    period: '2024 - 2025',
    detail: 'Hosted campus technology and photography events, keeping sessions on time and audiences engaged.',
  },
];

export const affiliations = [
  { name: 'IPB University', tone: 'cobalt' },
  { name: 'PT Kuantum Solusi Teknologi', tone: 'marigold' },
  { name: 'FlyRank AI', tone: 'mint' },
  { name: 'Bilcode Technology', tone: 'blush' },
  { name: 'Guangdong Polytechnic', tone: 'marigold' },
];
