import { useEffect, useState } from "react"
import { motion } from "motion/react"

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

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
      className="pointer-events-none fixed z-[9999] h-5 w-5 rounded-full border border-neutral-400/90 bg-gray-200/15 backdrop-blur-md dark:border-white/10 dark:bg-white/10"
    />
  )
}