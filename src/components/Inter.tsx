export default function Inter({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div data-aos="fade-up" className="mx-auto mb-14 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <div className="bg-brand mx-auto mt-4 h-1 w-16 rounded-full" />
      <p className="mt-5 leading-relaxed text-slate-500 sm:text-lg">
        {description}
      </p>
    </div>
  )
}
