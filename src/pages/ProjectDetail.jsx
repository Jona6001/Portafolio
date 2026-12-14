import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Layers, User } from 'lucide-react'
import { getProject, projects } from '../data/projects'
import { profile } from '../data/profile'
import { BrowserFrame, PhoneFrame } from '../components/ui/DeviceFrame'
import { ProjectLinks } from '../components/ui/ProjectCard'
import Gallery from '../components/ui/Gallery'
import SectionLink from '../components/ui/SectionLink'
import TechBadge from '../components/ui/TechBadge'
import NotFound from './NotFound'

function Info({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#16a34a] dark:text-[#4ade80]" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</p>
        <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-200">{children}</p>
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    document.title = project ? `${project.title} · ${profile.name}` : `Proyecto no encontrado · ${profile.name}`
    return () => {
      document.title = profile.name
    }
  }, [project])

  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  // La portada ya se ve arriba en grande; la galería muestra el resto.
  const gallery = project.gallery.filter((g) => g.src !== project.cover)

  return (
    <main className="section-container max-w-6xl pb-10 pt-24 font-montserrat text-[#14532d] sm:pt-28 dark:text-[#bbf7d0]">
      <SectionLink
        to="work"
        className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-[#16a34a] hover:underline dark:text-[#4ade80]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver a proyectos
      </SectionLink>

      {/* Encabezado */}
      <header className="mt-4 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-[#16a34a]/10 px-2.5 py-1 text-[#15803d] dark:bg-[#4ade80]/15 dark:text-[#86efac]">
            {project.category}
          </span>
          <span className="text-zinc-500 dark:text-zinc-400">{project.year}</span>
        </div>
        <h1 className="mt-3 text-balance text-[clamp(2rem,7vw,3rem)] font-bold leading-tight">{project.title}</h1>
        <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-300">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ProjectLinks links={project.links} />
        </div>
      </header>

      {/* Vista previa principal: mismo ancho que el resto del contenido */}
      <div className="mt-8 sm:mt-10">
        {project.coverDevice === 'mobile' ? (
          <div className="flex justify-center rounded-3xl bg-gradient-to-br from-[#16a34a]/25 via-[#4ade80]/10 to-transparent px-6 py-8 sm:py-10">
            <PhoneFrame src={project.cover} alt={`Vista previa de ${project.title}`} className="w-[min(240px,70vw)] sm:w-[280px]" loading="eager" />
          </div>
        ) : (
          <BrowserFrame
            src={project.cover}
            alt={`Vista previa de ${project.title}`}
            url={project.links.demo}
            aspect="aspect-[16/10]"
            fit="contain"
            loading="eager"
          />
        )}
      </div>

      {/* Contenido + ficha */}
      <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <h2 className="text-2xl font-semibold">Sobre el proyecto</h2>
          {project.description.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 leading-8 text-zinc-600 dark:text-zinc-300">
              {p}
            </p>
          ))}

          <h2 className="mt-10 text-2xl font-semibold">Lo que hice</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {project.highlights.map((h) => (
              <li key={h.slice(0, 24)} className="flex gap-3 leading-7 text-zinc-600 dark:text-zinc-300">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#16a34a] dark:text-[#4ade80]" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-max rounded-2xl border border-gray-200 bg-white/70 p-5 backdrop-blur sm:p-6 lg:sticky lg:top-28 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-col gap-5">
            <Info icon={User} label="Rol">{project.role}</Info>
            <Info icon={Calendar} label="Año">{project.year}</Info>
            <Info icon={Layers} label="Tipo">{project.category}</Info>
          </div>
          <h3 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Tecnologías
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <TechBadge key={t} name={t} size="sm" />
            ))}
          </div>
        </aside>
      </div>

      {/* Capturas */}
      {gallery.length > 0 && (
        <section className="mt-12 sm:mt-16">
          <h2 className="mb-6 text-2xl font-semibold">Capturas</h2>
          <Gallery items={gallery} title={project.title} url={project.links.demo} />
        </section>
      )}

      {/* Anterior / siguiente */}
      <nav className="mt-14 grid gap-4 border-t border-gray-300 pt-8 sm:mt-20 sm:grid-cols-2 dark:border-white/15" aria-label="Más proyectos">
        <Link
          to={`/proyectos/${prev.slug}`}
          className="group rounded-2xl border border-gray-200 p-5 transition hover:border-[#16a34a]/50 hover:bg-[#16a34a]/5 dark:border-white/10 dark:hover:bg-[#4ade80]/5"
        >
          <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" /> Anterior
          </span>
          <span className="mt-1 block text-lg font-semibold">{prev.title}</span>
        </Link>
        <Link
          to={`/proyectos/${next.slug}`}
          className="group rounded-2xl border border-gray-200 p-5 text-right transition hover:border-[#16a34a]/50 hover:bg-[#16a34a]/5 dark:border-white/10 dark:hover:bg-[#4ade80]/5"
        >
          <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Siguiente <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
          <span className="mt-1 block text-lg font-semibold">{next.title}</span>
        </Link>
      </nav>
    </main>
  )
}
