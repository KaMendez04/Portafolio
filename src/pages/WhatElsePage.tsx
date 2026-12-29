import { Instagram, Puzzle } from "lucide-react"
import { cn } from "@/lib/utils"
import PaintingPuzzle from "@/shared/components/PaintingPuzzle"
import Container from "@/shared/layout/Container"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { canvases, mainPainting, smallPieces, tallPainting, type ArtPiece } from "@/shared/data/artPhotos"
import { INSTAGRAM_URL } from "@/shared/data/links"
import type { Language } from "@/shared/hooks/useLanguage"

type WhatElsePageProps = {
  language: Language
}

/** Sombra de un lienzo colgado en la pared */
const CANVAS = "shadow-[0_2px_4px_rgba(0,0,0,0.2),0_18px_32px_-12px_rgba(0,0,0,0.45)]"

const PAIR = "grid grid-cols-2 content-start gap-x-4 gap-y-10 sm:gap-x-8 lg:gap-x-10"

/** Las fotos con más resolución se muestran más grandes */
const isLarge = (piece: ArtPiece) => piece.width >= 900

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
  const square = (piece: ArtPiece) => (
    <Piece key={piece.src} piece={piece} language={language} imageClassName={cn("aspect-square", CANVAS)} />
  )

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
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={buttonVariants()}>
              <Instagram size={17} aria-hidden />
              {isEs ? "Ver en Instagram" : "View on Instagram"}
            </a>
            <a href="#rompecabezas" className={buttonVariants({ variant: "secondary" })}>
              <Puzzle size={17} aria-hidden />
              {isEs ? "Armar un cuadro" : "Solve a painting"}
            </a>
          </div>
        </div>
        <Piece piece={mainPainting} language={language} imageClassName={CANVAS} eager />
      </section>

      <section aria-label={isEs ? "Lienzos" : "Canvases"} className="mt-20 space-y-10 lg:mt-28 lg:space-y-14">
        <div className={PAIR}>{canvases.filter(isLarge).map(square)}</div>
        {/* Las proporciones hacen que el cuadro alto mida lo mismo que las dos filas de al lado */}
        <div className="grid gap-x-4 gap-y-10 sm:grid-cols-[37fr_50fr] sm:gap-x-8 lg:gap-x-10">
          <Piece piece={tallPainting} language={language} imageClassName={CANVAS} />
          <div className={PAIR}>{canvases.filter((piece) => !isLarge(piece)).map(square)}</div>
        </div>
      </section>

      <PaintingPuzzle language={language} />

      <section className="mt-24 lg:mt-32">
        <SectionTitle title={isEs ? "Arte que cabe en la mano" : "Art that fits in your hand"} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:gap-x-10">
          {smallPieces.map((piece) => (
            <Piece key={piece.src} piece={piece} language={language} imageClassName="aspect-[4/5] rounded-2xl" />
          ))}
        </div>
      </section>
    </Container>
  )
}
