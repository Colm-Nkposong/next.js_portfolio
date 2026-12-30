// =============================================================================
// SITE CONTENT
// Edit this file to fill in the whole site.
//
// Images: put your files in /public/images and write the path starting with
// "/images/", for example "/images/portrait.jpg".
// Leave an image path as "" to show a gray placeholder box instead.
//
// Project sections: leave a text field as "" (or a list as []) to hide that
// section on the project page.
// =============================================================================

export type SiteImage = {
  /** Path to the image, e.g. "/images/photo.jpg". Leave "" for a gray box. */
  src: string
  /** Short description of the image for screen readers. */
  alt: string
}

export type SiteLink = {
  /** Name of the link, read out by screen readers. */
  label: string
  /** Where the link goes (a URL or "mailto:" address). */
  href: string
  /** Which symbol to show: "linkedin", "github" or "email". */
  icon: "linkedin" | "github" | "email"
}

export type ProjectColor = {
  /** Background color of the project's top band and "Next project" band. */
  background: string
  /** Text color on that band. */
  text: string
}

export type ExperienceItem = {
  /** Job or role title. */
  title: string
  /** Company or organization. */
  organization: string
  /** When, e.g. "Jun 2026 – Present". */
  dates: string
  /** Short bullet points. */
  bullets: string[]
}

export type EducationItem = {
  /** Degree or program. */
  title: string
  /** School name. */
  organization: string
  /** When, e.g. "2024 – 2028". */
  dates: string
  /** Course names shown as tags. */
  courses: string[]
}

export type ProjectStep = {
  /** Short name for this step. */
  title: string
  /** What you did in this step. */
  what: string
  /** Why you did it. */
  why: string
}

export type EvidenceItem = {
  /** The image for this piece of evidence. */
  image: SiteImage
  /** Caption shown under the image. */
  caption: string
}

export type Project = {
  /** Part of the web address: /work/<slug>. Don't change unless you rename the page. */
  slug: string
  /** Project name (home grid + project page title). */
  title: string
  /** Colors for this project's band at the top of its page. */
  color: ProjectColor
  /** Small image shown in the home page grid. */
  thumbnail: SiteImage
  /** One or two sentences under the title. */
  summary: string
  /** Large image at the top of the project page. */
  mainImage: SiteImage
  /** Your role on the project. */
  role: string
  /** When the project happened, e.g. "Jan – Mar 2026". */
  dates: string
  /** Skills shown as small tags. */
  skills: string[]
  /** The question or problem the project set out to answer. */
  question: string
  /** Overview of what you did. */
  whatIDid: string
  /** Numbered list of steps, each with what you did and why. */
  steps: ProjectStep[]
  /** Pictures that show the work, each with a caption. */
  evidence: EvidenceItem[]
  /** What you concluded. */
  conclusion: string
  /** What you would do differently next time. */
  differently: string
}

// -----------------------------------------------------------------------------
// GENERAL
// -----------------------------------------------------------------------------

export const site = {
  // Your name, shown in the header and the big heading on the home page.
  name: "Colm Nkposong",
  // Text shown in the browser tab and search results.
  description: "Add a short description of the site here",
}

// Contact symbols, shown on the home page, the "Let's talk" band and the Contact page.
// The order here is the order of the symbols.
export const contactLinks: SiteLink[] = [
  // Your LinkedIn profile URL.
  { label: "LinkedIn", href: "https://www.linkedin.com/in/colm-nkposong/", icon: "linkedin" },
  // Your GitHub profile URL.
  { label: "GitHub", href: "https://github.com/Colm-Nkposong", icon: "github" },
  // Your email address. Keep "mailto:" at the start of href.
  { label: "Email", href: "mailto:nkposongc@gmail.com", icon: "email" },
]

// -----------------------------------------------------------------------------
// HOME PAGE
// -----------------------------------------------------------------------------

export const home = {
  // Line under your name, shown in the accent color.
  role: "Add role here",
  // One short sentence under the role line.
  intro: "Add one short sentence here",
  // Large picture on the right of the top section.
  heroImage: { src: "", alt: "Add image description" } as SiteImage,
}

// -----------------------------------------------------------------------------
// PROJECTS (home grid + /work/project-1 to /work/project-4)
// The order here is the order on the home page and the "Next project" links.
// -----------------------------------------------------------------------------

