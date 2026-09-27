"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FadeIn,
  Stagger,
  StaggerItem,
  AnimatedCounter,
  Magnetic,
  GlowCard,
  RevealText,
} from "@/components/motion";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

const stats = [
  { value: 17, label: "Team Members", suffix: "" },
  { value: 6, label: "Projects Built", suffix: "" },
  { value: 3, label: "Mentors", suffix: "" },
  { value: 1, label: "Worlds Qualification", suffix: "x" },
];

export default function Home() {
  return (
    <div className="grain">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Aura background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Image
            src="/aura.jpeg"
            alt="Aura background"
            fill
            className="object-cover opacity-30"
            style={{ filter: "brightness(0.42) saturate(1.2) blur(0.5px)" }}
          />
        </div>

        {/* Aurora blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
            style={{
              background: "radial-gradient(circle, #22c55e 0%, transparent 70%)",
              animation: "aurora 12s ease-in-out infinite",
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
            style={{
              background: "radial-gradient(circle, #10b981 0%, transparent 70%)",
              animation: "aurora 15s ease-in-out infinite reverse",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]"
            style={{
              background: "radial-gradient(circle, #4ade80 0%, transparent 70%)",
              animation: "aurora 10s ease-in-out infinite 3s",
            }}
          />
        </div>

        {/* Grid bg */}
        <div className="absolute inset-0 grid-bg pointer-events-none" />

        {/* Content */}
        <div className="section-container relative pt-24 pb-32 text-center">
          {/* Badge */}
          <FadeIn delay={0.2}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dragon-green/20 bg-dragon-green/5 mb-8">
              <div className="glow-dot" />
              <span className="text-xs font-medium text-dragon-green tracking-wide">
                Houston Worlds 2026 Qualifiers
              </span>
            </div>
          </FadeIn>

          {/* Logo */}
          <FadeIn delay={0.3}>
            <Magnetic>
              <Image
                src="/logo.png"
                alt="Nomadic Dragons"
                width={120}
                height={120}
                className="mx-auto rounded-full shadow-[0_0_80px_rgba(34,197,94,0.25)] mb-8"
                priority
              />
            </Magnetic>
          </FadeIn>

          {/* Title */}
          <div className="space-y-2">
            <RevealText
              text="NOMADIC"
              className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight gradient-text"
              delay={0.4}
            />
            <RevealText
              text="DRAGONS"
              className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight gradient-text"
              delay={0.5}
            />
          </div>

          <FadeIn delay={0.7}>
            <p className="mt-4 font-heading text-sm md:text-base tracking-[8px] text-dragon-green/80">
              FTC TEAM #25528
            </p>
          </FadeIn>

          <FadeIn delay={0.8}>
            <p className="mt-6 text-text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              We're 17 students from Kazakhstan, building robots, AI tools, and
              open-source platforms. We're headed to the FIRST World Championship.
            </p>
          </FadeIn>

          {/* CTA */}
          <FadeIn delay={0.9}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects"
                className="group relative px-8 py-3.5 rounded-xl font-heading text-sm font-semibold tracking-wide bg-dragon-green text-dark-bg overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(34,197,94,0.3)]"
              >
                <span className="relative z-10">View Our Work</span>
                <div className="absolute inset-0 bg-dragon-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                href="/members"
                className="px-8 py-3.5 rounded-xl font-heading text-sm font-semibold tracking-wide border border-border text-text-primary hover:border-dragon-green/50 hover:text-dragon-green transition-all duration-300"
              >
                Meet the Team
              </Link>
            </div>
          </FadeIn>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-5 h-8 rounded-full border border-border flex justify-center pt-1.5">
              <motion.div
                className="w-1 h-2 rounded-full bg-dragon-green/60"
                animate={{ opacity: [0.3, 1, 0.3], scaleY: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 border-y border-border/50">
        <div className="section-container">
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-heading text-4xl md:text-5xl font-bold text-dragon-green"
                />
                <p className="mt-2 text-text-muted text-xs tracking-widest uppercase">
                  {stat.label}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-28 md:py-36">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div>
              <FadeIn>
                <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4">
                  Who We Are
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
                  We have two divisions, but
                  <br />
                  <span className="gradient-text">one shared goal: win at Worlds.</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="mt-6 text-text-muted leading-relaxed">
                  We run two divisions: <strong className="text-text-primary">Inspire</strong> handles
                  outreach, docs, and community projects. <strong className="text-text-primary">Tech</strong> builds
                  the robot and writes the code. Together, we ship open-source tools
                  and compete at the highest level.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <div className="mt-8 flex gap-4 flex-col lg:flex-row">
                  <div className="flex-1 p-4 rounded-xl bg-surface border border-border">
                    <p className="text-dragon-green font-heading font-semibold text-sm mb-1">
                      Tech Division
                    </p>
                    <p className="text-text-muted text-xs leading-relaxed">
                      CAD, programming, electronics, and mechanical engineering.
                    </p>
                  </div>
                  <div className="flex-1 p-4 rounded-xl bg-surface border border-border">
                    <p className="text-dragon-green font-heading font-semibold text-sm mb-1">
                      Inspire Division
                    </p>
                    <p className="text-text-muted text-xs leading-relaxed">
                      Outreach, documentation, branding, and community impact.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right - Visual */}
            <FadeIn direction="right" delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="aspect-[4/5] rounded-3xl bg-surface border border-border overflow-hidden relative">
                  <Image
                    src="/haileybury.jpg"
                    alt="Haileybury Astana"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-heading text-lg font-semibold">
                      Haileybury Astana
                    </p>
                    <p className="text-text-muted text-sm mt-1">
                      Kazakhstan → Houston, Texas
                    </p>
                  </div>
                </div>
                <div className="aspect-[4/5] rounded-3xl bg-surface border border-border overflow-hidden relative group">
                  <Image
                    src="/2026-first-championship.jpg"
                    alt="FIRST Championship Houston"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: "saturate(1.05) contrast(1.02)" }}
                  />
                  <div
                    className="absolute inset-0 mix-blend-overlay opacity-60 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 20%, rgba(34,197,94,0.35) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(16,185,129,0.25) 0%, transparent 65%)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-dragon-green/10 rounded-3xl pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-heading text-lg font-semibold">
                      FIRST Championship
                    </p>
                    <p className="text-text-muted text-sm mt-1">
                      Houston, Texas
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="py-28 md:py-36 relative">
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" />
        <div className="section-container relative">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4 text-center">
              What We Build
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
              Projects that <span className="gradient-text">matter</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-text-muted text-center max-w-lg mx-auto mb-14">
              We build real tools for the FTC community and take on
              engineering challenges most teams wouldn&apos;t touch.
            </p>
          </FadeIn>

          {/* Featured Projects */}
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {projects
              .filter((p) => p.featured)
              .map((project) => {
                const card = (
                  <GlowCard className="glow-card shine-hover h-full overflow-hidden">
                    {project.image && (
                      <div className={`relative w-full h-52 overflow-hidden ${Array.isArray(project.image) ? "grid grid-cols-2" : ""}`}>
                        {(Array.isArray(project.image) ? project.image : [project.image]).map((src, i) => (
                          <div key={i} className="relative w-full h-full overflow-hidden">
                            <Image
                              src={src}
                              alt={`${project.name} ${i + 1}`}
                              fill
                              className="object-cover"
                              style={{ objectPosition: project.imagePosition || "center" }}
                            />
                          </div>
                        ))}
                        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{project.icon}</span>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-heading font-semibold">
                              {project.name}
                              {project.url && (
                                <span className="text-dragon-green ml-1 text-xs">↗</span>
                              )}
                            </h3>
                            {project.hard && (
                              <span className="px-1.5 py-0.5 rounded bg-dragon-green/10 border border-dragon-green/20 text-[9px] text-dragon-green tracking-wider uppercase">
                                Hard
                              </span>
                            )}
                          </div>
                          <p className="text-text-muted text-sm leading-relaxed">
                            {project.longDescription}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-4">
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
                    </div>
                  </GlowCard>
                );
                return (
                  <StaggerItem key={project.name} className={project.wide ? "md:col-span-2" : ""}>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                        {card}
                      </a>
                    ) : card}
                  </StaggerItem>
                );
              })}
          </Stagger>

          {/* Other Projects */}
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects
              .filter((p) => !p.featured)
              .map((project) => (
                <StaggerItem key={project.name}>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <GlowCard className="glow-card shine-hover p-5 h-full">
                        <span className="text-2xl">{project.icon}</span>
                        <h3 className="font-heading text-sm font-semibold mt-3 mb-1">
                          {project.name}
                          <span className="text-dragon-green ml-1 text-xs">↗</span>
                        </h3>
                        <p className="text-text-muted text-xs leading-relaxed">
                          {project.description}
                        </p>
                      </GlowCard>
                    </a>
                  ) : (
                    <GlowCard className="glow-card shine-hover p-5 h-full">
                      <span className="text-2xl">{project.icon}</span>
                      <h3 className="font-heading text-sm font-semibold mt-3 mb-1">
                        {project.name}
                      </h3>
                      <p className="text-text-muted text-xs leading-relaxed">
                        {project.description}
                      </p>
                    </GlowCard>
                  )}
                </StaggerItem>
              ))}
          </Stagger>

          <FadeIn delay={0.2}>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-dragon-green transition-colors group"
              >
                View all projects
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 md:py-20 border-t border-border/50">
        <div className="section-container">
          <FadeIn>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold gradient-text">
                  Follow our journey
                </h2>
                <p className="text-text-muted text-sm mt-2">
                  Build season, competitions, and everything in between. Kazakhstan to Houston.
                </p>
              </div>
              <Magnetic>
                <a
                  href="https://www.instagram.com/nomadic_dragons_ftc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl font-heading text-sm font-semibold tracking-wide bg-gradient-to-r from-emerald-600 to-green-500 text-white hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] transition-all duration-500 hover:scale-105 shrink-0"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  @nomadic_dragons_ftc
                </a>
              </Magnetic>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
