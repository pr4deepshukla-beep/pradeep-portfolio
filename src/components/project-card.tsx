import { MetricVisualization } from "@/components/metric-visualization";
import { SkillBadge } from "@/components/skill-badge";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="mb-12 last:mb-0">
      <div className="card-item group relative grid gap-4 pb-1 transition-opacity duration-150 motion-reduce:transition-none sm:grid-cols-8 sm:gap-8 md:gap-4">
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition duration-150 motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
        />

        <div className="z-10 sm:order-2 sm:col-span-6">
          <h3 className="text-base font-medium leading-snug text-slate-200 transition-colors duration-150 motion-reduce:transition-none lg:group-hover:text-teal-300">
            {project.title}{" "}
            <span className="font-normal text-slate-400">
              · {project.company}
            </span>
          </h3>

          <p className="mt-2 text-sm leading-[21px] text-slate-400">
            {project.description}
          </p>

          <ul
            className="mt-3 flex flex-wrap gap-x-1.5 gap-y-2"
            aria-label={`Disciplines in ${project.title}`}
          >
            {project.tags.map((tag) => (
              <li key={tag}>
                <SkillBadge label={tag} />
              </li>
            ))}
          </ul>
        </div>

        <div className="z-10 sm:order-1 sm:col-span-2 sm:translate-y-1">
          <MetricVisualization visualization={project.visualization} />
        </div>
      </div>
    </li>
  );
}
