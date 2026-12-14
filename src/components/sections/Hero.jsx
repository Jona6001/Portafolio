import { FaGithub } from 'react-icons/fa'
import SectionLink from '../ui/SectionLink'
import { profile } from '../../data/profile'

export default function Hero() {
  return (
    <header
      id="top"
      className="mx-auto flex min-h-screen w-11/12 max-w-4xl flex-col items-center justify-start gap-2 pt-28 text-center font-montserrat text-[#14532d] sm:justify-center sm:pt-32 dark:text-[#bbf7d0]"
    >
      <img src="/assets/profile/Jona.jpg" alt={profile.name} className="w-28 rounded-full border-4 border-[#16a34a]" />

      <h3 className="mb-3 flex items-end gap-1 text-xl text-[#16a34a] md:text-2xl dark:text-[#4ade80]">
        ¡Hola! Soy {profile.name}
        <img src="/assets/icons/hand-icon.png" alt="" className="mb-1 w-6" />
      </h3>

      <h1 className="text-3xl sm:text-5xl lg:text-[45px]">Desarrollador web full-stack</h1>
      <h2 className="mb-2">con sede en {profile.location}.</h2>

      <p className="mx-auto max-w-2xl leading-7 text-[#166534]/80 dark:text-[#bbf7d0]/80">
        Comencé en la programación a inicios de 2021 y desde entonces construyo aplicaciones web modernas con buenas
        prácticas y tecnologías actuales. Soy fundador y desarrollador de{' '}
        <a
          href={profile.studio.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#16a34a] hover:underline"
        >
          {profile.studio.name}
        </a>
        , donde desarrollé <strong className="font-semibold text-[#16a34a] dark:text-[#4ade80]">Zuorden</strong>, un
        punto de venta en la nube para restaurantes.
      </p>

      <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row">
        <SectionLink
          to="work"
          className="flex items-center gap-2 rounded-full border border-transparent bg-[#16a34a] px-10 py-1.5 text-white transition hover:bg-[#166534]"
        >
          Ver proyectos <img src="/assets/icons/right-arrow-white.png" alt="" className="w-4" />
        </SectionLink>

        <SectionLink
          to="contact"
          className="flex items-center gap-2 rounded-full border border-[#16a34a] px-10 py-1.5 text-[#16a34a] transition hover:bg-[#16a34a]/10 dark:border-[#4ade80]/25 dark:text-[#bbf7d0] dark:hover:bg-[#4ade80]/10"
        >
          Contáctame <img src="/assets/icons/right-arrow-bold.png" alt="" className="w-4 dark:invert" />
        </SectionLink>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-gray-300 px-8 py-1.5 transition hover:bg-black/5 dark:border-white/25 dark:hover:bg-white/10"
        >
          <FaGithub className="h-5 w-5" /> GitHub
        </a>
      </div>
    </header>
  )
}
