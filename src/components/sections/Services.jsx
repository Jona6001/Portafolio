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

      {/* Apilado hasta lg; desde lg, texto e imagen lado a lado */}
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
        <div className="flex w-full max-w-3xl flex-col gap-8 lg:max-w-none lg:flex-1">
          {SERVICES.map(({ name, icon: Icon, description }) => (
            <div key={name} className="group flex items-start gap-4 transition-transform duration-500 hover:-translate-y-1">
              <div className="flex shrink-0 items-center justify-center rounded-full bg-[#16a34a]/10 p-3 transition-colors group-hover:bg-[#4ade80]/20">
                <Icon className="h-7 w-7 text-[#16a34a] sm:h-8 sm:w-8" />
              </div>
              <div className="min-w-0">
                <h3 className="mb-1 text-lg font-semibold transition-colors group-hover:text-[#16a34a] dark:group-hover:text-[#4ade80]">
                  {name}
                </h3>
                <p className="text-[15px] leading-7 text-gray-600 sm:text-base sm:leading-8 dark:text-gray-300">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <img
          src="/assets/illustrations/img-service.png"
          alt="Ilustración de desarrollo web"
          className="w-full max-w-xs select-none rounded-xl sm:max-w-sm lg:w-[38%] lg:max-w-md"
        />
      </div>
    </section>
  )
}
