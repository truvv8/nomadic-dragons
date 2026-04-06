const stats = [
  { value: "17", label: "Members" },
  { value: "2", label: "Divisions" },
  { value: "3", label: "Mentors" },
  { value: "6", label: "Projects" },
];

export function StatsBar() {
  return (
    <section className="border-y border-border bg-card-bg/50">
      <div className="section-container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-dragon-green">
                {stat.value}
              </p>
              <p className="font-heading text-[10px] tracking-[2px] text-text-muted uppercase mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
