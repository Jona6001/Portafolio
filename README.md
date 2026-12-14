# Portafolio · Jonathan Rios

Portafolio personal de Jonathan Rios, desarrollador full-stack en Durango, México.
Muestra mis proyectos (Zuorden, Zuorden × Pey, SunPlus y otros), cada uno con su propia página de detalle,
capturas, stack y enlaces a la demo y al código.

- Sitio: <https://portafolio-alpha-ten-94.vercel.app>
- GitHub: <https://github.com/Jona6001>

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · Lenis (scroll suave) · lucide-react y react-icons.
El formulario de contacto usa Web3Forms.

## Scripts

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run build      # build de producción en dist/
npm run preview    # sirve dist/ en local
npm run lint       # ESLint
npm run previews   # regenera las capturas de los demos públicos (ver abajo)
```

Variables de entorno (`.env`, no se sube a git):

```
VITE_WEB3FORMS_KEY=...   # access key de Web3Forms para el formulario de contacto
```

## Estructura

```
├── public/
│   ├── favicon.png
│   └── assets/
│       ├── brand/           logo de MakitReal Devs
│       ├── icons/           iconos de la interfaz (tema, menú, flechas, correo)
│       ├── profile/         fotos de perfil
│       └── projects/<slug>/ capturas de cada proyecto
├── scripts/
│   └── capture-previews.mjs   genera capturas con el Chrome instalado
├── src/
│   ├── App.jsx              rutas: /, /proyectos/:slug y 404
│   ├── data/
│   │   ├── projects.js      todos los proyectos (fuente única)
│   │   └── profile.js       nombre, correo, GitHub, Instagram
│   ├── pages/               Home, ProjectDetail, NotFound
│   ├── components/
│   │   ├── layout/          Navbar, Footer, LenisScroll, ScrollManager
│   │   ├── sections/        Hero, About, Services, Work, Contact
│   │   └── ui/              ProjectCard, DeviceFrame, Gallery, TechBadge, SectionLink
│   └── lib/scroll.js        scroll suave compartido (Lenis) y scroll a secciones
├── vercel.json              build en dist/ y reescritura de rutas a index.html
└── vite.config.js
```

## Agregar un proyecto

1. Crea la carpeta `public/assets/projects/<slug>/` con sus capturas (`.webp` o `.png`).
2. Agrega un objeto a `src/data/projects.js`. El orden del arreglo es el orden en la página.
   Los campos están documentados al inicio de ese archivo.
3. Su página queda en `/proyectos/<slug>` sin tocar nada más.

Si usas una tecnología nueva en `stack`, agrega su icono en `src/components/ui/TechBadge.jsx`
(si no está, se muestra con un icono genérico).

## Capturas de vista previa

`npm run previews` abre cada demo público con el Chrome del equipo (vía `puppeteer-core`, que no descarga
navegador) y guarda capturas de escritorio (1440×900) y celular (390×844) en `public/assets/projects/<slug>/`.

```bash
npm run previews               # todas
npm run previews -- sunplus    # solo un proyecto
CHROME_PATH="C:/ruta/chrome.exe" npm run previews   # si Chrome está en otra ruta
```

Revisa cada captura antes de usarla: si un demo estaba caído, la captura sale con el error.
Los proyectos sin demo público (Natura-Skin y Ojo de Dios) se capturaron levantándolos en local con `next dev`.

## Despliegue

Vercel compila el proyecto en cada push a `main` (`npm run build` → `dist/`). `vercel.json` reescribe cualquier
ruta a `index.html` para que las páginas `/proyectos/<slug>` funcionen al recargar o al abrirse desde un enlace.
