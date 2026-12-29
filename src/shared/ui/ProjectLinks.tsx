import { ArrowUpRight, Github } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProjectLink } from "@/shared/data/projects"
import type { Language } from "@/shared/hooks/useLanguage"
import { buttonVariants } from "@/shared/ui/buttonVariants"

type ProjectLinksProps = {
  links: ProjectLink[]
  title: string
  language: Language
  compact?: boolean
  className?: string
}

export default function ProjectLinks({ links, title, language, compact, className }: ProjectLinksProps) {
  return (
    <div className={cn("flex flex-wrap gap-x-5 gap-y-3", !compact && "gap-x-3", className)}>
      {links.map((link) => {
        const Icon = link.kind === "live" ? ArrowUpRight : Github
        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${link.label[language]}: ${title}`}
            className={
              compact
                ? "inline-flex items-center gap-1.5 py-1 font-medium underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
                : buttonVariants({ variant: link.kind === "live" ? "primary" : "secondary" })
            }
          >
            <Icon size={17} aria-hidden />
            {link.label[language]}
          </a>
        )
      })}
    </div>
  )
}
