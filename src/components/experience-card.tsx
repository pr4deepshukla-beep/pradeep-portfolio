import { ArrowUpRight } from "lucide-react";
import { SkillBadge } from "@/components/skill-badge";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceCardProps {
  item: ExperienceItem;
}

export function ExperienceCard({ item }: ExperienceCardProps) {
  const hasLink = Boolean(item.companyUrl);

  return (
    <li className="mb-12 last:mb-0">
      <div className="card-item group relative grid pb-1 transition-opacity duration-150 motion-reduce:transition-none sm:grid-cols-8 sm:gap-8 md:gap-4">
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition duration-150 motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg lg:group-focus-within:bg-slate-800/50 lg:group-focus-within:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-focus-within:drop-shadow-lg"
        />

        <header
          aria-label={item.period}
          className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 tabular-nums sm:col-span-2"
        >
          {item.period}
        </header>

        <div className="z-10 sm:col-span-6">
          <h3 className="font-medium leading-snug text-slate-200">
            {hasLink ? (
              <a
                href={item.companyUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${item.role} at ${item.company} (opens in a new tab)`}
                className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 transition-colors duration-150 hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none motion-reduce:transition-none"
              >
                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                <span>
                  {item.role} ·{" "}
                  <span className="inline-block">
                    {item.company}
                    <ArrowUpRight
                      className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform duration-150 group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </a>
            ) : (
              <span className="text-base font-medium leading-tight text-slate-200">
                {item.role} · {item.company}
              </span>
            )}
          </h3>

          {item.summary ? (
            <p className="mt-2 text-sm leading-[21px] text-slate-400">
              {item.summary}
            </p>
          ) : null}

          {item.bullets && item.bullets.length > 0 ? (
            <ul className="mt-2 space-y-1 text-sm leading-[21px] text-slate-400">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-600"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <ul
            className="mt-3 flex flex-wrap gap-x-1.5 gap-y-2"
            aria-label={`Competencies used at ${item.company}`}
          >
            {item.tags.map((tag) => (
              <li key={tag}>
                <SkillBadge label={tag} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
