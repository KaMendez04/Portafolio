import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"

type WhatElsePageProps = {
  language: Language
}

export default function WhatElsePage({ language }: WhatElsePageProps) {
  return (
    <section className="pb-16 pt-16 sm:pt-20">
      <Container>
        <SectionTitle
          eyebrow={language === "es" ? "Más sobre mí" : "More about me"}
          title={language === "es" ? "Más allá del código" : "Beyond code"}
          description={
            language === "es"
              ? "Aquí pondremos tu emprendimiento artístico, tu experiencia como tutora y tus intereses personales."
              : "This page will include your artistic venture, tutoring experience, and personal interests."
          }
        />

        <div className="mt-12 rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-8 backdrop-blur-xl">
          <p className="leading-7 text-neutral-600 dark:text-neutral-300">
            {language === "es"
              ? "Luego convertimos esta página en una sección muy visual y auténtica."
              : "Later we will turn this page into a more visual and authentic section."}
          </p>
        </div>
      </Container>
    </section>
  )
}