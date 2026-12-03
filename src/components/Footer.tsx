import { useTranslation } from "react-i18next"
import SocialLinks from "./SocialLinks"

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-16 border-t border-slate-200/80 bg-white/60 backdrop-blur">
      <div className="bg-brand absolute inset-x-0 -top-px mx-auto h-px max-w-xl opacity-60" />
      <div className="container flex max-w-6xl flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="text-center md:text-start">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span className="bg-brand grid size-9 place-items-center rounded-xl font-bold text-white shadow-md shadow-indigo-500/30">
              M
            </span>
            <span className="text-lg font-semibold text-slate-800" dir="ltr">
              Mohammed A. Mizyed
            </span>
          </div>
          <p className="mt-3 max-w-md text-sm text-slate-500">
            Front-End Engineer | React, TypeScript, Tailwind CSS | Building
            Fast & Interactive Web Interfaces
          </p>
        </div>
        <SocialLinks />
      </div>
      <div className="border-t border-slate-200/80 py-5 text-center text-sm text-slate-500">
        © {year} Mohammed A. Mizyed. {t("All rights reserved")}.
      </div>
    </footer>
  )
}
