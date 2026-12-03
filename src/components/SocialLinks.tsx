import { FiGithub } from "react-icons/fi"
import { FaFacebookF, FaWhatsapp } from "react-icons/fa"
import { MdOutgoingMail } from "react-icons/md"
import { cn } from "@/lib/utils"

const LINKS = [
  { label: "GitHub", href: "https://github.com/MohammedAMizyed", icon: FiGithub },
  { label: "Facebook", href: "https://www.facebook.com/MohammedAMizyed1", icon: FaFacebookF },
  { label: "WhatsApp", href: "https://wa.me/972599634192", icon: FaWhatsapp },
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&to=mohammedamizyed2006@gmail.com",
    icon: MdOutgoingMail,
  },
]

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-600 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-slate-900 hover:text-white hover:shadow-lg hover:shadow-indigo-500/25"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  )
}
