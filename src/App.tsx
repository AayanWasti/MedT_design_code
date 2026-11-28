import { FormEvent, ReactNode, useEffect, useState } from "react"

type Page = "home" | "projects" | "project" | "impact" | "partner" | "team" | "events" | "contact"

const photos = {
  hero: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&w=1800&q=88",
  machine:
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
  circuit:
    "https://images.unsplash.com/photo-1669225313299-dcae29b817e8?auto=format&fit=crop&w=1200&q=85",
  team: "https://images.unsplash.com/photo-1581091212911-f4efc3f71c48?auto=format&fit=crop&w=1400&q=85",
  event:
    "https://images.unsplash.com/photo-1792783221454-304e20182d00?auto=format&fit=crop&w=1400&q=85",
  lab: "https://images.unsplash.com/photo-1582719471216-d2e7e332e19c?auto=format&fit=crop&w=1200&q=85",
}

const pagePaths: Record<Page, string> = {
  home: "/",
  projects: "/projects",
  project: "/projects/valid",
  impact: "/impact",
  partner: "/partner",
  team: "/team",
  events: "/events",
  contact: "/contact",
}

function pageFromPath(): Page {
  const path = window.location.pathname
  if (path.startsWith("/projects/")) return "project"
  if (path === "/projects") return "projects"
  if (path === "/impact") return "impact"
  if (path === "/partner") return "partner"
  if (path === "/team") return "team"
  if (path === "/events") return "events"
  if (path === "/contact") return "contact"
  return "home"
}

function Icon({
  name,
}: {
  name: "arrow" | "menu" | "close" | "download" | "check"
}) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    download: <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
}: {
  children: ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "light" | "text"
  type?: "button" | "submit"
}) {
  return (
    <button
      className={`button button--${variant}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  )
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode
  light?: boolean
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>
  )
}

function SectionTitle({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string
  title: string
  copy?: string
  light?: boolean
}) {
  return (
    <div className={`section-title ${light ? "section-title--light" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function NavLink({
  children,
  page,
  current,
  navigate,
}: {
  children: ReactNode
  page: Page
  current: Page
  navigate: (page: Page) => void
}) {
  const active =
    page === current || (page === "projects" && current === "project")
  return (
    <a
      className={active ? "active" : ""}
      href={pagePaths[page]}
      onClick={(e) => {
        e.preventDefault()
        navigate(page)
      }}
    >
      {children}
    </a>
  )
}

function Header({
  current,
  navigate,
}: {
  current: Page
  navigate: (page: Page) => void
}) {
  const [open, setOpen] = useState(false)
  const go = (page: Page) => {
    setOpen(false)
    navigate(page)
  }
  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="/"
          aria-label="MED-T home"
          onClick={(e) => {
            e.preventDefault()
            go("home")
          }}
        >
          <img src="/assets/medt-logo.png" alt="McMaster MED-T" />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink page="projects" current={current} navigate={go}>
            Projects
          </NavLink>
          <NavLink page="impact" current={current} navigate={go}>
            Impact
          </NavLink>
          <NavLink page="team" current={current} navigate={go}>
            Team
          </NavLink>
          <NavLink page="events" current={current} navigate={go}>
            Events
          </NavLink>
          <NavLink page="contact" current={current} navigate={go}>
            Contact
          </NavLink>
          <Button onClick={() => go("partner")}>
            Partner with us <Icon name="arrow" />
          </Button>
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink page="projects" current={current} navigate={go}>
            Projects
          </NavLink>
          <NavLink page="impact" current={current} navigate={go}>
            Impact
          </NavLink>
          <NavLink page="team" current={current} navigate={go}>
            Team
          </NavLink>
          <NavLink page="events" current={current} navigate={go}>
            Events
          </NavLink>
          <NavLink page="contact" current={current} navigate={go}>
            Contact
          </NavLink>
          <Button onClick={() => go("partner")}>
            Partner with us <Icon name="arrow" />
          </Button>
        </nav>
      )}
    </header>
  )
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <img
            className="footer-logo"
            src="/assets/medt-logo.png"
            alt="McMaster MED-T"
          />
          <p>Student-built engineering for real healthcare challenges.</p>
        </div>
        <div>
          <Eyebrow light>Explore</Eyebrow>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault()
              navigate("projects")
            }}
          >
            Projects
          </a>
          <a
            href="/impact"
            onClick={(e) => {
              e.preventDefault()
              navigate("impact")
            }}
          >
            Impact
          </a>
          <a
            href="/team"
            onClick={(e) => {
              e.preventDefault()
              navigate("team")
            }}
          >
            Team
          </a>
        </div>
        <div>
          <Eyebrow light>Connect</Eyebrow>
          <a
            href="/partner"
            onClick={(e) => {
              e.preventDefault()
              navigate("partner")
            }}
          >
            Partner with us
          </a>
          <a
            href="/events"
            onClick={(e) => {
              e.preventDefault()
              navigate("events")
            }}
          >
            Events
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault()
              navigate("contact")
            }}
          >
            Contact
          </a>
        </div>
        <div>
          <Eyebrow light>Based at</Eyebrow>
          <p>
            McMaster University
            <br />
            Hamilton, Ontario, Canada
          </p>
          <span className="placeholder-inline">
            Social links to be verified
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} McMaster MED-T</span>
        <span>Student design team • Content pending team verification</span>
      </div>
    </footer>
  )
}

