import { Code2, Layout, Store } from 'lucide-react'

const SERVICES = [
  {
    name: 'Desarrollo web',
    icon: Layout,
    description:
      'Sitios web modernos, responsivos y rápidos, enfocados en la experiencia de usuario, el rendimiento y la compatibilidad entre navegadores, con buenas prácticas y estándares actuales.',
  },
  {
    name: 'Aplicaciones web full-stack',
    icon: Code2,
    description:
      'Aplicaciones con React, Next.js, Node.js y NestJS, con bases de datos PostgreSQL, MongoDB o MySQL. Soluciones escalables y seguras, con arquitectura limpia, autenticación y tiempo real.',
  },
  {
    name: 'Sistemas POS y SaaS a la medida',
    icon: Store,
    description:
      'Puntos de venta, inventario y paneles administrativos para negocios: pagos en línea (Stripe, Mercado Pago, CoDi), impresión de tickets, multi-negocio y suscripciones. La experiencia de construir Zuorden, aplicada a tu negocio.',
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="section-container py-16 font-montserrat text-[#14532d] transition-colors duration-500 sm:py-20 dark:text-[#bbf7d0]"
    >
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Servicios que ofrezco</h4>
      <h2 className="mb-12 text-center text-4xl font-semibold sm:text-5xl">Mis servicios</h2>

      {/* Una columna (icono a la izquierda) hasta lg; desde lg, tres tarjetas lado a lado */}
      <ul className="mx-auto grid max-w-3xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-3 lg:gap-6">
        {SERVICES.map(({ name, icon: Icon, description }) => (
          <li
            key={name}
            className="group flex items-start gap-4 rounded-xl border border-gray-300 p-5 duration-500 hover:-translate-y-1 hover:bg-[#16a34a]/10 sm:p-6 lg:flex-col dark:border-white/30 dark:hover:bg-[#4ade80]/10"
          >
            <div className="flex shrink-0 items-center justify-center rounded-full bg-[#16a34a]/10 p-3 transition-colors group-hover:bg-[#4ade80]/20">
              <Icon className="h-7 w-7 text-[#16a34a] sm:h-8 sm:w-8" />
            </div>
            <div className="min-w-0">
              <h3 className="mb-1 text-lg font-semibold transition-colors group-hover:text-[#16a34a] lg:mb-2 dark:group-hover:text-[#4ade80]">
                {name}
              </h3>
              <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-300">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
