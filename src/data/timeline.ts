export type TimelineLane = 'education' | 'experience' | 'project'

export interface TimelineModule {
  code: string
  units: number
}

export interface TimelineSemester {
  label: string
  modules: TimelineModule[]
}

export interface TimelineEntry {
  id: string
  lane: TimelineLane
  year: number
  spanEndYear?: number
  order: number
  title: string
  cardTitle?: string
  cardRole?: string
  logo: string
  logoShape?: 'cover' | 'wordmark'
  role?: string
  period: string
  summary: string
  highlights: string[]
  skills: string[]
  link?: { label: string; href: string }
  semesters?: TimelineSemester[]
  priorModules?: string[]
}

// The graph uses a year for placement; the period label carries the precise dates.
export const timeline: TimelineEntry[] = [
  {
    id: 'nush',
    lane: 'education',
    year: 2018,
    spanEndYear: 2023,
    order: 0,
    title: 'NUS High School of Mathematics and Science',
    cardTitle: 'NUS High School',
    cardRole: 'Diploma with High Distinction',
    logo: '/logos/nushigh.png',
    role: 'NUS High School Diploma with High Distinction (CAP: 4.9/5.0)',
    period: 'Jan 2018 – Dec 2023',
    summary: '',
    highlights: [
      'Majored in Chemistry (Honours), Mathematics (Honours), Computer Science, and Physics.',
      'ExCo: Mathematics Interest Group (IG); Member: Chemistry, CS, and Humanitarian Education IGs.',
      'Achieved Gold — Singapore Chemistry Olympiad and Silver — Singapore Mathematical Olympiad.',
    ],
    skills: ['Mathematics', 'Computer science', 'Research'],
  },
  {
    id: 'nus-research',
    lane: 'experience',
    year: 2021,
    order: 1,
    title: 'National University of Singapore',
    logo: '/logos/nus-soc.png',
    role: 'Research Attachment · C4NGP',
    period: 'Jun–Dec 2021',
    summary: 'Explored robust optimisation for berth allocation and quay crane scheduling.',
    highlights: [
      'Modelled a constrained scheduling problem using linear programming.',
      'Proposed robust solutions to research mentors.',
    ],
    skills: ['Optimisation', 'Linear programming', 'Research'],
  },
  {
    id: 'nush-tours',
    lane: 'project',
    year: 2022,
    order: 2,
    title: 'NUS High Tours',
    logo: '/logos/nushigh.png',
    role: 'Full-stack web app',
    period: '2022–2023',
    summary: 'A real-time booking app for the school open house.',
    highlights: [
      'Built booking and authentication flows with Vue and Firebase.',
      'The app served more than 3,000 open house visitors.',
    ],
    skills: ['Vue', 'Firebase', 'Product delivery'],
    link: { label: 'View project', href: 'https://nush-open-house-tours.web.app/' },
  },
  {
    id: 'temasek',
    lane: 'experience',
    year: 2023,
    order: 3,
    title: 'Temasek Holdings',
    logo: '/logos/temasek.webp',
    logoShape: 'wordmark',
    role: 'Project Intern · Data & Analytics Enablement',
    period: 'Oct 2023–Mar 2024',
    summary: 'Built tools and improved production workflows in Digital Innovation.',
    highlights: [
      'Developed a process discovery framework and web frontend on production databases.',
      'Optimised automated workflows, reducing runtime and memory usage by 70%.',
      'Moved account workflows to service accounts to improve reliability and security.',
    ],
    skills: ['Data systems', 'Automation', 'Frontend'],
  },
  {
    id: 'dis',
    lane: 'experience',
    year: 2024,
    order: 4,
    title: 'Digital and Intelligence Service',
    logo: '/logos/dis.png',
    role: 'Cyber Operator · Cyber Threat Intelligence',
    period: 'Apr 2024–Apr 2026',
    summary: 'Worked on threat monitoring and intelligence workflows for Singapore’s cyberspace.',
    highlights: [
      'Assessed threats and produced daily intelligence reports.',
      'Improved data pipelines to make indicator triage faster and more accurate.',
      'Identified AI opportunities in intelligence collection workflows.',
    ],
    skills: ['Cyber threat intelligence', 'Data pipelines', 'AI optimisation'],
  },
  {
    id: 'figglespeak',
    lane: 'project',
    year: 2024,
    order: 5,
    title: 'FiggleSpeak',
    logo: '/logos/figglespeak.png',
    role: 'AI pronunciation coach',
    period: '2024',
    summary: 'An app that gives real-time pronunciation feedback from live audio.',
    highlights: [
      'Connected the AI inference pipeline to backend APIs.',
      'Containerised the cloud infrastructure with Docker.',
    ],
    skills: ['Audio AI', 'Python', 'Docker'],
    link: { label: 'View project', href: 'https://github.com/FiggleSpeak' },
  },
  {
    id: 'sil',
    lane: 'project',
    year: 2025,
    order: 6,
    title: 'Singapore Informatics League',
    logo: '/logos/sil.svg',
    role: 'Full-stack developer',
    period: '2025–2026',
    summary: 'Helped build the platform for a large competitive programming event.',
    highlights: [
      'Developed responsive UI, a live scoreboard and registration flows.',
      'The inaugural event served 620 players across 150 teams and handled 14,788 submissions.',
    ],
    skills: ['Web development', 'Real-time systems', 'Event scale'],
    link: { label: 'Visit Singapore Informatics League', href: 'https://sginfoleague.org/' },
  },
  {
    id: 'pragnition',
    lane: 'experience',
    year: 2026,
    order: 7,
    title: 'Pragnition Labs',
    logo: '/logos/pragnition.png',
    role: 'Research Engineer',
    period: 'Apr 2026–present',
    summary: 'Building agentic solutions across healthcare, financial services and education.',
    highlights: [
      'Presented a healthcare AI solution to Mr Ong Ye Kung at NCS Impact 2026.',
    ],
    skills: ['Agentic AI', 'Applied research', 'Cross-domain solutions'],
  },
  {
    id: 'nus',
    lane: 'education',
    year: 2026,
    order: 8,
    title: 'National University of Singapore',
    logo: '/logos/nus-soc.png',
    role: 'Computer Science · NUS College',
    period: '2026–present',
    summary: '',
    highlights: ['NUS Merit Scholarship and NUS College.'],
    skills: ['Computer science', 'Interdisciplinary learning'],
    semesters: [
      {
        label: 'Semester 1',
        modules: [
          { code: 'CS2030S', units: 4 },
          { code: 'CS1231S', units: 4 },
          { code: 'MA1521', units: 4 },
          { code: 'MA1522', units: 4 },
          { code: 'NTW2006', units: 4 },
          { code: 'NSW2001C', units: 4 },
          { code: 'CS1231R', units: 1 },
        ],
      },
    ],
    priorModules: ['CS1101S', 'CM2133', 'CM1102'],
  },
]

export const laneLabels: Record<TimelineLane, string> = {
  education: 'Education',
  experience: 'Experience',
  project: 'Projects',
}
