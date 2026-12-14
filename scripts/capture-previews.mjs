// Genera las capturas de vista previa de los proyectos con demo publico.
//
//   npm run previews                 -> todas
//   npm run previews -- sunplus      -> solo las de un proyecto (por slug)
//
// Usa el Chrome instalado en el equipo (puppeteer-core no descarga navegador).
// Si Chrome esta en otra ruta: CHROME_PATH="C:/ruta/chrome.exe" npm run previews
//
// Las imagenes se guardan en public/assets/projects/<slug>/<nombre>.webp.
// Revisa cada captura antes de usarla en src/data/projects.js: si un demo
// estaba caido o sin backend, la captura sale con error.

import { mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'projects')

const DESKTOP = { width: 1440, height: 900, deviceScaleFactor: 1 }
const MOBILE = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }

// La tienda (tienda-en-linea) y Ojo de Dios no tienen demo publico: sus capturas se
// tomaron levantando cada proyecto en local (next dev) y apuntando aqui a localhost.
//
// waitMs: espera extra despues de que la red queda inactiva (apps Flutter o con animaciones).
const TARGETS = [
  { slug: 'zuorden', name: 'landing', url: 'https://zuorden.com', viewport: DESKTOP, waitMs: 2500 },
  { slug: 'zuorden', name: 'landing-movil', url: 'https://zuorden.com', viewport: MOBILE, waitMs: 2500 },

  { slug: 'hackaton-pey', name: 'inicio', url: 'https://hackaton-pey-mexico.vercel.app', viewport: DESKTOP, waitMs: 2000 },
  { slug: 'hackaton-pey', name: 'menu', url: 'https://hackaton-pey-mexico.vercel.app/menu?mesa=1', viewport: DESKTOP, waitMs: 3000 },
  { slug: 'hackaton-pey', name: 'menu-movil', url: 'https://hackaton-pey-mexico.vercel.app/menu?mesa=1', viewport: MOBILE, waitMs: 3000 },

  // SunPlus es Flutter con layout movil: en escritorio sale angosto, solo se captura en movil.
  { slug: 'sunplus', name: 'inicio-movil', url: 'https://sunplus-frontend.vercel.app', viewport: MOBILE, waitMs: 9000 },
]

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean)
  const found = candidates.find((p) => existsSync(p))
  if (!found) throw new Error('No encontre Chrome. Define CHROME_PATH con la ruta del ejecutable.')
  return found
}

const only = process.argv[2]
const targets = only ? TARGETS.filter((t) => t.slug === only) : TARGETS
if (targets.length === 0) {
  console.error(`No hay capturas para "${only}". Slugs: ${[...new Set(TARGETS.map((t) => t.slug))].join(', ')}`)
  process.exit(1)
}

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: ['--hide-scrollbars', '--lang=es-MX'],
})

let failed = 0
for (const t of targets) {
  const page = await browser.newPage()
  try {
    await page.setViewport(t.viewport)
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(t.url, { waitUntil: 'networkidle2', timeout: 60_000 })
    await new Promise((r) => setTimeout(r, t.waitMs ?? 1500))

    const dir = path.join(OUT_DIR, t.slug)
    await mkdir(dir, { recursive: true })
    const file = path.join(dir, `${t.name}.webp`)
    await page.screenshot({ path: file, type: 'webp', quality: 82 })
    console.log(`ok    ${path.relative(ROOT, file)}`)
  } catch (err) {
    failed++
    console.error(`error ${t.slug}/${t.name}: ${err.message}`)
  } finally {
    await page.close()
  }
}

await browser.close()
process.exit(failed ? 1 : 0)
