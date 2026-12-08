import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { PortfolioData } from "@/types/portfolio";

interface ContactSectionProps {
  contact: PortfolioData["contact"];
  profile: PortfolioData["profile"];
}

export function ContactSection({ contact, profile }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
    >
      <SectionHeading title="Contact" />

      <h3 className="text-2xl font-bold tracking-tight text-slate-200">
        {contact.heading}
      </h3>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-400">
        {contact.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Connect on LinkedIn (opens in a new tab)"
          className="group inline-flex items-center text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-sm"
        >
          <span>LinkedIn</span>
          <ArrowUpRight
            className="ml-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </a>

        {profile.email ? (
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-sm"
          >
            <Mail className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
            <span>{profile.email}</span>
          </a>
        ) : null}

        {profile.resumeUrl ? (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View public résumé PDF (opens in a new tab)"
            className="group inline-flex items-center text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-sm"
          >
            <span>View Full Résumé</span>
            <ArrowUpRight
              className="ml-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        ) : null}

        {profile.location ? (
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <MapPin className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        ) : null}
      </div>
    </section>
  );
}
