"use client"

import { usePathname } from "next/navigation"
import { Container } from "@/components/container"
import { ContactIcons } from "@/components/contact-links"

const signOff = "Colm Nkposong, Seattle, WA"

export function SiteFooter() {
  const pathname = usePathname()

  if (pathname === "/contact") {
    return (
      <footer className="mt-16 border-t border-border md:mt-20">
        <Container className="py-6">
          <p className="text-sm text-muted-foreground">{signOff}</p>
        </Container>
      </footer>
    )
  }

  return (
    <footer className="mt-16 bg-band text-band-foreground dark:border-t dark:border-band-border md:mt-20">
      <Container className="flex flex-col gap-10 pt-12 pb-6 md:pt-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <h2 className="text-4xl leading-none md:text-6xl">{"Let's talk."}</h2>
            <p className="text-lg leading-relaxed text-pretty text-band-muted md:text-xl">
              {"I'm open to summer 2027 internships in data science, analytics and tech consulting."}
            </p>
          </div>
          <ContactIcons variant="band" className="shrink-0" />
        </div>
        <p className="border-t border-band-border pt-6 text-sm text-band-muted">{signOff}</p>
      </Container>
    </footer>
  )
}
