import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Lock, Sparkles } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { BrowserFrame, PhoneFrame } from './DeviceFrame'
import TechBadge from './TechBadge'

export function ProjectLinks({ links, size = 'md' }) {
  const pad = size === 'sm' ? 'min-h-10 px-3.5 py-2 text-sm' : 'min-h-11 px-4 py-2 text-sm'
  return (
    <>
      {links.demo && (
        <a
          href={links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-[#16a34a] font-medium text-[#16a34a] transition hover:bg-[#16a34a]/10 dark:border-[#4ade80]/40 dark:text-[#bbf7d0] dark:hover:bg-[#4ade80]/10 ${pad}`}
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> Demo
        </a>
      )}
      {links.repo && (
        <a
          href={links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-gray-300 font-medium text-zinc-700 transition hover:bg-black/5 dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white/10 ${pad}`}
        >
          <FaGithub className="h-4 w-4" aria-hidden="true" /> Código
        </a>
      )}
      {!links.repo && links.private && (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-gray-300 text-zinc-500 dark:border-white/20 dark:text-zinc-400 ${pad}`}
          title="El repositorio de este proyecto es privado"
        >
          <Lock className="h-4 w-4" aria-hidden="true" /> Código privado
        </span>
      )}
    </>
  )
}

// Vista previa de la tarjeta: ventana de navegador, o celular si la portada es móvil.
function Cover({ project, tall = false }) {
  if (project.coverDevice === 'mobile') {
    return (
      <div
        className={`relative flex justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#16a34a]/25 via-[#4ade80]/10 to-transparent pt-6 ${tall ? 'aspect-[16/11]' : 'aspect-[16/10]'}`}
      >
        <PhoneFrame
          src={project.cover}
          alt={`Vista previa de ${project.title}`}
          className="w-[38%] min-w-[120px] transition-transform duration-500 group-hover:-translate-y-2"
        />
      </div>
    )
  }
  return (
    <BrowserFrame
      src={project.cover}
      alt={`Vista previa de ${project.title}`}
      url={project.links.demo}
      aspect={tall ? 'aspect-[16/10]' : 'aspect-[16/9]'}
      className="transition-transform duration-500 group-hover:-translate-y-1"
    />
  )
}

function Meta({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
      <span className="rounded-full bg-[#16a34a]/10 px-2.5 py-1 text-[#15803d] dark:bg-[#4ade80]/15 dark:text-[#86efac]">
        {project.category}
      </span>
      <span className="text-zinc-500 dark:text-zinc-400">{project.year}</span>
    </div>
  )
}

export function FeaturedProjectCard({ project }) {
  const to = `/proyectos/${project.slug}`
  return (
    <article className="group grid items-center gap-6 rounded-3xl border border-[#16a34a]/30 bg-white/70 p-4 shadow-[0_10px_50px_rgba(22,163,74,0.12)] backdrop-blur sm:gap-8 sm:p-6 lg:p-8 xl:grid-cols-[1.25fr_1fr] dark:border-[#4ade80]/25 dark:bg-white/[0.04]">
      <Link to={to} aria-label={`Ver el proyecto ${project.title}`}>
        <Cover project={project} tall />
      </Link>

      <div className="flex flex-col gap-4">
        <span className="inline-flex w-max items-center gap-1.5 rounded-full bg-gradient-to-r from-[#16a34a] to-[#4ade80] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Proyecto destacado
        </span>
        <Meta project={project} />
        <h3 className="text-3xl font-bold text-[#14532d] sm:text-4xl dark:text-[#bbf7d0]">{project.title}</h3>
        <p className="text-[15px] leading-7 text-zinc-600 sm:text-base dark:text-zinc-300">{project.description[0]}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 8).map((t) => (
            <TechBadge key={t} name={t} size="sm" />
          ))}
          {project.stack.length > 8 && (
            <span className="self-center text-xs text-zinc-500 dark:text-zinc-400">+{project.stack.length - 8} más</span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link
            to={to}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#16a34a] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#166534]"
          >
            Ver proyecto <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </article>
  )
}

export default function ProjectCard({ project }) {
  const to = `/proyectos/${project.slug}`
  const visible = project.stack.slice(0, 4)
  const rest = project.stack.length - visible.length

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/70 p-3 shadow-sm sm:p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(22,163,74,0.15)] dark:border-white/10 dark:bg-white/[0.04]">
      <Link to={to} aria-label={`Ver el proyecto ${project.title}`}>
        <Cover project={project} />
      </Link>

      <div className="flex flex-1 flex-col gap-3 px-1 pt-5">
        <Meta project={project} />
        <h3 className="text-xl font-bold leading-tight text-[#14532d] dark:text-[#bbf7d0]">
          <Link to={to} className="-my-2 inline-block py-2 hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">{project.tagline}</p>
        <div className="flex flex-wrap gap-1.5">
          {visible.map((t) => (
            <TechBadge key={t} name={t} size="sm" />
          ))}
          {rest > 0 && <span className="self-center text-xs text-zinc-500 dark:text-zinc-400">+{rest}</span>}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
          <Link
            to={to}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#16a34a] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#166534]"
          >
            Ver proyecto <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <ProjectLinks links={project.links} size="sm" />
        </div>
      </div>
    </article>
  )
}
