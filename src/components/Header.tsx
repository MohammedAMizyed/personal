import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import { PiTranslate } from "react-icons/pi"
import {
  FiBriefcase,
  FiChevronRight,
  FiCode,
  FiFolder,
  FiHome,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi"
import { FaWhatsapp } from "react-icons/fa"
import type { IconType } from "react-icons"
import { cn } from "@/lib/utils"
import { SECTIONS, scrollToSection, type SectionId } from "@/lib/sections"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import SocialLinks from "./SocialLinks"

const SECTION_ICONS: Record<SectionId, IconType> = {
  home: FiHome,
  skills: FiCode,
  experience: FiBriefcase,
  projects: FiFolder,
  contact: FiMail,
}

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
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:text-indigo-600 active:scale-95 md:hidden"
            >
              <FiMenu className="size-5" />
            </SheetTrigger>

            <SheetContent
              side={isAr ? "left" : "right"}
              showCloseButton={false}
              className="w-[86%] max-w-sm gap-0 overflow-x-hidden overflow-y-auto border-none bg-white/95 p-0 backdrop-blur-xl"
            >
              {/* Decorative glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -end-20 -top-20 size-64 rounded-full bg-indigo-400/20 blur-3xl"
              />

              {/* Top bar: logo + close */}
              <div className="relative flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <SheetTitle className="flex items-center gap-2.5" dir="ltr">
                  <span className="bg-brand grid size-9 place-items-center rounded-xl font-bold text-white shadow-md shadow-indigo-500/30">
                    M
                  </span>
                  <span className="text-lg font-semibold text-slate-800">
                    Mohammed<span className="text-gradient">.dev</span>
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  {t("Open menu")}
                </SheetDescription>
                <SheetClose
                  aria-label="Close"
                  className="grid size-9 cursor-pointer place-items-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 hover:rotate-90 hover:bg-slate-900 hover:text-white"
                >
                  <FiX className="size-5" />
                </SheetClose>
              </div>

              {/* Links */}
              <nav className="relative flex flex-col gap-1.5 px-4 py-5">
                {SECTIONS.map(({ id, label }, i) => {
                  const Icon = SECTION_ICONS[id]
                  const isActive = active === id
                  return (
                    <motion.button
                      key={id}
                      initial={{ opacity: 0, x: isAr ? -24 : 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.35, ease: "easeOut" }}
                      onClick={() => {
                        setMenuOpen(false)
                        // let the drawer close before scrolling
                        setTimeout(() => scrollToSection(id), 250)
                      }}
                      className={cn(
                        "group relative flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3 text-start transition-colors duration-200",
                        isActive
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )}
                    >
                      {isActive && (
                        <span className="bg-brand absolute inset-y-3 start-0 w-1 rounded-full" />
                      )}
                      <span
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-xl transition-all duration-200",
                          isActive
                            ? "bg-brand text-white shadow-md shadow-indigo-500/30"
                            : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-indigo-600 group-hover:shadow-sm",
                        )}
                      >
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="flex-1 text-base font-semibold">
                        {t(label)}
                      </span>
                      <span className="text-xs font-medium text-slate-300 tabular-nums">
                        0{i + 1}
                      </span>
                      <FiChevronRight
                        className={cn(
                          "size-4 transition-transform duration-200 rtl:rotate-180",
                          isActive ? "text-indigo-500" : "text-slate-300",
                        )}
                      />
                    </motion.button>
                  )
                })}
              </nav>

              {/* Bottom: language, CTA, availability, socials */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="relative mt-auto flex flex-col gap-4 border-t border-slate-100 px-5 py-6"
              >
                <button
                  onClick={toggleLanguage}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600"
                >
                  <span className="flex items-center gap-2">
                    <PiTranslate className="size-5" />
                    {languageLabel}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold">
                    {isAr ? "EN" : "AR"}
                  </span>
                </button>

                <a
                  href="https://wa.me/972599634192"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand shine flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/30"
                >
                  <FaWhatsapp className="size-5" />
                  {t("Contact Me")}
                </a>

                <span className="inline-flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  {t("Available for hire")}
                </span>
                <SocialLinks className="justify-center" />
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
