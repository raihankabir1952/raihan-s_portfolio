import useScrollReveal from "../hooks/useScrollReveal";
import {
  Briefcase,
  CodeXml,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";

const profileFacts = [
  {
    label: "Role",
    value: "Full-Stack Web Developer",
    icon: Briefcase,
  },
  {
    label: "Education",
    value: "Computer Science & Engineering Student",
    icon: GraduationCap,
  },
  {
    label: "Location",
    value: "Bangladesh",
    icon: MapPin,
  },
  {
    label: "Focus",
    value: "Building Modern Web Applications",
    icon: Sparkles,
  },
];

const coreStack = ["JavaScript", "React", "TypeScript", "Node.js", "PostgreSQL"];

const highlights = [
  {
    title: "What I Build",
    description:
      "Building modern web applications and practical digital solutions.",
    icon: Layers,
  },
  {
    title: "My Approach",
    description:
      "Learning through real-world projects, debugging, and continuously improving my code.",
    icon: Lightbulb,
  },
  {
    title: "Career Goal",
    description:
      "To join a software development team, contribute to meaningful products, and grow as a Software Engineer.",
    icon: Target,
  },
];

function About() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="reveal overflow-hidden px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent sm:text-sm">
            GET TO KNOW ME
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-linear-to-r from-accent/30 via-accent to-accent/30" />
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Personal Introduction */}
          <div className="about-intro">
            <h3
              className="about-intro-title reveal-stagger-item text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ "--stagger-delay": "60ms" }}
            >
              My Development Journey
            </h3>

            <p
              className="reveal-stagger-item mt-5 text-sm leading-7 text-muted sm:text-base sm:leading-8"
              style={{ "--stagger-delay": "120ms" }}
            >
              I'm Md Raihan Kabir, a Computer Science and Engineering
              student and aspiring Full-Stack Web Developer from
              Bangladesh. I enjoy building web applications that solve
              practical problems and provide a good user experience.
            </p>

            <p
              className="reveal-stagger-item mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8"
              style={{ "--stagger-delay": "180ms" }}
            >
              I have worked with{" "}
              <span className="about-highlight">React</span>,{" "}
              <span className="about-highlight">Next.js</span>,{" "}
              <span className="about-highlight">TypeScript</span>,{" "}
              <span className="about-highlight">Node.js</span>,{" "}
              <span className="about-highlight">NestJS</span>, and{" "}
              <span className="about-highlight">PostgreSQL</span> to
              build projects such as a developer social platform, an
              event booking application, and an e-commerce platform.
            </p>

            <p
              className="reveal-stagger-item mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8"
              style={{ "--stagger-delay": "240ms" }}
            >
              My goal is to keep improving my problem-solving skills,
              write clean code, and grow as a software engineer by
              working on real-world projects.
            </p>
          </div>

          {/* Developer Profile Card */}
          <div
            className="reveal-stagger-item"
            style={{ "--stagger-delay": "200ms" }}
          >
            <aside className="about-profile" aria-label="Developer profile">
              <div className="about-profile-head">
                <span className="about-profile-mark" aria-hidden="true">
                  <CodeXml size={24} strokeWidth={1.7} />
                </span>

                <div className="min-w-0">
                  <p className="about-profile-eyebrow">
                    Developer Profile
                  </p>

                  <h3 className="about-profile-name">
                    Md Raihan Kabir
                  </h3>

                  <p className="about-profile-role">
                    Full-Stack Web Developer
                  </p>
                </div>
              </div>

              <span className="about-status">
                <span className="about-status-dot" aria-hidden="true" />
                Open to opportunities
              </span>

              <dl className="about-facts">
                {profileFacts.map((fact) => {
                  const Icon = fact.icon;

                  return (
                    <div key={fact.label} className="about-fact">
                      <span
                        className="about-fact-icon"
                        aria-hidden="true"
                      >
                        <Icon size={16} strokeWidth={1.9} />
                      </span>

                      <div className="min-w-0">
                        <dt className="about-fact-label">
                          {fact.label}
                        </dt>

                        <dd className="about-fact-value">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="about-stack">
                <p className="about-stack-label">Core stack</p>

                <div className="about-stack-list">
                  {coreStack.map((technology) => (
                    <span
                      key={technology}
                      className="about-stack-chip"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;

            return (
              <article
                key={highlight.title}
                className={`about-highlight-card group lift-card reveal-stagger-item relative overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-accent/50 ${
                  index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
                style={{
                  "--stagger-delay": `${index * 90 + 120}ms`,
                }}
              >
                <span
                  className="about-highlight-icon"
                  aria-hidden="true"
                >
                  <Icon size={20} strokeWidth={1.9} />
                </span>

                <h3 className="mt-4 text-lg font-semibold text-heading">
                  {highlight.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-muted">
                  {highlight.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
