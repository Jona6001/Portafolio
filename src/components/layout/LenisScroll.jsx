import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenis } from '../../lib/scroll'

// Scroll suave. Los enlaces a secciones los maneja SectionLink (no el modo "anchors" de Lenis),
// para que funcionen igual desde la portada y desde las páginas de proyecto.
export default function LenisScroll() {
  useEffect(() => {
    // Con "reducir movimiento" activado en el sistema se usa el scroll nativo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    setLenis(lenis)

    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return null
}
