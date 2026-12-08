import { ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { ExperienceCard } from "@/components/experience-card";
import { ExpertiseSection } from "@/components/expertise-section";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { RecognitionSection } from "@/components/recognition-section";
import { SectionHeading } from "@/components/section-heading";
import { Sidebar } from "@/components/sidebar";
import { Spotlight } from "@/components/spotlight";
import { portfolioData } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const siteUrl = getSiteUrl();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.profile.name,
    jobTitle: "Manager – Weld Operations",
    description: portfolioData.seo.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [portfolioData.profile.linkedinUrl],
    worksFor: {
      "@type": "Organization",
      name: "Ola Electric Technologies Ltd.",
    },
    ...(portfolioData.profile.location
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: portfolioData.profile.location.split(",")[0].trim(),
            addressCountry: "IN",
          },
        }
      : {}),
    knowsAbout: [
      "Body-in-White (BIW)",
      "Weld Shop Operations",
      "EV Manufacturing",
      "Robotic Welding",
      "Greenfield Manufacturing",
      "Line Balancing",
      "Kaizen",
      "OEE",
    ],
    knowsLanguage: portfolioData.languages.map((lang) => lang.name),
  };

  return (
    <div className="relative">
      <a
        href="#content"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded bg-teal-300 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-900 shadow-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200 motion-reduce:transition-none"
      >
        Skip to Content
      </a>

      <Spotlight />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar
            profile={portfolioData.profile}
            navigation={portfolioData.navigation}
          />

          <main
            id="content"
            className="pt-24 lg:w-[52%] lg:py-24 [@media(max-height:740px)]:lg:py-14"
          >
            {/* About Section */}
            <section
              id="about"
              aria-label="About"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading title="About" />

              <div className="space-y-4 text-base leading-[26px] text-slate-400">
                {portfolioData.about.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph.map((segment, segIdx) =>
                      segment.highlight ? (
                        <strong
                          key={segIdx}
                          className="font-medium text-slate-200"
                        >
                          {segment.text}
                        </strong>
                      ) : (
                        <span key={segIdx}>{segment.text}</span>
                      )
                    )}
                  </p>
                ))}
              </div>
            </section>

            {/* Experience Section */}
            <section
              id="experience"
              aria-label="Work experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading title="Experience" />

              <ol className="card-list group/list">
                {portfolioData.experience.map((item) => (
                  <ExperienceCard key={item.id} item={item} />
                ))}
              </ol>

              {portfolioData.profile.resumeUrl ? (
                <div className="mt-12">
                  <a
                    className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 rounded-sm"
                    href={portfolioData.profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="View Full Résumé (opens in a new tab)"
                  >
                    <span>
                      View Full{" "}
                      <span className="inline-block">
                        Résumé
                        <ArrowUpRight
                          className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </a>
                </div>
              ) : null}
            </section>

            {/* Key Manufacturing Projects Section */}
            <section
              id="projects"
              aria-label="Key manufacturing projects"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading title="Key Projects" />

              <ol className="card-list group/list">
                {portfolioData.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </ol>
            </section>

            <ExpertiseSection categories={portfolioData.expertise} />

            <RecognitionSection
              awards={portfolioData.awards}
              education={portfolioData.education}
              languages={portfolioData.languages}
              trainingAttended={portfolioData.trainingAttended}
            />

            <ContactSection
              contact={portfolioData.contact}
              profile={portfolioData.profile}
            />

            <Footer footer={portfolioData.footer} />
          </main>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
