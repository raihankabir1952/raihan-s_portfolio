import { ArrowRight, Download, Mail } from "lucide-react";
import { socialIcons } from "../data/socialIcons";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/raihankabir1952",
    icon: socialIcons.github,
    modifier: "hero-social--github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/raihankabirbd/",
    icon: socialIcons.linkedin,
    modifier: "hero-social--linkedin",
  },
];

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-dvh items-center px-6 pb-16 pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">
        {/* Left Side: Introduction */}
        <div>
          <p
            className="hero-enter hero-eyebrow font-medium text-accent"
            style={{ "--hero-delay": "60ms" }}
          >
            <span className="hero-eyebrow-line" aria-hidden="true" />
            Hello, I&apos;m
          </p>

          <h1 className="hero-title mt-3 font-extrabold tracking-tight text-heading">
            <span className="hero-name-word">Raihan</span>{" "}
            <span className="hero-name-word hero-name-accent">Kabir</span>
          </h1>

          <h2
            className="hero-enter hero-role mt-5 flex items-center gap-3 font-medium text-soft"
            style={{ "--hero-delay": "430ms" }}
          >
            <span className="hero-status" aria-hidden="true">
              <span className="hero-status-dot" />
            </span>
            Full-Stack Web Developer
          </h2>

          <p
            className="hero-enter mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg sm:leading-9"
            style={{ "--hero-delay": "540ms" }}
          >
            I build responsive web applications using React, Next.js,
            Node.js, and modern web technologies. I enjoy solving
            problems and learning new things.
          </p>

          {/* Action Buttons */}
          <div
            className="hero-enter mt-9 flex flex-wrap items-center gap-3"
            style={{ "--hero-delay": "650ms" }}
          >
            <a
              href="#projects"
              className="hero-cta hero-cta--primary interactive-lift"
            >
              <span>View Projects</span>
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="hero-cta hero-cta--ghost interactive-lift"
            >
              <Mail size={17} strokeWidth={2} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <a
              href="/resume.pdf"
              download="Md-Raihan-Kabir-Resume.pdf"
              className="hero-cta hero-cta--accent interactive-lift"
            >
              <Download size={17} strokeWidth={2} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div
            className="hero-enter mt-9 flex items-center gap-3"
            style={{ "--hero-delay": "760ms" }}
          >
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                className={`hero-social interactive-lift ${social.modifier}`}
              >
                <span className="hero-social-logo" aria-hidden="true">
                  <svg
                    viewBox={social.icon.viewBox}
                    fill="currentColor"
                    focusable="false"
                    role="presentation"
                  >
                    <path d={social.icon.path} />
                  </svg>
                </span>

                <span className="hero-social-tooltip" aria-hidden="true">
                  {social.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Profile Portrait */}
        <div className="hero-profile flex justify-center">
          <div className="hero-portrait">
            <div className="profile-image h-64 w-64 overflow-hidden rounded-full border-2 border-accent/50 bg-accent/10 shadow-[0_0_60px_-15px_rgba(16,185,129,0.55)] sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
              <img
                src="/image/raihan.png"
                alt="Md Raihan Kabir"
                width="352"
                height="352"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
