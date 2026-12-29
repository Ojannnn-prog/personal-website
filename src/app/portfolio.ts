import type { StackItem } from './StackSummary'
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

export type CaseStudy = {
  title: string
  type: string
  image?: string
  brief: string
  description: string
  result: string
  check?: string
  stack: [StackItem[], string][]
  repo?: string
  demo?: string
}

export type Project = CaseStudy & {
  image: string
  color: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Memori Esdeh', type: 'Digital yearbook', image: memori, color: '#e3d6c0', featured: true,
    brief: 'Graduates wanted a place to revisit their years together. Graduation day meant many families would open the same link at once.',
    description: 'I arranged class memories along a timeline, added a photo archive and gave families a guestbook. I separated the static pages from the messages that visitors add.',
    result: '150+ people visited the yearbook at the same time on graduation day.',
    stack: [
      [['HTML', 'CSS', 'JavaScript'], 'The browser renders the timeline and handles album navigation.'],
      [['Cloud Firestore'], 'The guestbook reads and saves messages independently of the photo archive.'],
    ],
    repo: 'memori-esdeh', demo: 'https://ojannnn-prog.github.io/memori-esdeh/',
  },
  {
    title: 'Ekskul TIK', type: 'Student showcase', image: showcase, color: '#cbd8ff', featured: true,
    brief: 'I mentored 40 children in web development and digital literacy. Their families needed a way to find and try the projects they made in class.',
    description: 'I built a searchable exhibition around the students’ own HTML pages. Each entry links to a working project, so a parent can play a game or browse a storefront.',
    result: '23 published projects, including 10 storefronts, 9 personal pages and 4 games.',
    check: 'Filter the exhibition to games. All four should open as playable projects from the gallery.',
    stack: [
      [['Next.js', 'TypeScript'], 'A typed project catalog connects each listing to the original student work.'],
      [['React', 'Tailwind CSS'], 'Search and category filters update the gallery on phones and desktops.'],
    ],
    repo: 'showcase-ekskul-tik', demo: 'https://exhibition-ekskultik.vercel.app/',
  },
  {
    title: 'NextCBT', type: 'Online exams', image: exams, color: '#d2d9fa', featured: true,
    brief: 'Students needed to recover a timed exam after a page refresh without changing the question order or losing their answers.',
    description: 'I shuffled questions on the server once per attempt and saved that order alongside the answers. I added automatic submission when time runs out, live monitoring for teachers and PDF score reports.',
    result: 'Teachers can run tests of 5 to 50 questions and students can resume the same attempt.',
    check: 'In a practice exam, answer two questions, wait for autosave and reload. The answers and question order should stay the same, and the timer should keep counting down.',
    stack: [
      [['Next.js', 'TypeScript'], 'The server prepares each exam and the interface tracks time and answered questions.'],
      [['Prisma', 'Neon PostgreSQL'], 'Each attempt stores its question order and autosaved responses.'],
      [['jsPDF'], 'Teachers can export results for their records.'],
    ],
    repo: 'cbt-websdn231sukaasih', demo: 'https://cbt-websdn231sukaasih.vercel.app/',
  },
  {
    title: 'Erna & Andri', type: 'Wedding invitation', image: wedding, color: '#d7c7ed', featured: true,
    brief: 'The couple wanted the personal feel of a printed invitation while collecting replies online.',
    description: 'I designed a cover around their portrait and paired script lettering with a serif date. I connected personalized links to guest records and provided a general greeting for visitors without a named link.',
    result: 'Guests can open a personalized invitation, confirm attendance and leave a message.',
    stack: [
      [['Next.js', 'TypeScript'], 'Each invitation link resolves to the appropriate guest or a general welcome.'],
      [['Framer Motion'], 'The cover opens into the event details.'],
      [['Drizzle', 'Neon PostgreSQL'], 'Guest records, RSVP responses and wishes share a relational database.'],
    ],
    repo: 'undangan_digital_ErnaAndri', demo: 'https://wedding-of-ernaandri.vercel.app/',
  },
  {
    title: 'Prav Coffee', type: 'Visual identity & packaging', image: prav, color: '#d5e2e3', featured: true,
    brief: 'Prav Coffee needed a mark that worked on a bag of beans and in a small launch graphic.',
    description: 'I set the name in serif capitals, placed a crown above the wordmark and tested light and dark combinations. I carried the same alignment and color contrast across the bag layouts.',
    result: 'One visual identity across the logo, packaging and launch graphics.',
    stack: [
      [['Wordmark'], 'A centered crown and serif letters keep the silhouette recognizable.'],
      [['Packaging'], 'Black, gold and ivory versions give the label contrast on different bags.'],
    ],
  },
  {
    title: 'Mari Tanya', type: 'AI chat assistant', image: assistant, color: '#c4c1d7',
    brief: 'Long answers made the chat feel unresponsive. A second question on another topic also needed a separate history.',
    description: 'I streamed each reply through a server route and updated the active conversation as text arrived. I kept each thread’s messages together and added a sidebar for moving between them.',
    result: 'Replies appear as they arrive, with a separate history for each conversation.',
    stack: [
      [['React', 'TypeScript'], 'The sidebar selects a conversation and the message pane renders its history.'],
      [['Next.js', 'OpenRouter'], 'A server route sends the conversation to the model provider.'],
      [['Web Streams API'], 'The response reaches the browser in chunks.'],
    ],
    repo: 'ai-chatbot', demo: 'https://mari-tanya-v1.vercel.app/',
  },
  {
    title: 'LingoCerdas', type: 'English learning app', image: english, color: '#c6e8d5',
    brief: 'Fifth and sixth graders needed a way to practice vocabulary, then use the same words in sentences.',
    description: 'I organized lessons into 50 chapters with fill-in-the-blank exercises and sentence-building quizzes. I added word lookup inside the lesson and saved progress between visits.',
    result: '250 activities across 50 chapters, with 100 lessons, 100 exercises and 50 quizzes.',
    stack: [
      [['Next.js', 'React'], 'Lesson screens switch between reading, typing and arranging words.'],
      [['Drizzle', 'Neon PostgreSQL'], 'The app stores progress for each learner.'],
      [['Free Dictionary API'], 'Students can look up unfamiliar words without leaving the lesson.'],
    ],
    repo: 'english-web', demo: 'https://lingocerdas.vercel.app/',
  },
  {
    title: 'Gumclone', type: 'Digital storefront', image: shop, color: '#f6d3e0',
    brief: 'A buyer should be able to compare digital products and see the cost in rupiah before opening the cart.',
    description: 'I put the cover, contents, price and add button together on each listing. I carried the same high-contrast layout into the cart so people could review their selection.',
    result: 'Shoppers can compare digital products and add them to a shared cart from the catalog.',
    stack: [
      [['Next.js', 'Supabase'], 'The storefront connects the catalog and account screens to the backend.'],
      [['Zustand'], 'A shared cart state keeps selections and the item count in sync.'],
      [['Xendit'], 'The checkout uses a payment integration for digital orders.'],
    ],
    repo: 'gumclone', demo: 'https://gumclone.vercel.app/',
  },
  {
    title: 'Absensi SD', type: 'Attendance & reporting', image: attendance, color: '#d5d9f3', featured: true,
    brief: 'Teachers needed to record attendance and prepare report cards while keeping each class roster separate.',
    description: 'I connected QR check-in, quizzes and PDF reports. The server checks each teacher’s class assignment. For quizzes, I check previous attempts and save the score in a single transaction to prevent duplicate rewards.',
    result: 'Web and Android tools for 3 sixth-grade classes, with 10 automated tests for access and layout.',
    check: 'When a teacher switches from the class list to a PDF report, the same class restrictions must apply. I test access with separate teacher roles.',
    stack: [
      [['Next.js', 'Prisma'], 'Server-side checks limit teachers to their assigned classes.'],
      [['PostgreSQL'], 'A serializable transaction keeps the quiz history and reward decision together.'],
      [['Capacitor', 'Playwright'], 'Capacitor packages the Android app. Tests cover desktop Chrome and an emulated Pixel 7.'],
    ],
    repo: 'absen_sd', demo: 'https://absen-sd.vercel.app/',
  },
  {
    title: 'LMS Ekskul TIK', type: 'Bilingual learning portal', image: lms, color: '#f6d5cf',
    brief: 'The ICT club needed to connect who attended each session with what students learned.',
    description: 'I built a portal where students can switch between Indonesian and English, check in with a QR code and take quizzes. Teachers can export progress reports for grades five and six.',
    result: 'A bilingual portal connects attendance, quizzes and PDF progress reports.',
    stack: [
      [['Next.js', 'React'], 'The portal presents the same coursework in two languages.'],
      [['Prisma', 'PostgreSQL'], 'Attendance and quiz records link to individual learners.'],
      [['GitHub Actions'], 'An automated workflow builds the Android app.'],
    ],
    repo: 'lms-ekskultik', demo: 'https://lms-ekskultik.vercel.app/',
  },
  {
    title: 'Daftar Ekskul TIK', type: 'Club registration', image: registration, color: '#f7de9d',
    brief: 'When families sent the same registration twice, staff had to reconcile the lists before assigning club places.',
    description: 'I put the curriculum beside the application form and checked each phone number against pending applications. Staff can export the roster directly from the registration records.',
    result: 'One application form produces both an editable spreadsheet and a printable roster.',
    check: 'If a family submits twice while the first application is pending, only one entry should appear on the roster for that phone number.',
    stack: [
      [['Next.js', 'React Hook Form', 'Zod'], 'The form checks required fields and shows families what to correct.'],
      [['Prisma', 'PostgreSQL'], 'The server looks up pending applications before accepting a submission.'],
      [['XLSX', 'jsPDF'], 'Staff can download the roster as Excel or PDF.'],
    ],
    repo: 'form-daftar-ekskulTIK', demo: 'https://form-daftar-ekskultik.vercel.app/',
  },
  {
    title: 'KaDigi × KKA', type: 'Membership card generator', image: membership, color: '#bad5e8',
    brief: 'Membership cards have fixed dimensions. A misplaced photo or a long name can spoil a print run.',
    description: 'I built a live preview around the dimensions of a physical card. Students can check their name and photo as they enter them, then look up their card again for a reprint.',
    result: 'Students can preview and print a standard 85.6 × 54 mm membership card.',
    stack: [
      [['Next.js'], 'The form and membership lookup share the same card layout.'],
      [['Prisma', 'Neon PostgreSQL'], 'The database keeps membership details available for reprints.'],
      [['html-to-image', 'jsPDF'], 'The preview becomes an image inside a card-sized PDF.'],
    ],
    repo: 'form-kta', demo: 'https://form-kta-ekskul.vercel.app/',
  },
  {
    title: 'SDN 231 Sukaasih', type: 'School website', image: school, color: '#ffe6b3',
    brief: 'The school needed a public reference for a community of over 750 students and parents.',
    description: 'I organized the site around the questions families ask at the school office. Parents can explore programs, see examples of student work and choose the right contact for a follow-up.',
    result: 'Families can reach staff through two WhatsApp channels from the school website.',
    stack: [
      [['React', 'React Router'], 'Each school program has a route families can share directly.'],
      [['Vite'], 'The build bundles the interface and static assets for deployment.'],
    ],
    repo: 'website-sdn231sukaasih', demo: 'https://website-sdn231sukaasih.vercel.app/',
  },
  {
    title: 'SDNFlix', type: 'School video library', image: films, color: '#e7c7c0',
    brief: 'School films were spread across Google Drive and YouTube. Families needed a single place to browse them.',
    description: 'I built an admin panel where staff can add a video link and assign a category. The public library reads those entries and opens each video from its original host.',
    result: 'Staff can publish and recategorize films without a code change or a second upload.',
    stack: [
      [['JavaScript'], 'The catalog turns video links into embedded Drive and YouTube players.'],
      [['Neon PostgreSQL'], 'The admin panel and public library share the same film and category records.'],
    ],
    repo: 'sdnflix-web', demo: 'https://sdnflix-web.vercel.app/',
  },
  {
    title: 'Sertifikat Ekskul TIK', type: 'Certificate generator', image: certificates, color: '#bde6db',
    brief: 'Teachers had to edit a certificate layout for every child and keep track of which file belonged to which class.',
    description: 'I connected the name and class fields to a live certificate preview. The export uses those same fields to name the file so teachers can sort a batch after printing.',
    result: 'Teachers can check each certificate and export it in landscape A4 or F4.',
    stack: [
      [['Node.js', 'Express'], 'The server delivers the form and certificate assets.'],
      [['JavaScript', 'html2pdf.js'], 'The browser updates the preview and creates the PDF at the selected paper size.'],
    ],
    repo: 'sertifikat-tik-app', demo: 'https://sertifikat-tik-app.vercel.app/',
  },
  {
    title: 'Poop Tracker', type: 'Personal health log', image: tracker, color: '#ffecbc',
    brief: 'The daily check-in needed to be short enough to repeat and easy to review at the end of a month.',
    description: 'I used short Indonesian prompts and large controls for daily entries. Each log belongs to a calendar date, so people can revisit a day or see a month of entries together.',
    result: 'A daily log becomes a monthly chart and a downloadable PDF.',
    stack: [
      [['Vite', 'JavaScript'], 'The interface handles check-ins and month selection.'],
      [['Firebase Auth', 'Firestore'], 'An anonymous account links each person to their dated entries.'],
      [['Chart.js', 'html2pdf.js'], 'The monthly view plots the entries and exports a report.'],
    ],
    repo: 'poop-tracker', demo: 'https://poop-tracker-app-bice.vercel.app/',
  },
  {
    title: 'School campaigns', type: 'Educational posters', image: campaigns, color: '#cee2d1',
    brief: 'Children passing a corridor poster have only a moment to read it.',
    description: 'I paired illustrated situations with short instructions and gave the main action the largest type on each poster.',
    result: 'A series of school posters on reducing plastic waste and preventing bullying.',
    stack: [
      [['Illustration'], 'Familiar scenes give children a way into each subject.'],
      [['Print layout'], 'The headline reads from a distance. Smaller tips reward a closer look.'],
    ],
  },
  {
    title: 'School apparel', type: 'Clothing & merchandise', image: apparel, color: '#e1dcd2',
    brief: 'Each shirt color changed how easily students could read the lettering.',
    description: 'I laid out the front and back separately, adjusted the contrast for each fabric color and checked how the graphics sat on a shirt mockup.',
    result: 'Coordinated front and back graphics for school activity shirts.',
    stack: [
      [['Lettering'], 'The size and spacing follow the available print area on each side.'],
      [['Mockups'], 'Color variations show how each graphic sits against the fabric.'],
    ],
  },
  {
    title: 'Sukaasih on Instagram', type: 'Social media design', image: social, color: '#cfddf2',
    brief: 'Families scrolling through Instagram needed to spot important dates and school news on a small screen.',
    description: 'I made the event name and date the first things a parent sees. For holiday posts I gave the illustration more room and kept the greeting short.',
    result: 'A school Instagram series covering announcements, events and holidays.',
    stack: [
      [['Typography'], 'Different type sizes separate the date, event name and supporting details.'],
      [['Composition'], 'Space around the main subject keeps the post legible in a phone feed.'],
    ],
  },
]

