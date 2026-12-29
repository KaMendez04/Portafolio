import type { Localized } from "@/shared/hooks/useLanguage"

type PageMeta = { title: Localized; description: string }

/** Título de cada página y descripción para buscadores y enlaces compartidos */
export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: { es: "Katheryn Méndez, desarrolladora full stack", en: "Katheryn Méndez, full stack developer" },
    description:
      "Desarrolladora full stack en Costa Rica. Sistemas web y apps móviles con C#, .NET, NestJS, React y SQL Server. Inglés C1.",
  },
  "/about": {
    title: { es: "Sobre mí | Katheryn Méndez", en: "About | Katheryn Méndez" },
    description: "Experiencia, tecnologías, formación y certificaciones de Katheryn Méndez, desarrolladora full stack.",
  },
  "/what-else": {
    title: { es: "Arte | Katheryn Méndez", en: "Art | Katheryn Méndez" },
    description: "Piezas pintadas a mano por Katheryn Méndez en KM Art CR.",
  },
}
