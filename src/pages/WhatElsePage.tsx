import { motion } from "motion/react"
import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"
import { artImages } from "@/shared/data/artPhotos"
import { Hand, Heart, Instagram, Sparkles } from "lucide-react"

type WhatElsePageProps = {
  language: Language
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

export default function WhatElsePage({ language }: WhatElsePageProps) {
  const isEs = language === "es"

  return (
    <section className="pb-16 pt-28 sm:pt-32 lg:pt-36">
      <Container>
        <motion.div
          className="mx-auto mt-12 max-w-5xl space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <SectionTitle
              eyebrow={isEs ? "Más sobre mí" : "More about me"}
              title={isEs ? "Mi mundo artístico" : "My artistic world"}
              description={
                isEs
                  ? "Además de la tecnología, también creo piezas personalizadas a través de mi emprendimiento artístico."
                  : "Besides technology, I also create custom pieces through my artistic venture."
              }
            />
          </motion.div>

          {/* Main layout */}
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left collage */}
            <div className="grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[200px] lg:auto-rows-[220px]">
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative col-span-2 row-span-2 overflow-hidden rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-[32px]"
              >
                <img
                  src={artImages[0].src}
                  alt={isEs ? artImages[0].altEs : artImages[0].altEn}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent transition duration-500 group-hover:from-black/45 group-hover:via-black/10" />
                <div className="absolute bottom-0 left-0 p-5 sm:p-8">
                  <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900 transition duration-300 group-hover:bg-white">
                    KM Art CR
                  </span>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/95 sm:text-base">
                    {isEs
                      ? "Arte personalizado, hecho con detalle, color e intención."
                      : "Custom art made with detail, color, and intention."}
                  </p>
                </div>
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-[28px]"
              >
                <img
                  src={artImages[1].src}
                  alt={isEs ? artImages[1].altEs : artImages[1].altEn}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ duration: 0.65, delay: 0.18, ease: "easeOut" }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-[28px]"
              >
                <img
                  src={artImages[2].src}
                  alt={isEs ? artImages[2].altEs : artImages[2].altEn}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
              </motion.div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-4">
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="rounded-[26px] border border-[var(--card-border)] bg-[var(--card)] p-5 shadow-sm backdrop-blur-xl transition-shadow duration-300 hover:shadow-xl sm:rounded-[30px] sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 sm:text-sm">
                  {isEs ? "Emprendimiento creativo" : "Creative venture"}
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl">
                  {isEs
                    ? "Pinto ideas que se convierten en recuerdos."
                    : "I paint ideas that turn into memories."}
                </h3>

                <p className="mt-4 text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base">
                  {isEs
                    ? "Esta parte de mí refleja mi lado más artístico: piezas personalizadas, trabajos hechos a mano y creaciones con identidad propia."
                    : "This side of me reflects my artistic side: personalized pieces, handmade work, and creations with their own identity."}
                </p>

                <motion.a
                  href="https://www.instagram.com/km_artcr"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                >
                  <Instagram size={16} />
                  {isEs ? "Ver en Instagram" : "View on Instagram"}
                </motion.a>
              </motion.div>

              <motion.div
                {...fadeUp}
                transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group relative min-h-[220px] overflow-hidden rounded-[26px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl lg:flex-1 sm:min-h-[260px] sm:rounded-[30px]"
              >
                <img
                  src={artImages[4].src}
                  alt={isEs ? artImages[4].altEs : artImages[4].altEn}
                  className="h-[360px] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent transition duration-500 group-hover:from-black/35" />
              </motion.div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative overflow-hidden rounded-[22px] border border-neutral-200 bg-white px-5 py-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:border-amber-300/50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-amber-500/30 sm:rounded-[24px]"
            >
              {/* Shimmer effect */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full dark:via-white/10" />
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 transition-colors duration-300 group-hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:group-hover:bg-amber-800/40">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {isEs ? "Piezas personalizadas" : "Custom pieces"}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {isEs ? "Únicas para ti" : "Unique for you"}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative overflow-hidden rounded-[22px] border border-neutral-200 bg-white px-5 py-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:border-rose-300/50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-rose-500/30 sm:rounded-[24px]"
            >
              {/* Shimmer effect */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full dark:via-white/10" />
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 transition-colors duration-300 group-hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:group-hover:bg-rose-800/40">
                  <Hand size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {isEs ? "Hecho a mano" : "Handmade"}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {isEs ? "Con atención al detalle" : "With attention to detail"}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.15 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative overflow-hidden rounded-[22px] border border-neutral-200 bg-white px-5 py-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:border-indigo-300/50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-500/30 sm:rounded-[24px]"
            >
              {/* Shimmer effect */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full dark:via-white/10" />
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:group-hover:bg-indigo-800/40">
                  <Heart size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {isEs ? "Arte con intención" : "Art with intention"}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {isEs ? "Creado con amor" : "Made with love"}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Secondary gallery */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.05, ease: "easeOut" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-[26px]"
            >
              <img
                src={artImages[3].src}
                alt={isEs ? artImages[3].altEs : artImages[3].altEn}
                className="h-[220px] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-110 sm:h-[260px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl sm:rounded-[26px]"
            >
              <img
                src={artImages[5].src}
                alt={isEs ? artImages[5].altEs : artImages[5].altEn}
                className="h-[220px] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-110 sm:h-[260px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.18, ease: "easeOut" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group flex items-center justify-center overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <video
                src="../video.mp4"
                autoPlay
                muted
                playsInline
                className="h-[220px] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110 sm:h-[260px]"
              />
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}