export const archive: CaseStudy[] = [
  {
    title: 'VOCA', type: 'Sports club management', repo: 'voca-web',
    brief: 'Club staff needed to prevent conflicting bookings, full classes and repeat check-ins.',
    description: 'I checked capacity and roster conflicts before enrollment. If a member scans twice for the same class on the same day, the app returns the original attendance record.',
    result: 'Sports club schedules, QR attendance and printable invoices.',
    check: 'Two scans for one member in the same session should count as one check-in. A scan for a different class should count separately.',
    stack: [
      [['Next.js'], 'Staff manage sessions, rosters and QR check-ins.'],
      [['Drizzle', 'Neon PostgreSQL'], 'The server checks existing bookings and attendance records.'],
      [['jsPDF'], 'The billing view generates downloadable invoices.'],
    ],
  },
  {
    title: 'IlanginLatar', type: 'Image editor', repo: 'ilangin-latar',
    brief: 'I wanted to cut a subject out of a photo while keeping the image on the user’s device.',
    description: 'I cached the model for repeat visits and built a slider to inspect the original and cutout side by side before saving a transparent PNG.',
    result: 'Background removal that processes photos directly in the browser.',
    stack: [
      [['Next.js', 'TypeScript'], 'The editor connects file selection, comparison and export.'],
      [['@imgly/background-removal'], 'The ISNet model separates the subject from the background locally.'],
    ],
  },
  {
    title: 'MPLS', type: 'School orientation', repo: 'mpls-2026',
    brief: 'New students needed an introduction to school life using photos from activities in 2024–2026.',
    description: 'I arranged the events into seven stops. Each opens a gallery that students can browse on a phone before continuing the tour.',
    result: 'A 3D tour of seven school orientation stops.',
    stack: [
      [['Vite', 'React'], 'React coordinates the current stop and its photo gallery.'],
      [['Three.js', 'React Three Fiber'], 'The scene places interactive stops in 3D space.'],
      [['GSAP'], 'Transitions guide the visitor between stops.'],
    ],
  },
]

export const skills = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Vite'],
  ['Backend & data', 'Node.js, REST APIs, PostgreSQL, Prisma, Drizzle ORM, Firebase, Firestore'],
  ['Design & illustration', 'Figma, Illustrator, Photoshop, Lightroom, CorelDRAW, Canva'],
  ['Testing & delivery', 'Playwright, Git, GitHub Actions, Vercel, Capacitor, Android'],
]
