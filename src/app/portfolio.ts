import memori from '../imports/memori_sd.webp'
import assistant from '../imports/mari_tanya.png'
import school from '../imports/website_sekolah.webp'
import showcase from '../imports/showcase.png'
import films from '../imports/sdnflix.webp'
import certificates from '../imports/sertifikat.png'
import tracker from '../imports/poop_tracker.png'
import prav from '../imports/prav.webp'
import campaigns from '../imports/campaigns.webp'
import apparel from '../imports/apparel.webp'
import social from '../imports/social.webp'
import resume from '../imports/resume/Fauzan_Zahtiyar_Resume.pdf?url'
import fullStack from '../imports/resume/Fauzan_Zahtiyar_Full_Stack_Resume.pdf?url'
import cv from '../imports/resume/Fauzan_Zahtiyar_CV.pdf?url'

export const profiles = {
  GitHub: 'https://github.com/Ojannnn-prog',
  LinkedIn: 'https://www.linkedin.com/in/fauzanzahtiyar-dev/',
  Behance: 'https://www.behance.net/gallery/232181389/Portofolio',
}
export const email = 'fzahtiyar@gmail.com'

export const documents = [
  { label: 'General resume', detail: 'Education & freelance work', pages: 1, url: resume, file: 'Fauzan_Zahtiyar_Resume.pdf' },
  { label: 'Full-stack resume', detail: 'Engineering projects & tools', pages: 1, url: fullStack, file: 'Fauzan_Zahtiyar_Full_Stack_Resume.pdf' },
  { label: 'Complete CV', detail: 'Work history, projects & training', pages: 2, url: cv, file: 'Fauzan_Zahtiyar_CV.pdf' },
]

export type Project = {
  title: string
  type: string
  image: string
  color: string
  description: string
  tools: string
  featured?: boolean
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'Memori Esdeh', type: 'Digital yearbook', image: memori, color: '#e3d6c0', featured: true,
    description: 'On graduation day, the yearbook served 150+ visitors at once. Families could browse class photos, revisit a timeline of school events and leave a message in the guestbook.',
    tools: 'JavaScript, CSS, Firestore', repo: 'memori-esdeh', demo: 'https://ojannnn-prog.github.io/memori-esdeh/',
  },
  {
    title: 'Ekskul TIK', type: 'Student showcase', image: showcase, color: '#cbd8ff', featured: true,
    description: 'I taught web development and digital literacy to 40 students. I built this searchable gallery so families could try their 23 projects, including ten storefronts, nine personal pages and four games.',
    tools: 'Next.js, TypeScript, Tailwind CSS', repo: 'showcase-ekskul-tik',
  },
  {
    title: 'Prav Coffee', type: 'Visual identity & packaging', image: prav, color: '#d5e2e3', featured: true,
    description: 'I paired a small crown with a serif wordmark and carried the black and gold palette from the logo to the coffee bags. I also designed the graphics for the launch.',
    tools: 'Logo design, packaging, art direction',
  },
  {
    title: 'Mari Tanya', type: 'AI chat assistant', image: assistant, color: '#c4c1d7', featured: true,
    description: 'I streamed replies to the chat window as they arrived and gave each conversation its own history. Readers can switch threads in the sidebar without losing their place.',
    tools: 'Next.js, TypeScript, OpenRouter, Web Streams API', repo: 'ai-chatbot', demo: 'https://mari-tanya-v1.vercel.app/',
  },
  {
    title: 'SDN 231 Sukaasih', type: 'School website', image: school, color: '#ffe6b3',
    description: 'I designed this site for a community of over 750 students and parents. Families can look up school programs, see student work and reach staff through two WhatsApp channels.',
    tools: 'React, Vite', repo: 'website-sdn231sukaasih', demo: 'https://website-sdn231sukaasih.vercel.app/',
  },
  {
    title: 'SDNFlix', type: 'School video library', image: films, color: '#e7c7c0',
    description: 'Staff can publish school films from Google Drive and YouTube through an admin panel. They can change categories and add videos without touching the site code.',
    tools: 'JavaScript, Neon PostgreSQL', repo: 'sdnflix-web', demo: 'https://sdnflix-web.vercel.app/',
  },
  {
    title: 'Sertifikat Ekskul TIK', type: 'Certificate generator', image: certificates, color: '#bde6db',
    description: 'I built a live preview for the ICT club’s certificates. Teachers can check each student’s name and class against the final layout before printing.',
    tools: 'JavaScript, Node.js, Express', repo: 'sertifikat-tik-app', demo: 'https://sertifikat-tik-app.vercel.app/',
  },
  {
    title: 'Poop Tracker', type: 'Personal health log', image: tracker, color: '#ffecbc',
    description: 'A personal tracker with a playful visual style. I used large type, bold outlines and short Indonesian prompts to walk users through creating a profile and recording their habits.',
    tools: 'HTML, CSS, JavaScript, Node.js', repo: 'poop-tracker', demo: 'https://poop-tracker-app-bice.vercel.app/',
  },
  {
    title: 'School campaigns', type: 'Educational posters', image: campaigns, color: '#cee2d1',
    description: 'I designed posters for school corridors on topics ranging from reducing plastic waste to preventing bullying. I used illustrations and short instructions so students could pick out an action at a glance.',
    tools: 'Illustration, typography, print design',
  },
  {
    title: 'School apparel', type: 'Clothing & merchandise', image: apparel, color: '#e1dcd2',
    description: 'I designed shirts for school activities, adapting the lettering and graphics to different fabric colors and the space on the front and back of each shirt.',
    tools: 'Apparel graphics, lettering, mockups',
  },
  {
    title: 'Sukaasih on Instagram', type: 'Social media design', image: social, color: '#cfddf2',
    description: 'I designed posts for school announcements, holidays and events. Each layout gives the date and subject enough room to stay readable in the Instagram feed.',
    tools: 'Graphic design, social media, layout',
  },
]

export const archive = [
  ['Attendance & learning', 'QR check-in and PDF report cards for three sixth-grade classes.', 'absen_sd'],
  ['NextCBT', 'Timed exams that recover question order and answers after a refresh.', 'cbt-websdn231sukaasih'],
  ['VOCA', 'Sports club schedules, invoices and duplicate check-in prevention.', 'voca-web'],
  ['LingoCerdas', '250 English activities across 50 chapters for grades five and six.', 'english-web'],
  ['IlanginLatar', 'Background removal that processes photos directly in the browser.', 'ilangin-latar'],
  ['MPLS', 'A 3D tour of seven school orientation stops built with Three.js.', 'mpls-2026'],
]

export const skills = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Vite'],
  ['Backend & data', 'Node.js, REST APIs, PostgreSQL, Prisma, Drizzle ORM, Firebase, Firestore'],
  ['Design & illustration', 'Figma, Illustrator, Photoshop, Lightroom, CorelDRAW, Canva'],
  ['Testing & delivery', 'Playwright, Git, GitHub Actions, Vercel, Capacitor, Android'],
]
