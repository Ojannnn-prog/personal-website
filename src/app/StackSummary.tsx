import {
  siCapacitor, siChartdotjs, siCss, siDrizzle, siExpress, siFirebase,
  siFramer, siGithubactions, siGsap, siHtml5, siJavascript, siNextdotjs,
  siNodedotjs, siOpenrouter, siPostgresql, siPrisma, siReact, siReacthookform,
  siReactrouter, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVite,
  siXendit, siZod,
} from 'simple-icons'
import {
  ALargeSmall, Blocks, BookOpen, Drama, FileSpreadsheet, FileText, Image,
  Layers, LayoutTemplate, Package, PenTool, Scan, Type, Waves,
} from 'lucide-react'

const marks = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, TypeScript: siTypescript,
  'Next.js': siNextdotjs, React: siReact, 'Tailwind CSS': siTailwindcss,
  Vite: siVite, 'React Router': siReactrouter, 'Framer Motion': siFramer,
  'Node.js': siNodedotjs, Express: siExpress, Prisma: siPrisma, Drizzle: siDrizzle,
  PostgreSQL: siPostgresql, 'Neon PostgreSQL': siPostgresql, Supabase: siSupabase,
  'Firebase Auth': siFirebase, 'Cloud Firestore': siFirebase, Firestore: siFirebase,
  OpenRouter: siOpenrouter, 'Web Streams API': Waves, 'Free Dictionary API': BookOpen,
  Zustand: Blocks, Xendit: siXendit, Capacitor: siCapacitor, Playwright: Drama,
  'GitHub Actions': siGithubactions, 'React Hook Form': siReacthookform, Zod: siZod,
  XLSX: FileSpreadsheet, jsPDF: FileText, 'html2pdf.js': FileText, 'html-to-image': Image,
  'Chart.js': siChartdotjs, '@imgly/background-removal': Scan,
  'Three.js': siThreedotjs, 'React Three Fiber': siReact, GSAP: siGsap,
  Wordmark: Type, Packaging: Package, Illustration: PenTool, 'Print layout': LayoutTemplate,
  Lettering: PenTool, Mockups: Layers, Typography: ALargeSmall, Composition: LayoutTemplate,
}

export type StackItem = keyof typeof marks

export function StackSummary({ stack }: { stack: [StackItem[], string][] }) {
  return (
    <ul className="stack-summary">
      {stack.flatMap(([items]) => items).map(name => {
        const Icon = marks[name]
        return (
          <li key={name}>
            {'path' in Icon
              ? <svg aria-hidden="true" viewBox="0 0 24 24" fill={'#' + Icon.hex}><path d={Icon.path} /></svg>
              : <Icon aria-hidden="true" />}
            {name}
          </li>
        )
      })}
    </ul>
  )
}
