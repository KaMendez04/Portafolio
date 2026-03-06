import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import Button from "@/shared/ui/Button"
import type { Language } from "@/shared/hooks/useLanguage"

type CvPageProps = {
  language: Language
}

export default function CvPage({ language }: CvPageProps) {
  return (
    <section className="pb-16 pt-16 sm:pt-20">
      <Container>
        <SectionTitle
          eyebrow="CV"
          title={
            language === "es"
              ? "Resumen profesional y enlaces"
              : "Professional summary and links"
          }
          description={
            language === "es"
              ? "Aquí colocaremos tu resumen profesional, GitHub, LinkedIn y acceso a tu currículum."
              : "Here we will place your professional summary, GitHub, LinkedIn, and resume access."
          }
        />

        <div className="mt-12 rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-8 backdrop-blur-xl">
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => window.open("/resume.pdf", "_blank")}
            >
              {language === "es" ? "Ver CV" : "View CV"}
            </Button>

            <a href="/resume.pdf" download>
              <Button variant="secondary">
                {language === "es" ? "Descargar CV" : "Download CV"}
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}