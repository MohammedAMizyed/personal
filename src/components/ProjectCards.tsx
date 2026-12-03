import { LuGithub } from "react-icons/lu"
import { FaArrowUpRightFromSquare } from "react-icons/fa6"
import { useTranslation } from "react-i18next"
import Spotlight from "./Spotlight"

type Tech = {
  name: string
  icon: React.ReactNode
}

type Project = {
  title: string
  description: string
  img: string
  tech: Tech[]
  code: string
  demo: string
}

type Props = {
  projects: Project[]
}

export default function ProjectCard({ projects }: Props) {
  const { t } = useTranslation()

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => {
        const hasCode = project.code && project.code !== "#"
        return (
          <div key={project.title} data-aos="fade-up" data-aos-delay={index * 120}>
            <Spotlight className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-500/15">
              {/* Screenshot with zoom + overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  loading="lazy"
                  src={project.img}
                  alt={`${project.title} screenshot`}
                  className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="absolute start-4 bottom-4 inline-flex translate-y-4 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-slate-900 opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {t("demo")}
                  <FaArrowUpRightFromSquare className="size-3" />
                </a>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-slate-900 transition-colors duration-300 group-hover:text-indigo-600">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech.icon} {tech.name}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex gap-3 pt-6">
                  {hasCode && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                    >
                      <LuGithub />
                      {t("code")}
                    </a>
                  )}
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand shine inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/40"
                  >
                    {t("demo")}
                    <FaArrowUpRightFromSquare className="size-3 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>
            </Spotlight>
          </div>
        )
      })}
    </div>
  )
}
