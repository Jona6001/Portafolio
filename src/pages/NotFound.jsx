import { Link } from 'react-router-dom'
import SectionLink from '../components/ui/SectionLink'

export default function NotFound() {
  return (
    <main className="section-container flex min-h-[70svh] flex-col items-center justify-center gap-4 pt-24 text-center font-montserrat text-[#14532d] dark:text-[#bbf7d0]">
      <p className="text-6xl font-bold text-[#16a34a] dark:text-[#4ade80]">404</p>
      <h1 className="text-2xl font-semibold">Esta página no existe</h1>
      <p className="max-w-md text-zinc-600 dark:text-zinc-300">
        Puede que el enlace esté mal escrito o que el proyecto haya cambiado de dirección.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-[#16a34a] px-6 py-2 font-semibold text-white transition hover:bg-[#166534]">
          Ir al inicio
        </Link>
        <SectionLink
          to="work"
          className="inline-flex min-h-11 items-center rounded-full border border-[#16a34a] px-6 py-2 font-semibold text-[#16a34a] transition hover:bg-[#16a34a]/10 dark:border-[#4ade80]/40 dark:text-[#bbf7d0]"
        >
          Ver proyectos
        </SectionLink>
      </div>
    </main>
  )
}
