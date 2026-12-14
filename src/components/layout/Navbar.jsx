import { useEffect, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import SectionLink from '../ui/SectionLink'
import { profile } from '../../data/profile'

const LINKS = [
  { id: 'top', label: 'Inicio' },
  { id: 'about', label: 'Sobre mí' },
  { id: 'services', label: 'Servicios' },
  { id: 'work', label: 'Proyectos' },
  { id: 'contact', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // El tema inicial lo pone un script en index.html (evita el parpadeo); aquí solo se alterna.
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle('dark')
    localStorage.theme = dark ? 'dark' : 'light'
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed z-50 flex w-full items-center justify-between px-5 py-2 font-montserrat transition-colors duration-300 lg:px-8 xl:px-[8%] ${
        scrolled ? 'bg-white/60 shadow-sm backdrop-blur-lg dark:bg-darkTheme/80 dark:shadow-white/10' : ''
      }`}
    >
      <SectionLink to="top" aria-label="Ir al inicio">
        <img src="/assets/brand/logoMR.png" alt="MakitReal Devs" className="mr-10 w-28 cursor-pointer" />
      </SectionLink>

      <ul
        className={`hidden items-center gap-6 rounded-full px-12 py-3 transition-colors md:flex lg:gap-8 ${
          scrolled ? '' : 'bg-white/50 shadow-sm dark:border dark:border-white/30 dark:bg-transparent'
        }`}
      >
        {LINKS.map((l) => (
          <li key={l.id}>
            <SectionLink to={l.id} className="transition hover:text-[#16a34a] dark:hover:text-[#4ade80]">
              {l.label}
            </SectionLink>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mi GitHub"
          title={`GitHub: ${profile.githubUser}`}
          className="transition hover:text-[#16a34a] dark:hover:text-[#4ade80]"
        >
          <FaGithub className="h-6 w-6" />
        </a>

        <button type="button" onClick={toggleTheme} aria-label="Cambiar tema claro u oscuro">
          <img src="/assets/icons/moon_icon.png" alt="" className="w-5 dark:hidden" />
          <img src="/assets/icons/sun_icon.png" alt="" className="hidden w-5 dark:block" />
        </button>

        <SectionLink
          to="contact"
          className="ml-2 hidden items-center gap-3 rounded-full border border-gray-300 px-8 py-1.5 hover:bg-slate-100/70 lg:flex dark:border-white/30 dark:hover:bg-darkHover"
        >
          Contactar
          <img src="/assets/icons/arrow-icon.png" alt="" className="w-3 dark:hidden" />
          <img src="/assets/icons/arrow-icon-dark.png" alt="" className="hidden w-3 dark:block" />
        </SectionLink>

        <button type="button" className="ml-1 block md:hidden" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
          <img src="/assets/icons/menu-black.png" alt="" className="w-6 dark:hidden" />
          <img src="/assets/icons/menu-white.png" alt="" className="hidden w-6 dark:block" />
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity md:hidden ${menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <ul
        className={`fixed bottom-0 right-0 top-0 z-50 flex h-screen w-64 flex-col gap-5 bg-[#f0fdf4] px-10 py-20 font-montserrat transition-transform duration-500 md:hidden dark:bg-darkHover dark:text-white ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button type="button" className="absolute right-6 top-6" onClick={closeMenu} aria-label="Cerrar menú">
          <img src="/assets/icons/close-black.png" alt="" className="w-5 dark:hidden" />
          <img src="/assets/icons/close-white.png" alt="" className="hidden w-5 dark:block" />
        </button>
        {LINKS.map((l) => (
          <li key={l.id}>
            <SectionLink to={l.id} onClick={closeMenu}>
              {l.label}
            </SectionLink>
          </li>
        ))}
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2" onClick={closeMenu}>
            <FaGithub className="h-5 w-5" /> GitHub
          </a>
        </li>
      </ul>
    </nav>
  )
}
