import Link from "next/link"
import { site } from "@/content"
import { Container } from "@/components/container"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  return (
    <header className="relative z-20">
      <Container className="flex h-20 items-center justify-between gap-3">
        <Link href="/" className="rounded text-base font-bold tracking-tight md:text-lg">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 rounded bg-background md:gap-4 md:pl-4">
          <nav aria-label="Main">
            <ul className="flex items-center gap-3 text-sm font-medium md:gap-8 md:text-base">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded transition-colors duration-200 hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
