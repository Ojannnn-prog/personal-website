import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, ChevronDown, Download, Github, X } from 'lucide-react'
import { archive, documents, profiles, projects, type Project } from './portfolio'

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

function ProjectDialog({ project, onDismiss }: { project: Project, onDismiss: () => void }) {
  return (
    <Dialog title={project.title} onDismiss={onDismiss}>
      <img className="detail-image" src={project.image} width="1280" height="720" alt={project.type} />
      <p className="description">{project.description}</p>
      <p className="tools">{project.tools}</p>
      <div className="actions">
        {project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={18} /></a>}
        {project.repo
          ? <a className="button outline-button" href={profiles.GitHub + '/' + project.repo} target="_blank" rel="noreferrer"><Github size={18} /> Source code</a>
          : <a className="button primary" href={profiles.Behance} target="_blank" rel="noreferrer">View on Behance <ArrowUpRight size={18} /></a>}
      </div>
    </Dialog>
  )
}

const filters = ['Featured', 'Web apps', 'Graphic design'] as const

export function Work() {
  const [filter, setFilter] = useState<typeof filters[number]>('Featured')
  const [current, setCurrent] = useState<Project | null>(null)
  const visible = projects.filter(project => {
    if (filter === 'Featured') return project.featured
    return filter === 'Web apps' ? project.repo : !project.repo
  })

  return (
    <section id="projects" className="wrap section">
      <div className="work-header">
        <h2>Selected <em>work.</em></h2>
        <div role="group" aria-label="Filter projects" className="filters">
          {filters.map(label => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="gallery">
        {visible.map(project => (
          <button className="project" key={project.title} onClick={() => setCurrent(project)} aria-haspopup="dialog">
            <span className="cover" style={{backgroundColor: project.color}}>
              <img src={project.image} alt="" width="960" height="540" loading="lazy" />
            </span>
            <span className="caption">
              <span><strong>{project.title}</strong><small>{project.type}</small></span>
              <ArrowUpRight aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {filter !== 'Graphic design' && (
        <details className="archive">
          <summary>More on GitHub <ChevronDown /></summary>
          {archive.map(([title, summary, repo]) => (
            <a key={repo} href={profiles.GitHub + '/' + repo} target="_blank" rel="noreferrer">
              <strong>{title}</strong><span>{summary}</span><ArrowUpRight size={20} />
            </a>
          ))}
        </details>
      )}
      {current && <ProjectDialog project={current} onDismiss={() => setCurrent(null)} />}
    </section>
  )
}
