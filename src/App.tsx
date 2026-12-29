import { lazy, Suspense, useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { motion, MotionConfig } from "motion/react"
import Navbar from "@/shared/layout/Navbar"
import Footer from "@/shared/layout/Footer"
import ProjectsPage from "@/pages/ProjectsPage"
import ScrollToTop from "@/shared/ui/ScrollTop"
import { pageMeta } from "@/shared/data/pageMeta"
import { useLanguage } from "@/shared/hooks/useLanguage"
import { useTheme } from "@/shared/hooks/useTheme"
import Cursor from "@/shared/components/Cursor"

const AboutPage = lazy(() => import("@/pages/AboutPage"))
const WhatElsePage = lazy(() => import("@/pages/WhatElsePage"))

export default function App() {
  const { language, toggleLanguage } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = (pageMeta[pathname.replace(/(.)\/$/, "$1")] ?? pageMeta["/"]).title[language]
  }, [pathname, language])

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <Navbar
        language={language}
        toggleLanguage={toggleLanguage}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <motion.main
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="min-h-screen"
      >
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<ProjectsPage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route path="/what-else" element={<WhatElsePage language={language} />} />
          </Routes>
        </Suspense>
        <ScrollToTop />
      </motion.main>

      <Footer language={language} />
    </MotionConfig>
  )
}
