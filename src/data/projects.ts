import vueIcon from '../assets/vue.svg'

export interface Tag {
  label: string
}

export interface ProjectLink {
  live?: string
  repo?: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface Project {
  id: string
  title: string
  summary: string
  description: string
  image?: string
  imageAlt?: string
  placeholderIcon?: string
  tags: Tag[]
  metrics?: ProjectMetric[]
  links: ProjectLink
}

// Ordered by manual priority — most impressive first
export const projects: Project[] = [
  {
    id: 'sg-infoleague',
    title: 'Singapore Informatics League',
    summary: 'Contest platform for 620 players and 150 teams.',
    description: 'Four-hour, coordinated competitive programming contest. As a developer, I supported the inaugural event in November 2025: 620 players across 150 teams and 14,788 submissions.',
    image: '/project/sginfoleague.png',
    imageAlt: 'Singapore Informatics League website preview',
    tags: [{ label: 'React' }, { label: 'Firebase' }, { label: 'TypeScript' }, { label: 'Astro' }],
    metrics: [{ value: '620', label: 'players' }, { value: '150', label: 'teams' }, { value: '14,788', label: 'submissions' }],
    links: {
      live: 'https://sginfoleague.org/',
    },
  },
  {
    id: 'personal-website',
    title: 'Personal Website',
    summary: 'Interactive portfolio built with Vue 3 and TypeScript.',
    description: 'This interactive portfolio is built with Vue 3 and TypeScript. It brings my projects, experience, and writing into one place.',
    placeholderIcon: vueIcon,
    tags: [{ label: 'Vue 3' }, { label: 'TypeScript' }, { label: 'Tailwind CSS' }, { label: 'Three.js' }],
    links: {
      live: 'https://fasnon.github.io',
      repo: 'https://github.com/Fasnon/fasnon.github.io',
    },
  },
  {
    id: 'nushtours',
    title: 'NUS High Tours',
    summary: 'Tour booking for 3,000 Open House visitors.',
    description: 'A mobile-first tour booking website that let visitors spend less time queueing and more time exploring the 2022 Open House. The app was used by 3,000 visitors.',
    image: '/project/nushtours.png',
    imageAlt: 'NUS High Tours booking confirmation screen',
    tags: [{ label: 'Firebase' }, { label: 'Mobile-first' }, { label: 'Vue' }],
    metrics: [{ value: '3,000', label: 'visitors' }],
    links: {
      live: 'https://nush-open-house-tours.web.app/',
      repo: 'https://github.com/appventure-nush/nush-bookings'
    },
  },
  {
    id: 'figglespeak',
    title: 'FiggleSpeak',
    summary: 'Live pronunciation feedback from audio.',
    description: 'An AI app providing real-time pronunciation feedback from live audio. I integrated the AI inference pipeline into backend APIs and Docker-containerised cloud infrastructure.',
    image: '/project/figglespeak.png',
    imageAlt: 'FiggleSpeak pronunciation feedback screen',
    tags: [{ label: 'Flask' }, { label: 'Docker' }, { label: 'HuggingFace' }],
    links: {
      repo: 'https://github.com/FiggleSpeak',
    },
  },
  {
    id: 'blog',
    title: 'Writeups / Blog',
    summary: 'CTF writeups and notes on how I solve problems.',
    description: 'A blog where I show my thought process and explain selected CTF solves.',
    image: '/project/writeups-blog.png',
    imageAlt: 'Writeups blog homepage showing a list of CTF writeups',
    tags: [{ label: 'JavaScript' }, { label: 'CTFs' }, { label: 'Writeups' }],
    links: {
      live: 'https://fasnon.github.io/blog/',
      repo: 'https://github.com/Fasnon/blog',
    },
  },
]
