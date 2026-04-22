import { useEffect, useState } from "react"
import { motion } from "motion/react"

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener("mousemove", move)

    return () => window.removeEventListener("mousemove", move)
  }, [])

  useEffect(() => {
    const addHover = () => setIsHovering(true)
    const removeHover = () => setIsHovering(false)

    const elements = document.querySelectorAll("a, button")

    elements.forEach((el) => {
      el.addEventListener("mouseenter", addHover)
      el.addEventListener("mouseleave", removeHover)
    })

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", addHover)
        el.removeEventListener("mouseleave", removeHover)
      })
    }
  }, [])

  return (
    <motion.div
      animate={{
        x: position.x - 10,
        y: position.y - 10,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 35,
        mass: 0.5,
      }}
      className={`pointer-events-none fixed z-[9999] h-5 w-5 rounded-full border backdrop-blur-md transition-all duration-200 max-md:hidden
        ${
          isHovering
            ? "border-neutral-900/60 bg-neutral-900/20 dark:border-white/60 dark:bg-white/20"
            : "border-neutral-400/40 bg-white/20 dark:border-white/30 dark:bg-white/10"
        }`}
    />
  )
}