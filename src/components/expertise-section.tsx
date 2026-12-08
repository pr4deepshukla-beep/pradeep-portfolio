import { SectionHeading } from "@/components/section-heading";
import { SkillBadge } from "@/components/skill-badge";
import type { ExpertiseCategory } from "@/types/portfolio";

interface ExpertiseSectionProps {
  categories: ExpertiseCategory[];
}

export function ExpertiseSection({ categories }: ExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      aria-label="Professional Expertise"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading title="Expertise" />

      <div className="space-y-7">
        {categories.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-200">
              {group.category}
            </h3>
            <ul
              className="flex flex-wrap gap-x-1.5 gap-y-2"
              aria-label={group.category}
            >
              {group.items.map((skill) => (
                <li key={skill}>
                  <SkillBadge label={skill} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
