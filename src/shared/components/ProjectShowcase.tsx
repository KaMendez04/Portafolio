import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import type { FeaturedProject, ProjectShot } from "@/shared/data/projects"
import type { Language } from "@/shared/hooks/useLanguage"
import ProjectLinks from "@/shared/ui/ProjectLinks"

type ProjectShowcaseProps = {
  project: FeaturedProject
  language: Language
}

function Phone({ shot, language, className }: { shot: ProjectShot; language: Language; className?: string }) {
  return (
    <img
      src={shot.src}
      alt={shot.alt[language]}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      className={cn("h-auto rounded-[1.1rem] border-[5px] border-neutral-950 bg-neutral-950 sm:rounded-[1.6rem] sm:border-[7px]", className)}
    />
  )
}

function Screen({ shot, language, className }: { shot: ProjectShot; language: Language; className?: string }) {
  return (
    <img
      src={shot.src}
      alt={shot.alt[language]}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      className={cn("h-auto rounded-lg border border-black/15 sm:rounded-xl", className)}
    />
  )
}

function Stage({ project, language }: ProjectShowcaseProps) {
  const phones = project.shots.filter((shot) => shot.device === "phone")
  const [screen, secondScreen] = project.shots.filter((shot) => shot.device === "screen")

  if (!screen) {
    // Tres celulares: el del centro queda al frente
    return (
      <div className="flex h-[300px] items-start justify-center gap-3 px-4 pt-10 sm:gap-6 sm:h-[480px] sm:px-10 sm:pt-14 lg:h-[560px]">
        {phones.map((shot, index) => (
          <Phone
            key={shot.src}
            shot={shot}
            language={language}
            className={cn(
              "w-[31%] max-w-[240px] transition-transform duration-500 ease-out",
              index === 1 ? "group-hover:-translate-y-3" : "mt-10 sm:mt-16 group-hover:-translate-y-1",
            )}
          />
        ))}
      </div>
    )
  }

  if (secondScreen) {
    // Sitio, sistema y app: escalonados para que se lea cada uno
    return (
      <div className="relative px-5 py-8 sm:px-12 sm:py-14">
        <Screen shot={screen} language={language} className="w-[78%]" />
        <Screen shot={secondScreen} language={language} className="relative -mt-[7%] ml-auto w-[70%]" />
        {phones[0] ? (
          <Phone
            shot={phones[0]}
            language={language}
            className="absolute bottom-0 left-6 w-[21%] max-w-[210px] translate-y-6 transition-transform duration-500 ease-out group-hover:translate-y-2 sm:left-16"
          />
        ) : null}
      </div>
    )
  }

  return (
    <div className="relative px-5 py-8 sm:px-12 sm:py-14">
      <Screen shot={screen} language={language} className={phones.length ? "w-[86%]" : "w-full"} />
      {phones[0] ? (
        <Phone
          shot={phones[0]}
          language={language}
          className="absolute bottom-0 right-4 w-[24%] max-w-[210px] translate-y-6 transition-transform duration-500 ease-out group-hover:translate-y-2 sm:right-10"
        />
      ) : null}
    </div>
  )
}

export default function ProjectShowcase({ project, language }: ProjectShowcaseProps) {
  return (
    <article className="group">
      <div
        className="project-field overflow-hidden rounded-3xl"
        style={{ "--field-light": project.field.light, "--field-dark": project.field.dark } as CSSProperties}
      >
        <Stage project={project} language={language} />
      </div>

      <div className="mt-7 grid gap-x-12 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
          <p className="mt-1 text-soft">{project.context[language]}</p>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{project.description[language]}</p>
          <ProjectLinks links={project.links} title={project.title} language={language} className="mt-6" />
        </div>

        <div>
          <ul className="divide-y divide-line border-y border-line">
            {project.highlights.map((highlight) => (
              <li key={highlight.es} className="py-3.5 leading-relaxed">
                {highlight[language]}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-soft">{project.tech.join(", ")}</p>
        </div>
      </div>
    </article>
  )
}
