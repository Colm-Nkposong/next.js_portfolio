import { contactLinks } from "@/content"

export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {contactLinks.map((link) => {
        const isExternal = link.href.startsWith("http")
        return (
          <li key={link.label}>
            <a
              href={link.href}
              className="underline underline-offset-4 hover:no-underline"
              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
