import memori from '../imports/memori_sd.webp'
import assistant from '../imports/mari_tanya.png'
import school from '../imports/website_sekolah.webp'
import showcase from '../imports/exhibition-ekskultik.webp'
import attendance from '../imports/absen-sd.webp'
import lms from '../imports/lms-ekskultik.webp'
import exams from '../imports/cbt-websdn231sukaasih.webp'
import english from '../imports/lingocerdas.webp'
import wedding from '../imports/wedding-of-ernaandri.webp'
import registration from '../imports/form-daftar-ekskultik.webp'
import membership from '../imports/form-kta-ekskul.webp'
import shop from '../imports/gumclone.webp'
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
    tools: 'Next.js, TypeScript, Tailwind CSS', repo: 'showcase-ekskul-tik', demo: 'https://exhibition-ekskultik.vercel.app/',
  },
  {
    title: 'NextCBT', type: 'Online exams', image: exams, color: '#d2d9fa', featured: true,
    description: 'I saved each student’s answers and randomized question order on the server so they could resume the same timed test after refreshing the page. Teachers can follow active sessions and export the scores.',
    tools: 'Next.js, TypeScript, Prisma, Neon PostgreSQL', repo: 'cbt-websdn231sukaasih', demo: 'https://cbt-websdn231sukaasih.vercel.app/',
  },
  {
    title: 'Erna & Andri', type: 'Wedding invitation', image: wedding, color: '#d7c7ed', featured: true,
    description: 'I designed the invitation around a portrait of the couple. Guests open the cover to see the wedding details, with the date and names set in contrasting serif and script type.',
    tools: 'Next.js, TypeScript, Framer Motion, Drizzle ORM', repo: 'undangan_digital_ErnaAndri', demo: 'https://wedding-of-ernaandri.vercel.app/',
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
    title: 'LingoCerdas', type: 'English learning app', image: english, color: '#c6e8d5',
    description: 'I built 250 activities across 50 chapters for fifth and sixth graders. Students can look up a word as they go and come back to the lesson where they left off.',
    tools: 'Next.js, Drizzle ORM, PostgreSQL, Free Dictionary API', repo: 'english-web', demo: 'https://lingocerdas.vercel.app/',
  },
  {
    title: 'Gumclone', type: 'Digital storefront', image: shop, color: '#f6d3e0',
    description: 'I designed a storefront for downloadable products. Each listing pairs a cover image with a short description, a price in rupiah and a button to add the item to the cart.',
    tools: 'Next.js, Supabase, Zustand, Xendit', repo: 'gumclone', demo: 'https://gumclone.vercel.app/',
  },
  {
    title: 'Absensi SD', type: 'Attendance & reporting', image: attendance, color: '#d5d9f3',
    description: 'I built a web and Android app for three sixth-grade classes. Teachers can scan QR codes for attendance and produce PDF report cards. The server limits access to each teacher’s own class.',
    tools: 'Next.js, Prisma, PostgreSQL, Capacitor', repo: 'absen_sd', demo: 'https://absen-sd.vercel.app/',
  },
  {
    title: 'LMS Ekskul TIK', type: 'Bilingual learning portal', image: lms, color: '#f6d5cf',
    description: 'The ICT club’s learning portal brings QR check-in, quizzes and progress reports together. Students in grades five and six can switch between Indonesian and English.',
    tools: 'Next.js, Prisma, PostgreSQL, GitHub Actions', repo: 'lms-ekskultik', demo: 'https://lms-ekskultik.vercel.app/',
  },
  {
    title: 'Daftar Ekskul TIK', type: 'Club registration', image: registration, color: '#f7de9d',
    description: 'Families can review the curriculum and register for the ICT club. I added a check for pending applications under the same phone number and gave staff Excel and PDF roster exports.',
    tools: 'Next.js, React Hook Form, Zod, Prisma', repo: 'form-daftar-ekskulTIK', demo: 'https://form-daftar-ekskultik.vercel.app/',
  },
  {
    title: 'KaDigi × KKA', type: 'Membership card generator', image: membership, color: '#bad5e8',
    description: 'Students can make or look up their club membership card. A live preview lets them check their photo and details before saving a print-ready card.',
    tools: 'Next.js, Prisma, Neon PostgreSQL, jsPDF', repo: 'form-kta', demo: 'https://form-kta-ekskul.vercel.app/',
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
  ['VOCA', 'Sports club schedules, invoices and duplicate check-in prevention.', 'voca-web'],
  ['IlanginLatar', 'Background removal that processes photos directly in the browser.', 'ilangin-latar'],
  ['MPLS', 'A 3D tour of seven school orientation stops built with Three.js.', 'mpls-2026'],
]

export const skills = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Vite'],
  ['Backend & data', 'Node.js, REST APIs, PostgreSQL, Prisma, Drizzle ORM, Firebase, Firestore'],
  ['Design & illustration', 'Figma, Illustrator, Photoshop, Lightroom, CorelDRAW, Canva'],
  ['Testing & delivery', 'Playwright, Git, GitHub Actions, Vercel, Capacitor, Android'],
]
