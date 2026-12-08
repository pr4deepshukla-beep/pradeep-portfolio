import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { SectionNavigation } from "@/components/section-navigation";
import type { NavItem, PortfolioData } from "@/types/portfolio";

interface SidebarProps {
  profile: PortfolioData["profile"];
  navigation: NavItem[];
}

export function Sidebar({ profile, navigation }: SidebarProps) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24 [@media(max-height:740px)]:lg:py-14">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <Link
            href="/"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            {profile.name}
          </Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          {profile.title}
        </h2>
        <p className="mt-4 max-w-xs text-base leading-normal text-slate-400">
          {profile.tagline}
        </p>

        <SectionNavigation items={navigation} />
      </div>

      <ul
        className="ml-1 mt-8 flex items-center gap-5"
        aria-label="Social and contact links"
      >
        <li className="shrink-0 text-xs">
          <a
            className="block rounded-sm text-slate-400 transition-colors duration-150 hover:text-slate-200 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 motion-reduce:transition-none"
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn (opens in a new tab)"
            title="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
            </svg>
          </a>
        </li>

        {profile.email ? (
          <li className="shrink-0 text-xs">
            <a
              className="block rounded-sm text-slate-400 transition-colors duration-150 hover:text-slate-200 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 motion-reduce:transition-none"
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              title={`Email ${profile.name}`}
            >
              <Mail className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </a>
          </li>
        ) : null}

        {profile.resumeUrl ? (
          <li className="shrink-0 text-xs">
            <a
              className="block rounded-sm text-slate-400 transition-colors duration-150 hover:text-slate-200 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 motion-reduce:transition-none"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Résumé PDF (opens in a new tab)"
              title="Résumé"
            >
              <FileText className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </a>
          </li>
        ) : null}
      </ul>
    </header>
  );
}
