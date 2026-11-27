export const profile = {
  name: 'Aarav Shrivastav',
  initials: 'AS',
  handle: 'aarav',
  title: 'Full-Stack Developer · Competitive Programmer',
  location: 'Prayagraj, Uttar Pradesh, India',
  bio: "Hi there! Welcome to my portfolio. I'm Aarav, a full-stack developer who loves building real-time web apps and solving hard problems. I work across React, TypeScript, Node.js and FastAPI, and spend my free time on dynamic programming and graph problems.",
  email: 'aaravshrivastav0826@gmail.com',
  phone: '+91 7460076169',
  resumeUrl: '/resume.pdf',
  available: 'Available for full-time SDE roles · 2026 graduate',
  calendly: '',
  links: {
    github: 'https://github.com/aaravShrivastav',
    linkedin: 'https://www.linkedin.com/in/aarav-shrivastav-84b7b725a',
    leetcode: 'https://leetcode.com/u/SimpleSheep03/',
    codechef: 'https://www.codechef.com/users/simplesheep03',
    codeforces: 'https://codeforces.com/profile/simplesheep03',
  },
}

export const education = {
  school: 'IIIT Allahabad',
  fullName: 'Indian Institute of Information Technology, Allahabad',
  degree: 'B.Tech in Information Technology',
  period: '2022 – 2026',
  cgpa: '7.84 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'Computer Networks',
    'DBMS',
    'SDLC',
  ],
}

export const heroStats = [
  { value: '2', label: 'Internships' },
  { value: '2120', label: 'LeetCode peak' },
  { value: '700+', label: 'Problems solved' },
  { value: '7.84', label: 'CGPA' },
]

export interface Experience {
  company: string
  badge: string
  color: string
  role: string
  period: string
  location: string
  summary: string
  points: string[]
  tags: string[]
  certificate?: string
}

export const experience: Experience[] = [
  {
    company: 'Arrise Solutions Pvt. Ltd.',
    badge: 'Full Stack',
    color: '#22d3ee',
    role: 'Software Development Intern',
    period: 'Jun 2026 – Nov 2026',
    location: 'Noida, Uttar Pradesh',
    summary:
      'Worked on Client Watch, an enterprise platform that monitors and verifies commercial game placements across geo-restricted operator websites, shipping features across the React frontend and the FastAPI backend.',
    points: [
      'Built React + TypeScript features with Mantine UI, Redux Toolkit and Vite: dashboards, watch creation, scheduling, form validation and role-based access control.',
      'Developed and integrated Python FastAPI REST APIs on AWS DynamoDB and SQS, connecting frontend workflows to scheduling, execution and verification services.',
      'Wrote unit tests with Vitest and React Testing Library against an 85% coverage threshold.',
    ],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Mantine', 'FastAPI', 'DynamoDB', 'SQS', 'Vitest'],
  },
  {
    company: 'Bosch Global Software Technologies',
    badge: 'IT Infrastructure',
    color: '#f472b6',
    role: 'Software Engineering Intern',
    period: 'May 2025 – Jul 2025',
    location: 'Coimbatore, Tamil Nadu',
    summary:
      'Supported enterprise IT operations for a global engineering organisation, handling identity, networking and service-desk workflows while automating repetitive troubleshooting.',
    points: [
      'Supported the IT infrastructure team on SDLC and ITSM processes, administering Active Directory and Windows OS environments.',
      'Developed documentation and troubleshooting utilities that reduced manual workload by 15%.',
      'Resolved 20+ ServiceNow tickets weekly across Active Directory, Windows OS, DHCP and DNS issues.',
    ],
    tags: ['Active Directory', 'ServiceNow', 'ITSM', 'DNS', 'DHCP'],
    certificate: 'https://drive.google.com/file/d/1xlwpt5pu9QYK-_BXu9wGdw4tuo10VPtG/view?usp=sharing',
  },
]

export interface Project {
  name: string
  tagline: string
  summary: string
  stats: { value: string; label: string }[]
  points: string[]
  tech: string[]
  live: string
  github: string
  accent: string
}

export const projects: Project[] = [
  {
    name: 'IntervuDesk',
    tagline: 'Real-time interview platform',
    summary:
      'A full-stack platform for technical interviews with a shared live code editor, HD video calls, recordings and interview scheduling in one place.',
    stats: [
      { value: '4', label: 'Languages' },
      { value: '10+', label: 'Live sessions' },
      { value: '3+', label: 'Interviewers' },
    ],
    points: [
      'Collaborative code editor with video calls, supporting 4 languages and 10+ concurrent sessions.',
      'Real-time sync with Convex and fast code execution through the Judge0 API.',
      'HD video with recording via Stream Video SDK, plus scheduling for 3+ interviewers per session.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Convex', 'Stream SDK', 'Clerk', 'Judge0', 'Tailwind'],
    live: 'https://interview-platform-two.vercel.app/',
    github: 'https://github.com/aaravShrivastav/IntervuDesk-A-Real-time-Interview-Platform',
    accent: '#a78bfa',
  },
  {
    name: 'ChatFluent',
    tagline: 'Language learning platform',
    summary:
      'A social language-learning app that matches learners with native speakers, with real-time chat, video calls and a fully themeable UI.',
    stats: [
      { value: '15+', label: 'Languages' },
      { value: '20+', label: 'API endpoints' },
      { value: '32+', label: 'Themes' },
    ],
    points: [
      'Real-time messaging and partner matching across 15+ languages.',
      'Modular auth, chat, profile and notification services with 20+ JWT-secured REST endpoints.',
      'React Query caching, 32+ themes with Tailwind + DaisyUI, and WebRTC video calls.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'WebSockets', 'Stream Chat', 'Zustand', 'DaisyUI'],
    live: 'https://chatfluent.onrender.com/',
    github: 'https://github.com/aaravShrivastav/ChatFluent--A-Language-Learning-Platform',
    accent: '#f472b6',
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Redux Toolkit', 'React Query', 'Zustand', 'Mantine UI', 'Tailwind CSS', 'DaisyUI'],
  },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT'] },
  { group: 'Databases & Cloud', items: ['MySQL', 'MongoDB', 'DynamoDB', 'AWS SQS', 'AWS S3', 'Convex'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitLab CI/CD', 'Docker', 'Linux', 'Vitest', 'VS Code', 'ServiceNow'] },
]

export interface Rating {
  platform: string
  rating: number
  title: string
  note: string
  url: string
  color: string
}

export const ratings: Rating[] = [
  {
    platform: 'LeetCode',
    rating: 2120,
    title: 'Knight · Top 1.37%',
    note: 'Focus on dynamic programming and graph theory',
    url: profile.links.leetcode,
    color: '#ffa116',
  },
  {
    platform: 'CodeChef',
    rating: 2059,
    title: '5 Star',
    note: '50+ rated contests',
    url: profile.links.codechef,
    color: '#c08457',
  },
  {
    platform: 'Codeforces',
    rating: 1762,
    title: 'Expert',
    note: '700+ problems solved',
    url: profile.links.codeforces,
    color: '#60a5fa',
  },
]

export const responsibility = {
  name: 'PRAYAAS',
  text: 'Taught and mentored 25+ underprivileged students in Jhalwa, Prayagraj.',
}
