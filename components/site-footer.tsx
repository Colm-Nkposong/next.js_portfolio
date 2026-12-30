import { site } from "@/content"
import { Container } from "@/components/container"
import { ContactLinks } from "@/components/contact-links"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border md:mt-32">
      <Container className="flex flex-col gap-4 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p className="text-muted-foreground">{site.name}</p>
        <ContactLinks className="flex flex-wrap gap-5" />
      </Container>
    </footer>
  )
}
