"use client";

import { FadeIn, Stagger, StaggerItem, GlowCard } from "@/components/motion";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const software = projects.filter((p) => !p.featured);

  return (
    <div className="grain">
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 relative">
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-30" />
        <div className="section-container relative text-center">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4">
              Innovation Beyond the Field
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">
              Our <span className="gradient-text">Projects</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-text-muted max-w-lg mx-auto">
              From AI-powered match scoring to turning plastic waste into 3D
              filament. We build solutions that go beyond competition.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Hard Projects */}
      <section className="pb-20 md:pb-28">
        <div className="section-container">
          <FadeIn>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-8 rounded-full bg-dragon-green" />
              <h2 className="font-heading text-xl font-bold">
                Hard Projects
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-dragon-green/10 border border-dragon-green/20 text-[9px] text-dragon-green tracking-wider uppercase">
                Featured
              </span>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <StaggerItem key={project.name}>
                <GlowCard className="glow-card shine-hover p-8 h-full">
                  <div className="flex items-start gap-5">
                    <span className="text-4xl flex-shrink-0 mt-1">
                      {project.icon}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold mb-2">
                        {project.name}
                      </h3>
                      <p className="text-text-muted text-sm leading-relaxed mb-4">
                        {project.longDescription}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[10px] tracking-wider uppercase rounded-md bg-surface border border-border text-text-dim"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Software Projects */}
      <section className="pb-20 md:pb-28">
        <div className="section-container">
          <FadeIn>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-8 rounded-full bg-dragon-emerald" />
              <h2 className="font-heading text-xl font-bold">
                Software & Community
              </h2>
            </div>
          </FadeIn>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {software.map((project) => (
              <StaggerItem key={project.name}>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    <GlowCard className="glow-card shine-hover p-6 h-full">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl flex-shrink-0">
                          {project.icon}
                        </span>
                        <div>
                          <h3 className="font-heading font-semibold mb-1">
                            {project.name}
                            <span className="text-dragon-green ml-1.5 text-xs">↗</span>
                          </h3>
                          <p className="text-text-muted text-sm leading-relaxed mb-3">
                            {project.longDescription}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[10px] tracking-wider uppercase rounded bg-surface border border-border text-text-dim"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </GlowCard>
                  </a>
                ) : (
                  <GlowCard className="glow-card shine-hover p-6 h-full">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl flex-shrink-0">
                        {project.icon}
                      </span>
                      <div>
                        <h3 className="font-heading font-semibold mb-1">
                          {project.name}
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                          {project.longDescription}
                        </p>
                      </div>
                    </div>
                  </GlowCard>
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 border-t border-border/50">
        <div className="section-container text-center">
          <FadeIn>
            <p className="text-text-dim text-xs font-heading tracking-[4px] uppercase mb-6">
              Built With
            </p>
          </FadeIn>
          <Stagger className="flex flex-wrap items-center justify-center gap-3">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind",
              "Python",
              "OpenCV",
              "Java",
              "Kotlin",
              "Vercel",
              "3D Printing",
            ].map((tech) => (
              <StaggerItem key={tech}>
                <span className="px-4 py-2 rounded-lg bg-surface border border-border text-text-muted text-xs font-heading tracking-wider hover:border-dragon-green/30 hover:text-dragon-green transition-all duration-300 cursor-default">
                  {tech}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
}
