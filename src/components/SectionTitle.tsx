interface SectionTitleProps {
  label: string;
  title: string;
  gradient?: boolean;
  description?: string;
}

export function SectionTitle({ label, title, gradient = true, description }: SectionTitleProps) {
  return (
    <div className="text-center mb-12">
      <p className="font-heading text-[10px] tracking-[4px] text-dragon-green uppercase mb-3">
        {label}
      </p>
      <h2
        className={`font-heading text-3xl md:text-4xl font-bold ${
          gradient ? "gradient-text" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-text-muted max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
