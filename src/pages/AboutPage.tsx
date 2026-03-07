import { AnimatePresence, motion } from "motion/react"
import { useMemo, useState } from "react"

import Container from "@/shared/layout/Container"
import {
  certifications,
  education,
  experience,
  technicalSkills,
} from "@/shared/data/about"
import type { Language } from "@/shared/hooks/useLanguage"

type AboutPageProps = {
  language: Language
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

export default function AboutPage({ language }: AboutPageProps) {
  const professionalSummary =
    language === "es"
      ? "Soy estudiante de Ingeniería en Sistemas y desarrolladora web enfocada en crear interfaces modernas, funcionales y visualmente cuidadas. Me interesa construir experiencias digitales limpias, responsivas y bien estructuradas, combinando diseño, desarrollo frontend y aprendizaje continuo. Disfruto trabajar con tecnologías como React, TypeScript, Tailwind CSS y JavaScript, y también he desarrollado proyectos académicos utilizando C++, C#, bases de datos y herramientas orientadas a la resolución de problemas reales."
      : "I am a Systems Engineering student and web developer focused on building modern, functional, and visually polished interfaces. I enjoy creating clean, responsive, and well-structured digital experiences by combining design, frontend development, and continuous learning. I work with technologies such as React, TypeScript, Tailwind CSS, and JavaScript, and I have also developed academic projects using C++, C#, databases, and tools oriented toward solving real-world problems."

  const certificationYears = useMemo(() => {
    return [...new Set(certifications.map((cert) => cert.year))].sort()
  }, [])

  const [activeYear, setActiveYear] = useState<string>(
    certificationYears.at(-1) ?? "",
  )

  const filteredCertifications = useMemo(() => {
    return certifications.filter((cert) => cert.year === activeYear)
  }, [activeYear])

  return (
    <section className="pb-16 pt-28 sm:pt-32 lg:pt-36">
      <Container>
        <motion.div
          className="mx-auto mt-12 max-w-5xl space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Foto + Summary */}
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="rounded-[28px] p-4"
            >
              <div className="group overflow-hidden rounded-[24px] border border-neutral-200 bg-neutral-50 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-[var(--card-border)] dark:bg-white/5">
                <img
                  src="https://res.cloudinary.com/dozwkwkvj/image/upload/v1772850680/WhatsApp_Image_2026-03-06_at_3.42.51_PM_ug3ral.jpg"
                  alt={
                    language === "es"
                      ? "Foto de Katheryn"
                      : "Katheryn profile photo"
                  }
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-105"
                />
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="rounded-[28px] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap gap-3">
                <motion.a
                  href="https://github.com/KaMendez04"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-[var(--card-border)] dark:bg-transparent dark:text-white"
                >
                  GitHub
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/katheryn-mendezq"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-[var(--card-border)] dark:bg-transparent dark:text-white"
                >
                  LinkedIn
                </motion.a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                  {language === "es"
                    ? "Professional Summary"
                    : "Professional Summary"}
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                  {language === "es"
                    ? "Estudiante de Ingeniería en Sistemas y desarrolladora web"
                    : "Systems Engineering student and web developer"}
                </h3>

                <p className="mt-5 max-w-3xl leading-7 text-neutral-700 dark:text-neutral-300">
                  {professionalSummary}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Idiomas */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                {language === "es" ? "Idiomas" : "Languages"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {language === "es"
                  ? "Comunicación y habilidades lingüísticas"
                  : "Communication and language skills"}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-700 dark:text-neutral-300">
                {language === "es"
                  ? "Cuento con dominio nativo del español y un nivel de inglés intermedio avanzado (B2). Actualmente continúo fortaleciendo mis habilidades en el idioma para el ámbito profesional y tecnológico."
                  : "I am a native Spanish speaker and have an upper-intermediate English level (B2). I am continuously improving my English skills for professional and technical environments."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.div
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-[var(--card-border)] dark:bg-white/5 dark:text-neutral-200"
              >
                {language === "es" ? "Español, Nativo" : "Spanish, Native"}
              </motion.div>

              <motion.div
                whileHover={{ y: -3, scale: 1.01 }}
                className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-[var(--card-border)] dark:bg-white/5 dark:text-neutral-200"
              >
                {language === "es"
                  ? "Inglés, B2 (intermedio avanzado)"
                  : "English, B2 (Upper-Intermediate)"}
              </motion.div>
            </div>
          </motion.div>

          {/* Habilidades técnicas */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                {language === "es" ? "Habilidades técnicas" : "Technical Skills"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {language === "es"
                  ? "Tecnologías con las que he trabajado"
                  : "Technologies I have worked with"}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.03,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm transition duration-300 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow-md dark:border-[var(--card-border)] dark:bg-white/5 dark:text-neutral-200"
                >
                  <skill.Icon className="h-5 w-5" />
                  <span className="text-neutral-800 dark:text-neutral-200">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                {language === "es" ? "Experiencia" : "Experience"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {language === "es"
                  ? "Trayectoria y experiencia"
                  : "Background and experience"}
              </h3>
            </div>

            <div className="space-y-5">
              {experience.map((item, index) => (
                <motion.div
                  key={`${item.titleEs}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-[var(--card-border)] dark:bg-white/5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {language === "es" ? item.titleEs : item.titleEn}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {language === "es" ? item.companyEs : item.companyEn}
                      </p>
                    </div>

                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {language === "es" ? item.periodEs : item.periodEn}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-700 dark:text-neutral-300">
                    {language === "es"
                      ? item.descriptionEs
                      : item.descriptionEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications timeline by year */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                {language === "es" ? "Certificaciones" : "Certifications"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {language === "es"
                  ? "Línea del tiempo de certificados"
                  : "Certification timeline"}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-700 dark:text-neutral-300">
                {language === "es"
                  ? "Selecciona un año para ver las certificaciones obtenidas en ese período."
                  : "Select a year to view the certifications obtained during that period."}
              </p>
            </div>

            {/* Timeline years */}
            <div className="mb-10">
              {/* Mobile */}
              <div className="md:hidden">
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-600 dark:text-neutral-400">
                    {language === "es" ? "Desliza" : "Scroll"}
                  </span>

                  <span className="h-px flex-1 bg-neutral-300 dark:bg-[var(--card-border)]" />
                </div>

                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-4">
                  {/* Left timeline column */}
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-6 bg-gradient-to-b from-white to-transparent dark:from-[var(--background)]" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-8 bg-gradient-to-t from-white to-transparent dark:from-[var(--background)]" />

                    <div className="relative max-h-[360px] overflow-y-auto pr-1 [scrollbar-width:thin]">
                      <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-neutral-300 dark:bg-[var(--card-border)]" />

                      <div className="relative flex flex-col gap-4 py-2">
                        {certificationYears.map((year) => {
                          const isActive = year === activeYear

                          return (
                            <motion.button
                              key={year}
                              type="button"
                              onClick={() => setActiveYear(year)}
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.97 }}
                              className="relative flex h-[52px] items-center justify-center"
                            >
                              <span
                                className={`absolute left-1/2 top-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
                                  isActive
                                    ? "border-neutral-900 bg-neutral-900 dark:border-white dark:bg-white"
                                    : "border-neutral-300 bg-white dark:border-[var(--card-border)] dark:bg-[var(--background)]"
                                }`}
                              />

                              <span
                                className={`relative z-20 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-300 ${
                                  isActive
                                    ? "border-neutral-900 bg-neutral-900 text-white shadow-[0_0_0_4px_rgba(23,23,23,0.06)] dark:border-white dark:bg-white dark:text-black dark:shadow-[0_0_0_4px_rgba(255,255,255,0.06)]"
                                    : "border-neutral-200 bg-white text-neutral-700 dark:border-[var(--card-border)] dark:bg-[var(--background)] dark:text-neutral-300"
                                }`}
                              >
                                {year}
                              </span>
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right cards column */}
                  <div className="min-w-0">
                    <motion.div
                      key={`mobile-label-${activeYear}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="mb-4"
                    >
                      <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {language === "es"
                          ? `Certificaciones obtenidas en ${activeYear}`
                          : `Certifications earned in ${activeYear}`}
                      </p>
                    </motion.div>

                    <div className="relative">
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-6 bg-gradient-to-b from-white to-transparent dark:from-[var(--background)]" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-8 bg-gradient-to-t from-white to-transparent dark:from-[var(--background)]" />

                      <div className="max-h-[360px] overflow-y-auto pr-1 [scrollbar-width:thin]">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`mobile-certs-${activeYear}`}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                            className="space-y-3 py-2"
                          >
                            {filteredCertifications.map((cert, index) => (
                              <motion.div
                                key={`${cert.title}-${cert.year}-mobile`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.22,
                                  delay: index * 0.04,
                                  ease: "easeOut",
                                }}
                                whileHover={{ y: -3, scale: 1.01 }}
                                className="min-w-0 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-[var(--card-border)] dark:bg-white/5"
                              >
                                <h4 className="break-words text-sm font-semibold leading-6 text-neutral-900 dark:text-white">
                                  {cert.title}
                                </h4>

                                <p className="mt-1 break-words text-xs leading-5 text-neutral-600 dark:text-neutral-400">
                                  {cert.organization}
                                </p>
                              </motion.div>
                            ))}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tablet / Desktop */}
              <div className="relative hidden md:block">
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-neutral-300 dark:bg-[var(--card-border)]" />

                <div className="relative flex items-center justify-between gap-2 lg:gap-4">
                  {certificationYears.map((year, index) => {
                    const isActive = year === activeYear
                    const isTop = index % 2 === 0

                    return (
                      <div key={year} className="relative flex flex-1 justify-center">
                        <div className="relative h-[120px] w-full">
                          <span
                            className={`absolute left-1/2 h-5 w-px -translate-x-1/2 bg-neutral-300 dark:bg-[var(--card-border)] ${
                              isTop ? "top-[calc(50%-20px)]" : "top-1/2"
                            }`}
                          />

                          <span className="absolute left-1/2 top-1/2 z-[1] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-300 bg-white dark:border-[var(--card-border)] dark:bg-[var(--background)]" />

                          <motion.button
                            type="button"
                            onClick={() => setActiveYear(year)}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className={`absolute left-1/2 z-10 -translate-x-1/2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                              isTop ? "top-0" : "bottom-0"
                            } ${
                              isActive
                                ? "border-neutral-900 bg-neutral-900 text-white shadow-[0_0_0_4px_rgba(23,23,23,0.06)] dark:border-white dark:bg-white dark:text-black dark:shadow-[0_0_0_4px_rgba(255,255,255,0.06)]"
                                : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-[var(--card-border)] dark:bg-[var(--background)] dark:text-neutral-400 dark:hover:text-white"
                            }`}
                          >
                            {year}
                          </motion.button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Selected year label */}
            <motion.div
              key={activeYear}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mb-5 hidden md:block"
            >
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {language === "es"
                  ? `Certificaciones obtenidas en ${activeYear}`
                  : `Certifications earned in ${activeYear}`}
              </p>
            </motion.div>

            {/* Cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeYear}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="hidden grid-cols-1 gap-4 md:grid md:grid-cols-2"
              >
                {filteredCertifications.map((cert, index) => (
                  <motion.div
                    key={`${cert.title}-${cert.year}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: index * 0.04,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="min-w-0 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5 dark:border-[var(--card-border)] dark:bg-white/5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="min-w-0">
                        <h4 className="break-words text-sm font-semibold leading-6 text-neutral-900 dark:text-white sm:text-base">
                          {cert.title}
                        </h4>

                        <p className="mt-1 break-words text-sm text-neutral-600 dark:text-neutral-400">
                          {cert.organization}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Educación */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="rounded-[28px] p-6 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
                {language === "es" ? "Educación" : "Education"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {language === "es"
                  ? "Formación académica"
                  : "Academic background"}
              </h3>
            </div>

            <div className="space-y-5">
              {education.map((item, index) => (
                <motion.div
                  key={`${item.titleEs}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-[var(--card-border)] dark:bg-white/5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {language === "es" ? item.titleEs : item.titleEn}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {language === "es"
                          ? item.institutionEs
                          : item.institutionEn}
                      </p>
                    </div>

                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {language === "es" ? item.periodEs : item.periodEn}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-700 dark:text-neutral-300">
                    {language === "es"
                      ? item.descriptionEs
                      : item.descriptionEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}