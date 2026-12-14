import { useEffect, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import SectionLink from '../ui/SectionLink'
import { profile } from '../../data/profile'
import { lockScroll } from '../../lib/scroll'

const LINKS = [
  { id: 'top', label: 'Inicio' },
  { id: 'about', label: 'Sobre mí' },
  { id: 'services', label: 'Servicios' },
  { id: 'work', label: 'Proyectos' },
  { id: 'contact', label: 'Contacto' },
]

// Botón redondo de 44 px: área de toque cómoda en celular y tablet.
const iconButton =
  'flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menú móvil abierto: bloquea el scroll de fondo y se cierra con Esc
  // o si la pantalla crece al tamaño de escritorio (p. ej. al girar la tablet).
  useEffect(() => {
    if (!menuOpen) return undefined
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = () => desktop.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  // El tema inicial lo pone un script en index.html (evita el parpadeo); aquí solo se alterna.
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle('dark')
    localStorage.theme = dark ? 'dark' : 'light'
  }

  // Desbloquea el scroll en el mismo toque, antes de que el enlace haga scroll a su sección:
  // con Lenis detenido, scrollTo se ignora y el enlace solo cerraría el menú.
  const closeMenu = () => {
    lockScroll(false)
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 font-montserrat transition-colors duration-300 ${
          scrolled ? 'bg-white/70 shadow-sm backdrop-blur-lg dark:bg-darkTheme/80 dark:shadow-white/10' : ''
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4 py-2">
          <SectionLink to="top" aria-label="Ir al inicio" className="shrink-0">
            <img src="/assets/brand/logoMR.webp" alt="MakitReal Devs" className="h-10 w-auto sm:h-11" />
          </SectionLink>
  
          <ul
            className={`hidden items-center rounded-full px-3 py-1 transition-colors md:flex lg:px-6 ${
              scrolled ? '' : 'bg-white/50 shadow-sm dark:border dark:border-white/30 dark:bg-transparent'
            }`}
          >
            {LINKS.map((l) => (
              <li key={l.id}>
                <SectionLink
                  to={l.id}
                  className="block rounded-full px-3 py-2 text-[15px] transition hover:text-[#16a34a] lg:px-4 dark:hover:text-[#4ade80]"
                >
                  {l.label}
                </SectionLink>
              </li>
            ))}
          </ul>
  
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mi GitHub"
              title={`GitHub: ${profile.githubUser}`}
              className={`${iconButton} hover:text-[#16a34a] dark:hover:text-[#4ade80]`}
            >
              <FaGithub className="h-6 w-6" />
            </a>
  
            <button type="button" onClick={toggleTheme} aria-label="Cambiar tema claro u oscuro" className={iconButton}>
              <img src="/assets/icons/moon_icon.png" alt="" className="w-5 dark:hidden" />
              <img src="/assets/icons/sun_icon.png" alt="" className="hidden w-5 dark:block" />
            </button>
  
            <SectionLink
              to="contact"
              className="ml-2 hidden items-center gap-3 rounded-full border border-gray-300 px-6 py-2 hover:bg-slate-100/70 lg:flex xl:px-8 dark:border-white/30 dark:hover:bg-darkHover"
            >
              Contactar
              <img src="/assets/icons/arrow-icon.png" alt="" className="w-3 dark:hidden" />
              <img src="/assets/icons/arrow-icon-dark.png" alt="" className="hidden w-3 dark:block" />
            </SectionLink>
  
            <button
              type="button"
              className={`${iconButton} md:hidden`}
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
            >
              <img src="/assets/icons/menu-black.png" alt="" className="w-6 dark:hidden" />
              <img src="/assets/icons/menu-white.png" alt="" className="hidden w-6 dark:block" />
            </button>
          </div>
        </div>
      </nav>

      {/* Menú móvil: va fuera del <nav>. El nav lleva backdrop-blur al hacer scroll, y eso
          convierte al nav en la referencia de sus hijos `fixed`: el fondo y el panel
          quedarían atrapados en los 60 px de la barra en vez de cubrir la pantalla. */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity md:hidden ${menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div
        id="menu-movil"
        data-lenis-prevent
        className={`fixed bottom-0 right-0 top-0 z-[70] flex h-dvh w-72 max-w-[85vw] flex-col overflow-y-auto bg-[#f0fdf4] px-6 pb-8 pt-20 font-montserrat shadow-2xl transition-[transform,visibility] duration-500 md:hidden dark:bg-darkHover dark:text-white ${
          menuOpen ? 'translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <button type="button" className={`${iconButton} absolute right-4 top-4`} onClick={closeMenu} aria-label="Cerrar menú">
          <img src="/assets/icons/close-black.png" alt="" className="w-5 dark:hidden" />
          <img src="/assets/icons/close-white.png" alt="" className="hidden w-5 dark:block" />
        </button>
        <ul className="flex flex-col gap-1">
          {LINKS.map((l) => (
            <li key={l.id}>
              <SectionLink
                to={l.id}
                onClick={closeMenu}
                className="block rounded-xl px-4 py-3 text-lg transition hover:bg-[#16a34a]/10 dark:hover:bg-white/10"
              >
                {l.label}
              </SectionLink>
            </li>
          ))}
          <li className="mt-2 border-t border-black/10 pt-3 dark:border-white/15">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-lg transition hover:bg-[#16a34a]/10 dark:hover:bg-white/10"
              onClick={closeMenu}
            >
              <FaGithub className="h-5 w-5" /> GitHub
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
