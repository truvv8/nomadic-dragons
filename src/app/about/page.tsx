"use client";

import Link from "next/link";
import { FadeIn, Stagger, StaggerItem, Magnetic } from "@/components/motion";

const timeline = [
  {
    year: "Founded",
    title: "The Beginning",
    description:
      "We started at Haileybury Astana with one goal: to build cool stuff and actually make an impact while doing it.",
  },
  {
    year: "Growth",
    title: "Building the Ecosystem",
    description:
      "We grew the team, brought on mentors, and launched FTC Inspire, FLL Scout, and the Decode Game. All open-source, all free.",
  },
  {
    year: "Innovation",
    title: "Hard Projects",
    description:
      "We built the first CV-based auto judge in FTC history and a filament station that turns plastic bottles into 3D printer material.",
  },
  {
    year: "2026",
    title: "Houston Worlds",
    description:
      "We qualified for the FIRST World Championship in Houston, Texas. We're competing against the best FTC teams on the planet.",
  },
];

const values = [
  {
    icon: "💡",
    title: "Innovation",
    description: "We don't wait for solutions to exist. CV scoring, recycled filament, scouting platforms. If we need it, we build it.",
  },
  {
    icon: "🤝",
    title: "Community",
    description: "FTC Inspire and FLL Scout help thousands of teams worldwide. Everything we make is free and open-source.",
  },
  {
    icon: "🔧",
    title: "Engineering",
    description: "Every mechanism gets tested, broken, rebuilt, and tested again. We care about the details.",
  },
  {
    icon: "🌍",
    title: "Sustainability",
    description: "Our Filament Station takes plastic bottles that would end up in landfills and turns them into 3D printing material.",
  },
];

export default function AboutPage() {
  return (
    <div className="grain">
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 relative">
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-30" />
        <div className="section-container relative text-center">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4">
              Our Story
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">
              About <span className="gradient-text">Nomadic Dragons</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-text-muted max-w-xl mx-auto">
              We're FTC Team 25528. 17 students and 3 mentors from Kazakhstan who
              build robots, write code, and try to leave things better than we found them.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="pb-24 md:pb-32">
        <div className="section-container">
          <FadeIn>
            <div className="max-w-3xl mx-auto glow-card p-10 md:p-14 text-center">
              <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-6">
                Our Mission
              </p>
              <p className="text-xl md:text-2xl text-text-primary leading-relaxed font-light">
                &ldquo;To inspire the next generation of engineers and leaders
                through competitive robotics, innovative technology, and
                meaningful community engagement.&rdquo;
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                {["Inspire", "Build", "Compete"].map((word, i) => (
                  <span key={word} className="flex items-center gap-4">
                    <span className="font-heading text-xs tracking-[3px] text-text-muted uppercase">
                      {word}
                    </span>
                    {i < 2 && <span className="glow-dot" />}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Press */}
      <section className="py-24 md:py-32 bg-card-bg/30">
        <div className="section-container">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4 text-center">
              In the Media
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-14 gradient-text">
              Press Coverage
            </h2>
          </FadeIn>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <StaggerItem>
              <a
                href="https://kazpravda.kz/n/postroy-robota-sadovnika/"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card shine-hover p-6 block group h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">📰</span>
                  <span className="font-heading text-xs text-dragon-green tracking-wider font-semibold">
                    Kazpravda
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold group-hover:text-dragon-green transition-colors">
                  Build a Robot Gardener
                </h3>
                <p className="text-text-muted text-sm mt-2 leading-relaxed">
                  Kazakhstan&apos;s national newspaper covering our team&apos;s journey in robotics, from the first idea to world-level competitions.
                </p>
                <span className="inline-flex items-center gap-1 text-dragon-green text-xs font-heading mt-4 group-hover:gap-2 transition-all">
                  Read article
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <a
                href="https://www.vechastana.kz/robototehnika-v-kazahstane-kak-programma-first-vospityvaet-inzhenerov-budushhego/"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card shine-hover p-6 block group h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">📰</span>
                  <span className="font-heading text-xs text-dragon-green tracking-wider font-semibold">
                    Vechernaya Astana
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold group-hover:text-dragon-green transition-colors">
                  How FIRST Raises Tomorrow&apos;s Engineers
                </h3>
                <p className="text-text-muted text-sm mt-2 leading-relaxed">
                  About the FIRST program in Kazakhstan and how robotics is shaping a new generation of engineers.
                </p>
                <span className="inline-flex items-center gap-1 text-dragon-green text-xs font-heading mt-4 group-hover:gap-2 transition-all">
                  Read article
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4 text-center">
              What Drives Us
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-14">
              Our <span className="gradient-text">Values</span>
            </h2>
          </FadeIn>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="glow-card shine-hover p-6 text-center h-full">
                  <span className="text-3xl">{value.icon}</span>
                  <h3 className="font-heading text-sm font-semibold mt-4 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32">
        <div className="section-container">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4 text-center">
              Our Journey
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-14 gradient-text">
              Timeline
            </h2>
          </FadeIn>

          <div className="max-w-2xl mx-auto">
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div className="flex gap-6 mb-0">
                  {/* Line */}
                  <div className="flex flex-col items-center">
                    <div className="glow-dot mt-2 flex-shrink-0" />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-dragon-green/30 to-border mt-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-12">
                    <span className="font-heading text-xs text-dragon-green tracking-wider font-semibold">
                      {item.year}
                    </span>
                    <h3 className="font-heading text-base font-bold mt-1">
                      {item.title}
                    </h3>
                    <p className="text-text-muted text-sm mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-card-bg/30">
        <div className="section-container text-center">
          <FadeIn>
            <h2 className="font-heading text-3xl md:text-4xl font-bold gradient-text mb-4">
              Get in Touch
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-text-muted max-w-md mx-auto mb-10">
              Want to collaborate, sponsor us, or just follow along?
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Magnetic>
                <a
                  href="https://www.instagram.com/nomadic_dragons_ftc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-heading text-sm font-semibold tracking-wide bg-gradient-to-r from-emerald-600 to-green-500 text-white hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] transition-all duration-500"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  @nomadic_dragons_ftc
                </a>
              </Magnetic>
              <Link
                href="/members"
                className="px-7 py-3.5 rounded-xl font-heading text-sm font-semibold tracking-wide border border-border text-text-primary hover:border-dragon-green/50 hover:text-dragon-green transition-all duration-300"
              >
                Meet the Team
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