const projects = [
  {
    name: "VALID",
    tag: "Medical AI exploration",
    stage: "Stage to be confirmed",
    problem:
      "Exploring how decision-support tools could assist CT imaging workflows.",
    milestone: "[Verified development milestone]",
    image: photos.lab,
  },
  {
    name: "Innovators A",
    tag: "Accessible respiratory care",
    stage: "Concept development",
    problem:
      "A conceptual accessible spirometer focused on easier respiratory measurement.",
    milestone: "[Prototype milestone to be confirmed]",
    image: photos.circuit,
  },
  {
    name: "SafeStride",
    tag: "Project details pending",
    stage: "Status to be confirmed",
    problem: "[Problem statement to be supplied by the project team.]",
    milestone: "[Verified milestone]",
    image: photos.machine,
  },
]

function ProjectCard({
  project,
  navigate,
  large = false,
}: {
  project: typeof projects[number]
  navigate: (page: Page) => void
  large?: boolean
}) {
  return (
    <article className={`project-card ${large ? "project-card--large" : ""}`}>
      <div className="project-image-wrap">
        <img
          src={project.image}
          alt="Reference engineering imagery; replace with approved MED-T project photography"
        />
        <span className="image-label">
          Reference image — replace with project asset
        </span>
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span>{project.tag}</span>
          <span>{project.stage}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.problem}</p>
        <div className="milestone">
          <span>Milestone</span>
          <strong>{project.milestone}</strong>
        </div>
        <Button variant="text" onClick={() => navigate("project")}>
          View project <Icon name="arrow" />
        </Button>
      </div>
    </article>
  )
}

