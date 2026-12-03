import profilePhoto from "../assets/profile.webp"
import { FiArrowRight } from "react-icons/fi"
import { FaReact, FaWhatsapp } from "react-icons/fa"
import { SiTailwindcss, SiTypescript } from "react-icons/si"
import { useTranslation } from "react-i18next"
import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars"
import { scrollToSection } from "@/lib/sections"
import SocialLinks from "./SocialLinks"

const chip =
  "animate-float absolute flex items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-3 py-2 text-sm font-semibold text-slate-700 shadow-xl shadow-slate-900/10 backdrop-blur"

export default function Landing() {
  const { t } = useTranslation()

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:flex lg:min-h-[min(100svh,58rem)] lg:items-center lg:pt-24">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="blob absolute -top-32 -left-24 size-[30rem] rounded-full bg-indigo-400/25 blur-3xl" />
        <div
          className="blob absolute top-32 -right-32 size-[28rem] rounded-full bg-cyan-300/25 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="blob absolute -bottom-40 left-1/3 size-[24rem] rounded-full bg-violet-400/20 blur-3xl"
          style={{ animationDelay: "-10s" }}
        />
        <GravityStarsBackground className="absolute inset-0 text-indigo-400" />
      </div>

      <div className="container grid max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Text */}
        <div className="text-center md:text-start">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-sm font-medium text-emerald-700 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {t("Available for hire")}
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-6 text-4xl leading-tight font-bold tracking-tight text-slate-900 sm:text-6xl"
          >
            {t("Hello I")}
            <span className="text-gradient block pb-2">Mohammed Developer</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-3 text-xl font-medium text-slate-700 sm:text-2xl"
          >
            {t("Software Engineer crafting modern digital experiences")}
          </p>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-500 md:mx-0"
          >
            {t("Specializing in modern")}{" "}
            <span className="font-semibold text-slate-900">
              front-end development
            </span>{" "}
            {t("and creating responsive user interfaces")}
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-brand shine group inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40"
            >
              {t("View My Work")}
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </button>
            <a
              href="https://wa.me/972599634192"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-6 py-3 font-semibold text-slate-800 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-900 hover:bg-slate-900 hover:text-white hover:shadow-lg"
            >
              <FaWhatsapp className="size-[18px]" />
              {t("Contact Me")}
            </a>
          </div>

          <div data-aos="fade-up" data-aos-delay="500" className="mt-9">
            <SocialLinks className="justify-center md:justify-start" />
          </div>
        </div>

        {/* Avatar */}
        <div
          data-aos="zoom-in"
          data-aos-delay="150"
          className="order-first flex justify-center md:order-none"
        >
          <div className="relative size-[260px] sm:size-[360px] lg:size-[430px]">
            <div className="animate-spin-slow bg-[conic-gradient(from_0deg,#6366f1,#8b5cf6,#06b6d4,#6366f1)] absolute -inset-4 rounded-full opacity-60 blur-2xl" />
            <div className="animate-spin-slow bg-[conic-gradient(from_0deg,#6366f1,#8b5cf6,#06b6d4,#6366f1)] absolute -inset-1.5 rounded-full" />
            <div className="group relative size-full overflow-hidden rounded-full border-[6px] border-white bg-white shadow-2xl">
              <img
                src={profilePhoto}
                alt="Mohammed Mizyed"
                width={900}
                height={900}
                fetchPriority="high"
                className="size-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-indigo-900/15 via-transparent to-transparent" />
            </div>

            <div className={`${chip} top-6 -left-4 sm:-left-8`}>
              <FaReact className="animate-spin-slow size-5 text-sky-500" />
              React
            </div>
            <div
              className={`${chip} -right-3 bottom-14 sm:-right-8`}
              style={{ animationDelay: "-2s" }}
            >
              <SiTypescript className="size-4 text-blue-600" />
              TypeScript
            </div>
            <div
              className={`${chip} -bottom-3 left-8 hidden sm:flex`}
              style={{ animationDelay: "-3.5s" }}
            >
              <SiTailwindcss className="size-5 text-cyan-500" />
              Tailwind
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
