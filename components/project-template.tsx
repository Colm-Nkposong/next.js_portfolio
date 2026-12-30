import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Project } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"

function ProjectSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      {children}
    </section>
  )
}

function BodyText({ children }: { children: React.ReactNode }) {
  return <p className="max-w-prose text-lg leading-relaxed text-pretty">{children}</p>
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-sm font-semibold text-muted-foreground">{children}</span>
}

export function ProjectTemplate({ project, nextProject }: { project: Project; nextProject: Project }) {
  const skills = project.skills.filter(Boolean)
  const hasDetails = Boolean(project.role || project.dates || skills.length)

  return (
    <>
      <header style={{ backgroundColor: project.color.background, color: project.color.text }}>
        <Container className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-24">
          <div className="flex flex-col gap-5">
            <h1 className="text-5xl leading-none text-balance md:text-6xl lg:text-7xl">{project.title}</h1>
            {project.summary && <p className="max-w-xl text-xl leading-relaxed text-pretty">{project.summary}</p>}
          </div>
          <ImageBox image={project.mainImage} label="Main picture" className="aspect-[4/3] rounded" priority />
        </Container>
      </header>

      <Container className="flex flex-col gap-16 pt-14 md:gap-24 md:pt-20">
        {hasDetails && (
          <dl className="grid gap-8 md:grid-cols-3">
            {project.role && (
              <div className="flex flex-col gap-2">
                <dt>
                  <Label>Role</Label>
                </dt>
                <dd className="text-lg">{project.role}</dd>
              </div>
            )}
            {project.dates && (
              <div className="flex flex-col gap-2">
                <dt>
                  <Label>Dates</Label>
                </dt>
                <dd className="text-lg">{project.dates}</dd>
              </div>
            )}
            {skills.length > 0 && (
              <div className="flex flex-col gap-2">
                <dt>
                  <Label>Skills</Label>
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <li key={`${skill}-${i}`} className="rounded bg-panel px-3 py-1 text-sm font-medium">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        )}

        {project.question && (
          <ProjectSection title="The question">
            <p className="max-w-4xl text-3xl leading-tight font-bold tracking-tight text-balance text-accent md:text-5xl">
              {project.question}
            </p>
          </ProjectSection>
        )}

        {project.whatIDid && (
          <ProjectSection title="What I did">
            <BodyText>{project.whatIDid}</BodyText>
          </ProjectSection>
        )}

        {project.steps.length > 0 && (
          <ProjectSection title="The steps, and why">
            <ol className="flex flex-col">
              {project.steps.map((step, i) => (
                <li
                  key={i}
                  className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.4fr)] md:gap-10"
                >
                  <h3 className="flex gap-3 text-xl">
                    <span className="text-accent">{i + 1}.</span>
                    {step.title}
                  </h3>
                  {step.what && (
                    <div className="flex flex-col gap-2">
                      <Label>What I did</Label>
                      <p className="leading-relaxed text-pretty">{step.what}</p>
                    </div>
                  )}
                  {step.why && (
                    <div className="flex flex-col gap-2">
                      <Label>Why</Label>
                      <p className="leading-relaxed text-pretty">{step.why}</p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </ProjectSection>
        )}

        {project.evidence.length > 0 && (
          <ProjectSection title="Evidence">
            <div className="grid gap-10 md:grid-cols-2">
              {project.evidence.map((item, i) => (
                <figure key={i} className="flex flex-col gap-3">
                  <ImageBox image={item.image} label="Evidence" className="aspect-[4/3] rounded" />
                  {item.caption && (
                    <figcaption className="text-sm leading-relaxed text-muted-foreground">{item.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </ProjectSection>
        )}

        {project.conclusion && (
          <ProjectSection title="Conclusion">
            <p className="max-w-4xl text-2xl leading-snug font-bold tracking-tight text-pretty md:text-4xl">
              {project.conclusion}
            </p>
          </ProjectSection>
        )}

        {project.differently && (
          <ProjectSection title={"What I'd do differently"}>
            <BodyText>{project.differently}</BodyText>
          </ProjectSection>
        )}
      </Container>

      <nav
        aria-label="Next project"
        className="mt-24 md:mt-32"
        style={{ backgroundColor: nextProject.color.background, color: nextProject.color.text }}
      >
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block focus-visible:outline-current focus-visible:-outline-offset-8"
        >
          <Container className="flex flex-col gap-3 py-14 md:py-20">
            <span className="text-sm font-semibold">Next project</span>
            <span className="flex items-center gap-4 text-4xl font-bold tracking-tight md:text-6xl">
              {nextProject.title}
              <ArrowRight
                aria-hidden="true"
                className="size-8 shrink-0 transition-transform duration-200 group-hover:translate-x-2 md:size-12"
              />
            </span>
          </Container>
        </Link>
      </nav>
    </>
  )
}
