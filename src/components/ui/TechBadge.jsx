import {
  SiCss3, SiDart, SiDocker, SiExpress, SiFlutter, SiHtml5, SiJavascript, SiJsonwebtokens,
  SiMercadopago, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact,
  SiReactquery, SiSequelize, SiSocketdotio, SiStripe, SiSupabase, SiTailwindcss,
  SiThemoviedatabase, SiTypescript, SiVite, SiGit, SiPython,
} from 'react-icons/si'
import { Code2 } from 'lucide-react'

// Icono y color de marca por tecnología. Las que no están aquí se muestran con un icono genérico.
const ICONS = {
  'Next.js': [SiNextdotjs, 'text-black dark:text-white'],
  React: [SiReact, 'text-[#149eca]'],
  TypeScript: [SiTypescript, 'text-[#3178c6]'],
  JavaScript: [SiJavascript, 'text-[#d4b800]'],
  HTML: [SiHtml5, 'text-[#e34f26]'],
  CSS: [SiCss3, 'text-[#1572b6]'],
  'Tailwind CSS': [SiTailwindcss, 'text-[#38bdf8]'],
  'TanStack Query': [SiReactquery, 'text-[#ff4154]'],
  NestJS: [SiNestjs, 'text-[#e0234e]'],
  'Node.js': [SiNodedotjs, 'text-[#339933]'],
  Express: [SiExpress, 'text-black dark:text-white'],
  PostgreSQL: [SiPostgresql, 'text-[#4169e1]'],
  MySQL: [SiMysql, 'text-[#4479a1]'],
  Supabase: [SiSupabase, 'text-[#3ecf8e]'],
  Prisma: [SiPrisma, 'text-[#2d3748] dark:text-white'],
  Sequelize: [SiSequelize, 'text-[#52b0e7]'],
  'Socket.io': [SiSocketdotio, 'text-black dark:text-white'],
  Stripe: [SiStripe, 'text-[#635bff]'],
  'Mercado Pago': [SiMercadopago, 'text-[#00b1ea]'],
  Docker: [SiDocker, 'text-[#2496ed]'],
  Flutter: [SiFlutter, 'text-[#02569b] dark:text-[#54c5f8]'],
  Dart: [SiDart, 'text-[#0175c2]'],
  TMDB: [SiThemoviedatabase, 'text-[#01b4e4]'],
  Vite: [SiVite, 'text-[#646cff]'],
  JWT: [SiJsonwebtokens, 'text-[#d63aff]'],
  Git: [SiGit, 'text-[#f05032]'],
  Python: [SiPython, 'text-[#3776ab]'],
}

const lookup = (name) => ICONS[name] ?? [Code2, 'text-[#16a34a]']

export function TechIcon({ name, className = 'h-6 w-6' }) {
  const [Icon, color] = lookup(name)
  return <Icon className={`${className} ${color}`} aria-hidden="true" />
}

export default function TechBadge({ name, size = 'md' }) {
  const [Icon, color] = lookup(name)
  const sizes = size === 'sm' ? 'text-xs px-2.5 py-1 gap-1.5' : 'text-sm px-3 py-1.5 gap-2'

  return (
    <span
      className={`inline-flex items-center rounded-full border border-gray-200 bg-white/70 font-medium text-zinc-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 ${sizes}`}
    >
      <Icon className={`shrink-0 ${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${color}`} aria-hidden="true" />
      {name}
    </span>
  )
}
