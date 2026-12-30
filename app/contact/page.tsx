import type { Metadata } from "next"
import { contact, contactLinks } from "@/content"
import { Container } from "@/components/container"
import { ContactIcons } from "@/components/contact-links"
import { ResumeDownload } from "@/components/resume-download"

export const metadata: Metadata = { title: "Contact" }

const emailLink = contactLinks.find((link) => link.icon === "email")

export default function ContactPage() {
  return (
    <Container className="grid items-start gap-16 pt-8 md:grid-cols-2 md:pt-16">
      <section className="flex flex-col gap-6">
        <h1 className="text-5xl leading-none text-balance md:text-6xl">Let&apos;s Connect</h1>
        <p className="max-w-prose text-lg leading-relaxed text-pretty">{contact.blurb}</p>
        <div className="flex flex-col gap-2">
          <ContactIcons />
          {emailLink && (
            <a
              href={emailLink.href}
              className="self-start rounded text-lg font-medium break-all underline decoration-border decoration-2 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
            >
              {emailLink.href.replace(/^mailto:/, "")}
            </a>
          )}
        </div>
      </section>

      <ResumeDownload />
    </Container>
  )
}
