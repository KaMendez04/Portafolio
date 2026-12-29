import type { Localized } from "@/shared/hooks/useLanguage"

export type ProjectLink = {
  kind: "live" | "code"
  label: Localized
  url: string
}

type ProjectBase = {
  id: string
  title: string
  description: Localized
  tech: string[]
  links: ProjectLink[]
}

export type ProjectShot = {
  src: string
  alt: Localized
  device: "phone" | "screen"
  /** Tamaño real: reserva el espacio para que la página no salte al cargar */
  width: number
  height: number
}

export type FeaturedProject = ProjectBase & {
  context: Localized
  highlights: Localized[]
  /** Color de fondo de la vitrina, tomado de la paleta del propio proyecto */
  field: { light: string; dark: string }
  shots: ProjectShot[]
}

export type Project = ProjectBase & {
  /** Qué hizo Katheryn cuando el proyecto fue en equipo */
  role?: Localized
  image?: string
  /** Partes del sistema a mostrar cuando no hay una captura publicable */
  stages?: Localized[]
}

const code = (url: string, label: Localized = { es: "Código", en: "Code" }): ProjectLink => ({
  kind: "code",
  label,
  url,
})

const live = (url: string, label: Localized): ProjectLink => ({ kind: "live", label, url })

const openApp: Localized = { es: "Abrir la app", en: "Open the app" }
const visitSite: Localized = { es: "Visitar el sitio", en: "Visit the site" }

