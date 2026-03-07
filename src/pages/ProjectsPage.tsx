import { motion } from "motion/react"
import { useEffect, useState } from "react"
import Container from "@/shared/layout/Container"
import type { Language } from "@/shared/hooks/useLanguage"
import { useGithubProjects } from "@/shared/hooks/useGitHubProjects"
import ContactSection from "../shared/components/ContactSection"

type ProjectsPageProps = {
  language: Language
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

export default function ProjectsPage({ language }: ProjectsPageProps) {
  const { projects, loading } = useGithubProjects()
  const [activeMobileProject, setActiveMobileProject] = useState<number | null>(null)

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement | null

      if (!target?.closest("[data-project-card='true']")) {
        setActiveMobileProject(null)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    document.addEventListener("touchstart", handleOutsideClick)

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.removeEventListener("touchstart", handleOutsideClick)
    }
  }, [])

  return (
    <section className="pb-0 pt-28 sm:pt-32 lg:pt-36">
      <Container>
        {/* Hero / intro */}
        <div className="mx-auto mb-24 grid max-w-5xl items-center gap-8 sm:mb-20 sm:gap-6 lg:mb-16 lg:grid-cols-[340px_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="order-1 flex justify-center lg:order-none"
          >
            <div className="group flex h-[320px] w-full max-w-[260px] items-center justify-center sm:h-[400px] sm:max-w-[300px] lg:h-[460px] lg:max-w-[340px]">
              <img
                src="https://res.cloudinary.com/dozwkwkvj/image/upload/v1772765379/ChatGPT_Image_5_mar_2026_20_49_26_qmxjmq.png"
                alt="Katheryn Méndez portrait light mode"
                className="block max-h-full w-full object-contain transition duration-700 ease-out group-hover:scale-[1.03] dark:hidden"
              />

              <img
                src="https://res.cloudinary.com/dozwkwkvj/image/upload/v1772765822/ChatGPT_Image_5_mar_2026_20_56_47_wh99wa.png"
                alt="Katheryn Méndez portrait dark mode"
                className="hidden max-h-full w-full object-contain transition duration-700 ease-out group-hover:scale-[1.03] dark:block"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="order-2 mx-auto w-full max-w-2xl space-y-4 text-center sm:space-y-5 sm:text-left lg:order-none lg:space-y-6"
          >
            <div className="px-2 sm:px-4 lg:px-0">
              <h1 className="text-center text-3xl font-semibold tracking-tight text-neutral-950 sm:text-left sm:text-5xl lg:text-6xl dark:text-white">
                Katheryn Méndez
              </h1>
            </div>

            <div className="max-w-3xl px-2 sm:px-4 lg:px-0">
              <p className="text-center text-sm leading-7 text-neutral-700 sm:text-left sm:text-base sm:leading-8 lg:text-lg dark:text-neutral-300">
                {language === "es"
                  ? "Soy Ingeniera en Sistemas y desarrolladora web. Construyo experiencias digitales modernas, funcionales y visualmente cuidadas. Me interesa crear interfaces limpias, elegantes y bien estructuradas, combinando diseño, lógica y una experiencia agradable para las personas."
                  : "I'm Systems Engineer and web developer. I build modern, functional, and visually refined digital experiences. I enjoy creating clean, elegant, and well-structured interfaces that combine design, logic, and a pleasant user experience."}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Projects grid */}
        <div className="mx-auto mt-10 max-w-5xl sm:mt-24 lg:mt-10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto mb-12 max-w-3xl pt-10 text-center sm:pt-18 lg:pt-5"
          >
            <span className="rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              {language === "es" ? "Portafolio" : "Portfolio"}
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === "es" ? "Proyectos destacados" : "Featured Projects"}
            </h2>

            <p className="mt-4 text-sm text-neutral-600 sm:text-base dark:text-neutral-300">
              {language === "es"
                ? "Algunos de los proyectos que he desarrollado utilizando tecnologías modernas y buenas prácticas de desarrollo."
                : "Some of the projects I have built using modern technologies and best development practices."}
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-2">
            {loading ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-neutral-500 dark:text-neutral-400"
              >
                {language === "es" ? "Cargando proyectos..." : "Loading projects..."}
              </motion.p>
            ) : (
              projects.map((project, index) => {
                const isActiveMobile = activeMobileProject === project.id

                return (
                  <motion.article
                    key={project.id}
                    data-project-card="true"
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -6 }}
                    className="group overflow-hidden rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    {/* Image */}
                    <div
                      className="relative aspect-[16/10] overflow-hidden rounded-t-[28px]"
                      onClick={() => setActiveMobileProject(project.id)}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-105"
                      />

                      {/* Overlay desktop */}
                      <div className="absolute inset-0 hidden bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block" />

                      {/* Overlay mobile */}
                      <div
                        className={`absolute inset-0 bg-black/30 transition-opacity duration-300 sm:hidden ${
                          isActiveMobile ? "opacity-100" : "pointer-events-none opacity-0"
                        }`}
                      />

                      <div className="absolute inset-0 flex items-center justify-center">
                        {/* Mobile buttons */}
                        <div
                          className={`flex items-center gap-3 transition-all duration-300 sm:hidden ${
                            isActiveMobile
                              ? "translate-y-0 opacity-100"
                              : "pointer-events-none translate-y-3 opacity-0"
                          }`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.demoUrl ? (
                            <motion.a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Open live demo"
                              whileTap={{ scale: 0.94 }}
                              className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M7 17L17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </motion.a>
                          ) : null}

                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open GitHub repository"
                            whileTap={{ scale: 0.94 }}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.35-3.88-1.35-.52-1.3-1.27-1.64-1.27-1.64-1.04-.7.08-.69.08-.69 1.14.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.19 1.17a11.1 11.1 0 0 1 5.8 0c2.22-1.48 3.19-1.17 3.19-1.17.62 1.59.23 2.77.11 3.06.74.8 1.18 1.82 1.18 3.07 0 4.41-2.7 5.38-5.27 5.66.41.36.77 1.06.77 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                            </svg>
                          </motion.a>
                        </div>

                        {/* Desktop buttons */}
                        <div className="hidden translate-y-3 items-center gap-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                          {project.demoUrl ? (
                            <motion.a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Open live demo"
                              whileHover={{ scale: 1.08 }}
                              whileTap={{ scale: 0.96 }}
                              className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M7 17L17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </motion.a>
                          ) : null}

                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open GitHub repository"
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.96 }}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.35-3.88-1.35-.52-1.3-1.27-1.64-1.27-1.64-1.04-.7.08-.69.08-.69 1.14.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.19 1.17a11.1 11.1 0 0 1 5.8 0c2.22-1.48 3.19-1.17 3.19-1.17.62 1.59.23 2.77.11 3.06.74.8 1.18 1.82 1.18 3.07 0 4.41-2.7 5.38-5.27 5.66.41.36.77 1.06.77 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                            </svg>
                          </motion.a>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-neutral-950 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                        {language === "es" ? project.descriptionEs : project.descriptionEn}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, y: 6 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.25,
                              delay: techIndex * 0.03,
                              ease: "easeOut",
                            }}
                            whileHover={{ y: -2, scale: 1.03 }}
                            className="rounded-full border border-black/10 px-3 py-1 text-xs text-neutral-600 transition-colors duration-300 dark:border-white/10 dark:text-neutral-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                )
              })
            )}
          </div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <ContactSection language={language} />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}