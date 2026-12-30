import Image from "next/image"
import type { SiteImage } from "@/content"

export function ImageBox({
  image,
  label,
  className = "aspect-[4/3]",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  image: SiteImage
  /** Text shown inside the gray placeholder box. */
  label: string
  /** Sets the box shape, e.g. "aspect-[4/3]". */
  className?: string
  sizes?: string
  priority?: boolean
}) {
  if (image.src) {
    return (
      <div className={`relative w-full overflow-hidden bg-muted ${className}`}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`flex w-full items-center justify-center bg-muted ${className}`}
    >
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  )
}
