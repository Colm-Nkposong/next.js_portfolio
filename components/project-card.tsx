import Link from "next/link"
import type { Project } from "@/content"
import { ImageBox } from "@/components/image-box"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group flex flex-col gap-4">
      <ImageBox image={project.thumbnail} label="Thumbnail" />
      <h3 className="text-lg font-medium group-hover:underline underline-offset-4">{project.title}</h3>
    </Link>
  )
}
