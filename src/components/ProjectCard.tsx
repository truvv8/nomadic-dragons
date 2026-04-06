import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const Wrapper = project.url ? "a" : "div";
  const linkProps = project.url
    ? { href: project.url, target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={`glow-card p-6 flex flex-col gap-4 ${
        featured ? "md:col-span-1" : ""
      } ${project.url ? "cursor-pointer" : ""}`}
    >
      {/* Icon + Title */}
      <div className="flex items-start gap-4">
        <span className={`${featured ? "text-4xl" : "text-3xl"} flex-shrink-0`}>
          {project.icon}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              className={`font-heading font-bold ${
                featured ? "text-lg" : "text-sm"
              } text-text-primary`}
            >
              {project.name}
            </h3>
            {project.url && (
              <span className="text-dragon-green text-xs">↗</span>
            )}
          </div>
          <p className="text-text-muted text-sm mt-1 leading-relaxed">
            {featured ? project.longDescription : project.description}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[10px] font-heading tracking-wider uppercase rounded-md bg-surface border border-border text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}
