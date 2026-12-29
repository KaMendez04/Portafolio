import { useEffect, useMemo, useState } from "react"

export type Language = "es" | "en"

/** Texto en los dos idiomas del sitio */
export type Localized = Record<Language, string>

const STORAGE_KEY = "portfolio-language"

const dictionary = {
  es: {
    projects: "Proyectos",
    about: "Sobre mí",
    whatElse: "¿Qué más?",
    cv: "CV",
    heroRole: "Ingeniera en Sistemas · Desarrolladora Web",
    footerText: "Diseño y desarrollo experiencias digitales modernas.",
    languageButton: "ENG / ESP",
    themeLight: "Claro",
    themeDark: "Oscuro",
  },
  en: {
    projects: "Projects",
    about: "About me",
    whatElse: "What else?",
    cv: "CV",
    heroRole: "Systems Engineer · Web Developer",
    footerText: "I design and build modern digital experiences.",
    languageButton: "ENG / ESP",
    themeLight: "Light",
    themeDark: "Dark",
  },
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "es"
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null
    return saved === "en" ? "en" : "es"
  })

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = () => {
    const next = language === "es" ? "en" : "es"
    setLanguage(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  const t = useMemo(() => dictionary[language], [language])

  return {
    language,
    setLanguage,
    toggleLanguage,
    t,
  }
}