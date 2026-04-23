type ProjectMeta = {
  title: string
  descriptionEs: string
  descriptionEn: string
  tech: string[]
  image: string
  demoUrl?: string
}

export type PortfolioProject = {
  id: number
  repoName: string
  githubUrl: string
  language: string | null
  title: string
  descriptionEs: string
  descriptionEn: string
  tech: string[]
  image: string
  demoUrl?: string
}

export const projectMeta: Record<string, ProjectMeta> = {
  Admin_CamaraGanaderosHojancha: {
    title: "Sistema Administrativo CGH",
    descriptionEs:
      "Sistema administrativo para la gestión interna de la Cámara de Ganaderos de Hojancha, con enfoque en organización, control y eficiencia operativa.",
    descriptionEn:
      "Administrative system for the internal management of the Cámara de Ganaderos de Hojancha, focused on organization, control, and operational efficiency.",
    tech: ["React", "TypeScript", "Tailwind", "Node.js", "NestJS", "MySQL"],
    image:
      "/adminCGH.png",
  },

  CamaraGanaderosHojancha_Front: {
    title: "Sistema Informativo CGH",
    descriptionEs:
      "Frontend de la plataforma digital de la Cámara de Ganaderos de Hojancha, diseñado para ofrecer una experiencia visual clara, moderna y funcional.",
    descriptionEn:
      "Frontend for the digital platform of the Cámara de Ganaderos de Hojancha, designed to provide a clear, modern, and functional visual experience.",
    tech: ["React", "TypeScript", "Tailwind", "Node.js", "NestJS", "MySQL"],
    image:
      "/informativaCGH.png",
    demoUrl: "https://www.camaraganaderoshojancha.cloud/"
    },

  "Artesan-as-Guapinol": {
    title: "Artesanías Guapinol-En Proceso",
    descriptionEs:
      "Sitio web enfocado en resaltar artesanías y contenido visual con una presentación atractiva y una estructura cuidada.",
    descriptionEn:
      "Website focused on showcasing crafts and visual content through an attractive presentation and a carefully designed structure.",
    tech: ["React", "CSS", "JavaScript"],
    image:
      "/arteGuapinol.png",
  },

  Progra4ProyectoFrontend: {
    title: "Proyecto Frontend Programación IV",
    descriptionEs:
      "Aplicación frontend desarrollada como parte de un proyecto académico, con énfasis en estructura, interacción y experiencia de usuario.",
    descriptionEn:
      "Frontend application developed as part of an academic project, with emphasis on structure, interaction, and user experience.",
    tech: ["React", "TypeScript", "Tailwind"],
    image:
      "https://res.cloudinary.com/dozwkwkvj/image/upload/v1772900814/WhatsApp_Image_2026-03-07_at_7.17.37_AM_rvuhtw.jpg",
  },

  "StroopGame-Frontend": {
    title: "Stroop Game",
    descriptionEs:
      "Interfaz frontend para un juego interactivo basado en el efecto Stroop, enfocada en claridad visual e interacción dinámica.",
    descriptionEn:
      "Frontend interface for an interactive game based on the Stroop effect, focused on visual clarity and dynamic interaction.",
    tech: ["React", "TypeScript", "Tailwind"],
    image:
      "https://res.cloudinary.com/dozwkwkvj/image/upload/v1772900815/WhatsApp_Image_2026-03-07_at_7.16.38_AM_cow9fb.jpg",
  },


  "FollowTheCoin": {
    title: "Follow the Coin-En Proceso",
    descriptionEs:
      "Juego interactivo donde los jugadores deben seguir la moneda en movimiento para ganar puntos.",
    descriptionEn:
      "Interactive game where players must follow the moving coin to score points.",
    tech: ["Next.js", "TypeScript", "CSS"],
    image:
      "/followCoin.png",
    demoUrl: "https://follow-the-coin.vercel.app/"
  },

}