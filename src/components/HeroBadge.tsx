export function HeroBadge() {
  return (
    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-dragon-green/30 bg-dragon-green/5 animate-pulse-glow">
      <span className="text-xl">🏆</span>
      <div>
        <p className="font-heading text-xs font-bold text-dragon-green tracking-wider">
          HOUSTON WORLDS 2026
        </p>
        <p className="text-[10px] text-text-muted">
          World Championship Qualifiers
        </p>
      </div>
    </div>
  );
}
