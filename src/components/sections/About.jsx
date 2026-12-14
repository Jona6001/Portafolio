import { Code2, FolderCode, GraduationCap } from 'lucide-react'
import { AiOutlineCoffee } from 'react-icons/ai'
import { TechIcon } from '../ui/TechBadge'
import SectionLink from '../ui/SectionLink'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'

const TOOLS = [
  'HTML', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Node.js',
  'NestJS', 'PostgreSQL', 'Supabase', 'Flutter', 'Docker', 'Git', 'Python',
]

export default function About() {
  const data = [
    {
      name: 'Lenguajes',
      icon: <Code2 className="h-7 w-7 text-[#16a34a]" />,
      description: 'JavaScript, TypeScript, Dart y Python. Frontend con React, Next.js y Flutter; backend con Node.js, NestJS y Express.',
    },
    {
      name: 'Educación',
      icon: <GraduationCap className="h-7 w-7 text-[#16a34a]" />,
      description:
        'Desarrollo de aplicaciones web en la Universidad Tecnológica de Durango, con enfoque en tecnologías modernas y buenas prácticas. Inglés B2 (intermedio-avanzado).',
    },
    {
      name: 'Proyectos',
      icon: <FolderCode className="h-7 w-7 text-[#16a34a]" />,
      description: (
        <>
          {projects.length} proyectos destacados: un producto propio en producción, un hackatón, proyectos para clientes y
          de la universidad.{' '}
          <SectionLink to="work" className="font-semibold text-[#16a34a] hover:underline dark:text-[#4ade80]">
            Verlos
          </SectionLink>
        </>
      ),
    },
  ]

  return (
    <section id="about" className="section-container py-16 font-montserrat text-[#14532d] sm:py-20 dark:text-[#bbf7d0]">
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Introducción</h4>
      <h2 className="mb-12 text-center text-4xl font-semibold sm:text-5xl">Sobre mí</h2>

      {/* Foto + presentación: apiladas en celular y tablet, lado a lado desde lg */}
      <div className="flex flex-col items-center gap-14 lg:flex-row lg:items-center lg:gap-16">
        <div className="relative mx-auto shrink-0 lg:mx-0">
          <img
            src="/assets/profile/Jona2.jpg"
            alt={profile.name}
            className="w-52 rounded-3xl border-4 border-white object-cover sm:w-64 lg:w-72 xl:w-80"
          />
          <div className="absolute bottom-0 right-0 flex h-24 w-24 translate-x-1/4 translate-y-1/3 items-center justify-center rounded-full border-4 border-[#16a34a]/10 bg-white shadow-[0_4px_55px_rgba(22,197,94,0.2)] sm:h-32 sm:w-32 xl:h-40 xl:w-40 dark:border-[#4ade80]/30 dark:bg-[#53ED6F]">
            <div className="relative flex h-full w-full items-center justify-center p-1">
              <svg viewBox="0 0 100 100" className="h-full w-full animate-spin_slow" aria-hidden="true">
                <defs>
                  <path id="circlePath" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                </defs>
                <text fontSize="10.6" fill="#000000" fontWeight="bold">
                  <textPath href="#circlePath" startOffset="0">
                    FULL-STACK • DEVELOPER • FULL-STACK - - -
                  </textPath>
                </text>
              </svg>
              <AiOutlineCoffee className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-[#5E1EBD] sm:h-10 sm:w-10" />
            </div>
          </div>
        </div>

        <p className="max-w-3xl text-[15px] leading-8 text-[#166534]/80 sm:text-base lg:text-lg lg:leading-9 dark:text-[#bbf7d0]/80">
          Soy <span className="font-semibold text-[#16a34a] dark:text-[#4ade80]">{profile.name}</span>, desarrollador de
          páginas y aplicaciones web de {profile.location}. Inicié en la programación a principios de 2021 creando proyectos
          con JavaScript, React, Node.js y Python. Hoy desarrollo sistemas completos, del frontend a la base de datos.
          También soy creador y desarrollador de{' '}
          <a
            href={profile.studio.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#16a34a] hover:underline"
          >
            {profile.studio.name}
          </a>
          , un proyecto junto a compañeros del desarrollo enfocado en crear productos tecnológicos, compartir conocimiento y
          ofrecer soluciones reales mediante software.
        </p>
      </div>

      {/* Tarjetas: 1 columna en celular, 3 desde md (768px) */}
      <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
        {data.map((item) => (
          <li
            key={item.name}
            className="rounded-xl border border-gray-300 p-6 duration-500 hover:-translate-y-1 hover:bg-[#16a34a]/10 dark:border-white/30 dark:hover:bg-[#4ade80]/10"
          >
            {item.icon}
            <h3 className="my-2 font-semibold text-[#14532d] dark:text-[#bbf7d0]">{item.name}</h3>
            <p className="text-sm leading-6 text-gray-600 dark:text-white/80">{item.description}</p>
          </li>
        ))}
      </ul>

      {/* Herramientas: la cuadrícula acomoda tantas columnas como quepan (mín. 88px cada una) */}
      <h4 className="mb-5 mt-12 text-center text-[#16a34a] lg:text-left dark:text-[#4ade80]">Herramientas que utilizo</h4>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-x-3 gap-y-6">
        {TOOLS.map((tool) => (
          <div
            key={tool}
            className="flex flex-col items-center gap-1.5 text-center transition-transform duration-200 hover:scale-110"
          >
            <TechIcon name={tool} className="h-8 w-8" />
            <span className="text-xs font-semibold tracking-wide text-zinc-700 dark:text-zinc-300">{tool}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
