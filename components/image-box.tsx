import Image from "next/image"
import type { SiteImage } from "@/content"

const zoomClasses = "transition-transform duration-500 ease-out group-hover:scale-[1.04]"

export function ImageBox({
  image,
  label,
  className = "aspect-[4/3]",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  zoomOnHover = false,
}: {
  image: SiteImage
  /** Text shown inside the placeholder box. */
  label: string
  /** Sets the box shape and corners, e.g. "aspect-[4/3] rounded". */
  className?: string
  sizes?: string
  priority?: boolean
  /** Zoom the picture slightly when a parent with the "group" class is hovered. */
  zoomOnHover?: boolean
}) {
  const zoom = zoomOnHover ? zoomClasses : ""

  if (image.src) {
    return (
      <div className={`relative w-full overflow-hidden bg-panel ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${zoom}`}
        />
      </div>
    )
  }

  return (
    <div role="img" aria-label={`${label} placeholder`} className={`relative w-full overflow-hidden ${className}`}>
      <div className={`absolute inset-0 flex items-center justify-center bg-panel ${zoom}`}>
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
    </div>
  )
}
