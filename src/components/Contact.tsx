import { useTranslation } from "react-i18next"
import { MdOutlineEmail } from "react-icons/md"
import { CiPhone } from "react-icons/ci"
import { IoLocationOutline } from "react-icons/io5"
import { FiSend } from "react-icons/fi"
import { TbLoader2 } from "react-icons/tb"
import { useForm, type SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import emailjs from "emailjs-com"
import { useState } from "react"
import { cn } from "@/lib/utils"
import Inter from "./Inter"
import Spotlight from "./Spotlight"

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/15 aria-invalid:border-red-300 aria-invalid:focus:ring-red-500/15"

export default function Contact() {
  const { t } = useTranslation()
  const [successMessage, setSuccessMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const formSchema = z.object({
    name: z.string().min(3, t("The name must be at least 3 letters long")),
    email: z.string().email(t("unvalidE")),
    subject: z.string().min(3, t("must be")),
    message: z.string().min(6, t("the Message")),
  })
  type FormData = z.infer<typeof formSchema>

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setLoading(true)
    emailjs
      .send(
        "service_4w3abiv",
        "template_zgs5a7r",
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        "EGAb6FhjO6EEfMxeG",
      )
      .then(
        () => {
          setSuccessMessage(t("The message was sent successfully"))
          setIsSuccess(true)
          reset()
        },
        () => {
          setIsSuccess(false)
          setSuccessMessage(t("Failed to send  Please try again later"))
        },
      )
      .finally(() => {
        setLoading(false)
      })
  }

  const info = [
    {
      icon: MdOutlineEmail,
      title: t("Email"),
      value: "mohammedamizyed2006@gmail.com",
      href: "mailto:mohammedamizyed2006@gmail.com",
    },
    {
      icon: CiPhone,
      title: t("Phone"),
      value: "+972599634192",
      href: "tel:+972599634192",
    },
    {
      icon: IoLocationOutline,
      title: t("Location"),
      value: t("Available for Remote Work"),
    },
  ]

  return (
    <div className="container max-w-5xl py-20">
      <Inter
        title={t("Let Work Together")}
        description={t(
          `Lets build beautiful fast and intuitive web interfaces together powered by modern front-end technologies`,
        )}
      />

      <div className="grid gap-8 md:grid-cols-5">
        {/* Contact info */}
        <div className="flex flex-col gap-5 md:col-span-2">
          {info.map(({ icon: Icon, title, value, href }, i) => {
            const content = (
              <Spotlight className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10">
                <span className="bg-brand grid size-12 shrink-0 place-items-center rounded-xl text-2xl text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="truncate text-sm text-slate-500" dir="ltr">
                    {value}
                  </p>
                </div>
              </Spotlight>
            )
            return (
              <div key={title} data-aos="fade-up" data-aos-delay={i * 100}>
                {href ? <a href={href}>{content}</a> : content}
              </div>
            )
          })}
        </div>

        {/* Form */}
        <div data-aos="fade-up" data-aos-delay="150" className="md:col-span-3">
          <Spotlight className="h-full rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
            <h3 className="mb-5 text-xl font-semibold text-slate-900">
              {t("Send a Message")}
            </h3>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <input
                    {...register("name")}
                    className={inputClass}
                    placeholder={t("your name")}
                    aria-label={t("your name")}
                    aria-invalid={!!errors.name}
                    type="text"
                  />
                  {errors.name && (
                    <span className="mt-1 block text-sm text-red-500">
                      {errors.name.message}
                    </span>
                  )}
                </div>
                <div>
                  <input
                    {...register("email")}
                    className={inputClass}
                    placeholder={t("Your email")}
                    aria-label={t("Your email")}
                    aria-invalid={!!errors.email}
                    type="email"
                  />
                  {errors.email && (
                    <span className="mt-1 block text-sm text-red-500">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <input
                  {...register("subject")}
                  className={inputClass}
                  placeholder={t("subject")}
                  aria-label={t("subject")}
                  aria-invalid={!!errors.subject}
                  type="text"
                />
                {errors.subject && (
                  <span className="mt-1 block text-sm text-red-500">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              <div>
                <textarea
                  {...register("message")}
                  className={cn(inputClass, "min-h-32 resize-y")}
                  placeholder={t("your message")}
                  aria-label={t("your message")}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <span className="mt-1 block text-sm text-red-500">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-brand shine group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40 disabled:pointer-events-none disabled:opacity-70"
              >
                {loading ? (
                  <TbLoader2 className="size-5 animate-spin" />
                ) : (
                  <>
                    <FiSend className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100" />
                    {t("send message")}
                  </>
                )}
              </button>

              {successMessage && (
                <div
                  role="status"
                  className={cn(
                    "rounded-xl px-4 py-3 text-center text-sm font-medium",
                    isSuccess
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-600",
                  )}
                >
                  {successMessage}
                </div>
              )}
            </form>
          </Spotlight>
        </div>
      </div>
    </div>
  )
}
