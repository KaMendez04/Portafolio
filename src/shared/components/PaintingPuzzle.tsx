import { useState, type KeyboardEvent } from "react"
import { Shuffle } from "lucide-react"
import { cn } from "@/lib/utils"
import SectionTitle from "@/shared/ui/SectionTitle"
import { buttonVariants } from "@/shared/ui/buttonVariants"
import { puzzlePaintings } from "@/shared/data/artPhotos"
import type { Language } from "@/shared/hooks/useLanguage"

type PaintingPuzzleProps = {
  language: Language
}

const SIZES = [3, 4] as const
type Size = (typeof SIZES)[number]

/** Orden fijo para el primer render: el HTML estático y el navegador deben coincidir */
const FIRST_ORDER = [4, 8, 1, 6, 2, 7, 3, 0, 5]

/** Reparte las piezas sin dejar ninguna en su lugar. order[pieza] = casilla */
function shuffle(size: Size): number[] {
  const order = Array.from({ length: size * size }, (_, i) => i)
  // Algoritmo de Sattolo: un solo ciclo, así ninguna pieza queda fija
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export default function PaintingPuzzle({ language }: PaintingPuzzleProps) {
  const isEs = language === "es"
  const [paintingIndex, setPaintingIndex] = useState(0)
  const [size, setSize] = useState<Size>(3)
  const [order, setOrder] = useState(FIRST_ORDER)
  const [selected, setSelected] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)

  const painting = puzzlePaintings[paintingIndex]
  const placed = order.filter((slot, piece) => slot === piece).length
  const solved = placed === order.length

  const start = (nextPainting: number, nextSize: Size) => {
    setPaintingIndex(nextPainting)
    setSize(nextSize)
    setOrder(shuffle(nextSize))
    setSelected(null)
    setMoves(0)
  }

  const pick = (piece: number) => {
    if (order[piece] === piece) return
    if (selected === null) return setSelected(piece)
    if (selected !== piece) {
      setOrder(order.map((slot, i) => (i === piece ? order[selected] : i === selected ? order[piece] : slot)))
      setMoves(moves + 1)
    }
    setSelected(null)
  }

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, slot: number) => {
    const column = slot % size
    const target = {
      ArrowLeft: column > 0 ? slot - 1 : slot,
      ArrowRight: column < size - 1 ? slot + 1 : slot,
      ArrowUp: slot - size,
      ArrowDown: slot + size,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    event.currentTarget.parentElement?.querySelector<HTMLElement>(`[data-slot="${target}"]`)?.focus()
  }

  const movesText = isEs
    ? `${moves} ${moves === 1 ? "movimiento" : "movimientos"}`
    : `${moves} ${moves === 1 ? "move" : "moves"}`
  const status = solved
    ? isEs
      ? `¡Completaste ${painting.title.es} en ${movesText}!`
      : `You completed ${painting.title.en} in ${movesText}!`
    : isEs
      ? `${placed} de ${order.length} piezas en su lugar, ${movesText}`
      : `${placed} of ${order.length} pieces in place, ${movesText}`

  return (
    <section
      id="rompecabezas"
      className="mt-24 grid scroll-mt-28 items-center gap-5 lg:mt-32 lg:grid-cols-[7fr_5fr] lg:gap-16"
    >
      <div
        role="group"
        aria-label={isEs ? `Rompecabezas de ${painting.title.es}` : `${painting.title.en} puzzle`}
        className="relative mx-auto w-full max-w-[min(100%,calc((100svh-9rem)*var(--ratio)))] overflow-hidden bg-wash"
        style={{ aspectRatio: painting.width / painting.height, "--ratio": painting.width / painting.height } as React.CSSProperties}
      >
        {order.map((slot, piece) => {
          const inPlace = slot === piece
          const isSelected = selected === piece
          const row = Math.floor(slot / size)
          const column = slot % size
          return (
            <button
              key={`${paintingIndex}-${size}-${piece}`}
              type="button"
              data-slot={slot}
              aria-pressed={isSelected}
              aria-disabled={inPlace}
              aria-label={
                (isEs ? `Fila ${row + 1}, columna ${column + 1}` : `Row ${row + 1}, column ${column + 1}`) +
                (inPlace ? (isEs ? ", en su lugar" : ", in place") : "")
              }
              onClick={() => pick(piece)}
              onKeyDown={(event) => moveFocus(event, slot)}
              className={cn(
                "absolute left-0 top-0 touch-manipulation transition-transform duration-300 ease-out focus-visible:z-20 focus-visible:-outline-offset-4 motion-reduce:transition-none",
                inPlace ? "cursor-default" : "z-10",
                isSelected && "z-20",
              )}
              style={{
                width: `${100 / size}%`,
                height: `${100 / size}%`,
                transform: `translate(${column * 100}%, ${row * 100}%)`,
              }}
            >
              <span
                className={cn(
                  "absolute transition-[inset,scale,box-shadow] duration-200",
                  inPlace ? "inset-0" : "inset-[2px] hover:scale-[0.97]",
                  isSelected && "scale-[0.9] shadow-[0_0_0_4px_var(--foreground)] hover:scale-[0.9]",
                )}
                style={{
                  backgroundImage: `url(${painting.src})`,
                  backgroundSize: `${size * 100}% ${size * 100}%`,
                  backgroundPosition: `${((piece % size) / (size - 1)) * 100}% ${(Math.floor(piece / size) / (size - 1)) * 100}%`,
                }}
              />
            </button>
          )
        })}
        {/* Al terminar, la imagen entera cubre las uniones entre piezas */}
        {solved && (
          <img
            src={painting.src}
            alt={painting.alt[language]}
            className="absolute inset-0 z-30 h-full w-full animate-in fade-in duration-500"
          />
        )}
      </div>

      <div className="max-lg:order-first">
        <SectionTitle
          title={isEs ? "Arma el cuadro" : "Put the painting together"}
          description={
            isEs
              ? "Toca dos piezas para cambiarlas de lugar. Las que quedan bien puestas se pegan."
              : "Tap two pieces to swap them. The ones in the right spot stay put."
          }
        />

        <div className="mt-6 flex gap-3" role="group" aria-label={isEs ? "Elegir cuadro" : "Choose a painting"}>
          {puzzlePaintings.map((option, index) => (
            <button
              key={option.src}
              type="button"
              aria-pressed={index === paintingIndex}
              aria-label={option.title[language]}
              onClick={() => start(index, size)}
              className={cn(
                "size-14 overflow-hidden rounded-xl transition-opacity sm:size-16",
                index === paintingIndex ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "opacity-60 hover:opacity-100",
              )}
            >
              <img src={option.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {SIZES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === size}
              onClick={() => start(paintingIndex, option)}
              className={buttonVariants({ variant: "secondary", className: cn(option === size && "border-ink! bg-wash") })}
            >
              {option * option} {isEs ? "piezas" : "pieces"}
            </button>
          ))}
          <button
            type="button"
            onClick={() => start(solved ? (paintingIndex + 1) % puzzlePaintings.length : paintingIndex, size)}
            className={buttonVariants({ variant: solved ? "primary" : "ghost" })}
          >
            <Shuffle size={17} aria-hidden />
            {solved ? (isEs ? "Armar otro" : "Solve another") : isEs ? "Mezclar" : "Shuffle"}
          </button>
        </div>

        <p aria-live="polite" className={cn("mt-5 min-h-[2lh]", solved ? "text-lg font-medium" : "text-soft")}>
          {status}
        </p>
      </div>
    </section>
  )
}
