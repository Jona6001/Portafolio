import { FaGithub } from 'react-icons/fa'
import SectionLink from '../ui/SectionLink'
import { profile } from '../../data/profile'

// Botones del hero: en celular ocupan el mismo ancho (apilados); desde sm van en fila.
const btn =
  'flex w-full items-center justify-center gap-2 rounded-full px-8 py-2.5 transition sm:w-auto'

export default function Hero() {
  return (
    <header
      id="top"
      className="section-container flex min-h-svh flex-col items-center justify-center gap-2 pb-16 pt-24 text-center font-montserrat text-[#14532d] sm:pt-28 dark:text-[#bbf7d0]"
    >
      <img
        src="/assets/profile/Jona.jpg"
        alt={profile.name}
        className="h-24 w-24 rounded-full border-4 border-[#16a34a] object-cover sm:h-28 sm:w-28"
      />

      <h3 className="mb-2 mt-2 flex flex-wrap items-end justify-center gap-1 text-lg text-[#16a34a] sm:text-xl md:text-2xl dark:text-[#4ade80]">
        ¡Hola! Soy {profile.name}
        <img src="/assets/icons/hand-icon.png" alt="" className="mb-1 w-6" />
      </h3>

      <h1 className="max-w-4xl text-balance text-[clamp(1.75rem,6vw,3.75rem)] leading-tight">
        Desarrollador web full-stack
      </h1>
      <h2 className="mb-2 text-sm sm:text-base">con sede en {profile.location}.</h2>

      <p className="mx-auto max-w-2xl text-[15px] leading-7 text-[#166534]/80 sm:text-base dark:text-[#bbf7d0]/80">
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

      <div className="mt-6 flex w-full max-w-xs flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
        <SectionLink to="work" className={`${btn} border border-transparent bg-[#16a34a] text-white hover:bg-[#166534]`}>
          Ver proyectos <img src="/assets/icons/right-arrow-white.png" alt="" className="w-4" />
        </SectionLink>

        <SectionLink
          to="contact"
          className={`${btn} border border-[#16a34a] text-[#16a34a] hover:bg-[#16a34a]/10 dark:border-[#4ade80]/25 dark:text-[#bbf7d0] dark:hover:bg-[#4ade80]/10`}
        >
          Contáctame <img src="/assets/icons/right-arrow-bold.png" alt="" className="w-4 dark:invert" />
        </SectionLink>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border border-gray-300 hover:bg-black/5 dark:border-white/25 dark:hover:bg-white/10`}
        >
          <FaGithub className="h-5 w-5" /> GitHub
        </a>
      </div>
    </header>
  )
}
