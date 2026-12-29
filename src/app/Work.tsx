import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, ChevronDown, Download, Github, LayoutGrid, List, X } from 'lucide-react'
import { archive, documents, profiles, projects, type CaseStudy, type Project } from './portfolio'
import { useGalleryMotion, useDialogMotion } from './motion'
import { StackSummary } from './StackSummary'

function Dialog({ title, onDismiss, children }: {
  title: string
  onDismiss: () => void
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current!
    const opener = document.activeElement
    element.showModal()
    return () => {
      element.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  useDialogMotion(dialog)

  return (
    <dialog ref={dialog} aria-label={title} onCancel={e => { e.preventDefault(); onDismiss() }}
      onClick={e => { if (e.target === e.currentTarget) onDismiss() }}>
      <div className="dialog-inner">
        <div className="dialog-header">
          <h2>{title}</h2>
          <button type="button" onClick={onDismiss} aria-label="Close"><X /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export function ResumeButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="button outline-button" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Download size={18} /> Download resume
      </button>
      {open && (
        <Dialog title="Choose a PDF" onDismiss={() => setOpen(false)}>
          {documents.map(doc => (
            <a className="download" key={doc.file} href={doc.url} download={doc.file}>
              <span><strong>{doc.label}</strong><small>{doc.detail}</small></span>
              <span>{doc.pages} {doc.pages === 1 ? 'page' : 'pages'}</span>
              <Download size={19} />
            </a>
          ))}
        </Dialog>
      )}
    </>
  )
}

const stackLabels = new Intl.ListFormat('en', { style: 'short' })

function ProjectDialog({ project, onDismiss }: { project: CaseStudy, onDismiss: () => void }) {
  const host = project.demo && (new URL(project.demo).hostname.endsWith('.vercel.app') ? 'Vercel' : 'GitHub Pages')
  return (
    <Dialog title={project.title} onDismiss={onDismiss}>
      <div className="case-lead">
        {project.image && <img className="detail-image" src={project.image} width="1280" height="720" alt={project.type} />}
        <div>
          <span className="blue">{project.type}</span>
          <p>{project.result}</p>
        </div>
      </div>
      <div className="case-story">
        <div><h3>{project.repo ? 'The problem' : 'The brief'}</h3><p>{project.brief}</p></div>
        <div><h3>{project.repo ? 'What I built' : 'My approach'}</h3><p>{project.description}</p></div>
      </div>
      {project.check && <div className="case-check"><h3>How to check it</h3><p>{project.check}</p></div>}
      <h3>{project.repo ? 'Tech stack' : 'Design decisions'}</h3>
      <ul className="stack">
        {project.stack.map(([items, role]) => (
          <li key={items[0]}><strong>{stackLabels.format(items)}</strong><p>{role}</p></li>
        ))}
        {host && <li><strong>Deployment</strong><p>{host}</p></li>}
      </ul>
      <div className="actions">
        {project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={18} /></a>}
        {project.repo
          ? <a className="button outline-button" href={profiles.GitHub + '/' + project.repo} target="_blank" rel="noreferrer"><Github size={18} /> Source code</a>
          : <a className="button primary" href={profiles.Behance} target="_blank" rel="noreferrer">View on Behance <ArrowUpRight size={18} /></a>}
      </div>
    </Dialog>
  )
}

const categories = {
  Featured: projects.filter(project => project.featured),
  'Web apps': projects.filter(project => project.repo),
  'Graphic design': projects.filter(project => !project.repo),
}
type Category = keyof typeof categories
const filters = Object.keys(categories) as Category[]

function ProjectEntry({ project, onOpen }: { project: Project, onOpen: () => void }) {
  return (
    <article className="project">
      <button className="project-open" onClick={onOpen} aria-haspopup="dialog"
        aria-label={'Details for ' + project.title}>
        <span className="cover" style={{backgroundColor: project.color}}>
          <img src={project.image} alt="" width="960" height="540" loading="lazy" />
          <span className="project-overlay" aria-hidden="true">
            <span>{project.title}</span>
            <span>{project.result}</span>
            <span>View project <ArrowUpRight size={18} /></span>
          </span>
        </span>
        <span className="caption">
          <strong>{project.title}</strong>
          <small>{project.type}</small>
        </span>
      </button>
      <a className="live-link" href={project.demo ?? profiles.Behance}
        target="_blank" rel="noreferrer"
        aria-label={project.demo ? 'Visit ' + project.title : 'View ' + project.title + ' on Behance'}>
        {project.demo ? 'Live site' : 'Behance'} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <StackSummary stack={project.stack} />
    </article>
  )
}

export function Work() {
  const [filter, setFilter] = useState<Category>('Featured')
  const [list, setList] = useState(false)
  const [current, setCurrent] = useState<CaseStudy | null>(null)
  const webFilter = useRef<HTMLButtonElement>(null)
  const gallery = useRef<HTMLDivElement>(null)
  useGalleryMotion(gallery, filter, list)

  function showAllApps() {
    setFilter('Web apps')
    webFilter.current?.focus({ preventScroll: true })
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })
  }

  return (
    <section id="projects" className="wrap section">
      <div className="work-header">
        <h2>Selected <em>work.</em></h2>
        <div className="work-controls">
          <div role="group" aria-label="Filter projects" className="filters">
            {filters.map(label => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}
                ref={label === 'Web apps' ? webFilter : null}>{label}<sup aria-hidden="true">{categories[label].length}</sup></button>
            ))}
          </div>
          <div role="group" aria-label="Project layout" className="layouts">
            <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid size={19} /></button>
            <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List size={21} /></button>
          </div>
        </div>
      </div>
      <span className="sr-only" role="status">{categories[filter].length} projects in {filter}</span>
      <div ref={gallery} className={list ? 'gallery list-view' : 'gallery'}>
        {categories[filter].map(project => (
          <ProjectEntry key={project.title} project={project} onOpen={() => setCurrent(project)} />
        ))}
        {list && <div className="list-preview" aria-hidden="true"><img alt="" /><span /></div>}
      </div>
      {filter === 'Featured' && (
        <button className="button outline-button all-apps" onClick={showAllApps}>See all {categories['Web apps'].length} web apps</button>
      )}
      {filter !== 'Graphic design' && (
        <details className="archive">
          <summary>More on GitHub <ChevronDown /></summary>
          {archive.map(item => (
            <div key={item.repo} className="archive-row">
              <button onClick={() => setCurrent(item)} aria-haspopup="dialog">
                <strong>{item.title}</strong><span>{item.result}</span>
              </button>
              <a href={profiles.GitHub + '/' + item.repo} target="_blank" rel="noreferrer"
                aria-label={'View ' + item.title + ' on GitHub'}><Github size={19} /><ArrowUpRight size={17} /></a>
              <StackSummary stack={item.stack} />
            </div>
          ))}
        </details>
      )}
      {current && <ProjectDialog project={current} onDismiss={() => setCurrent(null)} />}
    </section>
  )
}
