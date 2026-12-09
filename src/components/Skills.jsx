import useScrollReveal from "../hooks/useScrollReveal";
import { brandColors, brandIconPaths } from "../data/skillIcons";
import {
  CodeXml,
  Database,
  Palette,
  Server,
  Webhook,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    tagline: "Interfaces & experiences",
    icon: Palette,
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend",
    tagline: "APIs & server logic",
    icon: Server,
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "NestJS", icon: "nest" },
      { name: "REST API", icon: "rest" },
      { name: "JWT Authentication", icon: "jwt" },
    ],
  },
  {
    title: "Database",
    tagline: "Data & persistence",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Prisma", icon: "prisma" },
      { name: "TypeORM", icon: "typeorm" },
    ],
  },
  {
    title: "Tools & Services",
    tagline: "Workflow & deployment",
    icon: Wrench,
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Cloudinary", icon: "cloudinary" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];

// Frontend + backend technologies travel on the outer ring, database +
// tooling on the inner ring. Both rings hold one icon per orbital slot.
const outerOrbit = [...skillGroups[0].skills, ...skillGroups[1].skills];
const innerOrbit = [...skillGroups[2].skills, ...skillGroups[3].skills];
const allSkills = skillGroups.flatMap((group) => group.skills);

function brandVars(icon) {
  const color = brandColors[icon] ?? brandColors.rest;

  return {
    "--brand": color.dark,
    "--brand-light": color.light,
  };
}

function SkillMark({ icon, className }) {
  if (icon === "rest") {
    return <Webhook className={className} strokeWidth={2} aria-hidden="true" />;
  }

  const path = brandIconPaths[icon];

  if (!path) {
    return null;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}

function OrbitSkill({ skill, angle }) {
  return (
    <div className="skill-orbit-node" style={{ "--angle": `${angle}deg` }}>
      <div className="skill-orbit-chip" style={brandVars(skill.icon)}>
        <SkillMark icon={skill.icon} className="skill-orbit-logo" />
        <span className="skill-orbit-tooltip">{skill.name}</span>
      </div>
    </div>
  );
}

function OrbitRing({ skills, direction, startAngle = 0 }) {
  const step = 360 / skills.length;

  return (
    <div className={`skill-orbit-track skill-orbit-track--${direction}`}>
      {skills.map((skill, index) => (
        <OrbitSkill
          key={skill.name}
          skill={skill}
          angle={startAngle + step * index}
        />
      ))}
    </div>
  );
}

function Skills() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="reveal overflow-hidden px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent sm:text-sm">
            WHAT I WORK WITH
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-soft sm:text-base">
            Technologies and tools I use to build modern, scalable
            and user-friendly applications.
          </p>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-linear-to-r from-accent/30 via-accent to-accent/30" />
        </div>

        {/* Orbiting technology showcase */}
        <div className="relative mb-16 flex justify-center sm:mb-20">
          <div
            className="reveal-stagger-item skill-orbit"
            style={{ "--stagger-delay": "100ms" }}
            aria-hidden="true"
          >
            <span className="skill-orbit-ring skill-orbit-ring--outer" />
            <span className="skill-orbit-ring skill-orbit-ring--inner" />

            <OrbitRing skills={outerOrbit} direction="outer" />
            <OrbitRing
              skills={innerOrbit}
              direction="inner"
              startAngle={360 / innerOrbit.length / 2}
            />

            <div className="skill-orbit-core">
              <CodeXml
                className="skill-orbit-core-icon"
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span className="skill-orbit-core-label">FULL STACK</span>
            </div>
          </div>

          {/* Screen-reader friendly technology list */}
          <ul className="sr-only">
            {allSkills.map((skill) => (
              <li key={skill.name}>{skill.name}</li>
            ))}
          </ul>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="skill-card group lift-card reveal-stagger-item relative overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-accent/50"
                style={{
                  "--stagger-delay": `${groupIndex * 90}ms`,
                }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-chip text-accent transition-colors duration-300 group-hover:border-accent/40">
                    <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-heading">
                      {group.title}
                    </h3>

                    <p className="mt-0.5 text-xs text-muted">
                      {group.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="skill-badge group/badge inline-flex items-center gap-2 rounded-lg border border-line bg-chip px-3 py-2 text-sm text-soft transition-colors duration-200 hover:border-accent/60 hover:text-accent"
                      style={brandVars(skill.icon)}
                    >
                      <SkillMark
                        icon={skill.icon}
                        className="skill-badge-logo h-3.5 w-3.5 shrink-0 opacity-80 transition-opacity duration-200 group-hover/badge:opacity-100"
                      />

                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