export const featuredProjects: FeaturedProject[] = [
  {
    id: "camara-ganaderos",
    title: "Cámara de Ganaderos de Hojancha",
    context: { es: "Plataforma para un cliente real, 2025 – 2026", en: "Platform for a real client, 2025 – 2026" },
    description: {
      es: "La asociación llevaba su presupuesto y sus solicitudes a mano. En equipo hicimos un sitio público, un sistema administrativo y una app móvil que digitalizaron ese trabajo.",
      en: "The association handled its budget and applications by hand. As a team we built a public site, an admin system and a mobile app that digitized that work.",
    },
    highlights: [
      {
        es: "Más de 9 módulos, con acceso según el rol de cada persona",
        en: "More than 9 modules, with access based on each person's role",
      },
      {
        es: "Reportes en PDF y Excel, y formularios para asociados y voluntarios",
        en: "PDF and Excel reports, plus forms for members and volunteers",
      },
      {
        es: "App móvil que avisa con una notificación cuando entra una solicitud",
        en: "Mobile app that sends a notification when an application comes in",
      },
    ],
    tech: ["React", "TypeScript", "NestJS", "MySQL", "Tailwind", "Flutter"],
    links: [
      live("https://www.camaraganaderoshojancha.cloud/", visitSite),
      code("https://github.com/KaMendez04/CamaraGanaderosHojancha_Front", { es: "Código del sitio", en: "Site code" }),
      code("https://github.com/KaMendez04/Admin_CamaraGanaderosHojancha", { es: "Código del sistema", en: "Admin code" }),
    ],
    field: { light: "#d3dfc4", dark: "#2c3a24" },
    shots: [
      {
        src: "/projects/cgh-informativa.webp",
        device: "screen",
        width: 1400,
        height: 588,
        alt: { es: "Portada del sitio de la Cámara de Ganaderos", en: "Home page of the Cattle Ranchers Association site" },
      },
      {
        src: "/projects/cgh-admin.webp",
        device: "screen",
        width: 1320,
        height: 640,
        alt: { es: "Panel administrativo con asociados, voluntarios y presupuesto", en: "Admin dashboard with members, volunteers and budget" },
      },
      {
        src: "/projects/cgh-movil.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "App móvil con las solicitudes pendientes", en: "Mobile app listing pending applications" },
      },
    ],
  },
  {
    id: "mi-presupuesto",
    title: "Mi Presupuesto",
    context: { es: "App móvil y web, 2026", en: "Mobile and web app, 2026" },
    description: {
      es: "Organiza el dinero del mes con el método de sobres: planeas lo que entra y sale, registras lo que pasó y la app te dice, categoría por categoría, si vas mejor o peor de lo previsto.",
      en: "Organizes monthly money with the envelope method: you plan what comes in and goes out, log what actually happened, and the app tells you, category by category, whether you are ahead or behind.",
    },
    highlights: [
      {
        es: "Motor de cálculo con dos monedas, impuestos y sobrante que pasa al mes siguiente",
        en: "Calculation engine with two currencies, taxes and a surplus that rolls over each month",
      },
      {
        es: "Control de suscripciones con avisos antes de cada cobro",
        en: "Subscription tracking with alerts before every charge",
      },
      {
        es: "Bloqueo con PIN, patrón o huella y exportación a Excel",
        en: "PIN, pattern or fingerprint lock, plus Excel export",
      },
    ],
    tech: ["React", "TypeScript", "Capacitor", "Supabase", "Recharts"],
    links: [
      live("https://sistema-de-gastos-e-ingresos.vercel.app/", openApp),
      code("https://github.com/KaMendez04/Sistema-de-Gastos-e-Ingresos-"),
    ],
    field: { light: "#f3d3d8", dark: "#4a2730" },
    shots: [
      {
        src: "/projects/presupuesto-plan.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Plan mensual con montos por rubro", en: "Monthly plan with an amount per item" },
      },
      {
        src: "/projects/presupuesto-inicio.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Inicio con el dinero libre y el avance por categoría", en: "Home screen with free money and progress by category" },
      },
      {
        src: "/projects/presupuesto-reportes.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Reporte de lo proyectado frente a lo real", en: "Report comparing planned and actual amounts" },
      },
    ],
  },
  {
    id: "cuaderno-inteligente",
    title: "Cuaderno Inteligente",
    context: { es: "App para celular, tablet y computadora, 2026", en: "Phone, tablet and desktop app, 2026" },
    description: {
      es: "Un cuaderno por proyecto donde escribes con teclado, a mano con lápiz o dictando. La inteligencia artificial convierte tu letra en texto, explica conceptos y prepara un resumen antes de tus reuniones.",
      en: "One notebook per project where you type, handwrite with a stylus or dictate. AI turns your handwriting into text, explains concepts and prepares a summary before your meetings.",
    },
    highlights: [
      {
        es: "Funciona sin internet: notas, fotos y videos se guardan en el dispositivo",
        en: "Works offline: notes, photos and videos are stored on the device",
      },
      {
        es: "IA con la clave protegida en el servidor y cupo diario repartido entre usuarios",
        en: "AI with its key kept on the server and a daily quota shared between users",
      },
      {
        es: "Conexión con Google Calendar y Drive; los cuadernos confidenciales nunca van a la IA",
        en: "Google Calendar and Drive integration; confidential notebooks never reach the AI",
      },
    ],
    tech: ["React", "TypeScript", "Capacitor", "IndexedDB", "Supabase", "Groq"],
    links: [live("https://cdigital-two.vercel.app/", openApp)],
    field: { light: "#cfdaf0", dark: "#26324a" },
    shots: [
      {
        src: "/projects/cuaderno-nota.webp",
        device: "screen",
        width: 1280,
        height: 800,
        alt: { es: "Página con texto manuscrito y un diagrama dibujado", en: "Page with handwritten text and a hand-drawn diagram" },
      },
      {
        src: "/projects/cuaderno-movil.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Un cuaderno abierto en el celular", en: "A notebook open on a phone" },
      },
    ],
  },
  {
    id: "hobbier",
    title: "Hobbier",
    context: { es: "App móvil y web hecha en equipo, 2026", en: "Mobile and web app built as a team, 2026" },
    description: {
      es: "Ayuda a decidir qué hacer con el tiempo libre. Recomienda actividades según tu edad, gustos y recursos, y al completarlas ganas puntos que compartes con amigos o en salas con retos.",
      en: "Helps you decide what to do with your free time. It recommends activities based on your age, interests and resources, and completing them earns points you share with friends or in challenge rooms.",
    },
    highlights: [
      {
        es: "Trabajé en las recomendaciones personalizadas y en el asistente de preferencias",
        en: "I worked on the personalized recommendations and the preferences wizard",
      },
      {
        es: "Hice las notificaciones push y el editor para encuadrar fotos",
        en: "I built the push notifications and the photo framing editor",
      },
      {
        es: "Trabajé en el panel de administración, con suspensiones y un chat para apelarlas",
        en: "I worked on the admin panel, with suspensions and a chat to appeal them",
      },
    ],
    tech: ["React Native", "Expo", "Supabase", "Groq"],
    links: [live("https://hobbier-app.vercel.app/", openApp), code("https://github.com/Ortiz0022/hobbier_app")],
    field: { light: "#c9e4ea", dark: "#1d3d46" },
    shots: [
      {
        src: "/projects/hobbier-comunidad.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Sugerencias de personas con intereses en común", en: "Suggested people with shared interests" },
      },
      {
        src: "/projects/hobbier-inicio.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Inicio con una misión sorpresa y la actividad de la comunidad", en: "Home with a surprise mission and community activity" },
      },
      {
        src: "/projects/hobbier-perfil.webp",
        device: "phone",
        width: 390,
        height: 844,
        alt: { es: "Perfil con puntos, retos y fotos", en: "Profile with points, challenges and photos" },
      },
    ],
  },
]

