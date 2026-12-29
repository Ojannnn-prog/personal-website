import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, MapPin, Menu, X } from 'lucide-react'
import avatar from '../imports/fauzan.svg'
import illustration from '../imports/fauzan.webp'
import photo from '../imports/1783426278310_2.jpg.jpeg'
import { email, profiles, skills } from './portfolio'
import { ResumeButton, Work } from './Work'
import { useIntroMotion, usePortraitMotion } from './motion'

const links = { projects: 'Work', about: 'About', experience: 'Experience', skills: 'Skills' }

function Header() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    function dismiss(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  return (
    <header ref={header}>
      <div className="wrap masthead">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src={avatar} width="46" height="46" alt="" />
          <span>Fauzan<span className="blue">.</span></span>
        </a>
        <button className="menu" ref={trigger} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? 'is-open' : ''}>
          {Object.entries(links).map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="button talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18} /></a>
      </div>
    </header>
  )
}

function Socials() {
  return (
    <div className="socials">
      {Object.entries(profiles).map(([name, url]) => (
        <a href={url} key={name} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={15} /></a>
      ))}
    </div>
  )
}

function Hero() {
  const intro = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLButtonElement>(null)
  const [showPhoto, setShowPhoto] = useState(false)
  useIntroMotion(intro)
  usePortraitMotion(portrait, showPhoto)

  return (
    <section ref={intro} className="wrap intro" aria-label="Introduction">
      <div className="hero">
        <div className="pitch">
          <div className="greeting">
            <img src={photo} width="48" height="48" alt="Fauzan Zahtiyar" />
            <span>Hi, I’m <strong>Fauzan Zahtiyar</strong></span>
          </div>
          <h1><span>Developer &amp;</span><br />
            <em>Designer.
              <svg aria-hidden="true" viewBox="0 0 410 26" fill="currentColor">
                <path d="M4 22Q119 -9 348 5Q383 7 405 13Q412 16 403 16Q191 1 7 25Q-2 26 4 22Z"/>
                <path d="M238 15Q322 8 399 20Q409 22 399 23Q325 15 238 18Z"/>
              </svg>
            </em>
          </h1>
          <p>I build full-stack web apps for schools and businesses. I also design brand identities and packaging.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View work <ArrowDown size={18} /></a>
            <ResumeButton />
          </div>
        </div>
        <button className="portrait" ref={portrait} aria-label="Show Fauzan’s profile photo"
          aria-pressed={showPhoto} onClick={() => setShowPhoto(!showPhoto)}>
          <img className="drawing" src={illustration} width="1350" height="1013" alt="Illustration of Fauzan in a blue hoodie flashing a peace sign behind his laptop" />
          <img className="portrait-photo" src={photo} width="1024" height="1024" alt="Fauzan Zahtiyar" />
          <span className="annotation" aria-hidden="true">{showPhoto ? 'Back to art' : 'Click me!'}
            <svg viewBox="0 0 104 58" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength="1" d="M95 4C94 23 69 37 55 31C39 23 59 10 62 27C65 47 30 54 7 38M13 53L5 36L25 33"/>
            </svg>
          </span>
          <svg aria-hidden="true" className="gesture" viewBox="0 0 80 70" fill="currentColor">
            <path d="M7 42Q2 13 7 8Q13 6 13 14L11 40Q10 48 7 42M24 43Q39 6 46 9Q52 11 44 21L28 45Q22 52 24 43M36 57Q72 35 74 42Q78 48 38 61Q28 62 36 57"/>
          </svg>
        </button>
      </div>
      <div className="intro-meta">
        <div className="location"><MapPin size={17} /> Bandung, Indonesia</div>
        <div className="available">Available for work</div>
        <Socials />
      </div>
    </section>
  )
}

function Background() {
  return (
    <>
      <section id="about" className="about">
        <div className="wrap bio">
          <img src={photo} width="1024" height="1024" loading="lazy" alt="Black and white portrait of Fauzan Zahtiyar" />
          <div>
            <h2>About <em>me.</em></h2>
            <p>I started in graphic design. Working at a primary school in Bandung gave me a reason to write software.</p>
            <p>When teachers needed a faster way to record attendance, I built a QR check-in app. When my students finished their first websites, I made a gallery where their families could try them.</p>
            <p>I’ve built a dozen school apps and counting. I’m also studying education at Universitas Terbuka and working with freelance clients on websites and brand identities.</p>
            <ResumeButton />
          </div>
        </div>
      </section>
      <section id="experience" className="wrap section split">
        <h2>Experience<span className="blue">.</span></h2>
        <div className="jobs">
          <article>
            <small>Oct 2021 – Present</small>
            <h3>SDN 231 Sukaasih</h3>
            <strong>Administrative Staff &amp; Educational Technologist</strong>
            <p>I built data entry and reporting tools that cut weekly paperwork time by 37%. I also teach the ICT club and manage the school’s social media.</p>
          </article>
          <article>
            <small>Sep 2021 – Present</small>
            <h3>Freelance</h3>
            <strong>Front-end Developer &amp; Graphic Designer</strong>
            <p>I turn Figma prototypes into responsive React sites and connect them to Node.js APIs and Firebase. My design work includes the logo, packaging and launch graphics for Prav Coffee.</p>
          </article>
        </div>
      </section>
      <section id="skills" className="wrap section split">
        <h2>Skills &amp; <em>tools.</em></h2>
        <dl>
          {skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}
        </dl>
      </section>
    </>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    if (!feedback) return
    const timeout = setTimeout(() => setFeedback(''), 3000)
    return () => clearTimeout(timeout)
  }, [feedback])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Select the address to copy it manually.')
    }
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s <em>talk.</em></h2>
        <p>Open to freelance projects and remote roles.</p>
        <div className="email">
          <a href={'mailto:' + email}>{email}</a>
          <button onClick={copy} aria-label="Copy email address">{feedback === 'Email copied' ? <Check /> : <Copy size={20} />}</button>
          <span role="status">{feedback}</span>
        </div>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} Fauzan Zahtiyar</span>
          <Socials />
          <a href="#home">Back to top <ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div id="home">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Background />
      </main>
      <Contact />
    </div>
  )
}
