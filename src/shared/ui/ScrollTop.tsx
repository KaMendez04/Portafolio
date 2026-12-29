import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  // Al llegar desde otra página se salta directo; dentro de la misma, el desplazamiento es suave
  const arrivedAt = useRef<string | null>(null)

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    const samePage = arrivedAt.current === pathname
    arrivedAt.current = pathname
    if (target) target.scrollIntoView({ behavior: samePage ? "auto" : "instant" })
    else window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash, key])

  return null
}
