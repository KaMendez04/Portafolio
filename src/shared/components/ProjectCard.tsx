import type { Project } from "@/shared/data/projects"
import type { Language } from "@/shared/hooks/useLanguage"
import ProjectLinks from "@/shared/ui/ProjectLinks"

type ProjectCardProps = {
  project: Project
  language: Language
}

export default function ProjectCard({ project, language }: ProjectCardProps) {
  return (
    <article className="flex flex-col">
      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-wash">
        {project.image ? (
          <img
            src={project.image}
            alt={language === "es" ? `Pantalla de ${project.title}` : `${project.title} screen`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <ol className="flex h-full flex-wrap content-center gap-2 p-5" aria-label={language === "es" ? "Partes del sistema" : "Parts of the system"}>
            {project.stages?.map((stage) => (
              <li key={stage.es} className="rounded-md bg-ink px-2.5 py-1 text-sm font-medium text-paper">
                {stage[language]}
              </li>
            ))}
          </ol>
        )}
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-1.5 leading-relaxed text-soft">{project.description[language]}</p>
      {project.role ? <p className="mt-2 leading-relaxed">{project.role[language]}</p> : null}
      <p className="mt-3 text-sm text-soft">{project.tech.join(", ")}</p>
      {project.links.length ? (
        <ProjectLinks links={project.links} title={project.title} language={language} compact className="mt-auto pt-4" />
      ) : null}
    </article>
  )
}