export const projects: Project[] = [
  {
    id: "cron-manager",
    title: "CRON Manager",
    description: {
      es: "Sistema interno de una agencia que reúne en un solo lugar las tareas programadas que antes estaban dispersas en scripts.",
      en: "An agency's internal system that brings together scheduled tasks previously scattered across scripts.",
    },
    role: {
      es: "Hice el programador que agrega, cambia y retira tareas sin reiniciar la aplicación. El código es confidencial.",
      en: "I built the scheduler that adds, changes and removes tasks without restarting the application. The code is confidential.",
    },
    tech: ["NestJS", "Angular", "TypeScript", "MySQL"],
    stages: [
      { es: "Registrar", en: "Register" },
      { es: "Programar", en: "Schedule" },
      { es: "Ejecutar", en: "Run" },
      { es: "Reintentar", en: "Retry" },
      { es: "Avisar", en: "Notify" },
    ],
    links: [],
  },
  {
    id: "guapinol",
    title: "Artesanías Guapinol",
    description: {
      es: "App móvil para un negocio de artesanías: catálogo, ventas, compras, reportes y pedidos con notificaciones.",
      en: "Mobile app for a crafts business: catalog, sales, purchases, reports and orders with notifications.",
    },
    role: {
      es: "La hicimos entre dos personas. Me encargué del catálogo, las ventas, las compras y los reportes, y de que funcione hasta 7 días sin conexión.",
      en: "Built by two people. I handled the catalog, sales, purchases and reports, and made it work offline for up to 7 days.",
    },
    tech: ["React", "TypeScript", "Capacitor", "Supabase", "TanStack Query", "Zustand"],
    image: "/projects/guapinol.webp",
    links: [
      live("https://artesanias-guapinol.vercel.app/", openApp),
      code("https://github.com/KaMendez04/Artesan-as-Guapinol"),
    ],
  },
  {
    id: "mundo-escolar",
    title: "Mundo Escolar",
    description: {
      es: "Facturación e inventario para una librería. Proyecto académico en equipo.",
      en: "Billing and inventory for a stationery store. Academic team project.",
    },
    role: {
      es: "Trabajé en la base de datos y sus procedimientos almacenados, el data mart, el panel de reportes y los avisos de stock bajo.",
      en: "I worked on the database and its stored procedures, the data mart, the reports dashboard and the low-stock alerts.",
    },
    tech: ["SQL Server", "T-SQL", "C#", ".NET", "React"],
    image: "/projects/mundo-escolar.webp",
    links: [],
  },
  {
    id: "devsecops",
    title: "Laboratorio DevSecOps",
    description: {
      es: "Proyecto académico: un ciclo de desarrollo seguro para un chat en tiempo real, desde el commit hasta el monitoreo.",
      en: "Academic project: a secure development cycle for a real-time chat, from commit to monitoring.",
    },
    role: {
      es: "Cada cambio pasa por análisis de código, pruebas y escaneo de seguridad antes de publicarse.",
      en: "Every change goes through code analysis, tests and a security scan before it ships.",
    },
    tech: ["GitHub Actions", "Docker", "Render", "Nuclei", "OpenTelemetry", "Grafana", "Azure Key Vault"],
    stages: [
      { es: "Secretos", en: "Secrets" },
      { es: "Código", en: "Code" },
      { es: "Pruebas", en: "Tests" },
      { es: "Contenedor", en: "Container" },
      { es: "Despliegue", en: "Deploy" },
      { es: "Seguridad", en: "Security" },
      { es: "Monitoreo", en: "Monitoring" },
    ],
    links: [code("https://github.com/KaMendez04/Lab5-SeguridadInformatica")],
  },
  {
    id: "observatorio",
    title: "Observatorio Territorial",
    description: {
      es: "Reúne datos públicos de cuatro instituciones de Costa Rica en un mismo mapa, por provincia, cantón y distrito.",
      en: "Brings public data from four Costa Rican institutions into one map, by province, canton and district.",
    },
    role: {
      es: "Hice el módulo de compras públicas: su proceso de datos descarga un 98,6 % menos que bajar los archivos completos.",
      en: "I built the public procurement module: its data pipeline downloads 98.6% less than fetching the full files.",
    },
    tech: ["React", "Express", "Leaflet", "Vitest"],
    image: "/projects/observatorio.webp",
    links: [code("https://github.com/Ortiz0022/Sistema_OSINT")],
  },
  {
    id: "builder-passport",
    title: "Builder Passport",
    description: {
      es: "Plataforma de registro, equipos, proyectos y jueces para el Builder Challenge de ZEEK.",
      en: "Registration, teams, projects and judging platform for ZEEK's Builder Challenge.",
    },
    role: {
      es: "Hice el panel de administración, las invitaciones y las exportaciones.",
      en: "I built the admin panel, invitations and exports.",
    },
    tech: ["Next.js", "PostgreSQL", "Drizzle", "Vitest"],
    image: "/projects/builder-passport.webp",
    links: [code("https://github.com/ZEEKCR/builder-passport")],
  },
  {
    id: "predia",
    title: "Predia",
    description: {
      es: "Plataforma de bienes raíces donde cada agencia administra sus propiedades por separado.",
      en: "Real estate platform where each agency manages its own properties separately.",
    },
    role: {
      es: "Trabajé en prospectos, propiedades y el panel administrativo.",
      en: "I worked on leads, properties and the admin dashboard.",
    },
    tech: ["React", "NestJS", "Prisma", "PostgreSQL"],
    image: "/projects/predia.webp",
    links: [code("https://github.com/BrandonJafeth/predia-saas")],
  },
  {
    id: "quien-quiere-ser",
    title: "¿Quién Quiere Ser Ingeniero en Sistemas?",
    description: {
      es: "Concurso en tiempo real que hice para el carnaval de mi carrera en la UNA.",
      en: "Real-time quiz show I built for my degree program's carnival at UNA.",
    },
    role: {
      es: "Quien presenta y quien concursa juegan desde pantallas distintas, sincronizadas, con comodines y voto del público.",
      en: "Host and contestant play on separate, synchronized screens, with lifelines and an audience vote.",
    },
    tech: ["React", "TypeScript", "Supabase Realtime"],
    image: "/projects/quien-quiere.webp",
    links: [
      live("https://quien-quiere-ser-ingeniero-en-siste.vercel.app/", { es: "Ver el juego", en: "See the game" }),
      code("https://github.com/KaMendez04/QuienQuiereSerIngenieroEnSistemas"),
    ],
  },
  {
    id: "follow-the-coin",
    title: "Follow the Coin",
    description: {
      es: "Juego de pixel art: sigue la moneda y suma puntos, a solas o en salas con otras personas.",
      en: "Pixel art game: follow the coin and score points, solo or in rooms with other players.",
    },
    tech: ["Next.js", "TypeScript", "Supabase"],
    image: "/projects/follow-the-coin.webp",
    links: [
      live("https://follow-the-coin.vercel.app/", { es: "Jugar", en: "Play" }),
      code("https://github.com/KaMendez04/FollowTheCoin"),
    ],
  },
]
