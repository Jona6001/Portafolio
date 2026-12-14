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
    <section
      id="about"
      className="w-full px-[6%] py-14 font-montserrat text-[#14532d] lg:px-[12%] dark:text-[#bbf7d0]"
    >
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Introducción</h4>
      <h2 className="mb-12 text-center text-4xl font-semibold sm:text-5xl">Sobre mí</h2>

      <div className="my-5 flex w-full flex-col items-center gap-16 lg:flex-row lg:gap-20">
        {/* Foto con sello giratorio */}
        <div className="relative mx-auto max-w-max">
          <img
            src="/assets/profile/Jona2.jpg"
            alt={profile.name}
            className="w-56 max-w-none rounded-3xl border-4 border-white sm:w-80"
          />
          <div className="absolute bottom-0 right-0 flex h-28 w-28 translate-x-1/4 translate-y-1/3 items-center justify-center rounded-full border-4 border-[#16a34a]/10 bg-white shadow-[0_4px_55px_rgba(22,197,94,0.2)] sm:h-40 sm:w-40 dark:border-[#4ade80]/30 dark:bg-[#53ED6F]">
            <div className="relative flex h-24 w-24 items-center justify-center sm:h-32 sm:w-32">
              <svg viewBox="0 0 100 100" className="h-24 w-24 animate-spin_slow sm:h-32 sm:w-32" aria-hidden="true">
                <defs>
                  <path id="circlePath" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                </defs>
                <text fontSize="10.6" fill="#000000" fontWeight="bold">
                  <textPath href="#circlePath" startOffset="0">
                    FULL-STACK • DEVELOPER • FULL-STACK - - -
                  </textPath>
                </text>
              </svg>
              <AiOutlineCoffee className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-[#5E1EBD]" />
            </div>
          </div>
        </div>

        {/* Descripción */}
        <div className="flex-1">
          <p className="mb-10 max-w-2xl leading-8 text-[#166534]/80 dark:text-[#bbf7d0]/80">
            Soy <span className="font-semibold text-[#16a34a] dark:text-[#4ade80]">{profile.name}</span>, desarrollador de
            páginas y aplicaciones web de {profile.location}. Inicié en la programación a principios de 2021 creando
            proyectos con JavaScript, React, Node.js y Python. Hoy desarrollo sistemas completos, del frontend a la base de
            datos. También soy creador y desarrollador de{' '}
            <a
              href={profile.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#16a34a] hover:underline"
            >
              {profile.studio.name}
            </a>
            , un proyecto junto a compañeros del desarrollo enfocado en crear productos tecnológicos, compartir
            conocimiento y ofrecer soluciones reales mediante software.
          </p>

          <ul className="grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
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

          <h4 className="mb-4 mt-8 text-[#16a34a] dark:text-[#4ade80]">Herramientas que utilizo</h4>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
            {TOOLS.map((tool) => (
              <div
                key={tool}
                className="flex flex-col items-center gap-1 text-center transition-transform duration-200 hover:scale-110"
              >
                <TechIcon name={tool} className="h-7 w-7" />
                <span className="text-xs font-semibold tracking-wide text-zinc-700 dark:text-zinc-300">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
