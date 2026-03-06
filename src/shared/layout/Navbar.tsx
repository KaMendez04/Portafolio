import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import Container from "@/shared/layout/Container"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/hooks/useLanguage"

type NavbarProps = {
  language: Language
  toggleLanguage: () => void
  isDark: boolean
  toggleTheme: () => void
}

export default function Navbar({
  language,
  toggleLanguage,
  isDark,
  toggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const navItems = [
    { to: "/", labelEs: "Proyectos", labelEn: "Work" },
    { to: "/about", labelEs: "Acerca de mí", labelEn: "About" },
    { to: "/what-else", labelEs: "Más sobre mí", labelEn: "Resume" },
  ]

  const langLabel = language === "es" ? "ENG" : "ESP"

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollDifference = currentScrollY - lastScrollY

          if (currentScrollY <= 40) {
            setIsVisible(true)
            } else if (scrollDifference > 18) {
            setIsVisible(false)
            setMenuOpen(false)
            } else if (scrollDifference < -14) {
            setIsVisible(true)
            }

          setLastScrollY(currentScrollY)
          ticking = false
        })

        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const logoSrc = isDark
    ? "https://res.cloudinary.com/dozwkwkvj/image/upload/v1772768835/ChatGPT_Image_5_mar_2026_21_47_03_ujtprs.png"
    : "https://res.cloudinary.com/dozwkwkvj/image/upload/v1772768998/ChatGPT_Image_5_mar_2026_21_49_49_qisnav.png"

  return (
    <motion.header
        className="sticky top-0 z-50"
        initial={{ y: 0 }}
        animate={{
            y: isVisible ? 0 : -100,
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container className="pt-4 sm:pt-6">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="rounded-[28px] border border-black/10 bg-white/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/80 sm:px-5 lg:px-7">
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-6">
              {/* Left: logo */}
              <div className="flex items-center">
                <NavLink
                  to="/"
                  aria-label="Katheryn Méndez Home"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 sm:h-12 sm:w-12"
                >
                  <img
                    src={logoSrc}
                    alt="Katheryn Méndez logo"
                    className="h-8 w-8 object-contain sm:h-9 sm:w-9"
                  />
                </NavLink>
              </div>

              {/* Center: desktop nav */}
              <nav className="hidden items-center justify-center gap-8 md:flex lg:gap-10">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "relative inline-flex flex-col items-center text-base font-medium transition-colors duration-300",
                        isActive
                          ? "text-neutral-950 dark:text-white"
                          : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{language === "es" ? item.labelEs : item.labelEn}</span>
                        <span
                          className={cn(
                            "mt-1 h-[2px] rounded-full bg-neutral-950 transition-all duration-300 dark:bg-white",
                            isActive ? "w-10 opacity-100" : "w-0 opacity-0"
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* Right: desktop actions */}
              <div className="hidden items-center gap-3 md:flex">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 px-4 text-sm font-medium text-neutral-700 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white dark:hover:text-neutral-950"
                >
                  {langLabel}
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-all duration-200 hover:bg-neutral-100 active:scale-95 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {isDark ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Mobile actions */}
              <div className="flex items-center justify-end gap-2 md:hidden">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-all duration-200 hover:bg-neutral-100 active:scale-95 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {isDark ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition-all duration-200 hover:bg-neutral-100 active:scale-95 dark:border-white/10 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  <div className="relative h-4 w-5">
                    <span
                      className={cn(
                        "absolute left-0 top-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300",
                        menuOpen && "top-[7px] rotate-45"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-current transition-all duration-300",
                        menuOpen && "opacity-0"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-current transition-all duration-300",
                        menuOpen && "top-[7px] -rotate-45"
                      )}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-3 md:hidden"
              >
                <div className="overflow-hidden rounded-[24px] border border-black/10 bg-white/90 shadow-[0_14px_36px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/90">
                  <nav className="flex flex-col p-2">
                    {navItems.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            "rounded-2xl px-4 py-3 text-[15px] font-medium transition-all duration-200",
                            isActive
                              ? "bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-white"
                              : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                          )
                        }
                      >
                        {language === "es" ? item.labelEs : item.labelEn}
                      </NavLink>
                    ))}

                    <div className="mt-2 border-t border-black/10 px-2 pt-3 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          toggleLanguage()
                          setMenuOpen(false)
                        }}
                        className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 px-4 text-sm font-medium text-neutral-700 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white dark:hover:text-neutral-950"
                      >
                        {langLabel}
                      </button>
                    </div>
                  </nav>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Container>
    </motion.header>
  )
}