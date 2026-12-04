import { useCallback, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { LuGithub } from "react-icons/lu"
import {
  FaArrowUpRightFromSquare,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6"
import { FaReact } from "react-icons/fa"
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiReactquery,
  SiZod,
  SiMantine,
  SiAxios,
  SiReactrouter,
  SiShadcnui,
  SiReacthookform,
  SiSwiper,
} from "react-icons/si"
import { MdTranslate } from "react-icons/md"
import { GiBearFace } from "react-icons/gi"
import foodImg from "../assets/project1.png"
import moviesImg from "../assets/movies.png"
import clothesImg from "../assets/shope.png"
import Inter from "./Inter"

type Tech = { name: string; icon: React.ReactNode }

type Project = {
  /** Translation key prefix: `projects.<id>.title` / `projects.<id>.description` */
  id: string
  img?: string
  tech: Tech[]
  code?: string
  demo?: string
  /** ISO date of the last push, used for ordering and the "updated" label */
  updated?: string
}

const T = {
  react: { name: "React", icon: <FaReact className="text-sky-500" /> },
  next: { name: "Next.js", icon: <SiNextdotjs className="text-slate-900" /> },
  ts: { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
  tailwind: {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-500" />,
  },
  query: {
    name: "TanStack Query",
    icon: <SiReactquery className="text-rose-500" />,
  },
  zod: { name: "Zod", icon: <SiZod className="text-blue-700" /> },
  mantine: { name: "Mantine", icon: <SiMantine className="text-sky-600" /> },
  axios: { name: "Axios", icon: <SiAxios className="text-violet-600" /> },
  router: {
    name: "React Router",
    icon: <SiReactrouter className="text-red-500" />,
  },
  shadcn: {
    name: "shadcn/ui",
    icon: <SiShadcnui className="text-slate-900" />,
  },
  rhf: {
    name: "React Hook Form",
    icon: <SiReacthookform className="text-pink-600" />,
  },
  swiper: { name: "Swiper", icon: <SiSwiper className="text-blue-500" /> },
  zustand: { name: "Zustand", icon: <GiBearFace className="text-amber-700" /> },
  i18n: {
    name: "i18n (AR/EN)",
    icon: <MdTranslate className="text-emerald-600" />,
  },
} satisfies Record<string, Tech>

// Newest first — the first slide is highlighted as the latest work.
// TODO: fill in the missing `demo` links (Netlify) for furniture, blog and fashion.
const PROJECTS: Project[] = [
  {
    id: "furniture",
    tech: [T.next, T.ts, T.mantine, T.query, T.zustand, T.rhf, T.zod, T.i18n],
    code: "https://github.com/MohammedAMizyed/Furniture_App",
    updated: "2026-12-02",
    demo: "https://furniture-app-mohammed-a-mizyed.netlify.app/",
  },
  {
    id: "blog",
    tech: [
      T.react,
      T.ts,
      T.mantine,
      T.tailwind,
      T.query,
      T.axios,
      T.router,
      T.i18n,
    ],
    code: "https://github.com/MohammedAMizyed/project2026",
    updated: "2026-04-19",
  },
  {
    id: "fashion",
    tech: [T.react, T.ts, T.tailwind, T.shadcn, T.query, T.axios, T.router],
    code: "https://github.com/MohammedAMizyed/shope-app",
    updated: "2026-04-01",
  },
  {
    id: "food",
    img: foodImg,
    tech: [T.react, T.ts, T.tailwind, T.query, T.zustand, T.axios, T.router],
    code: "https://github.com/MohammedAMizyed/Food_App",
    demo: "https://mohammedamizyed-foodapp.netlify.app/",
    updated: "2026-03-14",
  },
  {
    id: "clothes",
    img: clothesImg,
    tech: [T.react, T.ts, T.tailwind, T.query, T.rhf, T.zod, T.swiper, T.i18n],
    code: "https://github.com/MohammedAMizyed/Clothes_App",
    demo: "https://mohammed-a-mizyed-cloth-app.netlify.app/",
    updated: "2026-02-06",
  },
  {
    id: "movies",
    img: moviesImg,
    tech: [T.react, T.axios],
    demo: "https://mohammed-a-mizyed-moviesrefactor.netlify.app/",
  },
]

export default function FeaturedProjects() {
  const { t, i18n } = useTranslation()
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Keep the active index in sync with whatever slide is visible
  // (works for buttons, swipe and trackpad scrolling alike).
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index))
          }
        }
      },
      { root: track, threshold: 0.6 },
    )
    track.querySelectorAll("[data-index]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = (index + PROJECTS.length) % PROJECTS.length
    const slide = track.querySelector<HTMLElement>(`[data-index="${clamped}"]`)
    if (!slide) return
    // Scroll only the track horizontally; offsetLeft works in both LTR and RTL.
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    })
  }, [])

  const isRtl = i18n.dir() === "rtl"
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const forward = e.key === "ArrowRight" ? !isRtl : isRtl
    goTo(active + (forward ? 1 : -1))
  }

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(i18n.language, {
      month: "short",
      year: "numeric",
    }).format(new Date(iso))

  return (
    <div className="container max-w-6xl py-20">
      <Inter
        title={t("Featured Projects")}
        description={t("Featured Projects descrabtion")}
      />

      <div
        data-aos="fade-up"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("Featured Projects")}
        onKeyDown={onKeyDown}
      >
        {/* Project tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active === i}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "border-transparent bg-slate-900 text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {i === 0 && (
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
              )}
              {t(`projects.${p.id}.title`)}
            </button>
          ))}
        </div>

        {/* Slides */}
        <div className="relative">
          <div
            ref={trackRef}
            tabIndex={0}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map((project, i) => (
              <Slide
                key={project.id}
                project={project}
                index={i}
                total={PROJECTS.length}
                isLatest={i === 0}
                formatDate={formatDate}
              />
            ))}
          </div>

          {/* Arrows */}
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label={t("Previous project")}
            className="absolute start-0 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur transition hover:scale-110 hover:text-indigo-600 md:flex ltr:-translate-x-1/2 rtl:translate-x-1/2"
          >
            <FaChevronLeft className="rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label={t("Next project")}
            className="absolute end-0 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur transition hover:scale-110 hover:text-indigo-600 md:flex ltr:translate-x-1/2 rtl:-translate-x-1/2"
          >
            <FaChevronRight className="rtl:-scale-x-100" />
          </button>
        </div>

        {/* Dots + mobile arrows */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label={t("Previous project")}
            className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 md:hidden"
          >
            <FaChevronLeft className="size-3 rtl:-scale-x-100" />
          </button>
          <div className="flex gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t(`projects.${p.id}.title`)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === i
                    ? "bg-brand w-8"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label={t("Next project")}
            className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 md:hidden"
          >
            <FaChevronRight className="size-3 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </div>
  )
}

