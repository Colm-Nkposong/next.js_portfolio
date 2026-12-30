import type { Metadata } from "next"
import { contact } from "@/content"
import { Container } from "@/components/container"
import { ContactLinks } from "@/components/contact-links"
import { ResumeDownload } from "@/components/resume-download"

export const metadata: Metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <Container className="grid items-start gap-16 pt-8 md:grid-cols-2 md:gap-16 md:pt-16">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-medium tracking-tight text-balance md:text-5xl">Let&apos;s Connect</h1>
        <p className="max-w-prose text-lg leading-relaxed text-pretty">{contact.blurb}</p>
        <ContactLinks className="flex flex-col gap-3 text-lg" />
      </section>

      <ResumeDownload />
    </Container>
  )
}
