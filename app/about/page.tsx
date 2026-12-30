import type { Metadata } from "next"
import { about } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"

export const metadata: Metadata = { title: "About" }

function CardHeader({ title, organization, dates }: { title: string; organization: string; dates: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <div className="flex flex-col gap-1">
        <h3 className="text-xl md:text-2xl">{title}</h3>
        <p className="text-lg font-medium text-accent">{organization}</p>
      </div>
      <p className="shrink-0 text-muted-foreground sm:pt-1">{dates}</p>
    </div>
  )
}

export default function AboutPage() {
  return (
    <Container className="flex flex-col gap-24 pt-8 md:gap-32 md:pt-16">
      <section className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <ImageBox image={about.portrait} label="Portrait" className="aspect-[4/5] rounded" priority />
        <div className="flex flex-col gap-6 md:pt-8">
          <h1 className="text-5xl leading-none text-balance md:text-6xl">A little about me</h1>
          {about.paragraphs.map((paragraph, i) => (
            <p key={i} className="max-w-prose text-lg leading-relaxed text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="flex flex-col gap-8">
        <h2 id="experience-heading" className="text-4xl md:text-5xl">
          Experience
        </h2>
        <ul className="flex flex-col gap-6">
          {about.experience.map((item, i) => (
            <li key={i} className="flex flex-col gap-5 rounded border border-border bg-card p-6 md:p-8">
              <CardHeader title={item.title} organization={item.organization} dates={item.dates} />
              {item.bullets.length > 0 && (
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed marker:text-muted-foreground">
                  {item.bullets.map((bullet, j) => (
                    <li key={j} className="text-pretty">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education-heading" className="flex flex-col gap-8">
        <h2 id="education-heading" className="text-4xl md:text-5xl">
          Education
        </h2>
        <ul className="flex flex-col gap-6">
          {about.education.map((item, i) => (
            <li key={i} className="flex flex-col gap-5 rounded border border-border bg-card p-6 md:p-8">
              <CardHeader title={item.title} organization={item.organization} dates={item.dates} />
              {item.courses.length > 0 && (
                <ul aria-label="Courses" className="flex flex-wrap gap-2">
                  {item.courses.map((course, j) => (
                    <li key={j} className="rounded bg-panel px-3 py-1 text-sm font-medium">
                      {course}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
