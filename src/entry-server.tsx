import { prerender } from "react-dom/static"
import { StaticRouter } from "react-router-dom"
import App from "./App"

export { pageMeta } from "@/shared/data/pageMeta"

/** Genera el HTML de una ruta durante la compilación (ver scripts/prerender.mjs) */
export async function render(url: string) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
    // Sin este límite React aparta las páginas grandes y solo las muestra con JavaScript
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  )
  return new Response(prelude).text()
}
