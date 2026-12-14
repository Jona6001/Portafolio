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
      className="w-full px-[6%] py-20 font-montserrat text-[#14532d] transition-colors duration-500 lg:px-[12%] dark:text-[#bbf7d0]"
    >
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">Servicios que ofrezco</h4>
      <h2 className="mb-12 text-center text-4xl font-semibold sm:text-5xl">Mis servicios</h2>

      <div className="flex flex-col items-center justify-center gap-10 md:flex-row">
        <div className="flex w-full max-w-xl flex-col gap-8">
          {SERVICES.map(({ name, icon: Icon, description }) => (
            <div key={name} className="group flex items-start gap-4 transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-center justify-center rounded-full bg-[#16a34a]/10 p-3 transition-colors group-hover:bg-[#4ade80]/20">
                <Icon className="h-8 w-8 text-[#16a34a]" />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold transition-colors group-hover:text-[#16a34a] dark:group-hover:text-[#4ade80]">
                  {name}
                </h3>
                <p className="text-base leading-8 text-gray-600 dark:text-gray-300">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <img
          src="/assets/illustrations/img-service.png"
          alt="Ilustración de desarrollo web"
          className="w-full max-w-md select-none rounded-xl md:max-w-lg"
        />
      </div>
    </section>
  )
}
