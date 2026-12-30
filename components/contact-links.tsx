"use client"

import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi"
import { contactLinks, type SiteLink } from "@/content"

const icons: Record<SiteLink["icon"], typeof FiMail> = {
  linkedin: FiLinkedin,
  github: FiGithub,
  email: FiMail,
}

const brandHover: Record<SiteLink["icon"], string | null> = {
  linkedin: "hover:text-linkedin",
  github: "hover:text-github",
  email: null,
}

const variants = {
  default: {
    link: "text-current focus-visible:outline-accent",
    hover: "hover:text-accent",
    icon: "size-7",
  },
  band: {
    link: "text-band-foreground focus-visible:outline-band-accent",
    hover: "hover:text-band-accent",
    icon: "size-8",
  },
}

export function ContactIcons({
  variant = "default",
  className = "",
}: {
  variant?: keyof typeof variants
  className?: string
}) {
  const styles = variants[variant]

  return (
    <ul className={`-ml-2 flex items-center gap-3 ${className}`}>
      {contactLinks.map((link) => {
        const Icon = icons[link.icon]
        const isExternal = link.href.startsWith("http")
        return (
          <li key={link.label}>
            <a
              href={link.href}
              aria-label={isExternal ? `${link.label} (opens in a new tab)` : link.label}
              className={`flex size-11 items-center justify-center rounded transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.link} ${brandHover[link.icon] ?? styles.hover}`}
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon aria-hidden="true" className={styles.icon} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
