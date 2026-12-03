import { useEffect } from "react"
import { Route, Routes } from "react-router-dom"
import { useTranslation } from "react-i18next"
import AOS from "aos"
import "aos/dist/aos.css"
import Home from "./pages/Home"
import { TooltipProvider } from "./components/ui/tooltip"
import { BackToTop, ScrollProgress } from "./components/ScrollEffects"

function App() {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? "en"

  // Keep <html lang/dir> in sync so RTL styles and the Arabic font apply to the whole page.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = i18n.dir(lang)
  }, [lang, i18n])

  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: "ease-out-cubic", offset: 60 })
  }, [])

  return (
    <TooltipProvider>
      <ScrollProgress />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <BackToTop />
    </TooltipProvider>
  )
}

export default App
