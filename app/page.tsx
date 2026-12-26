import Image from "next/image";
import { DriftingSquares } from "./components/drifting-squares";
import { ProjectArt } from "./components/project-art";
import { MotionToggle, ThemeToggle } from "./components/toggles";
import { TryIt } from "./components/try-it";
import {
  caseStudies,
  education,
  facts,
  jobs,
  profile,
  projects,
  skills,
} from "./content";

const nav = [
  ["#projects", "Projects"],
  ["#experience", "Experience"],
  ["#cases", "Case studies"],
  ["#try", "Try it"],
  ["#skills", "Skills"],
  ["#contact", "Contact"],
];

export default function Home() {
  return (
    <div className="page">
      <DriftingSquares />
      <div className="wrap">
        <header className="top">
          <a className="nv brand" href="#top">
            {profile.name}
          </a>
          <nav aria-label="Main">
            {nav.map(([href, label]) => (
              <a key={href} className="nv" href={href}>
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </header>

        <main>
          <section id="top" className="hero">
            <div className="hero-text">
              <h1>{profile.greeting}</h1>
              <p className="lead">{profile.intro}</p>
              <p className="sub">{profile.background}</p>
              <div className="row">
                <a href="#projects" className="btn go">
                  View projects
                </a>
                {profile.resumeUrl && (
                  <a href={profile.resumeUrl} className="btn quiet">
                    Download resume
                  </a>
                )}
                <a className="lk" href={profile.linkedin}>
                  LinkedIn
                </a>
                <a className="lk" href={profile.github}>
                  GitHub
                </a>
              </div>
            </div>
            {profile.photo && (
              <Image
                className="photo"
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={260}
                height={260}
                preload
              />
            )}
          </section>

          <dl className="card facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <section id="projects" className="block" aria-labelledby="h-projects">
            <h2 id="h-projects">Projects</h2>
            <div className="projects">
              {projects.map((p) => (
                <article key={p.title} className="card cd project">
                  {p.image ? (
                    <Image
                      className="shot"
                      src={p.image.src}
                      alt={p.image.alt}
                      width={960}
                      height={540}
                    />
                  ) : (
                    <ProjectArt art={p.art} />
                  )}
                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    {p.result && (
                      <p>
                        <strong>Result:</strong> {p.result}
                      </p>
                    )}
                    {p.tools.length > 0 && (
                      <ul className="tags" aria-label="Tools">
                        {p.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {(p.caseStudyUrl || p.codeUrl) && (
                      <div className="project-links">
                        {p.caseStudyUrl && (
                          <a className="lk" href={p.caseStudyUrl}>
                            Case study
                          </a>
                        )}
                        {p.codeUrl && (
                          <a className="lk" href={p.codeUrl}>
                            Code
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="block"
            aria-labelledby="h-experience"
          >
            <h2 id="h-experience">Experience</h2>
            <div>
              {jobs.map((j) => (
                <article key={j.company} className="entry">
                  <p className="dates">{j.dates}</p>
                  <div>
                    <h3>
                      {j.role} <span>at {j.company}</span>
                    </h3>
                    {j.points.length > 0 && (
                      <ul>
                        {j.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="cases" className="block" aria-labelledby="h-cases">
            <div>
              <h2 id="h-cases">Case studies</h2>
              <p className="section-note">
                How I approach business problems, from my graduate coursework.
              </p>
            </div>
            <div className="cases">
              {caseStudies.map((c) => (
                <article key={c.title} className="card cd case">
                  <div className="case-head">
                    <h3>{c.title}</h3>
                    <p>{c.context}</p>
                  </div>
                  <dl>
                    <div>
                      <dt>Question</dt>
                      <dd>{c.question}</dd>
                    </div>
                    <div>
                      <dt>What I found</dt>
                      <dd>{c.finding}</dd>
                    </div>
                    <div>
                      <dt>Recommendation</dt>
                      <dd>{c.recommendation}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section id="try" className="block" aria-labelledby="h-try">
            <h2 id="h-try">Try it yourself</h2>
            <TryIt />
          </section>

          <section id="skills" className="block" aria-labelledby="h-skills">
            <h2 id="h-skills">Skills</h2>
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            id="education"
            className="block"
            aria-labelledby="h-education"
          >
            <h2 id="h-education">Education</h2>
            <div>
              {education.map((e) => (
                <article key={e.degree} className="entry">
                  <p className="dates">{e.dates}</p>
                  <div>
                    <h3>{e.degree}</h3>
                    <p>{e.school}</p>
                    {e.coursework && (
                      <p className="dates">Coursework: {e.coursework}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="contact"
            aria-labelledby="h-contact"
          >
            <div>
              <h2 id="h-contact">Get in touch</h2>
              <p>
                I&apos;m open to summer 2027 internships in data science,
                analytics and tech consulting.
              </p>
            </div>
            <div className="row">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="btn go">
                  Email me
                </a>
              )}
              <a
                href={profile.linkedin}
                className={profile.email ? "btn quiet" : "btn go"}
              >
                {profile.email ? "LinkedIn" : "Message me on LinkedIn"}
              </a>
            </div>
          </section>
        </main>

        <footer>
          <p>
            {profile.name}, {profile.location}
          </p>
          <MotionToggle />
        </footer>
      </div>
    </div>
  );
}
