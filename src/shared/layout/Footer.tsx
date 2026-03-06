import Container from "@/shared/layout/Container"
import { motion } from "motion/react"
import type { Language } from "@/shared/hooks/useLanguage"

type FooterProps = {
  language: Language
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-black/5 py-8 dark:border-white/10">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center justify-between gap-3 text-sm text-neutral-500 dark:text-neutral-400 md:flex-row"
        >
          <p>© 2026 Katheryn Méndez</p>
          <p>
            {language === "es"
              ? "Ingeniera en Sistemas · Desarrolladora Web"
              : "Systems Engineer · Web Developer"}
          </p>
        </motion.div>
      </Container>
    </footer>
  )
}