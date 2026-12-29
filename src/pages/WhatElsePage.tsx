import { Instagram } from "lucide-react"
import { cn } from "@/lib/utils"
import Container from "@/shared/layout/Container"
import LazyVideo from "@/shared/ui/LazyVideo"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { artImages } from "@/shared/data/artPhotos"
import { INSTAGRAM_URL } from "@/shared/data/links"
import type { Language } from "@/shared/hooks/useLanguage"

type WhatElsePageProps = {
  language: Language
}

/** Cloudinary entrega la foto en el formato y tamaño justos */
const optimized = (src: string, width: number) =>
  src.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`)

export default function WhatElsePage({ language }: WhatElsePageProps) {
  const isEs = language === "es"
  const [main, ...rest] = artImages

  return (
    <Container className="pb-28 pt-32 sm:pt-40">
      <section className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <SectionTitle
          as="h1"
          title={isEs ? "Mi mundo artístico" : "My artistic world"}
          description={
            isEs
              ? "Fuera de la pantalla pinto piezas personalizadas a mano en KM Art CR, mi emprendimiento. Cada encargo empieza con la idea de alguien y termina en un recuerdo."
              : "Away from the screen I hand-paint custom pieces at KM Art CR, my own venture. Every commission starts with someone's idea and ends up as a keepsake."
          }
        />
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={buttonVariants({ className: "w-fit" })}>
          <Instagram size={17} aria-hidden />
          {isEs ? "Ver en Instagram" : "View on Instagram"}
        </a>
      </section>

      <div className="mt-12 grid gap-3 sm:grid-cols-[4fr_3fr] sm:gap-5">
        <img
          src={optimized(main.src, 1200)}
          alt={isEs ? main.altEs : main.altEn}
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
        <LazyVideo
          src="/arte-proceso.mp4"
          label={isEs ? "Video del proceso de pintura" : "Video of the painting process"}
          playLabel={isEs ? "Reproducir video" : "Play video"}
          pauseLabel={isEs ? "Pausar video" : "Pause video"}
          className="aspect-square w-full rounded-3xl sm:aspect-auto sm:h-full"
        />
      </div>

      {/* Cinco piezas: 1 + 2 + 2 en celular, 2 + 3 en tableta, una sola fila en escritorio */}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-6 sm:gap-5 lg:grid-cols-5">
        {rest.map((image, index) => (
          <img
            key={image.src}
            src={optimized(image.src, 700)}
            alt={isEs ? image.altEs : image.altEn}
            loading="lazy"
            className={cn(
              "aspect-square w-full rounded-2xl object-cover lg:col-span-1 lg:aspect-square",
              index < 2 ? "sm:col-span-3 sm:aspect-[5/4]" : "sm:col-span-2",
              index === 0 && "col-span-2 aspect-[5/4]",
            )}
          />
        ))}
      </div>
    </Container>
  )
}
