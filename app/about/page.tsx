import type { Metadata } from "next"
import { about } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"

export const metadata: Metadata = { title: "About" }

export default function AboutPage() {
  return (
    <Container className="flex flex-col gap-24 pt-8 md:gap-32 md:pt-16">
      <section className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <ImageBox image={about.portrait} label="Portrait" className="aspect-[4/5]" priority />
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-medium tracking-tight text-balance md:text-5xl">A little about me</h1>
          {about.paragraphs.map((paragraph, i) => (
            <p key={i} className="max-w-prose text-lg leading-relaxed text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="sr-only">
          Timeline
        </h2>
        <ol className="flex flex-col">
          {about.timeline.map((entry, i) => (
            <li
              key={i}
              className="grid gap-2 border-t border-border py-6 md:grid-cols-[10rem_1fr] md:gap-10"
            >
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{entry.when}</span>
              <p className="max-w-prose leading-relaxed">{entry.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  )
}