function Home({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <section className="hero">
        <img
          src={photos.hero}
          alt="Engineering students reviewing work together in a workshop"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <Eyebrow light>McMaster University student design team</Eyebrow>
          <h1>
            Student-built engineering.
            <br />
            <em>Real healthcare challenges.</em>
          </h1>
          <p>
            McMaster MED-T brings engineering and health sciences students
            together to develop practical solutions to medical challenges.
          </p>
          <div className="button-row">
            <Button variant="light" onClick={() => navigate("projects")}>
              Explore our projects <Icon name="arrow" />
            </Button>
            <Button variant="secondary" onClick={() => navigate("partner")}>
              Partner with us
            </Button>
          </div>
        </div>
        <div className="hero-caption">
          <span>01</span>
          <p>
            Collaborative engineering at McMaster University
            <br />
            <small>Reference image — team asset required</small>
          </p>
        </div>
      </section>

      <section className="intro-strip">
        <p>Engineering</p>
        <span>×</span>
        <p>Health sciences</p>
        <span>×</span>
        <p>Human-centred design</p>
      </section>

      <section className="section">
        <SectionTitle
          eyebrow="Selected work"
          title="Ideas become evidence through making."
          copy="Three current projects demonstrate how multidisciplinary teams move from an identified need toward a testable solution."
        />
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} navigate={navigate} />
          ))}
        </div>
      </section>

      <section className="progress-section">
        <div className="progress-image">
          <img src={photos.circuit} alt="Engineer working on a circuit board" />
          <span className="image-label">
            Reference image — replace with documented build photo
          </span>
        </div>
        <div className="progress-copy">
          <SectionTitle
            light
            eyebrow="Evidence of progress"
            title="The work is in the work."
            copy="MED-T’s story should be supported by dated builds, tests, demonstrations, and documented learning—not unverified claims."
          />
          <div className="evidence-list">
            {[
              [
                "[Month YYYY]",
                "[Verified prototype or build milestone]",
                "Evidence link to be supplied",
              ],
              [
                "[Month YYYY]",
                "[Demonstration or testing milestone]",
                "Photo or report to be supplied",
              ],
              [
                "[Month YYYY]",
                "[Competition or event outcome]",
                "Result confirmation required",
              ],
            ].map(([date, title, note], i) => (
              <div className="evidence-row" key={i}>
                <span>{date}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{note}</p>
                </div>
                <strong>0{i + 1}</strong>
              </div>
            ))}
          </div>
          <Button variant="light" onClick={() => navigate("impact")}>
            View achievements & impact <Icon name="arrow" />
          </Button>
        </div>
      </section>

      <section className="section partner-preview">
        <div>
          <SectionTitle
            eyebrow="Build with us"
            title="Your support becomes something tangible."
            copy="Partners can help students access the tools, expertise, and opportunities needed to move a promising concept forward."
          />
          <Button onClick={() => navigate("partner")}>
            Explore partnership opportunities <Icon name="arrow" />
          </Button>
        </div>
        <div className="support-list">
          {[
            [
              "01",
              "Project funding",
              "Enable materials, test fixtures, and documented design iterations.",
            ],
            [
              "02",
              "Components & equipment",
              "Put professional tools and reliable parts into students’ hands.",
            ],
            [
              "03",
              "Manufacturing support",
              "Help translate digital designs into testable physical builds.",
            ],
            [
              "04",
              "Technical mentorship",
              "Share practical expertise at critical design decisions.",
            ],
            [
              "05",
              "Event sponsorship",
              "Support spaces where interdisciplinary teams solve together.",
            ],
          ].map(([n, title, body]) => (
            <div key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section activity">
        <SectionTitle
          eyebrow="Recent activity"
          title="An active team, documented."
        />
        <div className="activity-grid">
          {[
            [
              "[Date to verify]",
              "Build session",
              "Project teams iterate on current concepts",
              photos.machine,
            ],
            [
              "[Date to verify]",
              "MedSprint",
              "Biomedical engineering hackathon recap",
              photos.event,
            ],
            [
              "[Date to verify]",
              "Team update",
              "A new semester of multidisciplinary work",
              photos.team,
            ],
          ].map(([date, type, title, image]) => (
            <article key={title}>
              <img
                src={image}
                alt="Reference image; approved MED-T photography required"
              />
              <div>
                <span>
                  {date} · {type}
                </span>
                <h3>{title}</h3>
                <a
                  href="/events"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate("events")
                  }}
                >
                  Read update <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function PageHero({
  eyebrow,
  title,
  copy,
  image,
}: {
  eyebrow: string
  title: string
  copy: string
  image?: string
}) {
  return (
    <section className={`page-hero ${image ? "page-hero--image" : ""}`}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {image && (
        <div className="page-hero-image">
          <img src={image} alt="Reference engineering team imagery" />
          <span className="image-label">
            Reference image — approved team asset required
          </span>
        </div>
      )}
    </section>
  )
}

function Projects({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Project portfolio"
        title="Engineering begins with a problem worth solving."
        copy="Explore MED-T’s current project directions. Statuses and outcomes shown here remain clearly separated until verified by the team."
        image={photos.machine}
      />
      <section className="section">
        <div className="filter-row">
          <span>Showing 3 projects</span>
          <div>
            <button className="filter-active">All work</button>
            <button>Concept</button>
            <button>In development</button>
          </div>
        </div>
        <div className="project-grid project-grid--portfolio">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.name}
              project={p}
              navigate={navigate}
              large={i === 0}
            />
          ))}
        </div>
      </section>
      <Callout navigate={navigate} />
    </>
  )
}

