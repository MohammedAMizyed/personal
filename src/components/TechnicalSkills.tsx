import { useTranslation } from "react-i18next"
import {
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaCss3Alt,
  FaHtml5,
  FaJs,
} from "react-icons/fa"

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiReacthookform,
  SiZod,
  SiReactrouter,
  SiShadcnui,
  SiFramer,
  SiNetlify,
  SiPnpm,
} from "react-icons/si"
import { SiPostman, SiReactquery } from "react-icons/si"

import {
  FaGlobe,
  FaExchangeAlt,
  FaCode,
  FaFilter,
  FaLink,
  FaLock,
  FaKey,
  FaShieldAlt,
  FaHeading,
  FaFileCode,
  FaCloud,
  FaEnvira,
  FaLanguage,
  FaPaintBrush,
  FaPlug,
  FaRocket,
} from "react-icons/fa"
import { SiMui } from "react-icons/si"
import { TbBrandReact } from "react-icons/tb"
import Inter from "./Inter"
import Spotlight from "./Spotlight"
export default function TechnicalSkills() {
  const { t } = useTranslation()
  const skillsData = [
    {
      title: t("Core Languages"),
      icon: <FaCode />,
      skills: [
        {
          name: "TypeScript",
          icon: <SiTypescript className="text-blue-600" />,
        },
        { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
        { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
      ],
    },

    {
      title: t("React Tools  Libraries"),
      icon: <FaReact />,
      skills: [
        { name: "React.js", icon: <FaReact className="text-blue-400" /> },
        {
          name: "Next.js",
          icon: <SiNextdotjs className="text-black dark:text-white" />,
        },
        {
          name: "React Query",
          icon: <SiReactquery className="text-red-500" />,
        },
        {
          name: "React Hook Form",
          icon: <SiReacthookform className="text-pink-500" />,
        },
        {
          name: "React Router",
          icon: <SiReactrouter className="text-red-400" />,
        },
        { name: "Zustand", icon: <TbBrandReact className="text-gray-700" /> },
        { name: "Zod", icon: <SiZod className="text-blue-500" /> },
        { name: "React Icons", icon: <FaReact className="text-purple-500" /> },
      ],
    },

    {
      title: t("Styling  UI"),
      icon: <FaPaintBrush />,
      skills: [
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="text-cyan-500" />,
        },
        {
          name: "Material UI",
          icon: <SiMui className="text-blue-500" />,
        },
        {
          name: "shadcn/ui",
          icon: <SiShadcnui className="text-black dark:text-white" />,
        },
        {
          name: "Framer Motion",
          icon: <SiFramer className="text-black dark:text-white" />,
        },
        { name: "CSS Modules", icon: <FaCss3Alt className="text-blue-400" /> },
        { name: "cn utility", icon: <FaCode className="text-gray-600" /> },
      ],
    },

    {
      title: t("API DevelopmentTesting"),
      icon: <FaPlug />,
      skills: [
        { name: "Postman", icon: <SiPostman className="text-orange-600" /> },
        { name: "RESTful APIs", icon: <FaGlobe className="text-blue-600" /> },
        { name: "Axios", icon: <FaCloud className="text-purple-500" /> },
        { name: "Fetch API", icon: <FaCode className="text-gray-600" /> },
        { name: "Query Params", icon: <FaFilter className="text-green-600" /> },
        { name: "Path Params", icon: <FaLink className="text-teal-600" /> },
        { name: "Authentication", icon: <FaLock className="text-red-500" /> },
        { name: "Authorization", icon: <FaKey className="text-yellow-600" /> },
        { name: "JWT", icon: <FaShieldAlt className="text-indigo-600" /> },
        {
          name: "HTTP Methods",
          icon: <FaExchangeAlt className="text-blue-500" />,
        },
        { name: "Headers", icon: <FaHeading className="text-pink-600" /> },
        { name: "JSON", icon: <FaFileCode className="text-amber-600" /> },
      ],
    },

    {
      title: t("Development  Deployment"),
      icon: <FaRocket />,
      skills: [
        { name: "Vite", icon: <SiVite className="text-purple-500" /> },
        { name: "npm", icon: <FaNpm className="text-red-500" /> },
        { name: "pnpm", icon: <SiPnpm className="text-orange-500" /> },
        { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
        {
          name: "GitHub",
          icon: <FaGithub className="text-black dark:text-white" />,
        },
        { name: "Netlify", icon: <SiNetlify className="text-teal-500" /> },
        {
          name: "GitHub Pages",
          icon: <FaGithub className="text-gray-800 dark:text-gray-200" />,
        },
        { name: "Vite Build", icon: <SiVite className="text-yellow-500" /> },
      ],
    },

    {
      title: t("i18n  Utilities"),
      icon: <FaLanguage />,
      skills: [
        { name: "i18n", icon: <FaGlobe className="text-sky-600" /> },
        {
          name: "react-i18next",
          icon: <FaLanguage className="text-teal-600" />,
        },
        { name: "Translation", icon: <FaLanguage className="text-indigo-500" /> },
        {
          name: "Environment Variables",
          icon: <FaEnvira className="text-gray-600" />,
        },
        {
          name: "Type Safety",
          icon: <SiTypescript className="text-blue-600" />,
        },
      ],
    },
  ]
  return (
    <div className="container max-w-6xl py-20">
      <Inter
        title={t("Technical Skills")}
        description={t(
          "Comprehensive expertise across modern front-end development",
        )}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillsData.map((item, i) => (
          <div key={item.title} data-aos="fade-up" data-aos-delay={(i % 3) * 100}>
            <Spotlight className="group h-full rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10">
              <div className="mb-5 flex items-center gap-3">
                <span className="bg-brand grid size-11 place-items-center rounded-xl text-lg text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  {item.icon}
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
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
