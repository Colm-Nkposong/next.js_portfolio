import { home, projects, site } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"
import { ProjectCard } from "@/components/project-card"

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-24 pt-8 md:gap-32 md:pt-16">
      <section className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <h1 className="text-6xl font-medium leading-none tracking-tight text-balance md:text-7xl lg:text-8xl">
          {site.name}
        </h1>
        <ImageBox image={home.heroImage} label="Picture" className="aspect-[4/5]" priority />
      </section>

      <section id="work" aria-labelledby="work-heading" className="flex scroll-mt-8 flex-col gap-10">
        <h2 id="work-heading" className="text-3xl font-medium tracking-tight md:text-4xl">
          My previous work
        </h2>
        <div className="grid gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </Container>
  )
}
