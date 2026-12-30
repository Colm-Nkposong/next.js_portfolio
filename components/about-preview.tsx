import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { about } from "@/content"
import { Container } from "@/components/container"
import { ImageBox } from "@/components/image-box"

export function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-heading" className="mt-24 bg-panel py-12 md:mt-32 md:py-16">
      <Container className="grid items-center gap-8 md:grid-cols-3 md:gap-12">
        <div className="w-40 md:w-full">
          <ImageBox
            image={about.portrait}
            label="Portrait"
            className="aspect-square rounded border border-border"
            sizes="(min-width: 768px) 33vw, 160px"
          />
        </div>
        <div className="flex flex-col items-start gap-5 md:col-span-2">
          <h2 id="about-preview-heading" className="text-3xl md:text-4xl">
            A little about me
          </h2>
          <div className="flex max-w-prose flex-col gap-3">
            {about.preview.map((sentence, i) => (
              <p key={i} className="text-lg leading-relaxed text-pretty">
                {sentence}
              </p>
            ))}
          </div>
          <Link
            href="/about"
            className="group flex items-center gap-2 rounded font-semibold text-brand underline decoration-2 underline-offset-4"
          >
            More about me
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Container>
    </section>
  )
}
