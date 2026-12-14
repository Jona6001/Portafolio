// Instancia compartida de Lenis (scroll suave) y utilidades de scroll.
let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

export const getLenis = () => lenis

// Altura de la barra de navegación fija, para que la sección no quede debajo.
const NAV_OFFSET = -90

export function scrollToSection(id, { immediate = false } = {}) {
  if (id === 'top') {
    if (lenis) lenis.scrollTo(0, { immediate })
    else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  if (lenis) {
    // Lenis mide el alto de la página con 250 ms de retraso. Al venir de una página de
    // proyecto (más corta), aún usaría ese alto y se quedaría antes de llegar a la sección.
    lenis.resize()
    lenis.scrollTo(el, { offset: NAV_OFFSET, immediate })
  }
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET, behavior: immediate ? 'auto' : 'smooth' })
  return true
}

// Bloquea el scroll de la página (para modales).
export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
