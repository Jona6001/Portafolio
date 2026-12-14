import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { BrowserFrame, PhoneFrame } from './DeviceFrame'
import { lockScroll } from '../../lib/scroll'

// Galería de capturas: las de escritorio en marco de navegador y las móviles en marco de celular.
// Al hacer clic se abre en grande (lightbox): flechas, teclado (← → Esc) y deslizar con el dedo.
export default function Gallery({ items, title, url }) {
  const [open, setOpen] = useState(null)
  const total = items.length

  const touchX = useRef(null)
  const close = useCallback(() => setOpen(null), [])
  const move = useCallback((step) => setOpen((i) => (i === null ? i : (i + step + total) % total)), [total])

  useEffect(() => {
    if (open === null) return undefined
    lockScroll(true)
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, close, move])

  const desktop = items.map((item, i) => ({ ...item, i })).filter((it) => it.device !== 'mobile')
  const mobile = items.map((item, i) => ({ ...item, i })).filter((it) => it.device === 'mobile')
  const current = open === null ? null : items[open]

  // Deslizar a izquierda/derecha (más de 50px) cambia de captura.
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1)
  }

  return (
    <>
      {desktop.length > 0 && (
        <div className="gap-6 sm:columns-2">
          {desktop.map((it) => (
            <figure key={it.src} className="group mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(it.i)}
                className="block w-full text-left"
                aria-label={`Ampliar: ${it.caption}`}
              >
                <BrowserFrame
                  src={it.src}
                  alt={it.caption}
                  url={url}
                  aspect={null}
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                />
              </button>
              <figcaption className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {mobile.length > 0 && (
        <div className={`flex flex-wrap justify-center gap-8 ${desktop.length ? 'mt-10' : ''}`}>
          {mobile.map((it) => (
            <figure key={it.src} className="group w-[min(220px,60vw)] sm:w-[230px]">
              <button
                type="button"
                onClick={() => setOpen(it.i)}
                className="block w-full"
                aria-label={`Ampliar: ${it.caption}`}
              >
                <PhoneFrame src={it.src} alt={it.caption} className="transition-transform duration-300 group-hover:-translate-y-1" />
              </button>
              <figcaption className="mt-3 text-center text-sm text-zinc-600 dark:text-zinc-400">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title}: ${current.caption}`}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 px-3 py-16 backdrop-blur-sm sm:px-16"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Cerrar"
          >
            <X className="h-6 w-6" />
          </button>

          <img
            src={current.src}
            alt={current.caption}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[78dvh] max-w-full rounded-lg object-contain shadow-2xl ${current.device === 'mobile' ? '' : 'sm:max-w-[92vw]'}`}
          />
          <p className="mt-4 text-center text-sm text-white/80">
            {current.caption} · {open + 1} / {total}
          </p>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  move(-1)
                }}
                className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:bottom-auto sm:left-3 sm:top-1/2 sm:-translate-y-1/2"
                aria-label="Anterior"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  move(1)
                }}
                className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:bottom-auto sm:right-3 sm:top-1/2 sm:-translate-y-1/2"
                aria-label="Siguiente"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
