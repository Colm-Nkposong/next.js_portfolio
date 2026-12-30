import Link from "next/link"
import type { Project } from "@/content"
import { ImageBox } from "@/components/image-box"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col gap-4 rounded focus-visible:outline-offset-4"
    >
      <ImageBox image={project.thumbnail} label="Thumbnail" className="aspect-[4/3] rounded" zoomOnHover />
      <h3 className="text-xl font-bold transition-colors duration-200 group-hover:text-accent md:text-2xl">
        {project.title}
      </h3>
    </Link>
  )
}
