/**
 * All of the site's text lives here.
 * Optional fields that are left out are simply not shown on the page.
 */

export type ProjectArt = "map" | "workflow" | "wave" | "players";

export type Project = {
  title: string;
  summary: string;
  result?: string;
  tools: string[];
  art: ProjectArt;
  /** Path in /public, for example "/risk-radar.png". Replaces the drawing. */
  image?: { src: string; alt: string };
  caseStudyUrl?: string;
  codeUrl?: string;
};

export type Job = {
  dates: string;
  role: string;
  company: string;
  points: string[];
};

export type CaseStudy = {
  title: string;
  context: string;
  question: string;
  finding: string;
  recommendation: string;
};

export const profile: {
  name: string;
  greeting: string;
  intro: string;
  background: string;
  location: string;
  linkedin: string;
  github: string;
  email?: string;
  resumeUrl?: string;
  photo?: { src: string; alt: string };
} = {
  name: "Colm Nkposong",
  greeting: "Hi, I'm Colm",
  intro:
    "Currently a master's student at the University of Washington MSIM program, with specializations in Data Science and AI. I find the right question, then the answer.",
  background:
    "I grew up in Sammamish, Washington, studied Information Science at CU Boulder and got my start with oil and gas data. Now I'm looking for a summer 2027 internship in data science or tech consulting.",
  location: "Seattle, WA",
  linkedin: "https://www.linkedin.com/in/colm-nkposong/",
  github: "https://github.com/Colm-Nkposong",
};

export const facts = [
  { label: "Studying", value: "MSIM, University of Washington" },
  { label: "Focus", value: "Data Science and AI" },
  { label: "Experience", value: "Meta (via Experis), Numeric Solutions" },
  { label: "Looking for", value: "Summer 2027 internship" },
];

export const projects: Project[] = [
  {
    title: "Risk Radar",
    summary:
      "Scores Los Angeles, Denver and Tampa on natural disasters, crime, health infrastructure and cost of living. I led the data, the map and the weighted scoring on a team of five.",
    result:
      "Picked for the department magazine and shown at the Information Science Showcase.",
    tools: ["pandas", "ArcGIS Pro", "React", "Node"],
    art: "map",
  },
  {
    title: "WellStar Site Scraper",
    summary:
      "Collects well datasets, labels them and files each one under its Well API number, so nobody has to do it by hand.",
    result: "Hours of manual work cut to about 30 minutes.",
    tools: ["Python", "Selenium"],
    art: "workflow",
  },
  {
    title: "FFT Analysis Tool",
    summary:
      "Looks for repeating patterns in riverbank and water-well readings by breaking each signal into its frequencies.",
    tools: ["FFT"],
    art: "wave",
  },
  {
    title: "Why Destiny 2 lost players",
    summary:
      "Looks at the game's player count over time and what might explain the decline, treated as a retention problem.",
    tools: [],
    art: "players",
  },
];

export const jobs: Job[] = [
  {
    dates: "Mar to Jun 2026",
    role: "Data Annotation Analyst",
    company: "Meta (via Experis)",
    points: [],
  },
  {
    dates: "May to Aug 2024",
    role: "Data Scientist Intern",
    company: "Numeric Solutions",
    points: [
      "Built a SQL Server database and pipelines for more than 100 GB of well production data.",
      "Ran FFT analysis on riverbank and water-well readings to find repeating patterns.",
      "Produced geospatial analysis in Tableau.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Fixing patient records at a children's hospital",
    context: "Coursework, fictional hospital",
    question:
      "How should the hospital improve the way it manages patient information?",
    finding:
      "The problem looked like old software, but nobody was accountable for accurate records. A spot check found medication discrepancies in 9 of 30.",
    recommendation:
      "Work in phases: make the current system reliable first, then replace it later.",
  },
  {
    title: "When is a GenAI tool worth the cost?",
    context: "Coursework, team presentation",
    question: "How can a company tell whether a GenAI tool will pay for itself?",
    finding:
      "For small firms and many mid-size ones, setup costs are spread over too few users.",
    recommendation: "Work out the break-even number of users before committing.",
  },
];

export const skills = [
  { label: "Languages", value: "Python, SQL, R" },
  { label: "Data engineering", value: "SQL Server, ETL pipelines, web scraping" },
  { label: "Visualization", value: "Tableau, Power BI" },
  { label: "Mapping", value: "ArcGIS Pro, GeoJSON" },
  {
    label: "Analysis",
    value: "Statistics, signal analysis (FFT), weighted scoring",
  },
  {
    label: "Business",
    value: "User needs research, options analysis, cost and value estimates",
  },
];

export const education: {
  dates: string;
  degree: string;
  school: string;
  coursework?: string;
}[] = [
  {
    dates: "Expected May 2028",
    degree: "M.S. in Information Management",
    school:
      "University of Washington, specializing in Data Science and Artificial Intelligence",
    coursework: "IMT 573 Data Science I",
  },
  {
    dates: "May 2025",
    degree: "B.S. in Information Science",
    school: "University of Colorado Boulder, minor in Business",
  },
];
