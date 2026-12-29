import { motion } from "motion/react"
import { Download, Github, Linkedin } from "lucide-react"
import Container from "@/shared/layout/Container"
import ContactSection from "@/shared/components/ContactSection"
import ProjectCard from "@/shared/components/ProjectCard"
import ProjectShowcase from "@/shared/components/ProjectShowcase"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "@/shared/data/links"
import { featuredProjects, projects } from "@/shared/data/projects"
import type { Language, Localized } from "@/shared/hooks/useLanguage"

type ProjectsPageProps = {
  language: Language
}

const PORTRAIT = "https://res.cloudinary.com/dozwkwkvj/image/upload/f_auto,q_auto,w_900"

const facts: { label: Localized; value: Localized }[] = [
  {
    label: { es: "Experiencia", en: "Experience" },
    value: {
      es: "Consultora funcional en Produsoft, antes desarrolladora .NET",
      en: "Functional consultant at Produsoft, previously .NET developer",
    },
  },
  {
    label: { es: "Tecnologías", en: "Technologies" },
    value: { es: "C#, .NET, NestJS, React, Angular y SQL Server", en: "C#, .NET, NestJS, React, Angular and SQL Server" },
  },
  {
    label: { es: "Inglés", en: "English" },
    value: { es: "C1, certificado EF SET 64/100", en: "C1, EF SET certificate 64/100" },
  },
  {
    label: { es: "Estudios", en: "Education" },
    value: {
      es: "Ingeniería en Sistemas, UNA, promedio 9,56 de 10",
      en: "Systems Engineering, UNA, GPA 9.56 out of 10",
    },
  },
]

export default function ProjectsPage({ language }: ProjectsPageProps) {
  const isEs = language === "es"

  return (
    <>
      <Container className="pt-32 sm:pt-40">
        <section className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-[clamp(3.25rem,8.5vw,6.75rem)] font-bold leading-[0.92] tracking-[-0.04em]">
              Katheryn Méndez
            </h1>
            <p className="mt-7 max-w-[38ch] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
              {isEs
                ? "Soy desarrolladora full stack en Costa Rica. Hago sistemas web y apps móviles que convierten procesos manuales en algo rápido y claro."
                : "I'm a full stack developer in Costa Rica. I build web systems and mobile apps that turn manual processes into something fast and clear."}
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href="#proyectos" className={buttonVariants()}>
                {isEs ? "Ver proyectos" : "See projects"}
              </a>
              <a href={CV_URL[language]} download className={buttonVariants({ variant: "secondary" })}>
                <Download size={18} aria-hidden />
                {isEs ? "Descargar CV" : "Download CV"}
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary" })}>
                <Linkedin size={18} aria-hidden />
                LinkedIn
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary" })}>
                <Github size={18} aria-hidden />
                GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-first mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:order-none lg:max-w-none"
          >
            <img
              src={`${PORTRAIT}/v1772765379/ChatGPT_Image_5_mar_2026_20_49_26_qmxjmq.png`}
              alt={isEs ? "Retrato ilustrado de Katheryn Méndez" : "Illustrated portrait of Katheryn Méndez"}
              className="w-full dark:hidden"
            />
            <img
              src={`${PORTRAIT}/v1772765822/ChatGPT_Image_5_mar_2026_20_56_47_wh99wa.png`}
              alt={isEs ? "Retrato ilustrado de Katheryn Méndez" : "Illustrated portrait of Katheryn Méndez"}
              className="hidden w-full dark:block"
            />
          </motion.div>
        </section>

        <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label.es}>
              <dt className="text-soft">{fact.label[language]}</dt>
              <dd className="mt-1 text-lg font-medium leading-snug">{fact.value[language]}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="mt-28 sm:mt-36">
        <section id="proyectos" className="scroll-mt-28">
          <SectionTitle title={isEs ? "Proyectos destacados" : "Featured projects"} />
          <div className="mt-10 space-y-20 sm:space-y-28">
            {featuredProjects.map((project) => (
              <ProjectShowcase key={project.id} project={project} language={language} />
            ))}
          </div>
        </section>

        <section className="mt-28 sm:mt-36">
          <SectionTitle title={isEs ? "Más proyectos" : "More projects"} />
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} language={language} />
            ))}
          </div>
        </section>

        <ContactSection language={language} />
      </Container>
    </>
  )
}
