"use client";

import { FadeIn, Stagger, StaggerItem, AnimatedCounter } from "@/components/motion";
import {
  members,
  divisionLabels,
  divisionDescriptions,
  type Division,
} from "@/data/members";

const divisionOrder: Division[] = ["mentor", "inspire", "tech"];
const divisionIcons: Record<Division, string> = {
  mentor: "🎓",
  inspire: "✨",
  tech: "⚙️",
};

export default function MembersPage() {
  return (
    <div className="grain">
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 relative">
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-30" />
        <div className="section-container relative text-center">
          <FadeIn>
            <p className="text-dragon-green text-xs font-heading tracking-[4px] uppercase mb-4">
              Our Team
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="font-heading text-4xl md:text-6xl font-bold gradient-text mb-4">
              Meet the Dragons
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-text-muted max-w-lg mx-auto">
              We have 17 members and 3 mentors split into two divisions, each driving
              a critical side of our success.
            </p>
          </FadeIn>

          {/* Quick stats */}
          <FadeIn delay={0.3}>
            <div className="flex items-center justify-center gap-8 mt-10">
              {[
                { v: 3, l: "Mentors" },
                { v: 7, l: "Inspire" },
                { v: 10, l: "Tech" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <AnimatedCounter
                    value={s.v}
                    className="font-heading text-2xl font-bold text-dragon-green"
                  />
                  <p className="text-text-dim text-[10px] tracking-widest uppercase mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Divisions */}
      {divisionOrder.map((division, di) => {
        const divisionMembers = members.filter(
          (m) => m.division === division
        );
        if (divisionMembers.length === 0) return null;

        return (
          <section
            key={division}
            className={`py-16 ${di % 2 === 1 ? "bg-card-bg/30" : ""}`}
          >
            <div className="section-container">
              <FadeIn>
                <div className="flex items-center gap-4 mb-10">
                  <span className="text-2xl">{divisionIcons[division]}</span>
                  <div className="flex-1">
                    <h2 className="font-heading text-xl font-bold">
                      {divisionLabels[division]}
                    </h2>
                    <p className="text-text-muted text-sm">
                      {divisionDescriptions[division]}
                    </p>
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-surface border border-border">
                    <span className="font-heading text-sm font-semibold text-dragon-green">
                      {divisionMembers.length}
                    </span>
                  </div>
                </div>
              </FadeIn>

              <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {divisionMembers.map((member) => (
                  <StaggerItem key={`${member.name}-${member.role}`} className="h-full">
                    <div className="glow-card shine-hover p-8 flex gap-6 h-full">
                      <div className="w-24 h-24 rounded-full bg-surface border-2 border-border flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {member.photo ? (
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="w-full h-full object-cover"
                            style={{ objectPosition: member.photoPosition || "center" }}
                          />
                        ) : (
                          <span className="text-2xl">{divisionIcons[division]}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading text-base md:text-lg font-semibold text-text-primary truncate">
                          {member.name}
                        </h3>
                        <p className="text-dragon-green text-sm md:text-base mt-1">
                          {member.role}
                        </p>
                        <p className="text-text-muted text-sm md:text-base mt-3 leading-7">
                          {member.bio}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}
    </div>
  );
}
