import type { Language } from "@/shared/hooks/useLanguage"

type Localized = Record<Language, string>

export type ArtPiece = {
  src: string
  width: number
  height: number
  title: Localized
  detail: Localized
  alt: Localized
}

/** El año de cada lienzo es el que aparece junto a la firma. */
export const mainPainting: ArtPiece = {
  src: "/art/noche-estrellada.webp",
  width: 1040,
  height: 690,
  title: { es: "La noche estrellada", en: "The Starry Night" },
  detail: { es: "Mi versión del cuadro de Van Gogh, 2025", en: "My take on Van Gogh's painting, 2025" },
  alt: {
    es: "Lienzo de La noche estrellada con cielo azul en remolinos, estrellas amarillas y un ciprés oscuro",
    en: "Canvas of The Starry Night with a swirling blue sky, yellow stars and a dark cypress",
  },
}

export const canvases: ArtPiece[] = [
  {
    src: "/art/bote.webp",
    width: 960,
    height: 960,
    title: { es: "Bote entre remolinos", en: "Boat among swirls" },
    detail: { es: "Lienzo, 2025", en: "Canvas, 2025" },
    alt: {
      es: "Lienzo visto desde arriba: una persona con sombrero rema en un bote sobre agua azul en remolinos",
      en: "Canvas seen from above: a person in a hat rows a boat over swirling blue water",
    },
  },
  {
    src: "/art/principito.webp",
    width: 760,
    height: 760,
    title: { es: "El Principito", en: "The Little Prince" },
    detail: { es: "Lienzo, 2024", en: "Canvas, 2024" },
    alt: {
      es: "Lienzo del Principito sentado junto a su rosa en un planeta amarillo, bajo estrellas fugaces",
      en: "Canvas of the Little Prince sitting by his rose on a yellow planet under shooting stars",
    },
  },
  {
    src: "/art/dragon.webp",
    width: 720,
    height: 720,
    title: { es: "El viaje de Chihiro", en: "Spirited Away" },
    detail: { es: "Lienzo, 2024", en: "Canvas, 2024" },
    alt: {
      es: "Lienzo de Haku, el dragón blanco, frente a Chihiro sobre un mar rosado y celeste",
      en: "Canvas of Haku, the white dragon, facing Chihiro over a pink and light blue sea",
    },
  },
  {
    src: "/art/cachorro-rosado.webp",
    width: 720,
    height: 720,
    title: { es: "Cachorro en rosado", en: "Puppy in pink" },
    detail: { es: "Lienzo, 2024", en: "Canvas, 2024" },
    alt: {
      es: "Lienzo con el retrato de un cachorro salchicha negro y café sobre fondo rosado",
      en: "Canvas portrait of a black and tan dachshund puppy on a pink background",
    },
  },
  {
    src: "/art/cabana-misterio.webp",
    width: 900,
    height: 900,
    title: { es: "Gravity Falls", en: "Gravity Falls" },
    detail: { es: "Lienzo, 2023", en: "Canvas, 2023" },
    alt: {
      es: "Lienzo de la Cabaña del Misterio entre pinos, con sus rótulos torcidos",
      en: "Canvas of the Mystery Shack among pine trees, with its crooked signs",
    },
  },
  {
    src: "/art/cachorro-pastel.webp",
    width: 720,
    height: 720,
    title: { es: "Cachorro en pastel", en: "Puppy in pastel" },
    detail: { es: "Lienzo, 2025", en: "Canvas, 2025" },
    alt: {
      es: "Lienzo de un cachorro salchicha sentado sobre un halo celeste y lila",
      en: "Canvas of a dachshund puppy sitting against a light blue and lilac glow",
    },
  },
]

export const tallPainting: ArtPiece = {
  src: "/art/your-name.webp",
  width: 720,
  height: 1088,
  title: { es: "Your Name", en: "Your Name" },
  detail: { es: "Lienzo, 2024", en: "Canvas, 2024" },
  alt: {
    es: "Lienzo de Your Name: Taki y Mitsuha de espaldas bajo un cometa, entre la ciudad y el campo",
    en: "Canvas of Your Name: Taki and Mitsuha seen from behind under a comet, between city and countryside",
  },
}

export const smallPieces: ArtPiece[] = [
  {
    src: "/art/figura-tanjiro.webp",
    width: 800,
    height: 1000,
    title: { es: "Tanjiro", en: "Tanjiro" },
    detail: { es: "Figura", en: "Figure" },
    alt: {
      es: "Figura de Tanjiro con su espada y su haori verde a cuadros, sostenida en una mano",
      en: "Tanjiro figure with his sword and green checkered haori, held in one hand",
    },
  },
  {
    src: "/art/llavero-red-dead.webp",
    width: 576,
    height: 720,
    title: { es: "Red Dead Redemption", en: "Red Dead Redemption" },
    detail: { es: "Llavero", en: "Keychain" },
    alt: {
      es: "Llavero redondo rojo y naranja con un vaquero que apunta con su pistola",
      en: "Round red and orange keychain with a cowboy aiming his gun",
    },
  },
  {
    src: "/art/figura-nezuko.webp",
    width: 800,
    height: 1000,
    title: { es: "Nezuko", en: "Nezuko" },
    detail: { es: "Figura", en: "Figure" },
    alt: {
      es: "Figura de Nezuko con kimono rosado, sostenida en una mano",
      en: "Nezuko figure in a pink kimono, held in one hand",
    },
  },
  {
    src: "/art/llavero-naruto.webp",
    width: 461,
    height: 576,
    title: { es: "Naruto", en: "Naruto" },
    detail: { es: "Llavero", en: "Keychain" },
    alt: {
      es: "Llavero transparente con Naruto sonriendo y haciendo la señal de paz",
      en: "Clear keychain with Naruto smiling and making a peace sign",
    },
  },
  {
    src: "/art/llavero-principito.webp",
    width: 576,
    height: 720,
    title: { es: "El Principito", en: "The Little Prince" },
    detail: { es: "Llavero", en: "Keychain" },
    alt: {
      es: "Llavero azul con el Principito y el zorro sentados en un planeta amarillo",
      en: "Blue keychain with the Little Prince and the fox sitting on a yellow planet",
    },
  },
  {
    src: "/art/llavero-noche.webp",
    width: 576,
    height: 720,
    title: { es: "La noche estrellada", en: "The Starry Night" },
    detail: { es: "Llavero", en: "Keychain" },
    alt: {
      es: "Llavero redondo con La noche estrellada en miniatura",
      en: "Round keychain with a miniature Starry Night",
    },
  },
]

/** Cuadros que se pueden armar en el rompecabezas */
export const puzzlePaintings: ArtPiece[] = [
  mainPainting,
  ...canvases.filter(({ src }) => /dragon|cabana|cachorro-rosado/.test(src)),
]
