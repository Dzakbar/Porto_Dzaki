export const profile = {
  name: 'Dzaki Ikbaar',
  displayName: 'DZAKI IKBAAR',
  fullName: 'Dzaki Ikbaar Fadhilah Rizky',
  initials: 'DI',
  heroNoteLeft: 'SYSTEMS, DATA & AI',
  heroNoteRight: 'CARE ABOUT CRAFT',
  roleLeft: 'Software, Data & QA',
  locationRight: 'Bogor, ID',
  statusLine: 'OPEN TO INTERNSHIP & FREELANCE WORK',
  valuePropLine1: 'I build web systems, data pipelines,',
  valuePropLine2: 'and AI interfaces that stay clear to use.',
  aboutLead:
    'I am an Applied Software Engineering student at IPB University who turns complex workflows into structured web systems, analytical pipelines, and clean AI interfaces.',
  aboutBody:
    'My work spans system analysis, relational database validation, QA/UAT, and technical documentation at PT Kuantum Solusi Teknologi, front-end AI engineering at FlyRank AI, and Python/QGIS client builds at Bilcode Technology. Outside the editor, I build Power BI dashboards, join international exchanges, and host campus events as an MC.',
  education: {
    institution: 'Vocational School, IPB University',
    program: 'Software Engineering (D4)',
    period: '2023 - Present',
    highlight: "Guangdong Exchange '25 (90+)",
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
  { label: 'System Analysis & QA', tone: 'cobalt', icon: 'layers' },
  { label: 'Front-End & AI', tone: 'marigold', icon: 'code' },
  { label: 'Data, ML & Power BI', tone: 'blush', icon: 'chart' },
  { label: 'GIS & Tech Docs', tone: 'mint', icon: 'cursor' },
];

export const toolGroups = [
  {
    label: 'Data, BI & GIS',
    items: [
      { name: 'Power BI', id: 'powerbi' },
      { name: 'Python', id: 'python' },
      { name: 'Pandas', id: 'pandas' },
      { name: 'Scikit-learn', id: 'scikitlearn' },
      { name: 'PostgreSQL', id: 'postgresql' },
      { name: 'QGIS', id: 'qgis' },
    ],
  },
  {
    label: 'Web, AI & Backend',
    items: [
      { name: 'Next.js', id: 'nextjs' },
      { name: 'React', id: 'react' },
      { name: 'TypeScript', id: 'typescript' },
      { name: 'Express.js', id: 'express' },
      { name: 'Laravel', id: 'laravel' },
      { name: 'Tailwind CSS', id: 'tailwind' },
      { name: 'Docker', id: 'docker' },
    ],
  },
  {
    label: 'QA & Documentation',
    items: [
      { name: 'Playwright', id: 'playwright' },
      { name: 'Vitest', id: 'vitest' },
      { name: 'GitLab', id: 'gitlab' },
      { name: 'Figma', id: 'figma' },
    ],
  },
];

export const career = [
  {
    id: 'kuantum',
    company: 'PT Kuantum Solusi Teknologi',
    role: 'Software Engineering Intern (System Analysis, QA & Tech Docs)',
    type: 'Internship',
    period: 'Jul 2026 - Dec 2026',
    location: 'Jakarta Selatan',
    workMode: 'On-site',
    summary:
      'Analyzed SIAKAD academic workflows and PostgreSQL/MinIO schemas, executed functional & UAT testing across 5 enterprise apps for BUMN/government/military clients, standardized 20 of 26 TNI AD FSDs, facilitated 2 BIMTEK sessions, and managed PT JIEP CCTV master data.',
    skills: ['System Analysis', 'QA & UAT', 'PostgreSQL', 'FSD / Technical Writing'],
    current: false,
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
      'Enhance production web interfaces through case-based UI/UX problem solving, combining AI-assisted engineering workflows with React, Next.js, and Tailwind CSS best practices.',
    skills: ['Front-End AI Engineering', 'React / Next.js', 'AI-Assisted UI'],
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
      'Delivered end-to-end Python machine learning regression pipelines, QGIS 3.44 spatial mapping, a Photo Booth mobile app, Express.js + SQLite JWT REST APIs, and MySQL + Docker integrations.',
    skills: ['Python & ML', 'QGIS Mapping', 'REST APIs & Mobile'],
    current: false,
  },
];

export const projectCategories = ['All', 'Systems & QA', 'Data & ML', 'Web & Systems'];

export const projects = [
  {
    id: 'siakad-ais',
    code: 'PROJECT 01',
    folderTheme: 'cobalt',
    title: 'SIAKAD Academic System (AIS)',
    subtitle: 'Thesis-to-graduation workflow analysis, DB validation & QA',
    category: 'Systems & QA',
    year: '2026',
    role: 'System Analyst & QA Intern',
    affiliation: 'PT Kuantum Solusi Teknologi',
    url: 'https://kuantumsolusi.com/produk/ais/',
    urlLabel: 'VIEW PRODUCT AT KUANTUM SOLUSI',
    summary:
      'End-to-end business process analysis, PostgreSQL/MinIO schema validation, 4+ role RBAC governance, and automated Playwright E2E testing for Kuantum Academic Information System.',
    description:
      'At PT Kuantum Solusi Teknologi, I analyzed the complete 6-stage thesis-to-graduation academic lifecycle inside Kuantum Academic Information System (AIS / SIAKAD), spanning eligibility, title/advisor assignment, supervision, seminars, final defense, graduation audit, QR-verified graduation letters, and alumni tracking. I translated institutional rules into structured system specifications, validated PostgreSQL relational schemas, MinIO object storage flows, and multi-tier RBAC across 4+ user roles, and verified full-stack reliability with Playwright, Vitest, Docker Compose, and GitLab handover documentation.',
    outcomes: [
      { label: '6-Stage Flow', detail: 'Thesis eligibility through graduation audit, QR SKL & alumni', tone: 'cobalt' },
      { label: 'DB & RBAC', detail: 'Validated PostgreSQL schemas, MinIO flows & 4+ user roles', tone: 'marigold' },
      { label: 'Automated QA', detail: 'Playwright E2E, Vitest checks & GitLab handover docs', tone: 'mint' },
    ],
    techStack: ['PostgreSQL', 'MinIO', 'RBAC', 'Playwright', 'Vitest', 'Docker', 'GitLab'],
    image: '/projects/siakad-ais.png',
  },
  {
    id: 'enterprise-qa-fsd',
    code: 'PROJECT 02',
    folderTheme: 'charcoal',
    title: 'Enterprise QA, UAT & FSD',
    subtitle: 'Affiliated BUMN, government & military delivery',
    category: 'Systems & QA',
    year: '2026',
    role: 'QA, Technical Writer & BIMTEK Facilitator',
    affiliation: 'PT Kuantum Solusi Teknologi (Affiliated)',
    url: 'https://kuantumsolusi.com/',
    urlLabel: 'VISIT KUANTUM SOLUSI TEKNOLOGI',
    summary:
      'Functional testing, UAT, 26-document FSD auditing, technical tender documentation, and on-site BIMTEK workshops across 5 national BUMN, government, and military applications.',
    description:
      'Working on enterprise engagements affiliated with PT Kuantum Solusi Teknologi, I executed functional testing and User Acceptance Testing (UAT) across 5 institutional applications for Jasa Marga (JMLI & JM Click), ASDP Indonesia Ferry, TNI AD (MATArantai), and Dinas SDA DKI Jakarta. I audited 26 Functional Specification Documents (FSD) and standardized 20 FSDs with PlantUML Use Case and ERD diagrams for TNI AD, authored 5 end-to-end User Guides plus Jasa Marga UAT scripts, supported 5 institutional tender bids, facilitated 2 on-site BIMTEK workshops, and structured PT JIEP CCTV & Speaker master data.',
    outcomes: [
      { label: '5 Enterprise Apps', detail: 'Functional QA & UAT for Jasa Marga, ASDP, TNI AD & SDA DKI', tone: 'cobalt' },
      { label: '20 / 26 FSDs', detail: 'Audited & standardized specs with PlantUML Use Case & ERD', tone: 'marigold' },
      { label: '5 Guides + 2 BIMTEK', detail: 'User Guides, UAT scripts, 5 tender bids & client training', tone: 'mint' },
    ],
    techStack: ['Functional QA', 'UAT Scripts', 'FSD / SRS', 'PlantUML', 'Technical Writing', 'BIMTEK'],
    image: '/projects/enterprise-qa-fsd.png',
  },
  {
    id: 'ecommerce-ml-gradio',
    code: 'PROJECT 03',
    folderTheme: 'marigold',
    title: 'E-Commerce ML Regression & Gradio',
    subtitle: '4-model Python pipeline deployed to Hugging Face',
    category: 'Data & ML',
    year: '2026',
    role: 'ML & Data Engineer (Freelance)',
    affiliation: 'Bilcode Technology',
    summary:
      'End-to-end Python regression pipeline with anti-leakage preprocessing, 4-model benchmarking, 5-fold cross-validation tuning, and interactive Gradio deployment.',
    description:
      'Built an end-to-end machine learning workflow in Python (Scikit-learn, Pandas, Google Colab) on e-commerce transaction data. Cleaned duplicates, returns, invalid prices, and P99 outliers; engineered temporal and country features with chronological 80:20 splitting and train-only StandardScaler; benchmarked LinearRegression, DecisionTreeRegressor, RandomForestRegressor, and HistGradientBoostingRegressor across MAE, MSE, RMSE, and R2; tuned the top model via 5-fold RandomizedSearchCV; and packaged .joblib artifacts into a live Gradio web app for Hugging Face Spaces.',
    outcomes: [
      { label: '4 ML Models', detail: 'Linear Regression through HistGradientBoosting benchmarked', tone: 'marigold' },
      { label: '5-Fold CV', detail: 'Hyperparameter tuning optimized on RMSE, MAE & R2', tone: 'cobalt' },
      { label: 'Gradio Deploy', detail: 'Packaged .joblib artifacts & interactive Hugging Face UI', tone: 'mint' },
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Gradio', 'Hugging Face', 'Google Colab'],
    image: '/projects/ml-regression-pipeline.png',
  },
  {
    id: 'qgis-spatial-mapping',
    code: 'PROJECT 04',
    folderTheme: 'mint',
    title: 'QGIS Spatial Interpolation Mapping',
    subtitle: 'Geospatial soil pH & SOC modeling with PyQGIS',
    category: 'Data & ML',
    year: '2026',
    role: 'Geospatial Data Analyst (Freelance)',
    affiliation: 'Bilcode Technology',
    summary:
      'Compared 4 spatial interpolation methods in QGIS 3.44 and Python with automated PyQGIS scripts, a 7-sheet Excel RMSE workbook, and 300 DPI cartographic print layouts.',
    description:
      'Executed geospatial soil property interpolation (pH and Soil Organic Carbon) in QGIS 3.44 using projected UTM shapefiles, Smart-Map, and Python (scikit-learn, pandas, scipy). Modeled and compared Thiessen Polygons, Inverse Distance Weighting (IDW), and Ordinary Kriging with semivariogram diagnostics, automated layer loading and 5-class symbology via PyQGIS scripts, built a 7-sheet Excel RMSE validation workbook, and exported 300 DPI cartographic layouts.',
    outcomes: [
      { label: '4 GIS Methods', detail: 'Thiessen, IDW & Ordinary Kriging compared spatially', tone: 'mint' },
      { label: '7-Sheet RMSE', detail: 'Formula-driven Excel workbook validating prediction error', tone: 'cobalt' },
      { label: '300 DPI Maps', detail: 'PyQGIS automation & publication-ready print layouts', tone: 'blush' },
    ],
    techStack: ['QGIS 3.44', 'PyQGIS', 'Python', 'SciPy', 'Excel RMSE', 'Cartography'],
    image: '/projects/qgis-interpolation.png',
  },
  {
    id: 'mjp',
    code: 'PROJECT 05',
    folderTheme: 'cream',
    title: 'PT Mitra Jasa Power',
    subtitle: 'Company profile & logistics monitoring system',
    category: 'Web & Systems',
    year: '2025',
    role: 'Front-End Developer',
    affiliation: 'PT Mitra Jasa Power',
    summary:
      'Public company website paired with an operational logistics dashboard and interactive delivery-marker map synced with Laravel REST APIs.',
    description:
      'I built the responsive Next.js front-end for PT Mitra Jasa Power, combining their public company profile with an operational logistics dashboard. The interface displays delivery markers on an interactive map and connects to a Laravel backend through REST APIs for desktop and mobile teams.',
    outcomes: [
      { label: 'Interactive Map', detail: 'Live delivery markers for field operations', tone: 'cobalt' },
      { label: 'Next.js + Laravel', detail: 'Reusable UI synced with REST APIs', tone: 'marigold' },
      { label: 'Multi-Device', detail: 'Responsive layout for desktop and mobile teams', tone: 'mint' },
    ],
    techStack: ['Next.js', 'React', 'Laravel', 'REST API', 'Interactive Maps'],
    image: '/mjp.png',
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
    caption: 'fully funded ipb exchange (90+)',
    story:
      'Selected for a fully funded international exchange from IPB University. Achieved 90+ academic scores across applied labs in Microsoft Power BI data visualization, drone technology, and 3D motion graphics with peers in Guangdong.',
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
      'Built analytical dashboards with Microsoft Power BI and completed foundational 3D modeling and motion graphics coursework with 90+ evaluations during the academic mobility program.',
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
