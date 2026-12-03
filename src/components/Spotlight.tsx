import { cn } from "@/lib/utils"

// A card wrapper with a soft glow that follows the mouse (styles in index.css).
export default function Spotlight({
  className,
  onMouseMove,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      {...props}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`)
        e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`)
        onMouseMove?.(e)
      }}
      className={cn("spotlight", className)}
    />
  )
}
