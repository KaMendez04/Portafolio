import { Route, Routes } from "react-router-dom"
import Navbar from "@/shared/layout/Navbar"
import Footer from "@/shared/layout/Footer"
import ProjectsPage from "@/pages/ProjectsPage"
import AboutPage from "@/pages/AboutPage"
import WhatElsePage from "@/pages/WhatElsePage"
import CvPage from "@/pages/CvPage"

import { useLanguage } from "@/shared/hooks/useLanguage"
import { useTheme } from "./shared/hooks/useTheme"

export default function App() {
  const { language, toggleLanguage } = useLanguage()
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <Navbar
        language={language}
        toggleLanguage={toggleLanguage}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <main>
        <Routes>
          <Route path="/" element={<ProjectsPage language={language} />} />
          <Route path="/about" element={<AboutPage language={language} />} />
          <Route path="/what-else" element={<WhatElsePage language={language} />} />
          <Route path="/cv" element={<CvPage language={language} />} />
        </Routes>
      </main>

      <Footer language={language} />
    </div>
  )
}