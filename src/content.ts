import profileJson from './content/profile.json'
import siteJson from './content/site.json'

/* ------------------------------------------------------------------
   You do NOT need to edit this file.
   Add projects as JSON files in src/content/projects/ — they appear automatically.
   ------------------------------------------------------------------ */

export interface Project {
  slug: string
  title: string
  status: 'published' | 'draft'
  date?: string
  category?: string
  summary?: string
  image?: string
  imageAlt?: string
  problem?: string
  whyAI?: string
  solution?: string
  tools?: string[]
  prompts?: string[]
  aiOutput?: string
  aiGotWrong?: string
  whatIChanged?: string
  testing?: string
  learned?: string
  improve?: string
  links?: { label: string; url: string }[]
  resources?: { label: string; file: string }[]
  feedback?: { from: string; date?: string; text: string }[]
}

export const profile = profileJson
export interface FeedbackSettings { enabled: boolean; title?: string; text?: string; email?: string; formUrl?: string }
export const site = siteJson as { theme: 'minimal' | 'creative' | 'executive'; accentColor?: string; footer?: string; feedback?: FeedbackSettings }

const files = import.meta.glob('./content/projects/*.json', { eager: true, import: 'default' }) as Record<string, Omit<Project, 'slug'>>

/** Drafts are visible while you work (npm run dev) and hidden on the published website. */
export const projects: Project[] = Object.entries(files)
  .filter(([path]) => !path.split('/').pop()!.startsWith('_'))
  .map(([path, data]) => ({ ...data, slug: path.split('/').pop()!.replace(/\.json$/, ''), status: data.status === 'published' ? 'published' : 'draft' }) as Project)
  .filter((p) => {
    if (!p.title) { console.warn(`Project file "${p.slug}.json" has no title and was skipped.`); return false }
    return import.meta.env.DEV || p.status === 'published'
  })
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

export const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))] as string[]

export const safeUrl = (u?: string) => (u && /^(https:\/\/|mailto:|\/)/.test(u) && !u.startsWith('//') ? u : undefined)
