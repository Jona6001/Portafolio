// Fuente única de los proyectos del portafolio.
//
// Para agregar uno:
//   1. Crea public/assets/projects/<slug>/ con sus capturas (webp o png).
//   2. Agrega un objeto a este arreglo. El orden del arreglo es el orden en la página.
//
// Campos:
//   slug         URL de su página: /proyectos/<slug>
//   featured     true = tarjeta grande al inicio de la sección (usar solo en uno)
//   cover        imagen de la tarjeta (ruta desde /public)
//   gallery      capturas de su página; device 'mobile' se muestra en marco de celular
//   links.demo   demo pública (null si no hay)
//   links.repo   repositorio público (null si es privado o no existe)
//   links.private true = muestra "Código privado" en lugar del botón de GitHub
//   stack        nombres de tecnologías (los iconos están en components/ui/TechBadge.jsx)

const img = (slug, file) => `/assets/projects/${slug}/${file}`

export const projects = [
  {
    slug: 'zuorden',
    title: 'Zuorden',
    tagline: 'Punto de venta en la nube para restaurantes: pedidos, cocina, mesas y clientes en una sola app.',
    category: 'Producto propio',
    year: '2026',
    role: 'Fundador y desarrollador full-stack · MakitReal Devs',
    featured: true,
    cover: img('zuorden', 'landing.webp'),
    gallery: [
      { src: img('zuorden', 'landing.webp'), caption: 'Landing de zuorden.com' },
      { src: img('zuorden', 'pedidos.webp'), caption: 'Punto de venta: pedido en curso y tablero de pedidos' },
      { src: img('zuorden', 'panel.webp'), caption: 'Panel de administración con ventas del día' },
      { src: img('zuorden', 'cocina.webp'), caption: 'Tablero de cocina en tiempo real' },
      { src: img('zuorden', 'inventario.webp'), caption: 'Inventario, categorías y extras' },
      { src: img('zuorden', 'promociones.webp'), caption: 'Promociones automáticas' },
      { src: img('zuorden', 'dispositivos.webp'), caption: 'Funciona en computadora, tablet y celular' },
      { src: img('zuorden', 'landing-movil.webp'), caption: 'Landing en celular', device: 'mobile' },
    ],
    description: [
      'Zuorden es un sistema POS multi-tenant para negocios de comida: restaurantes, cafeterías, taquerías, food trucks y cocinas fantasma. Junta en una sola app la caja, la comanda de cocina, el plano de mesas, el menú para el cliente y las cuentas del día. Funciona en el navegador, sin instalar nada.',
      'Todo pasa en tiempo real. Lo que un cliente pide desde el QR de su mesa llega a cocina al instante, y lo que cobra un cajero aparece en ese momento en el panel del dueño. Cada negocio es un tenant aislado, con su propio equipo, menú, inventario y suscripción.',
    ],
    highlights: [
      'Diseñé y desarrollé la plataforma completa, frontend y backend, y está en producción en zuorden.com.',
      'Pedidos y cocina en tiempo real con Socket.io: tablero pendiente → en proceso → listo, por área de preparación.',
      'Menú QR por mesa con pago en línea vía Mercado Pago (OAuth por negocio) y suscripción de la plataforma con Stripe.',
      'Plano de mesas editable, cuentas divididas, monedero de clientes frecuentes, reservaciones y página pública por negocio.',
      'Los precios y descuentos se recalculan en el servidor; el navegador nunca decide cuánto se cobra.',
      'Impresión de tickets ESC/POS por WebUSB y Bluetooth, directo desde el navegador.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'NestJS', 'TypeORM', 'PostgreSQL', 'Supabase', 'Socket.io', 'Stripe', 'Mercado Pago', 'Cloudinary'],
    links: { demo: 'https://zuorden.com', repo: null, private: true },
  },
  {
    slug: 'hackaton-pey',
    title: 'Zuorden × Pey',
    tagline: 'Cobro CoDi en la mesa: el comensal pide con QR y la orden se marca pagada sola. Demo para el Hackatón México 2026.',
    category: 'Hackatón',
    year: '2026',
    role: 'Desarrollador full-stack',
    cover: img('hackaton-pey', 'inicio.webp'),
    gallery: [
      { src: img('hackaton-pey', 'inicio.webp'), caption: 'Inicio: entrar como comensal o como staff' },
      { src: img('hackaton-pey', 'menu.webp'), caption: 'Menú de la mesa' },
      { src: img('hackaton-pey', 'menu-movil.webp'), caption: 'Menú desde el celular del comensal', device: 'mobile' },
    ],
    description: [
      'Demo para el Hackatón México (SpaceXAI · Pey · AIBM), en la ruta "negocios que cobran y entregan". El comensal escanea el QR de su mesa, pide desde el menú y la orden aparece en el tablero de cocina.',
      'La orden se cobra con CoDi a través de la API de Pey: llega una solicitud de cobro al celular del cliente, se muestra un QR CoDi en pantalla, o se paga con tarjeta mediante un link de Pey. Cuando Pey confirma el pago, la orden cambia sola a "Pagado" en cocina y en el celular del cliente, y se genera el ticket con el folio CoDi.',
    ],
    highlights: [
      'Integré la API productiva de Pey: push CoDi al celular, QR CoDi y link de pago con tarjeta.',
      'Monitor que consulta el estado del cobro cada 3 s y actualiza la orden una sola vez, sin avisos duplicados.',
      'Montos calculados solo en el servidor, tope por cobro y límites de uso para que nadie mande cobros a celulares ajenos.',
      'Base de demo con Docker para probarlo en local sin API key ni base externa.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Socket.io', 'Docker', 'API Pey (CoDi)'],
    links: { demo: 'https://hackaton-pey-mexico.vercel.app', repo: 'https://github.com/Jona6001/hackaton_pey_mexico' },
  },
  {
    slug: 'sunplus',
    title: 'SunPlus',
    tagline: 'App de películas y cine: tráileres, cartelera, selección de asientos, dulcería y boleto con QR.',
    category: 'Universidad',
    year: '2026',
    role: 'Desarrollador full-stack',
    cover: img('sunplus', 'inicio-movil.webp'),
    coverDevice: 'mobile',
    gallery: [
      { src: img('sunplus', 'inicio-movil.webp'), caption: 'Inicio: tendencias y películas completas', device: 'mobile' },
    ],
    description: [
      'SunPlus es una app de películas hecha en Flutter que corre en Android, iOS y el navegador. Los datos de películas vienen de TMDB a través de un backend propio en Express, que guarda el token para que nunca quede dentro de la app.',
      'Además de explorar películas, simula la experiencia completa de ir al cine: cartelera por día, formato e idioma, selección de asientos en el mapa de la sala, dulcería con carrito y compra con boleto digital y código QR.',
    ],
    highlights: [
      'Inicio con tendencias, populares, mejor valoradas, en cines y próximamente; búsqueda con scroll infinito y exploración por género.',
      'Reproductor propio para películas con licencia libre (Blender Foundation) y tráileres de YouTube para el resto.',
      'Login con Supabase Auth, historial con "Continuar viendo" y reseñas con estrellas protegidas con RLS.',
      'Asientos vendidos guardados en Supabase; backend en Railway, web en Vercel y APK compilada con GitHub Actions.',
    ],
    stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'TypeScript', 'Supabase', 'TMDB'],
    links: { demo: 'https://sunplus-frontend.vercel.app', repo: 'https://github.com/Jona6001/sunplus' },
  },
  {
    slug: 'tienda-en-linea',
    title: 'Natura-Skin by Aza',
    tagline: 'Tienda en línea de maquillaje con protección solar: catálogo, carrito y checkout.',
    category: 'Cliente',
    year: '2026',
    role: 'Desarrollador frontend',
    cover: img('tienda-en-linea', 'inicio.webp'),
    gallery: [
      { src: img('tienda-en-linea', 'inicio.webp'), caption: 'Portada con envíos y categorías' },
      { src: img('tienda-en-linea', 'catalogo.webp'), caption: 'Catálogo con filtros por categoría' },
      { src: img('tienda-en-linea', 'inicio-movil.webp'), caption: 'Portada en celular', device: 'mobile' },
    ],
    description: [
      'Prototipo de tienda en línea para un negocio de belleza: protectores solares, bases y polvos con filtro UV, labiales con FPS y cuidado personal. 36 productos en 7 categorías, con precios en pesos y envío a todo México.',
      'El recorrido de compra está completo: portada, catálogo filtrable y paginado, detalle de producto con galería, carrito editable con cálculo de envío, checkout y acuse del pedido.',
    ],
    highlights: [
      'Construida con Next.js 15 (App Router) y Tailwind CSS 4, con rutas de catálogo, producto, carrito, checkout y pedido.',
      'Carrito con React Context persistido en localStorage.',
      'Reglas de envío: costo fijo, envío gratis desde cierto monto y entrega estimada.',
      'Diseño responsivo pensado primero para el celular.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    links: { demo: null, repo: 'https://github.com/Jona6001/ventaDanielGarcia_Frontend' },
  },
  {
    slug: 'ojo-de-dios',
    title: 'Ojo de Dios Abarrotero',
    tagline: 'Punto de venta e inventario para tiendas de abarrotes, con lector de códigos, ticketera y báscula.',
    category: 'Universidad',
    year: '2026',
    role: 'Desarrollador full-stack',
    cover: img('ojo-de-dios', 'login.webp'),
    gallery: [
      { src: img('ojo-de-dios', 'login.webp'), caption: 'Inicio de sesión con correo o Google' },
      { src: img('ojo-de-dios', 'registro.webp'), caption: 'Registro de un negocio nuevo' },
      { src: img('ojo-de-dios', 'login-movil.webp'), caption: 'Inicio de sesión en celular', device: 'mobile' },
    ],
    description: [
      'Sistema de punto de venta e inventario para tiendas de abarrotes. Cada tienda se registra sola: su dueño queda como administrador y da de alta a sus cajeros, y cada negocio solo ve sus propios datos.',
      'El POS trabaja con el hardware real de una tienda: lector de código de barras USB o con la cámara del celular, ticketera USB o Bluetooth (ESC/POS) y báscula para productos a granel, todo desde el navegador.',
    ],
    highlights: [
      'POS con catálogo, búsqueda, turnos de caja con fondo inicial y corte, y cobro en efectivo, tarjeta o transferencia.',
      'Inventario con indicadores, ajustes de existencias e historial de movimientos.',
      'Reportes de ventas, utilidad, horas pico, cajeros y cortes de caja, con exportación a CSV.',
      'Autenticación con Supabase Auth (correo o Google), roles por negocio y políticas RLS en la base de datos.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'Prisma', 'PostgreSQL', 'Supabase'],
    links: { demo: null, repo: null, private: true },
  },
  {
    slug: 'petro-arte',
    title: 'Petro Arte',
    tagline: 'Sistema de gestión comercial: cotizaciones, ventas, inventario, clientes y usuarios.',
    category: 'Estadías',
    year: '2025',
    role: 'Desarrollador full-stack',
    cover: img('petro-arte', 'login.png'),
    gallery: [
      { src: img('petro-arte', 'login.png'), caption: 'Inicio de sesión' },
      { src: img('petro-arte', 'dashboard.png'), caption: 'Panel ejecutivo con cotizaciones y saldos' },
    ],
    description: [
      'Plataforma para administrar en un solo lugar las cotizaciones, ventas, inventario y residuos de la empresa Petro Arte. Proyecto desarrollado durante mis Estadías.',
    ],
    highlights: [
      'Panel ejecutivo con indicadores clave: cotizaciones activas, monto acumulado y saldo por cobrar.',
      'Módulos de inventario, ventas, clientes y usuarios con control de acceso.',
      'API REST con Express, Sequelize y MySQL, autenticación con JWT y generación de PDF.',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Sequelize', 'MySQL', 'JWT'],
    links: { demo: null, repo: 'https://github.com/Jona6001/ESTADIAS1' },
  },
  {
    slug: 'clinica-dental',
    title: 'Clínica Dental Dr. Eddy Vega de la Paz',
    tagline: 'Sistema web para un consultorio dental: citas, pacientes, servicios y empleados.',
    category: 'Universidad',
    year: '2024',
    role: 'Desarrollador web',
    cover: img('clinica-dental', 'sitio.png'),
    gallery: [
      { src: img('clinica-dental', 'sitio.png'), caption: 'Inicio de sesión del consultorio' },
      { src: img('clinica-dental', 'dashboard.png'), caption: 'Citas del día' },
    ],
    description: [
      'Sistema web para administrar un consultorio dental: el personal inicia sesión y gestiona las citas, los clientes, los servicios y los empleados desde un mismo panel.',
    ],
    highlights: [
      'Panel de bienvenida con las citas del día, su servicio y su estado.',
      'Módulos de gestión de citas, clientes, servicios y empleados.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: { demo: null, repo: null },
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
