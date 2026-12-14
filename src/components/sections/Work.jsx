import { FaGithub } from 'react-icons/fa'
import ProjectCard, { FeaturedProjectCard } from '../ui/ProjectCard'
import { projects } from '../../data/projects'
import { profile } from '../../data/profile'

export default function Work() {
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => p !== featured)

  return (
    <section
      id="work"
      className="section-container py-16 font-montserrat text-[#14532d] transition-colors duration-500 sm:py-20 dark:text-[#bbf7d0]"
    >
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Mi portafolio</h4>
      <h2 className="mb-5 text-center text-4xl font-semibold sm:text-5xl">Proyectos destacados</h2>
      <p className="mx-auto mb-10 max-w-2xl text-center text-[15px] leading-7 sm:mb-12 sm:text-base text-[#166534]/80 dark:text-[#bbf7d0]/80">
        Productos en producción, hackatones, proyectos para clientes y de la universidad. Entra a cada uno para ver
        capturas, el stack y lo que desarrollé.
      </p>

      <div className="flex flex-col gap-8 sm:gap-10">
        {featured && <FeaturedProjectCard project={featured} />}

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col items-center gap-3 text-center">
        <p className="text-[#166534]/80 dark:text-[#bbf7d0]/80">Más proyectos, prácticas y código en mi GitHub.</p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 max-w-full items-center gap-2 break-all rounded-full bg-black/85 px-6 py-2.5 font-semibold sm:px-8 text-white transition hover:bg-black dark:border dark:border-white/30 dark:bg-transparent dark:hover:bg-darkHover"
        >
          <FaGithub className="h-5 w-5" /> github.com/{profile.githubUser}
        </a>
      </div>
    </section>
  )
}