function Slide({
  project,
  index,
  total,
  isLatest,
  formatDate,
}: {
  project: Project
  index: number
  total: number
  isLatest: boolean
  formatDate: (iso: string) => string
}) {
  const { t } = useTranslation()
  const title = t(`projects.${project.id}.title`)

  return (
    <article
      data-index={index}
      aria-roledescription="slide"
      aria-label={`${index + 1} / ${total}: ${title}`}
      className="w-full shrink-0 snap-center px-0.5"
    >
      <div
        className={`grid h-full overflow-hidden rounded-3xl border bg-white shadow-sm lg:grid-cols-[1.15fr_1fr] ${
          isLatest
            ? "border-indigo-200 shadow-indigo-500/10"
            : "border-slate-200/80"
        }`}
      >
        {/* Visual */}
        <div className="group relative aspect-[16/10] overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-[26rem]">
          {project.img ? (
            <img
              loading="lazy"
              src={project.img}
              alt={`${title} screenshot`}
              className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="bg-brand absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
              <span className="relative text-5xl font-black tracking-tight opacity-90 sm:text-6xl">
                {title
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className="relative text-lg font-semibold">{title}</span>
            </div>
          )}

          {isLatest && (
            <span className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold tracking-wide text-indigo-700 uppercase shadow-lg">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {t("Latest work")}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs font-medium text-slate-400">
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            {project.updated && (
              <span>
                {t("Updated")} {formatDate(project.updated)}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-2xl font-bold text-slate-900">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(`projects.${project.id}.description`)}
          </p>

          <p className="mt-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            {t("Built with")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tech.icon} {tech.name}
              </span>
            ))}
          </div>

          <div className="mt-auto flex gap-3 pt-8">
            {project.code && (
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
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand shine inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/40"
              >
                {t("demo")}
                <FaArrowUpRightFromSquare className="size-3 rtl:-scale-x-100" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
