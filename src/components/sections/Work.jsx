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
      className="w-full px-[6%] py-16 font-montserrat text-[#14532d] transition-colors duration-500 lg:px-[8%] dark:text-[#bbf7d0]"
    >
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Mi portafolio</h4>
      <h2 className="mb-5 text-center text-4xl font-semibold sm:text-5xl">Proyectos destacados</h2>
      <p className="mx-auto mb-12 max-w-2xl text-center leading-7 text-[#166534]/80 dark:text-[#bbf7d0]/80">
        Productos en producción, hackatones, proyectos para clientes y de la universidad. Entra a cada uno para ver
        capturas, el stack y lo que desarrollé.
      </p>

      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        {featured && <FeaturedProjectCard project={featured} />}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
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
          className="inline-flex items-center gap-2 rounded-full bg-black/85 px-8 py-2.5 font-semibold text-white transition hover:bg-black dark:border dark:border-white/30 dark:bg-transparent dark:hover:bg-darkHover"
        >
          <FaGithub className="h-5 w-5" /> github.com/{profile.githubUser}
        </a>
      </div>
    </section>
  )
}
