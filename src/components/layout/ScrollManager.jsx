import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '../../lib/scroll'

// Al cambiar de página: si la URL trae #seccion, baja a esa sección; si no, sube al inicio.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const id = hash.replace('#', '')
    if (!id) {
      scrollToSection('top', { immediate: true })
      return undefined
    }
    // Espera un cuadro para que la sección ya esté montada.
    const t = setTimeout(() => scrollToSection(id), 60)
    return () => clearTimeout(t)
  }, [pathname, hash, key])

  return null
}