export const projects: Project[] = [
  {
    slug: "project-1", // Web address: /work/project-1
    title: "Project title", // Project name
    color: { background: "#C5CBFF", text: "#0C1026" }, // Band colors on the project page
    thumbnail: { src: "", alt: "Add image description" }, // Home grid image
    summary: "Add a short summary here", // Short summary under the title
    mainImage: { src: "", alt: "Add image description" }, // Large top image
    role: "Add role", // Your role
    dates: "Add dates", // When it happened
    skills: ["Skill", "Skill", "Skill"], // Skill tags
    question: "Add the question here", // The question
    whatIDid: "Add text here", // What I did
    steps: [
      // Each step: title, what you did, and why
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
    ],
    evidence: [
      // Each item: an image and its caption
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
    ],
    conclusion: "Add text here", // Conclusion
    differently: "Add text here", // What I'd do differently
  },
  {
    slug: "project-2", // Web address: /work/project-2
    title: "Project title", // Project name
    color: { background: "#4B3BD1", text: "#FFFFFF" }, // Band colors on the project page
    thumbnail: { src: "", alt: "Add image description" }, // Home grid image
    summary: "Add a short summary here", // Short summary under the title
    mainImage: { src: "", alt: "Add image description" }, // Large top image
    role: "Add role", // Your role
    dates: "Add dates", // When it happened
    skills: ["Skill", "Skill", "Skill"], // Skill tags
    question: "Add the question here", // The question
    whatIDid: "Add text here", // What I did
    steps: [
      // Each step: title, what you did, and why
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
    ],
    evidence: [
      // Each item: an image and its caption
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
    ],
    conclusion: "Add text here", // Conclusion
    differently: "Add text here", // What I'd do differently
  },
  {
    slug: "project-3", // Web address: /work/project-3
    title: "Project title", // Project name
    color: { background: "#4FE3D0", text: "#0C1026" }, // Band colors on the project page
    thumbnail: { src: "", alt: "Add image description" }, // Home grid image
    summary: "Add a short summary here", // Short summary under the title
    mainImage: { src: "", alt: "Add image description" }, // Large top image
    role: "Add role", // Your role
    dates: "Add dates", // When it happened
    skills: ["Skill", "Skill", "Skill"], // Skill tags
    question: "Add the question here", // The question
    whatIDid: "Add text here", // What I did
    steps: [
      // Each step: title, what you did, and why
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
    ],
    evidence: [
      // Each item: an image and its caption
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
    ],
    conclusion: "Add text here", // Conclusion
    differently: "Add text here", // What I'd do differently
  },
  {
    slug: "project-4", // Web address: /work/project-4
    title: "Project title", // Project name
    color: { background: "#1D2266", text: "#FFFFFF" }, // Band colors on the project page
    thumbnail: { src: "", alt: "Add image description" }, // Home grid image
    summary: "Add a short summary here", // Short summary under the title
    mainImage: { src: "", alt: "Add image description" }, // Large top image
    role: "Add role", // Your role
    dates: "Add dates", // When it happened
    skills: ["Skill", "Skill", "Skill"], // Skill tags
    question: "Add the question here", // The question
    whatIDid: "Add text here", // What I did
    steps: [
      // Each step: title, what you did, and why
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
      { title: "Step title", what: "Add what you did", why: "Add why" },
    ],
    evidence: [
      // Each item: an image and its caption
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
      { image: { src: "", alt: "Add image description" }, caption: "Add caption" },
    ],
    conclusion: "Add text here", // Conclusion
    differently: "Add text here", // What I'd do differently
  },
]

// -----------------------------------------------------------------------------
// ABOUT PAGE (/about)
// -----------------------------------------------------------------------------

export const about = {
  // Your portrait photo.
  portrait: { src: "", alt: "Add image description" } as SiteImage,
  // Paragraphs next to the portrait. Add or remove items to change the count.
  paragraphs: ["Add text here", "Add text here", "Add text here"],
  // The two short sentences in the About preview on the home page.
  preview: ["Add one short sentence here.", "Add a second short sentence here."],
  // Experience cards, top to bottom.
  experience: [
    {
      title: "Role title",
      organization: "Organization",
      dates: "Dates",
      bullets: ["Add text here", "Add text here"],
    },
    {
      title: "Role title",
      organization: "Organization",
      dates: "Dates",
      bullets: ["Add text here", "Add text here"],
    },
  ] as ExperienceItem[],
  // Education cards, top to bottom.
  education: [
    {
      title: "Degree",
      organization: "School name",
      dates: "Dates",
      courses: ["Course", "Course", "Course", "Course"],
    },
  ] as EducationItem[],
}

// -----------------------------------------------------------------------------
// CONTACT PAGE (/contact)
// -----------------------------------------------------------------------------

export const contact = {
  // Short text under "Let's Connect".
  blurb: "Add text here",
  // Your resume PDF. Replace /public/resume.pdf with your own file (keep the same name).
  resumeFile: "/resume.pdf",
  // The file name people get when they download it.
  resumeDownloadName: "Colm-Nkposong-Resume.pdf",
}
