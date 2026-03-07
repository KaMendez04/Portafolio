import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"

import { C as Cpp } from "@/shared/icons/cpp"
import { C as CSharp } from "@/shared/icons/csharp"
import { JavaScript } from "@/shared/icons/js"

import { TypeScript } from "@/shared/icons/ts"
import { React as ReactIcon } from "@/shared/icons/react"
import { Nodejs } from "@/shared/icons/node"
import { HTML5 } from "@/shared/icons/html"
import { CSSNew } from "@/shared/icons/css"
import { MySQL } from "@/shared/icons/mysql"
import { MicrosoftSQLServer } from "@/shared/icons/sqlserver"
import { Git } from "@/shared/icons/git"
import { GitHub } from "@/shared/icons/github"
import { Figma } from "@/shared/icons/figma"


type AboutPageProps = {
  language: Language
}

type Skill = {
  name: string
  Icon: React.ElementType
}

export default function AboutPage({ language }: AboutPageProps) {
  const technicalSkills: Skill[] = [
    { name: "C++", Icon: Cpp },
    { name: "C#", Icon: CSharp },
    { name: "JavaScript", Icon: JavaScript },
    { name: "TypeScript", Icon: TypeScript },
    { name: "React", Icon: ReactIcon },
    { name: "Node.js", Icon: Nodejs },
    { name: "HTML5", Icon: HTML5 },
    { name: "CSS3", Icon: CSSNew },
    // { name: "Tailwind CSS", Icon: Tailwind }, // Icon not available
    { name: "SQL", Icon: MicrosoftSQLServer },
    { name: "MySQL", Icon: MySQL },
    { name: "Git", Icon: Git },
    { name: "GitHub", Icon: GitHub },
    { name: "Figma", Icon: Figma },
    // { name: "Arduino", Icon: Arduino }, // Icon not available
  ]

  const professionalSummary =
    language === "es"
      ? "Soy estudiante de Ingeniería en Sistemas y desarrolladora web enfocada en crear interfaces modernas, funcionales y visualmente cuidadas. Me interesa construir experiencias digitales limpias, responsivas y bien estructuradas, combinando diseño, desarrollo frontend y aprendizaje continuo. Disfruto trabajar con tecnologías como React, TypeScript, Tailwind CSS y JavaScript, y también he desarrollado proyectos académicos utilizando C++, C#, bases de datos y herramientas orientadas a la resolución de problemas reales."
      : "I am a Systems Engineering student and web developer focused on building modern, functional, and visually polished interfaces. I enjoy creating clean, responsive, and well-structured digital experiences by combining design, frontend development, and continuous learning. I work with technologies such as React, TypeScript, Tailwind CSS, and JavaScript, and I have also developed academic projects using C++, C#, databases, and tools oriented toward solving real-world problems."

  const experience = [
    {
      titleEs: "Tutora universitaria",
      titleEn: "University Tutor",
      companyEs: "Universidad Nacional",
      companyEn: "National University",
      periodEs: "Experiencia académica",
      periodEn: "Academic experience",
      descriptionEs:
        "Apoyo a estudiantes en cursos relacionados con lógica, programación y áreas afines, fortaleciendo habilidades de comunicación, liderazgo, resolución de problemas y acompañamiento académico.",
      descriptionEn:
        "Supported students in courses related to logic, programming, and related areas, strengthening communication, leadership, problem-solving, and academic mentoring skills.",
    },
    {
      titleEs: "Desarrollo de proyectos académicos y personales",
      titleEn: "Academic and Personal Project Development",
      companyEs: "Frontend / Web Development",
      companyEn: "Frontend / Web Development",
      periodEs: "En desarrollo",
      periodEn: "Ongoing",
      descriptionEs:
        "Diseño y desarrollo de interfaces web modernas, landing pages, paneles administrativos y portafolios personales utilizando React, TypeScript, Tailwind CSS y herramientas de diseño centradas en la experiencia del usuario.",
      descriptionEn:
        "Designed and developed modern web interfaces, landing pages, administrative dashboards, and personal portfolios using React, TypeScript, Tailwind CSS, and user-centered design tools.",
    },
  ]

  const education = [
    {
      titleEs: "Ingeniería en Sistemas",
      titleEn: "Systems Engineering",
      institutionEs: "Universidad Nacional de Costa Rica",
      institutionEn: "National University of Costa Rica",
      periodEs: "En curso",
      periodEn: "In progress",
      descriptionEs:
        "Formación en desarrollo de software, estructuras de datos, bases de datos, arquitectura de computadoras, programación web y resolución de problemas computacionales.",
      descriptionEn:
        "Education focused on software development, data structures, databases, computer architecture, web programming, and computational problem solving.",
    },
  ]

  return (
    <section className="pb-16 pt-28 sm:pt-32 lg:pt-36">
      <Container>
        <SectionTitle
          eyebrow={language === "es" ? "Sobre mí" : "About me"}
        />

        <div className="mt-12 space-y-8">
          {/* Foto + Summary */}
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="rounded-[28px] p-4">
              <div className="overflow-hidden rounded-[24px] border border-[var(--card-border)] bg-black/5 dark:bg-white/5">
                <img
                  src="/images/about-profile.png"
                  alt={language === "es" ? "Foto de Katheryn" : "Katheryn profile photo"}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="rounded-[28px] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap gap-3">
                <a
                  href="https://github.com/TU-USUARIO"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-[var(--card-border)] px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/TU-USUARIO"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-[var(--card-border)] px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
                >
                  LinkedIn
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
                  {language === "es" ? "Professional Summary" : "Professional Summary"}
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                  {language === "es"
                    ? "Estudiante de Ingeniería en Sistemas y desarrolladora web"
                    : "Systems Engineering student and web developer"}
                </h3>

                <p className="mt-5 max-w-3xl leading-7 text-neutral-600 dark:text-neutral-300">
                  {professionalSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Habilidades técnicas */}
         {/* Habilidades técnicas */}
<div className="rounded-[28px]  p-6 sm:p-8">
  
  <div className="mb-6">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
      {language === "es" ? "Habilidades técnicas" : "Technical Skills"}
    </p>

    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
      {language === "es"
        ? "Tecnologías con las que he trabajado"
        : "Technologies I have worked with"}
    </h3>
  </div>

  <div className="flex flex-wrap gap-3">
    {technicalSkills.map((skill) => (
      <div
        key={skill.name}
        className="flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-black/5 px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 dark:bg-white/5"
      >
        <skill.Icon className="h-5 w-5" />
        <span className="text-neutral-800 dark:text-neutral-200">
          {skill.name}
        </span>
      </div>
    ))}
  </div>

</div>

          {/* Experience */}
          <div className="rounded-[28px] p-6 sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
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
                <div
                  key={`${item.titleEs}-${index}`}
                  className="rounded-2xl border border-[var(--card-border)] bg-black/5 p-5 dark:bg-white/5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {language === "es" ? item.titleEs : item.titleEn}
                      </h4>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {language === "es" ? item.companyEs : item.companyEn}
                      </p>
                    </div>

                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {language === "es" ? item.periodEs : item.periodEn}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-600 dark:text-neutral-300">
                    {language === "es"
                      ? item.descriptionEs
                      : item.descriptionEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Educación */}
          <div className="rounded-[28px] p-6 sm:p-8 ">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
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
                <div
                  key={`${item.titleEs}-${index}`}
                  className="rounded-2xl border border-[var(--card-border)] bg-black/5 p-5 dark:bg-white/5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {language === "es" ? item.titleEs : item.titleEn}
                      </h4>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {language === "es"
                          ? item.institutionEs
                          : item.institutionEn}
                      </p>
                    </div>

                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {language === "es" ? item.periodEs : item.periodEn}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-600 dark:text-neutral-300">
                    {language === "es"
                      ? item.descriptionEs
                      : item.descriptionEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}