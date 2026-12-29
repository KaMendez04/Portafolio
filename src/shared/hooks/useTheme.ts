import { useEffect, useState } from "react"

type Theme = "light" | "dark"

const STORAGE_KEY = "portfolio-theme"

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light"
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null
    if (saved === "light" || saved === "dark") return saved

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    return prefersDark ? "dark" : "light"
  })

  useEffect(() => {
    const root = document.documentElement

    if (theme === "dark") root.classList.add("dark")
    else root.classList.remove("dark")

    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const applyThemeChange = (nextTheme: Theme) => {
    setTheme(nextTheme)
  }

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark"

    if (!document.startViewTransition) {
      applyThemeChange(nextTheme)
      return
    }

    document.startViewTransition(() => {
      applyThemeChange(nextTheme)
    })
  }

  return {
    theme,
    setTheme: applyThemeChange,
    toggleTheme,
    isDark: theme === "dark",
  }
}