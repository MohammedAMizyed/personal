import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import { PiTranslate } from "react-icons/pi"
import { BsList } from "react-icons/bs"
import { cn } from "@/lib/utils"
import { SECTIONS, scrollToSection, type SectionId } from "@/lib/sections"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Header() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.resolvedLanguage === "ar"
  const [active, setActive] = useState<SectionId>("home")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Glass background once the page scrolls + highlight the section in view.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      let current: SectionId = "home"
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleLanguage = () => i18n.changeLanguage(isAr ? "en" : "ar")
  const languageLabel = `${t("changeLanguage")} ${isAr ? "English" : "العربية"}`

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-3 transition-all duration-300 sm:px-4",
          scrolled
            ? "border-slate-200/70 bg-white/75 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <button
          onClick={() => scrollToSection("home")}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span className="bg-brand grid size-9 place-items-center rounded-xl font-bold text-white shadow-md shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            M
          </span>
          <span className="text-lg font-semibold text-slate-800" dir="ltr">
            Mohammed<span className="text-gradient">.dev</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={cn(
                "relative isolate cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                active === id
                  ? "text-indigo-700"
                  : "text-slate-500 hover:text-slate-900",
              )}
            >
              {active === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-indigo-500/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {t(label)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={languageLabel}
            title={languageLabel}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md"
          >
            <PiTranslate className="size-4" />
            {isAr ? "EN" : "عربي"}
          </button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label={t("Open menu")}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 md:hidden"
            >
              <BsList className="size-5" />
            </SheetTrigger>
            <SheetContent side={isAr ? "left" : "right"} className="w-[75%]">
              <SheetHeader>
                <SheetTitle dir="ltr" className="text-start">
                  Mohammed<span className="text-gradient">.dev</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {SECTIONS.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setMenuOpen(false)
                      // let the sheet close before scrolling
                      setTimeout(() => scrollToSection(id), 250)
                    }}
                    className={cn(
                      "cursor-pointer rounded-xl px-4 py-3 text-start text-lg font-medium transition-colors",
                      active === id
                        ? "bg-indigo-500/10 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                  >
                    {t(label)}
                  </button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
