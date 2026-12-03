import type React from "react"
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa"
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
  skills: Skills[]
}
type Props = {
  data: Card[]
}

export default function ExperienceCard({ data }: Props) {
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
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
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