function ProjectDetail({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <section className="case-hero">
        <div className="case-topline">
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault()
              navigate("projects")
            }}
          >
            Projects
          </a>
          <span>/</span>
          <span>VALID</span>
        </div>
        <div className="case-title">
          <div>
            <Eyebrow>Medical AI exploration</Eyebrow>
            <h1>VALID</h1>
          </div>
          <p>
            Exploring how decision-support tools could assist CT imaging
            workflows. This is an exploratory student project; scope and results
            require team confirmation.
          </p>
        </div>
        <div className="case-image">
          <img
            src={photos.lab}
            alt="Reference image of technical laboratory equipment"
          />
          <span className="image-label">
            Reference image — replace with VALID project media
          </span>
        </div>
        <div className="case-facts">
          <div>
            <span>Current stage</span>
            <strong>To be confirmed</strong>
          </div>
          <div>
            <span>Intended users</span>
            <strong>To be documented</strong>
          </div>
          <div>
            <span>Discipline</span>
            <strong>Software / Health science</strong>
          </div>
        </div>
      </section>
      <section className="case-body">
        <aside>
          <span>Case study</span>
          {[
            "The challenge",
            "Proposed approach",
            "Development log",
            "Testing & limitations",
            "What’s next",
          ].map((x) => (
            <a key={x} href={`#${x.toLowerCase().replaceAll(" ", "-")}`}>
              {x}
            </a>
          ))}
        </aside>
        <div className="case-content">
          <section id="the-challenge">
            <Eyebrow>01 — The challenge</Eyebrow>
            <h2>
              Supporting complex decisions without overstating the technology.
            </h2>
            <p className="lead">
              VALID is described by MED-T as a medical AI project exploring
              support for CT imaging decisions. The exact clinical problem,
              workflow, and intended users should be confirmed before
              publication.
            </p>
            <div className="notice">
              <strong>Evidence standard</strong>
              <p>
                No diagnostic performance, clinical approval, deployment, or
                patient benefit is claimed. Verified project documentation
                should be added here.
              </p>
            </div>
          </section>
          <section id="proposed-approach">
            <Eyebrow>02 — Proposed approach</Eyebrow>
            <h2>A testable path from question to prototype.</h2>
            <div className="process-grid">
              {[
                ["Discover", "Document the user, workflow, and constraints."],
                [
                  "Define",
                  "Translate needs into measurable design requirements.",
                ],
                ["Build", "Develop an inspectable technical prototype."],
                ["Evaluate", "Test against a documented protocol."],
              ].map(([title, copy], i) => (
                <div key={title}>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </section>
          <figure className="case-figure">
            <img
              src={photos.circuit}
              alt="Reference close-up of prototype work"
            />
            <figcaption>
              <span>FIG. 01</span> Prototype imagery to be supplied and
              captioned with date, context, and contributor.
            </figcaption>
          </figure>
          <section id="development-log">
            <Eyebrow>03 — Development log</Eyebrow>
            <h2>Milestones should make progress inspectable.</h2>
            <div className="timeline">
              {[
                ["[Date]", "[Verified discovery or research milestone]"],
                ["[Date]", "[Verified prototype milestone]"],
                ["[Date]", "[Verified demonstration or test]"],
              ].map(([date, title]) => (
                <div key={title}>
                  <span>{date}</span>
                  <h3>{title}</h3>
                  <p>Evidence and concise learning summary to be supplied.</p>
                </div>
              ))}
            </div>
          </section>
          <section id="testing-&-limitations">
            <Eyebrow>04 — Testing & limitations</Eyebrow>
            <h2>What is known—and what is not.</h2>
            <div className="split-copy">
              <div>
                <h3>Testing performed</h3>
                <p>
                  [Document test method, sample, conditions, and findings. Do
                  not convert goals into results.]
                </p>
              </div>
              <div>
                <h3>Current limitations</h3>
                <p>
                  [Document technical, evidence, usability, and scope
                  limitations honestly.]
                </p>
              </div>
            </div>
          </section>
          <section id="what’s-next">
            <Eyebrow>05 — What’s next</Eyebrow>
            <h2>Resources that could move VALID forward.</h2>
            <ul className="needs-list">
              <li>Clinical workflow mentorship</li>
              <li>De-identified or simulated test data guidance</li>
              <li>Software and machine learning review</li>
              <li>Prototype evaluation planning</li>
            </ul>
          </section>
        </div>
      </section>
      <section className="project-cta">
        <Eyebrow light>Support this work</Eyebrow>
        <h2>Help us take the next step.</h2>
        <p>
          A conversation can begin with expertise, materials, equipment, or
          funding.
        </p>
        <Button variant="light" onClick={() => navigate("partner")}>
          Discuss supporting this project <Icon name="arrow" />
        </Button>
      </section>
    </>
  )
}

function Impact({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Achievements & impact"
        title="Progress should be visible, dated, and supported."
        copy="A record of MED-T’s builds, demonstrations, events, and documented learning. Final claims and source links require team verification."
      />
      <section className="featured-impact">
        <div>
          <img
            src={photos.event}
            alt="Reference image of students at a presentation"
          />
          <span className="image-label">
            Reference image — event asset required
          </span>
        </div>
        <div>
          <Eyebrow>Featured achievement · [Date]</Eyebrow>
          <h2>[Verified achievement title]</h2>
          <p>
            A concise story should explain what happened, what evidence supports
            it, and why it matters to the project’s next stage.
          </p>
          <dl>
            <div>
              <dt>Evidence</dt>
              <dd>[Report, presentation, result, or media link]</dd>
            </div>
            <div>
              <dt>What comes next</dt>
              <dd>[Documented next milestone]</dd>
            </div>
          </dl>
          <Button variant="text" onClick={() => navigate("project")}>
            View related project <Icon name="arrow" />
          </Button>
        </div>
      </section>
      <section className="section impact-timeline">
        <SectionTitle
          eyebrow="Milestone record"
          title="Evidence over adjectives."
          copy="This structure remains compelling even before awards are added: completed prototypes, demonstrations, and documented learning all count as meaningful progress."
        />
        <div>
          {[
            [
              "[YYYY]",
              "[Verified milestone]",
              "What happened, why it matters, and a link to supporting evidence.",
            ],
            [
              "[YYYY]",
              "[Prototype completed]",
              "Describe the build without implying validation or deployment.",
            ],
            [
              "[YYYY]",
              "[Event outcome]",
              "Include participation or result figures only when verified.",
            ],
            [
              "[YYYY]",
              "[Documented learning]",
              "Explain what changed in the next iteration.",
            ],
          ].map(([date, title, copy], i) => (
            <article key={i}>
              <span>{date}</span>
              <b>0{i + 1}</b>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Callout navigate={navigate} />
    </>
  )
}

function Partner({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <section className="partner-hero">
        <div>
          <Eyebrow light>Partner with MED-T</Eyebrow>
          <h1>
            Help build the next generation of <em>medical engineering.</em>
          </h1>
          <p>
            Connect ambitious student teams with the practical resources and
            perspective needed to move responsible ideas forward.
          </p>
          <Button
            variant="light"
            onClick={() =>
              document
                .getElementById("enquiry")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Start a partnership conversation <Icon name="arrow" />
          </Button>
        </div>
        <div className="partner-hero-image">
          <img
            src={photos.hero}
            alt="Engineering team collaborating around a laptop"
          />
          <span className="image-label">
            Reference image — approved team photo required
          </span>
        </div>
      </section>
      <section className="section partner-options">
        <SectionTitle
          eyebrow="Ways to contribute"
          title="Support that connects directly to the work."
        />
        <div className="option-grid">
          {[
            [
              "Funding",
              "Materials, testing supplies, software, and iterative project costs.",
            ],
            [
              "Equipment",
              "Access to components, tools, sensors, and specialized equipment.",
            ],
            [
              "Manufacturing",
              "Technical support for fabrication and prototype refinement.",
            ],
            [
              "Mentorship",
              "Practical feedback from engineers, clinicians, and product teams.",
            ],
            [
              "Events",
              "Spaces, materials, and support for collaborative programming.",
            ],
          ].map(([title, copy], i) => (
            <div key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="partner-benefits">
        <div>
          <Eyebrow light>A two-way relationship</Eyebrow>
          <h2>Engage with the people behind the prototypes.</h2>
          <p>
            Potential benefits are subject to team confirmation and should be
            shaped around a partner’s goals and the team’s capacity.
          </p>
        </div>
        <ul>
          <li>
            <Icon name="check" /> Recognition on agreed team materials
          </li>
          <li>
            <Icon name="check" /> Meaningful engagement with multidisciplinary
            students
          </li>
          <li>
            <Icon name="check" /> Opportunities to attend or support
            demonstrations
          </li>
          <li>
            <Icon name="check" /> Connection to student-led engineering work
          </li>
        </ul>
      </section>
      <section className="section sponsorship-kit">
        <div>
          <Eyebrow>Sponsorship package</Eyebrow>
          <h2>Looking for more detail?</h2>
          <p>
            A formal package will be available after benefits, permissions, and
            programme details are confirmed.
          </p>
        </div>
        <div className="pdf-card">
          <Icon name="download" />
          <div>
            <strong>MED-T Partnership Package</strong>
            <span>PDF to be supplied</span>
          </div>
          <button disabled>Download unavailable</button>
        </div>
      </section>
      <EnquiryForm id="enquiry" compact={false} />
      <section className="contact-nudge">
        <p>Not sure whether your idea fits?</p>
        <Button variant="text" onClick={() => navigate("contact")}>
          Send a general enquiry <Icon name="arrow" />
        </Button>
      </section>
    </>
  )
}

function EnquiryForm({ id, compact }: { id?: string compact: boolean }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!data.get("name") || !data.get("email") || !data.get("message")) {
      setError("Please complete the name, email, and message fields.")
      return
    }
    setError("")
    setSent(true)
  }
  if (sent)
    return (
      <section id={id} className="form-success">
        <Icon name="check" />
        <Eyebrow>Enquiry prepared</Eyebrow>
        <h2>Thank you for reaching out.</h2>
        <p>
          This prototype does not send submissions. Connect a verified team
          inbox or form backend before launch.
        </p>
        <Button variant="secondary" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </section>
    )
  return (
    <section id={id} className={`enquiry ${compact ? "enquiry--compact" : ""}`}>
      <div>
        <Eyebrow light>Start a conversation</Eyebrow>
        <h2>Tell us where you’d like to help.</h2>
        <p>
          No fixed tiers. No required budget. Just a useful first conversation
          about what we could build together.
        </p>
        <small>
          Form is a design prototype. Submissions are not sent until a verified
          backend is connected.
        </small>
      </div>
      <form onSubmit={submit} noValidate>
        <div className="field-row">
          <label>
            Name *<input name="name" type="text" autoComplete="name" />
          </label>
          <label>
            Work email *<input name="email" type="email" autoComplete="email" />
          </label>
        </div>
        <label>
          Organization <span>Optional</span>
          <input name="organization" type="text" autoComplete="organization" />
        </label>
        <label>
          Support you’re considering
          <select name="support" defaultValue="">
            <option value="" disabled>
              Select an option
            </option>
            <option>Project funding</option>
            <option>Equipment or components</option>
            <option>Manufacturing support</option>
            <option>Technical mentorship</option>
            <option>Event sponsorship</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Message *
          <textarea
            name="message"
            rows={5}
            placeholder="What would you like to explore together?"
          />
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-footer">
          <p>
            By submitting, you agree that MED-T may use these details to respond
            to your enquiry. Privacy notice to be finalized.
          </p>
          <Button variant="light" type="submit">
            Start the conversation <Icon name="arrow" />
          </Button>
        </div>
      </form>
    </section>
  )
}

function Team({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="The team"
        title="Different disciplines. One shared build table."
        copy="MED-T brings engineering and health sciences students together around practical medical challenges."
        image={photos.team}
      />
      <section className="section disciplines">
        <SectionTitle
          eyebrow="Multidisciplinary by design"
          title="Better questions come from different perspectives."
        />
        <div>
          {[
            "Software",
            "Mechanical",
            "Electrical",
            "Biomedical",
            "Health sciences",
            "Design & operations",
          ].map((x, i) => (
            <span key={x}>
              {String(i + 1).padStart(2, "0")} — {x}
            </span>
          ))}
        </div>
      </section>
      <section className="team-roster">
        <div>
          <Eyebrow light>Current team</Eyebrow>
          <h2>Leadership & project leads</h2>
          <p>
            Names, roles, and approved portraits must be confirmed for the
            current academic year.
          </p>
        </div>
        <div className="roster-grid">
          {[
            "Team co-lead",
            "Team co-lead",
            "VALID project lead",
            "Innovators A project lead",
            "SafeStride project lead",
            "Events lead",
          ].map((role, i) => (
            <article key={i}>
              <div>
                <span>Portrait to be supplied</span>
              </div>
              <h3>[Name to confirm]</h3>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section join-section">
        <div>
          <Eyebrow>Join MED-T</Eyebrow>
          <h2>Bring your discipline to the problem.</h2>
          <p>
            Recruitment dates, eligible programmes, and application details
            should appear here only when confirmed.
          </p>
        </div>
        <div className="status-box">
          <span>Recruitment status</span>
          <strong>To be confirmed</strong>
          <p>Follow verified MED-T channels for current opportunities.</p>
          <Button variant="text" onClick={() => navigate("contact")}>
            Ask about membership <Icon name="arrow" />
          </Button>
        </div>
      </section>
    </>
  )
}

function Events({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Where ideas meet collaborators."
        copy="Build sessions, demonstrations, and interdisciplinary events create space to learn by doing."
      />
      <section className="section event-section">
        <SectionTitle
          eyebrow="Upcoming"
          title="No upcoming dates confirmed."
          copy="When the next event is verified, its date, location, description, and active registration link will appear here."
        />
        <div className="empty-event">
          <span>UP NEXT</span>
          <h3>Event details to be announced</h3>
          <p>Expired registration links are intentionally not shown.</p>
        </div>
      </section>
      <section className="past-events">
        <div>
          <Eyebrow light>Past events</Eyebrow>
          <h2>MedSprint</h2>
          <p>
            A biomedical engineering hackathon referenced on MED-T’s existing
            website. Edition dates, participation figures, outcomes, and
            approved photography require confirmation.
          </p>
          <Button variant="light" onClick={() => navigate("contact")}>
            Ask about MedSprint <Icon name="arrow" />
          </Button>
        </div>
        <div>
          <img
            src={photos.event}
            alt="Reference photo of a student presentation"
          />
          <span className="image-label">
            Reference image — MedSprint asset required
          </span>
        </div>
      </section>
      <section className="section event-recaps">
        <SectionTitle
          eyebrow="Event archive"
          title="Document the outcome, not just the date."
        />
        <div>
          {[
            [
              "[Date]",
              "[Event or demonstration title]",
              "[Verified recap and documented outcome]",
            ],
            [
              "[Date]",
              "[Build session or workshop]",
              "[What participants made or learned]",
            ],
          ].map(([date, title, copy]) => (
            <article key={title}>
              <span>{date}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault()
                  navigate("contact")
                }}
              >
                Request details <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s build something meaningful."
        copy="Whether you’re exploring a partnership, project collaboration, membership, or event, start with a simple note."
      />
      <section className="contact-layout">
        <div className="contact-info">
          <Eyebrow>Find us</Eyebrow>
          <h2>McMaster University</h2>
          <p>
            Hamilton, Ontario
            <br />
            Canada
          </p>
          <div>
            <span>Email</span>
            <strong>Verified team email to be supplied</strong>
          </div>
          <div>
            <span>Social</span>
            <strong>Verified social links to be supplied</strong>
          </div>
          <small>
            Please do not include personal health information or confidential
            project information in this form.
          </small>
        </div>
        <EnquiryForm compact />
      </section>
    </>
  )
}

function Callout({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <section className="callout">
      <div>
        <Eyebrow light>Move a project forward</Eyebrow>
        <h2>Support can take many forms.</h2>
      </div>
      <p>
        Share expertise, unlock equipment, or fund the next responsible
        iteration.
      </p>
      <Button variant="light" onClick={() => navigate("partner")}>
        Partner with MED-T <Icon name="arrow" />
      </Button>
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromPath)
  useEffect(() => {
    const pop = () => setPage(pageFromPath())
    window.addEventListener("popstate", pop)
    return () => window.removeEventListener("popstate", pop)
  }, [])
  function navigate(next: Page) {
    window.history.pushState({}, "", pagePaths[next])
    setPage(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
  const content = {
    home: <Home navigate={navigate} />,
    projects: <Projects navigate={navigate} />,
    project: <ProjectDetail navigate={navigate} />,
    impact: <Impact navigate={navigate} />,
    partner: <Partner navigate={navigate} />,
    team: <Team navigate={navigate} />,
    events: <Events navigate={navigate} />,
    contact: <Contact />,
  }[page]
  return (
    <>
      <Header current={page} navigate={navigate} />
      <main>{content}</main>
      <Footer navigate={navigate} />
    </>
  )
}
