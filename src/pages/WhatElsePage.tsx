import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import type { Language } from "@/shared/hooks/useLanguage"
import { artImages } from "@/shared/data/artPhotos"

type WhatElsePageProps = {
  language: Language
}

export default function WhatElsePage({ language }: WhatElsePageProps) {
  const isEs = language === "es"

  return (
    <section className="pb-16 pt-28 sm:pt-32 lg:pt-36">
      <Container>
        {/* Header */}
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            eyebrow={isEs ? "Más sobre mí" : "More about me"}
            title={isEs ? "Mi mundo artístico" : "My artistic world"}
            description={
              isEs
                ? "Además de la tecnología, también creo piezas personalizadas a través de mi emprendimiento artístico."
                : "Besides technology, I also create custom pieces through my artistic venture."
            }
          />
        </div>

        {/* Main layout */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left collage */}
          <div className="grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[200px] lg:auto-rows-[220px]">
            <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[var(--card-border)] bg-[var(--card)]">
              <img
                src={artImages[0].src}
                alt={isEs ? artImages[0].altEs : artImages[0].altEn}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 sm:p-8">
                <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900">
                  KM Art CR
                </span>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/95 sm:text-base">
                  {isEs
                    ? "Arte personalizado, hecho con detalle, color e intención."
                    : "Custom art made with detail, color, and intention."}
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[var(--card-border)] bg-[var(--card)]">
              <img
                src={artImages[1].src}
                alt={isEs ? artImages[1].altEs : artImages[1].altEn}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[var(--card-border)] bg-[var(--card)]">
              <img
                src={artImages[2].src}
                alt={isEs ? artImages[2].altEs : artImages[2].altEn}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[26px] sm:rounded-[30px] border border-[var(--card-border)] bg-[var(--card)] p-5 sm:p-7 backdrop-blur-xl">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                {isEs ? "Emprendimiento creativo" : "Creative venture"}
              </p>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl dark:text-white">
                {isEs
                  ? "Pinto ideas que se convierten en recuerdos."
                  : "I paint ideas that turn into memories."}
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base dark:text-neutral-300">
                {isEs
                  ? "Esta parte de mí refleja mi lado más artístico: piezas personalizadas, trabajos hechos a mano y creaciones con identidad propia."
                  : "This side of me reflects my artistic side: personalized pieces, handmade work, and creations with their own identity."}
              </p>
            </div>

            <div className="group relative min-h-[220px] overflow-hidden rounded-[26px] sm:min-h-[260px] sm:rounded-[30px] border border-[var(--card-border)] bg-[var(--card)] lg:flex-1">
              <img
                src={artImages[4].src}
                alt={isEs ? artImages[4].altEs : artImages[4].altEn}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
          </div>
        </div>

        {/* Mini cards */}
        <div className="mx-auto mt-6 grid max-w-5xl gap-4 sm:mt-8 md:grid-cols-3">
          <div className="rounded-[22px] sm:rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] px-5 py-4 text-sm text-neutral-700 backdrop-blur-xl dark:text-neutral-300">
            {isEs ? "Piezas personalizadas" : "Custom pieces"}
          </div>

          <div className="rounded-[22px] sm:rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] px-5 py-4 text-sm text-neutral-700 backdrop-blur-xl dark:text-neutral-300">
            {isEs ? "Hecho a mano con detalle" : "Handmade with detail"}
          </div>

          <div className="rounded-[22px] sm:rounded-[24px] border border-[var(--card-border)] bg-[var(--card)] px-5 py-4 text-sm text-neutral-700 backdrop-blur-xl dark:text-neutral-300">
            {isEs ? "Arte con intención" : "Art with intention"}
          </div>
        </div>

        {/* Secondary gallery */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group relative overflow-hidden rounded-[24px] sm:rounded-[26px] border border-[var(--card-border)] bg-[var(--card)]">
            <img
              src={artImages[3].src}
              alt={isEs ? artImages[3].altEs : artImages[3].altEn}
              className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[260px]"
            />
          </div>

          <div className="group relative overflow-hidden rounded-[24px] sm:rounded-[26px] border border-[var(--card-border)] bg-[var(--card)]">
            <img
              src={artImages[5].src}
              alt={isEs ? artImages[5].altEs : artImages[5].altEn}
              className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[260px]"
            />
          </div>

          <div className="rounded-[24px] sm:rounded-[26px] border border-dashed border-[var(--card-border)] bg-[var(--card)] p-5 sm:p-6 backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
              {isEs ? "Aquí puedes poner" : "You can place here"}
            </p>

            <div className="mt-4 space-y-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
              <p>{isEs ? "• una foto tuya pintando" : "• a photo of you painting"}</p>
              <p>{isEs ? "• una captura de pedidos o proceso" : "• an orders/process shot"}</p>
              <p>{isEs ? "• una pieza favorita o más vendida" : "• a favorite or best-selling piece"}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}