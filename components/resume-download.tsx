import { Download, FileText } from "lucide-react"
import { contact } from "@/content"

export function ResumeDownload() {
  const { resumeFile, resumeDownloadName } = contact

  return (
    <section aria-labelledby="resume-heading" className="flex flex-col gap-6">
      <h2 id="resume-heading" className="sr-only">
        Resume
      </h2>
      <div className="relative aspect-[8.5/11] w-full overflow-hidden rounded bg-card shadow-[0_18px_50px_-12px] shadow-shadow">
        {/* Phone browsers can't show PDFs inline, so phones get a plain page instead of the live preview. */}
        <iframe
          src={`${resumeFile}#toolbar=0&navpanes=0&view=FitH`}
          title="Resume preview"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -left-1 hidden h-[calc(100%+0.5rem)] w-[calc(100%+0.5rem)] md:block"
        />
        <div className="flex size-full flex-col items-center justify-center gap-3 text-muted-foreground md:hidden">
          <FileText aria-hidden="true" className="size-10" />
          <span className="px-6 text-center text-sm font-medium break-all">{resumeDownloadName}</span>
        </div>
        {/* Covers the preview so clicking anywhere on it downloads the PDF; iframes swallow clicks otherwise. */}
        <a
          href={resumeFile}
          download={resumeDownloadName}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0"
        />
      </div>
      <a
        href={resumeFile}
        download={resumeDownloadName}
        className="flex h-12 items-center justify-center gap-2 self-start rounded bg-accent px-6 font-semibold text-accent-foreground transition-opacity duration-200 hover:opacity-90"
      >
        <Download aria-hidden="true" className="size-4" />
        Download PDF
      </a>
    </section>
  )
}
