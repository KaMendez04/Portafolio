import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react"

import { cn } from "@/lib/utils"
import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { certifications, education, experience, languages, skillGroups } from "@/shared/data/about"
import { CV_URL, GITHUB_URL, LINKEDIN_URL } from "@/shared/data/links"
import type { Language } from "@/shared/hooks/useLanguage"

type AboutPageProps = {
  language: Language
}

const certificationYears = [...new Set(certifications.map((cert) => cert.year))].sort()

export default function AboutPage({ language }: AboutPageProps) {
  const isEs = language === "es"
  const [activeYear, setActiveYear] = useState(certificationYears.at(-1) ?? "")
  const visibleCertifications = certifications.filter((cert) => cert.year === activeYear)

  return (
    <Container className="space-y-24 pb-28 pt-32 sm:space-y-32 sm:pt-40">
      <section className="grid items-center gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] lg:gap-16">
        <img
          src="https://res.cloudinary.com/dozwkwkvj/image/upload/f_auto,q_auto,w_800/v1772850680/WhatsApp_Image_2026-03-06_at_3.42.51_PM_ug3ral.jpg"
          alt={isEs ? "Foto de Katheryn Méndez" : "Photo of Katheryn Méndez"}
          className="aspect-[3/4] w-full max-w-[360px] rounded-3xl object-cover"
        />
        <div>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {isEs ? "Programo y pinto" : "I code and I paint"}
          </h1>
          <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed">
            <p>
              {isEs
                ? "Soy desarrolladora full stack y terminé el Bachillerato en Ingeniería en Sistemas de Información en la Universidad Nacional de Costa Rica. Hoy trabajo en Produsoft como consultora funcional de productos que extienden Softland ERP, donde antes desarrollé en .NET. También programo con React, Angular, TypeScript y NestJS."
                : "I'm a full stack developer and I completed my bachelor's coursework in Information Systems Engineering at the National University of Costa Rica. Today I'm a functional consultant at Produsoft for products that extend Softland ERP, where I previously worked as a .NET developer. I also build with React, Angular, TypeScript and NestJS."}
            </p>
            <p>
              {isEs
                ? "Me gusta entender primero cómo trabaja la gente y después construir algo que le ahorre tiempo. También cuido cómo se ve: las interfaces son la parte donde se juntan mi lado técnico y el artístico."
                : "I like to understand how people work first, then build something that saves them time. I also care about how it looks: interfaces are where my technical and artistic sides meet."}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CV_URL[language]} download className={buttonVariants()}>
              <Download size={17} aria-hidden />
              {isEs ? "Descargar CV" : "Download CV"}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary" })}>
              <Linkedin size={17} aria-hidden />
              LinkedIn
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "secondary" })}>
              <Github size={17} aria-hidden />
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle title={isEs ? "Experiencia" : "Experience"} />
        <ol className="mt-8 border-t border-line">
          {experience.map((item) => (
            <li key={item.title.es} className="grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[190px_1fr]">
              <p className="text-soft">{item.period[language]}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title[language]}</h3>
                <p className="mt-0.5 text-soft">{item.company[language]}</p>
                <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-soft">
                  {item.points.map((point) => (
                    <li key={point.es}>{point[language]}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle title={isEs ? "Idiomas" : "Languages"} />
        <div className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]">
          {languages.map((item) => (
            <div
              key={item.name.es}
              className={cn("rounded-3xl p-7 sm:p-9", item.proof.length ? "bg-ink text-paper" : "bg-wash")}
            >
              <h3 className="text-xl font-medium">{item.name[language]}</h3>
              <p className="font-display mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{item.level[language]}</p>
              {item.proof.length ? (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                  {item.proof.map((proof) => (
                    <li key={proof.title.es}>
                      <p className="font-medium">{proof.title[language]}</p>
                      <p className="mt-1 opacity-75">{proof.detail[language]}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title={isEs ? "Tecnologías con las que he trabajado" : "Technologies I have worked with"} />
        <dl className="mt-8 border-t border-line">
          {skillGroups.map((group) => (
            <div key={group.title.es} className="grid gap-x-10 gap-y-3 border-b border-line py-6 md:grid-cols-[190px_1fr]">
              <dt className="text-soft">{group.title[language]}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-3">
                {group.skills.map(({ name, Icon }) => (
                  <span key={name} className="inline-flex items-center gap-2 text-lg">
                    {Icon ? <Icon className="size-5 shrink-0" aria-hidden /> : null}
                    {name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <SectionTitle title={isEs ? "Formación académica" : "Education"} />
        <ol className="mt-8 border-t border-line">
          {education.map((item) => (
            <li key={item.title.es} className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[190px_1fr_270px]">
              <p className="text-soft">{item.period}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{item.title[language]}</h3>
                <p className="mt-0.5 text-soft">{item.institution[language]}</p>
              </div>
              <p className="font-medium md:text-right">{item.detail[language]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle
          title={isEs ? "Certificaciones" : "Certifications"}
          description={
            isEs
              ? `${certifications.length} certificados desde 2017. Elige un año para ver los de ese período.`
              : `${certifications.length} certificates since 2017. Pick a year to see the ones from that period.`
          }
        />

        <div className="relative mt-8 grid grid-cols-3 gap-y-2 sm:flex sm:justify-between">
          <div aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px bg-line sm:block" />
          {certificationYears.map((year) => (
            <button
              key={year}
              type="button"
              aria-pressed={year === activeYear}
              onClick={() => setActiveYear(year)}
              className={cn(
                "relative h-11 rounded-full bg-paper px-4 font-medium transition-colors duration-200 lg:px-6",
                year === activeYear ? "text-paper" : "text-soft hover:text-ink",
              )}
            >
              {year === activeYear ? (
                <motion.span
                  layoutId="active-year"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              ) : null}
              <span className="relative">{year}</span>
            </button>
          ))}
        </div>

        {/* La altura mínima evita que la página salte al cambiar de año */}
        <div className="mt-8 sm:min-h-[300px]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={activeYear}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="grid gap-x-10 sm:grid-cols-2"
            >
              {visibleCertifications.map((cert) => (
                <li key={cert.title} className="border-b border-line py-4">
                  <p className="text-lg font-medium leading-snug">{cert.title}</p>
                  <p className="mt-0.5 text-soft">{cert.organization}</p>
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 font-medium underline underline-offset-4">
                      {isEs ? "Ver credencial" : "View credential"}
                      <ArrowUpRight size={16} aria-hidden />
                    </a>
                  ) : null}
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </section>
    </Container>
  )
}
