import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { categories, profile, projects, safeUrl, site, type Project } from './content'

/* Shared components for all three themes. Change the look in src/content/site.json ("theme"). */

function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  return (
    <header className="border-b border-line">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" className="display text-xl font-semibold">{profile.name}</Link>
        <button className="sm:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav aria-label="Main" className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-16 z-10 flex-col gap-4 bg-bg p-6 sm:static sm:flex sm:flex-row sm:p-0`}>
          <a href="/#projects">Projects</a><a href="/#about">About</a>{site.feedback?.enabled && <a href="/#feedback">Feedback</a>}<a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Card({ p }: { p: Project }) {
  return (
    <article className="card">
      <Link to={`/projects/${p.slug}`} className="block aspect-[4/3] overflow-hidden bg-soft">
        {p.image && <img src={p.image} alt={p.imageAlt ?? ''} loading="lazy" className="h-full w-full object-cover" />}
      </Link>
      <div className="p-5">
        <p className="text-sm text-muted">{p.category}{p.status === 'draft' && <span className="ml-2 rounded bg-accent px-1.5 text-xs text-white">Draft — hidden when published</span>}</p>
        <h3 className="display mt-1 text-xl font-semibold"><Link to={`/projects/${p.slug}`}>{p.title}</Link></h3>
        <p className="mt-2 text-muted">{p.summary}</p>
      </div>
    </article>
  )
}

function Home() {
  const [cat, setCat] = useState('')
  const list = projects.filter((p) => !cat || p.category === cat)
  useEffect(() => { document.title = `${profile.name} — Portfolio` }, [])
  return (
    <>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted">{profile.location}</p>
          <h1 className="display mt-4 text-4xl font-semibold leading-tight sm:text-6xl">{profile.headline}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.bio}</p>
          <div className="mt-8 flex gap-3"><a href="#projects" className="btn">See my projects</a>{safeUrl(profile.linkedin) && <a href={safeUrl(profile.linkedin)} className="btn-outline" target="_blank" rel="noopener noreferrer">LinkedIn</a>}</div>
        </div>
        <img src={profile.photo} alt={profile.photoAlt} className="photo aspect-square w-full max-w-sm justify-self-center object-cover" />
      </section>

      <section id="projects" className="wrap py-12">
        <h2 className="display text-3xl font-semibold">Projects</h2>
        {categories.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {['', ...categories].map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip ${cat === c ? 'chip-on' : ''}`}>{c || 'All'}</button>)}
          </div>
        )}
        {list.length ? <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <Card key={p.slug} p={p} />)}</div>
          : <p className="mt-8 text-muted">No published projects yet.</p>}
      </section>

      <section id="about" className="wrap grid gap-10 py-12 md:grid-cols-2">
        <div><h2 className="display text-3xl font-semibold">Skills</h2><ul className="mt-4 flex flex-wrap gap-2">{profile.skills.map((s) => <li key={s} className="chip">{s}</li>)}</ul></div>
        <div><h2 className="display text-3xl font-semibold">Career interests</h2><ul className="mt-4 list-disc pl-5 text-muted">{profile.careerInterests.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </section>

      <FeedbackSection />

      <section id="contact" className="wrap py-16">
        <h2 className="display text-3xl font-semibold">Contact</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {profile.email && <a className="btn" href={`mailto:${profile.email}`}>Email me</a>}
          {safeUrl(profile.linkedin) && <a className="btn-outline" href={safeUrl(profile.linkedin)} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          {safeUrl(profile.cv) && <a className="btn-outline" href={safeUrl(profile.cv)} download>Download CV</a>}
        </div>
      </section>
    </>
  )
}

/** Builds an email (or form) link so professors can send feedback. */
function feedbackLink(project?: Project) {
  const fb = site.feedback
  if (!fb?.enabled) return undefined
  const form = safeUrl(fb.formUrl)
  if (form) return form
  const email = fb.email || profile.email
  if (!email) return undefined
  const subject = project ? `Feedback on my project: ${project.title}` : `Feedback on my AI portfolio`
  const page = typeof window !== 'undefined' ? window.location.href : ''
  const body = `Hello,\n\nThank you for taking the time to look at my work.\nPage: ${page}\n\nWhat works well:\n\nWhat could be improved:\n\nAny other comment:\n`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function FeedbackSection() {
  const fb = site.feedback
  const href = feedbackLink()
  if (!fb?.enabled || !href) return null
  return (
    <section id="feedback" className="wrap py-12">
      <div className="card p-8">
        <h2 className="display text-3xl font-semibold">{fb.title || 'Feedback welcome'}</h2>
        {fb.text && <p className="mt-3 max-w-2xl text-muted">{fb.text}</p>}
        <a className="btn mt-6" href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">Send me feedback</a>
      </div>
    </section>
  )
}

function Section({ title, text }: { title: string; text?: string }) {
  if (!text) return null
  return <section className="mt-8"><h2 className="display text-xl font-semibold">{title}</h2><p className="mt-2 whitespace-pre-line text-muted">{text}</p></section>
}

function ProjectPage() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  useEffect(() => { if (p) document.title = `${p.title} — ${profile.name}` }, [p])
  if (!p) return <NotFound />
  return (
    <article className="wrap max-w-3xl py-12">
      <Link to="/" className="text-sm text-muted">← All projects</Link>
      <p className="mt-6 text-sm text-muted">{p.category}{p.date && ` · ${p.date}`}</p>
      <h1 className="display mt-2 text-4xl font-semibold">{p.title}</h1>
      <p className="mt-4 text-lg text-muted">{p.summary}</p>
      {p.image && <img src={p.image} alt={p.imageAlt ?? ''} className="photo mt-8 w-full" />}
      <Section title="The problem" text={p.problem} />
      <Section title="Why AI" text={p.whyAI} />
      <Section title="What I built" text={p.solution} />
      {p.tools?.length ? <section className="mt-8"><h2 className="display text-xl font-semibold">Tools</h2><ul className="mt-2 flex flex-wrap gap-2">{p.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul></section> : null}
      {p.prompts?.length ? <section className="mt-8"><h2 className="display text-xl font-semibold">Key prompts</h2>{p.prompts.map((t, i) => <pre key={i} className="mt-2 whitespace-pre-wrap rounded bg-soft p-4 text-sm">{t}</pre>)}</section> : null}
      <Section title="What the AI generated" text={p.aiOutput} />
      <Section title="What the AI got wrong" text={p.aiGotWrong} />
      <Section title="What I changed" text={p.whatIChanged} />
      <Section title="How I tested it" text={p.testing} />
      <Section title="What I learned" text={p.learned} />
      <Section title="What I would improve" text={p.improve} />
      <div className="mt-10 flex flex-wrap gap-3">
        {p.links?.filter((l) => safeUrl(l.url) && l.url !== 'https://').map((l) => <a key={l.url} className="btn" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
        {p.resources?.map((r) => <a key={r.file} className="btn-outline" href={r.file} download>⬇ {r.label}</a>)}
      </div>
      {p.feedback?.length ? (
        <section className="mt-12">
          <h2 className="display text-xl font-semibold">Feedback received</h2>
          <ul className="mt-3 space-y-3">
            {p.feedback.map((f, i) => (
              <li key={i} className="card p-5">
                <p className="whitespace-pre-line">“{f.text}”</p>
                <p className="mt-2 text-sm text-muted">{f.from}{f.date && ` · ${f.date}`}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {feedbackLink(p) && (
        <div className="mt-10 border-t border-line pt-8">
          <p className="text-muted">Are you a professor or reviewer? I would appreciate your feedback on this project.</p>
          <a className="btn-outline mt-3" href={feedbackLink(p)} target={feedbackLink(p)!.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">Request feedback on this project</a>
        </div>
      )}
    </article>
  )
}

function NotFound() {
  return <div className="wrap py-24 text-center"><h1 className="display text-4xl font-semibold">Page not found</h1><Link to="/" className="btn mt-6 inline-block">Back home</Link></div>
}

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = site.theme
    if (site.accentColor) document.documentElement.style.setProperty('--accent', site.accentColor)
  }, [])
  return (
    <>
      <Header />
      <main><Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectPage />} /><Route path="*" element={<NotFound />} /></Routes></main>
      <footer className="border-t border-line py-8"><p className="wrap text-sm text-muted">© {new Date().getFullYear()} {profile.name}. {site.footer}</p></footer>
    </>
  )
}
