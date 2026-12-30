import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projects } from "@/content"
import { ProjectTemplate } from "@/components/project-template"

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params
  const project = projects.find((p) => p.slug === slug)
  return { title: project?.title }
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = projects[index]
  const nextProject = projects[(index + 1) % projects.length]

  return <ProjectTemplate project={project} nextProject={nextProject} />
}
