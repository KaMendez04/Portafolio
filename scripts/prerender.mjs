// Escribe HTML con contenido para cada ruta, para buscadores, vistas previas y visitas sin JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { build } from "vite"

const SITE = "https://www.katherynmendez.dev"
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const ssrDir = path.join(root, "node_modules/.prerender")

await build({
  root,
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
})

const { render, pageMeta } = await import(new URL(`file://${path.join(ssrDir, "entry-server.js").replaceAll("\\", "/")}`))
const template = await readFile(path.join(dist, "index.html"), "utf8")
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")

// Sin JavaScript no hay animación de entrada: el contenido debe verse desde el inicio
const noScript = `<noscript><style>[style*="opacity:0"]{opacity:1!important;transform:none!important}</style></noscript>`

for (const [route, meta] of Object.entries(pageMeta)) {
  const html = await render(route)
  if (!html.includes("<h1") || html.includes("<div hidden")) throw new Error(`La ruta ${route} se generó sin contenido visible`)

  const title = escape(meta.title.es)
  const description = escape(meta.description)
  const url = SITE + route
  const page = template
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>\n    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + description)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + title)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, start) => start + description)
    .replace("</head>", () => `  ${noScript}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)

  const dir = path.join(dist, route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, "index.html"), page)
}

const urls = Object.keys(pageMeta).map((route) => `  <url><loc>${SITE}${route}</loc></url>`)
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
)
await rm(ssrDir, { recursive: true, force: true })
console.log(`HTML estático listo: ${Object.keys(pageMeta).join(", ")}`)
