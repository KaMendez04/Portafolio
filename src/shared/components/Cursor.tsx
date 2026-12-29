import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"
import { cn } from "@/lib/utils"

const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

/**
 * Aro que acompaña al puntero del sistema, sin ocultarlo.
 * La posición vive en motion values, así mover el mouse no vuelve a renderizar React.
 */
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.4 })
  const [active, setActive] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return
    const root = document.documentElement

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      x.set(event.clientX)
      y.set(event.clientY)
      setActive(true)
      setHovering(event.target instanceof Element && !!event.target.closest("a, button, input, textarea"))
    }
    const onLeave = () => setActive(false)

    window.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
    }
  }, [x, y])

  if (!active) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference">
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <div
          className={cn(
            "size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-transform duration-200",
            hovering && "scale-150",
          )}
        />
      </motion.div>
    </div>
  )
}
