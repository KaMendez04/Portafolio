import Container from "@/shared/layout/Container"
import { GITHUB_URL, LINKEDIN_URL } from "@/shared/data/links"
import type { Language } from "@/shared/hooks/useLanguage"

type FooterProps = {
  language: Language
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-soft sm:flex-row">
        <p>
          © 2026 Katheryn Méndez, {language === "es" ? "desarrolladora full stack" : "full stack developer"}
        </p>
        <div className="flex gap-6">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="py-1 transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="py-1 transition-colors hover:text-ink">
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  )
}
