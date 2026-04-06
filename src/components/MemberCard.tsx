import type { Member } from "@/data/members";

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const fallbackEmoji =
    member.division === "mentor"
      ? "🎓"
      : member.division === "inspire"
      ? "✨"
      : "⚙️";

  return (
    <div className="glow-card p-5 flex gap-4">
      <div className="w-14 h-14 rounded-xl bg-surface border border-border flex items-center justify-center flex-shrink-0 overflow-hidden">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xl">{fallbackEmoji}</span>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="font-heading text-sm font-bold text-text-primary truncate">
          {member.name}
        </h3>
        <p className="text-dragon-green text-xs font-medium mt-0.5">
          {member.role}
        </p>
        <p className="text-text-muted text-xs mt-2 leading-relaxed">
          {member.bio}
        </p>
      </div>
    </div>
  );
}
