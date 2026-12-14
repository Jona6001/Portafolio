import { ImageOff } from 'lucide-react'

const hostOf = (url) => {
  try {
    return new URL(url).host
  } catch {
    return null
  }
}

function Placeholder({ label }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#16a34a]/20 to-[#4ade80]/10 text-[#166534] dark:text-[#bbf7d0]">
      <ImageOff className="h-8 w-8 opacity-60" aria-hidden="true" />
      <span className="text-sm opacity-80">{label ?? 'Sin vista previa'}</span>
    </div>
  )
}

// Captura de escritorio dentro de una ventana de navegador.
//   aspect: clase de proporción del área de la imagen, o null para respetar la proporción de la captura.
//   fit:    'cover' recorta para llenar (tarjetas); 'contain' muestra la captura completa.
export function BrowserFrame({ src, alt, url, className = '', aspect = 'aspect-[16/10]', fit = 'cover', loading = 'lazy' }) {
  const host = url ? hostOf(url) : null
  return (
    <div
      className={`overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#1a0b2e] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-3 py-2 dark:border-white/10 dark:bg-white/5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate rounded-md bg-white px-3 py-0.5 text-xs leading-5 text-gray-500 dark:bg-white/10 dark:text-gray-300">
          {host ?? 'vista previa'}
        </span>
      </div>
      {aspect === null ? (
        src ? <img src={src} alt={alt} loading={loading} className="block h-auto w-full" /> : <div className="aspect-[16/10]"><Placeholder /></div>
      ) : (
        <div className={`${aspect} w-full overflow-hidden ${fit === 'contain' ? 'bg-gray-50 dark:bg-black/30' : ''}`}>
          {src ? (
            <img
              src={src}
              alt={alt}
              loading={loading}
              className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover object-top'}`}
            />
          ) : (
            <Placeholder />
          )}
        </div>
      )}
    </div>
  )
}

// Captura móvil dentro de un marco de celular.
export function PhoneFrame({ src, alt, className = '', loading = 'lazy' }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.75rem] border-[6px] border-zinc-900 bg-zinc-900 shadow-xl dark:border-zinc-700 ${className}`}
    >
      <div className="aspect-[390/844] w-full overflow-hidden rounded-[1.25rem] bg-black">
        {src ? (
          <img src={src} alt={alt} loading={loading} className="h-full w-full object-cover object-top" />
        ) : (
          <Placeholder />
        )}
      </div>
    </div>
  )
}
