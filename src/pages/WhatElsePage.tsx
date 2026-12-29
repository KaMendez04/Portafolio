import { Instagram } from "lucide-react"
import { cn } from "@/lib/utils"
import Container from "@/shared/layout/Container"
import LazyVideo from "@/shared/ui/LazyVideo"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { canvases, mainPainting, smallPieces, type ArtPiece } from "@/shared/data/artPhotos"
import { INSTAGRAM_URL } from "@/shared/data/links"
import type { Language } from "@/shared/hooks/useLanguage"

type WhatElsePageProps = {
  language: Language
}

/** Sombra de un lienzo colgado en la pared */
const CANVAS = "shadow-[0_2px_4px_rgba(0,0,0,0.2),0_18px_32px_-12px_rgba(0,0,0,0.45)]"

function Caption({ title, detail }: { title: string; detail: string }) {
  return (
    <figcaption className="mt-5">
      <p className="font-medium">{title}</p>
      <p className="text-soft">{detail}</p>
    </figcaption>
  )
}

type PieceProps = {
  piece: ArtPiece
  language: Language
  imageClassName: string
  className?: string
  eager?: boolean
}

function Piece({ piece, language, imageClassName, className, eager }: PieceProps) {
  return (
    <figure className={className}>
      <img
        src={piece.src}
        width={piece.width}
        height={piece.height}
        alt={piece.alt[language]}
        loading={eager ? "eager" : "lazy"}
        className={cn("w-full object-cover", imageClassName)}
      />
      <Caption title={piece.title[language]} detail={piece.detail[language]} />
    </figure>
  )
}

export default function WhatElsePage({ language }: WhatElsePageProps) {
  const isEs = language === "es"

  return (
    <Container className="pb-28 pt-32 sm:pt-40">
      <section className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <SectionTitle
            as="h1"
            title={isEs ? "Mi mundo artístico" : "My artistic world"}
            description={
              isEs
                ? "Fuera de la pantalla pinto piezas personalizadas a mano en KM Art CR, mi emprendimiento. Cada encargo empieza con la idea de alguien y termina en un recuerdo."
                : "Away from the screen I hand-paint custom pieces at KM Art CR, my own venture. Every commission starts with someone's idea and ends up as a keepsake."
            }
          />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ className: "mt-7 w-fit" })}
          >
            <Instagram size={17} aria-hidden />
            {isEs ? "Ver en Instagram" : "View on Instagram"}
          </a>
        </div>
        <Piece piece={mainPainting} language={language} imageClassName={CANVAS} eager />
      </section>

      <section
        aria-label={isEs ? "Lienzos" : "Canvases"}
        className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3"
      >
        {canvases.map((piece) => (
          <Piece
            key={piece.src}
            piece={piece}
            language={language}
            imageClassName={cn("aspect-square", CANVAS)}
          />
        ))}
        <figure className="sm:col-span-2 lg:col-span-1">
          <LazyVideo
            src="/arte-proceso.mp4"
            label={isEs ? "Video del proceso de pintura" : "Video of the painting process"}
            playLabel={isEs ? "Reproducir video" : "Play video"}
            pauseLabel={isEs ? "Pausar video" : "Pause video"}
            className="aspect-square w-full rounded-2xl sm:aspect-video lg:aspect-square"
          />
          <Caption
            title={isEs ? "Así la pinté" : "How I painted it"}
            detail={isEs ? "Proceso de La noche estrellada" : "The Starry Night in progress"}
          />
        </figure>
      </section>

      <section className="mt-24 lg:mt-32">
        <SectionTitle title={isEs ? "Arte que cabe en la mano" : "Art that fits in your hand"} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:gap-x-10">
          {smallPieces.map((piece, index) => (
            <Piece
              key={piece.src}
              piece={piece}
              language={language}
              className={cn(index === 0 && "col-span-2 sm:col-span-1")}
              imageClassName={cn("aspect-[4/5] rounded-2xl", index === 0 && "max-sm:aspect-square")}
            />
          ))}
        </div>
      </section>
    </Container>
  )
}
