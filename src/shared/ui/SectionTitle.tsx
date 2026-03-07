import { motion } from "motion/react"

type SectionTitleProps = {
  eyebrow?: string
  title?: string
  description?: string
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="space-y-4">
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-xs font-medium uppercase tracking-[0.32em] text-neutral-500 dark:text-neutral-400"
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h1>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-300 sm:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  )
}