import { Download } from "lucide-react"
import { contact, home, projects, site } from "@/content"
import { AboutPreview } from "@/components/about-preview"
import { Container } from "@/components/container"
import { ContactIcons } from "@/components/contact-links"
import { ImageBox } from "@/components/image-box"
import { ProjectCard } from "@/components/project-card"

export default function HomePage() {
  return (
    <>
      {/* The negative top margin lets the picture run up behind the header to the top edge. */}
      <section className="grid md:-mt-20 md:min-h-[min(56rem,100dvh)] md:grid-cols-2">
        <div className="flex flex-col justify-center gap-8 px-5 pt-8 pb-14 md:py-28 md:pr-12 md:pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))]">
          <div className="flex flex-col gap-4">
            <h1 className="text-6xl leading-[0.95] text-balance md:text-7xl lg:text-8xl">{site.name}</h1>
            <p className="text-2xl font-bold tracking-tight text-accent md:text-3xl">{home.role}</p>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">{home.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="flex h-12 items-center rounded bg-accent px-6 font-semibold text-accent-foreground transition-opacity duration-200 hover:opacity-90"
            >
              See my work
            </a>
            <a
              href={contact.resumeFile}
              download={contact.resumeDownloadName}
              className="flex h-12 items-center gap-2 rounded border border-foreground px-6 font-semibold transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Download aria-hidden="true" className="size-4" />
              Resume
            </a>
          </div>
          <ContactIcons />
        </div>
        <ImageBox image={home.heroImage} label="Picture" className="aspect-[4/5] md:aspect-auto" priority />
      </section>

      <Container className="pt-24 md:pt-32">
        <section id="work" aria-labelledby="work-heading" className="flex scroll-mt-8 flex-col gap-10 md:gap-14">
          <h2 id="work-heading" className="text-4xl md:text-5xl">
            My previous work
          </h2>
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </Container>

      <AboutPreview />
    </>
  )
}
