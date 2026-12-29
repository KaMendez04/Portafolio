import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

type LazyVideoProps = {
  src: string
  label: string
  playLabel: string
  pauseLabel: string
  className?: string
}

/** Descarga y reproduce el video (sin sonido) solo mientras está en pantalla. */
export default function LazyVideo({ src, label, playLabel, pauseLabel, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  // Si la persona lo pausa, no se reanuda solo al volver a pasar por aquí
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!pausedByUser.current) video.play().catch(() => {})
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    pausedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  const Icon = playing ? Pause : Play

  return (
    <div className={cn("relative overflow-hidden bg-wash", className)}>
      <video
        ref={ref}
        src={src}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-paper text-ink transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <Icon size={17} fill="currentColor" strokeWidth={0} aria-hidden />
      </button>
    </div>
  )
}
