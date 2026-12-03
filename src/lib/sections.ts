// `label` is the translation key, `id` is the DOM id of the section in Home.tsx.
export const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const

export type SectionId = (typeof SECTIONS)[number]["id"]

export function scrollToSection(id: SectionId) {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}
