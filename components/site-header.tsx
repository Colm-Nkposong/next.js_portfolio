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
    <header>
      <Container className="flex items-center justify-between gap-6 py-6 md:py-8">
        <Link href="/" className="font-medium tracking-tight">
          {site.name}
        </Link>
        <div className="flex items-center gap-3 md:gap-6">
          <nav aria-label="Main">
            <ul className="flex items-center gap-5 text-sm md:gap-8 md:text-base">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:underline underline-offset-4">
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
