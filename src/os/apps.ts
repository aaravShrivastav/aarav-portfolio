import { Briefcase, Code2, FileText, FolderGit2, Mail, Terminal, Trophy, User, type LucideIcon } from 'lucide-react'

export type AppId = 'about' | 'experience' | 'projects' | 'skills' | 'achievements' | 'terminal' | 'resume' | 'contact'

export interface AppMeta {
  id: AppId
  title: string
  icon: LucideIcon
  gradient: [string, string]
  size: { w: number; h: number }
  keywords: string
}

export const APPS: AppMeta[] = [
  {
    id: 'about',
    title: 'About Me',
    icon: User,
    gradient: ['#8b5cf6', '#ec4899'],
    size: { w: 680, h: 510 },
    keywords: 'about bio education profile',
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Briefcase,
    gradient: ['#0ea5e9', '#6366f1'],
    size: { w: 720, h: 520 },
    keywords: 'work internship arrise bosch job',
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: FolderGit2,
    gradient: ['#f59e0b', '#ef4444'],
    size: { w: 780, h: 540 },
    keywords: 'projects intervudesk chatfluent apps',
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: Code2,
    gradient: ['#10b981', '#0ea5e9'],
    size: { w: 640, h: 500 },
    keywords: 'skills tech stack languages tools',
  },
  {
    id: 'achievements',
    title: 'Achievements',
    icon: Trophy,
    gradient: ['#facc15', '#f97316'],
    size: { w: 640, h: 470 },
    keywords: 'leetcode codechef codeforces ratings competitive programming',
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: Terminal,
    gradient: ['#334155', '#0f172a'],
    size: { w: 660, h: 420 },
    keywords: 'terminal shell console commands',
  },
  {
    id: 'resume',
    title: 'Resume.pdf',
    icon: FileText,
    gradient: ['#f43f5e', '#be123c'],
    size: { w: 720, h: 600 },
    keywords: 'resume cv pdf download',
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    gradient: ['#22d3ee', '#3b82f6'],
    size: { w: 560, h: 500 },
    keywords: 'contact email hire message',
  },
]

export const APP_BY_ID = Object.fromEntries(APPS.map((app) => [app.id, app])) as Record<AppId, AppMeta>

export const LAYOUT = { menu: 30, dock: 84, bottom: 34 }
