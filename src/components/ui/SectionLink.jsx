import { Link, useLocation } from 'react-router-dom'
import { scrollToSection } from '../../lib/scroll'

// Enlace a una sección de la portada (#about, #work...).
// En la portada hace scroll suave; desde otra página navega a /#seccion.
export default function SectionLink({ to, onClick, children, ...props }) {
  const { pathname } = useLocation()

  const handleClick = (e) => {
    onClick?.(e)
    if (pathname === '/') {
      e.preventDefault()
      scrollToSection(to)
      // Conserva el estado de React Router y solo cambia el #hash de la URL.
      window.history.replaceState(window.history.state, '', to === 'top' ? '/' : `/#${to}`)
    }
  }

  return (
    <Link to={to === 'top' ? '/' : `/#${to}`} onClick={handleClick} {...props}>
      {children}
    </Link>
  )
}
