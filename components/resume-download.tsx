import { Download } from "lucide-react"
import { contact } from "@/content"

export function ResumeDownload() {
  const { resumeFile, resumeDownloadName } = contact

  return (
    <section aria-labelledby="resume-heading" className="flex flex-col gap-4">
      <h2 id="resume-heading" className="sr-only">
        Resume
      </h2>
      <div className="group relative aspect-[8.5/11] w-full overflow-hidden border border-border bg-muted">
        <iframe
          src={`${resumeFile}#toolbar=0&navpanes=0&view=FitH`}
          title="Resume preview"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none size-full bg-background"
        />
        {/* Full-cover link so a click anywhere on the preview downloads the PDF; iframes swallow clicks otherwise. */}
        <a
          href={resumeFile}
          download={resumeDownloadName}
          className="absolute inset-0 flex items-end justify-center bg-foreground/0 p-6 transition-colors hover:bg-foreground/5 focus-visible:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <span className="flex items-center gap-2 bg-foreground px-4 py-2 text-sm text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <Download aria-hidden="true" className="size-4" />
            Download resume (PDF)
          </span>
        </a>
      </div>
      <a
        href={resumeFile}
        download={resumeDownloadName}
        className="flex items-center gap-2 self-start text-sm underline underline-offset-4"
      >
        <Download aria-hidden="true" className="size-4" />
        Download PDF
      </a>
    </section>
  )
}
