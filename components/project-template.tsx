import Link from "next/link"
import type { Project } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"

function ProjectSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border pt-8 md:grid-cols-[14rem_1fr] md:gap-10">
      <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  )
}

function BodyText({ children }: { children: React.ReactNode }) {
  return <p className="max-w-prose text-lg leading-relaxed text-pretty">{children}</p>
}

export function ProjectTemplate({ project, nextProject }: { project: Project; nextProject: Project }) {
  const skills = project.skills.filter(Boolean)
  const hasDetails = Boolean(project.role || project.dates || skills.length)

  return (
    <Container className="flex flex-col gap-16 pt-8 md:gap-20 md:pt-16">
      <header className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-medium leading-tight tracking-tight text-balance md:text-7xl">
            {project.title}
          </h1>
          {project.summary && (
            <p className="max-w-2xl text-xl leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>
          )}
        </div>
        <ImageBox image={project.mainImage} label="Main picture" className="aspect-[16/9]" sizes="100vw" priority />
      </header>

      {hasDetails && (
        <dl className="grid gap-8 border-t border-border pt-8 md:grid-cols-3">
          {project.role && (
            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Role</dt>
              <dd className="text-lg">{project.role}</dd>
            </div>
          )}
          {project.dates && (
            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Dates</dt>
              <dd className="text-lg">{project.dates}</dd>
            </div>
          )}
          {skills.length > 0 && (
            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Skills</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <li key={`${skill}-${i}`} className="border border-border px-3 py-1 text-sm">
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
          <BodyText>{project.question}</BodyText>
        </ProjectSection>
      )}

      {project.whatIDid && (
        <ProjectSection title="What I did">
          <BodyText>{project.whatIDid}</BodyText>
        </ProjectSection>
      )}

      {project.steps.length > 0 && (
        <ProjectSection title="The steps, and why">
          <ol className="flex flex-col gap-10">
            {project.steps.map((step, i) => (
              <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="text-lg text-muted-foreground" aria-hidden="true">
                  {i + 1}.
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-medium">{step.title}</h3>
                  {step.what && (
                    <p className="max-w-prose leading-relaxed">
                      <span className="font-medium">What I did: </span>
                      {step.what}
                    </p>
                  )}
                  {step.why && (
                    <p className="max-w-prose leading-relaxed">
                      <span className="font-medium">Why: </span>
                      {step.why}
                    </p>
                  )}
                </div>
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
                <ImageBox image={item.image} label="Evidence" />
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
          <BodyText>{project.conclusion}</BodyText>
        </ProjectSection>
      )}

      {project.differently && (
        <ProjectSection title={"What I'd do differently"}>
          <BodyText>{project.differently}</BodyText>
        </ProjectSection>
      )}

      <nav aria-label="Next project" className="border-t border-border pt-8">
        <Link href={`/work/${nextProject.slug}`} className="group flex flex-col gap-2">
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Next project</span>
          <span className="text-3xl font-medium tracking-tight group-hover:underline underline-offset-4 md:text-4xl">
            {nextProject.title} <span aria-hidden="true">{"→"}</span>
          </span>
        </Link>
      </nav>
    </Container>
  )
}
