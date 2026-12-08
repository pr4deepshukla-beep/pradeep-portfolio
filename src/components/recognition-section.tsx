import { SectionHeading } from "@/components/section-heading";
import type { AwardItem, LanguageItem } from "@/types/portfolio";

interface RecognitionSectionProps {
  awards: AwardItem[];
  education: string;
  languages: LanguageItem[];
  trainingAttended: string[];
}

export function RecognitionSection({
  awards,
  education,
  languages,
  trainingAttended,
}: RecognitionSectionProps) {
  return (
    <section
      id="recognition"
      aria-label="Awards and Recognition"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading title="Recognition" />

      <ol className="card-list group/list space-y-10">
        {awards.map((award) => (
          <li key={award.id}>
            <div className="card-item group relative flex items-start gap-4 pb-1 transition-opacity duration-150 motion-reduce:transition-none sm:grid sm:grid-cols-8 sm:items-center sm:gap-8 md:gap-4">
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition duration-150 motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
              />

              <div className="z-10 shrink-0 sm:col-span-2 flex items-center">
                <AwardMonochromeIcon kind={award.kind} />
              </div>

              <div className="z-10 min-w-0 flex-1 sm:col-span-6">
                <p className="-mt-0.5 text-xs font-semibold uppercase tracking-wide text-slate-500 tabular-nums">
                  {award.year}
                </p>
                <h3 className="mt-1 text-base font-medium leading-snug text-slate-200 transition-colors duration-150 motion-reduce:transition-none lg:group-hover:text-teal-300">
                  {award.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{award.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 space-y-6 border-t border-slate-400/10 pt-8">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-200">
            Education
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            <strong className="font-medium text-slate-200">{education}</strong>
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-200">
            Languages
          </h3>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-slate-400">
            {languages.map((lang) => (
              <li key={lang.name}>
                <strong className="font-medium text-slate-200">
                  {lang.name}
                </strong>{" "}
                — {lang.proficiency}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-200">
            Training Attended
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Workshops and awareness programs attended as listed in the CV
            (distinct from practiced core competencies and not formal
            certifications).
          </p>
          <ul
            className="mt-3 flex flex-wrap gap-x-1.5 gap-y-2"
            aria-label="Training programs attended"
          >
            {trainingAttended.map((training) => (
              <li key={training}>
                <span className="inline-flex items-center rounded-full border border-slate-400/15 bg-slate-800/40 px-3 py-1 text-xs font-medium leading-5 text-slate-300">
                  {training}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AwardMonochromeIcon({ kind }: { kind: "gold" | "kaizen" }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-[76px] items-center justify-center rounded border-2 border-slate-200/10 bg-[#0b1222] text-slate-300 transition-colors duration-150 motion-reduce:transition-none lg:group-hover:border-slate-200/30 lg:group-hover:text-teal-300 sm:h-16 sm:w-full sm:max-w-[116px]"
    >
      {kind === "gold" ? (
        <svg
          viewBox="0 0 36 28"
          className="h-6 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="18"
            cy="11"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="18"
            cy="11"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M14.5 16.5L12.5 25L18 22L23.5 25L21.5 16.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 36 28"
          className="h-6 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 6H24V11C24 14.3137 21.3137 17 18 17C14.6863 17 12 14.3137 12 11V6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 8H9.5C8.67157 8 8 8.67157 8 9.5C8 11.433 9.567 13 11.5 13H12M24 8H26.5C27.3284 8 28 8.67157 28 9.5C28 11.433 26.433 13 24.5 13H24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M18 17V22M14 23H22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
