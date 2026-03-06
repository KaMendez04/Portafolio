import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"

type AboutPageProps = {
  language: Language
}

export default function AboutPage({ language }: AboutPageProps) {
  return (
    <section className="pb-16 pt-16 sm:pt-20">
      <Container>
        <SectionTitle
          eyebrow={language === "es" ? "Sobre mí" : "About me"}
          title={language === "es" ? "Quién soy y cómo trabajo" : "Who I am and how I work"}
          description={
            language === "es"
              ? "Aquí mostraremos tus tecnologías, tu historia como programadora, tus certificados y tu enfoque de aprendizaje continuo."
              : "This page will show your technologies, your story as a programmer, your certificates, and your continuous learning mindset."
          }
        />

        <div className="mt-12 rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-8 backdrop-blur-xl">
          <p className="leading-7 text-neutral-600 dark:text-neutral-300">
            {language === "es"
              ? "Base lista. En el siguiente paso aquí pondremos tu contenido real con un diseño más fuerte."
              : "Base is ready. In the next step we will place your real content here with a stronger design."}
          </p>
        </div>
      </Container>
    </section>
  )
}