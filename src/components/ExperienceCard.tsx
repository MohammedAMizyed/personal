import type React from "react"
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheck } from "react-icons/fa"
import { useTranslation } from "react-i18next"
import Spotlight from "./Spotlight"

type Skills = {
  name: string
  icon: React.ReactNode
}
type Card = {
  title: string
  company: string
  period: string
  location: string
  description: string
  /** Optional bullet list of responsibilities / tasks */
  tasks?: string[]
  /** Highlights the card as the most recent role */
  latest?: boolean
  skills: Skills[]
}
type Props = {
  data: Card[]
}

export default function ExperienceCard({ data }: Props) {
  const { t } = useTranslation()
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="bg-brand absolute start-5 top-3 bottom-3 w-0.5 rounded-full opacity-60" />

      <div className="flex flex-col gap-8">
        {data.map((item, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="relative ps-14"
          >
            {/* Timeline dot */}
            <span className="absolute start-5 top-7 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-white shadow ring-4 ring-indigo-500/20 rtl:translate-x-1/2">
              <span className="bg-brand size-2.5 rounded-full" />
            </span>

            <Spotlight className="group rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10">
              <div className="mb-4 flex flex-wrap justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    <FaBriefcase />
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-slate-900">
                      {item.title}
                      {item.latest && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                          {t("Latest work")}
                        </span>
                      )}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600">
                      {item.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                    <FaCalendarAlt className="size-3" /> {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                    <FaMapMarkerAlt className="size-3" /> {item.location}
                  </span>
                </div>
              </div>

              <p className="mb-5 leading-relaxed text-slate-600">
                {item.description}
              </p>

              {item.tasks && item.tasks.length > 0 && (
                <ul className="mb-5 space-y-2">
                  {item.tasks.map((task) => (
                    <li key={task} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <FaCheck className="mt-1 size-3 shrink-0 text-indigo-500" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill.icon}
                    {skill.name}
                  </span>
                ))}
              </div>
            </Spotlight>
          </div>
        ))}
      </div>
    </div>
  )
}
