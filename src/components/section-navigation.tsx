"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types/portfolio";

interface SectionNavigationProps {
  items: NavItem[];
}

export function SectionNavigation({ items }: SectionNavigationProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "about");
  const isClickLockedRef = useRef(false);
  const unlockTimerRef = useRef<number | null>(null);

  const lockObserverBriefly = (durationMs: number) => {
    isClickLockedRef.current = true;
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      isClickLockedRef.current = false;
      unlockTimerRef.current = null;
    }, durationMs);
  };

  useEffect(() => {
    const sectionIds = items.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const syncHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && sectionIds.includes(hashId)) {
        lockObserverBriefly(550);
        setActiveId(hashId);
      }
    };

    const rafHash = window.requestAnimationFrame(syncHash);

    const ratios = new Map<string, number>();

    const pickActiveSection = () => {
      if (isClickLockedRef.current) return;

      const atTop = window.scrollY <= 32;
      if (atTop) {
        setActiveId(sectionIds[0]);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let bestId: string | null = null;
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveId(bestId);
        return;
      }

      const thresholdY = window.innerHeight * 0.38;
      let fallbackId = sectionIds[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= thresholdY) {
          fallbackId = section.id;
        }
      }
      setActiveId(fallbackId);
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        pickActiveSection();
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const section of sections) {
      sectionObserver.observe(section);
    }

    const footerEl = document.getElementById("site-footer");
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            pickActiveSection();
          }
        },
        { threshold: 0.1 }
      );
      footerObserver.observe(footerEl);
    }

    window.addEventListener("hashchange", syncHash);

    return () => {
      window.cancelAnimationFrame(rafHash);
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      sectionObserver.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener("hashchange", syncHash);
    };
  }, [items]);

  const handleNavClick = (id: string) => {
    lockObserverBriefly(700);
    setActiveId(id);
  };

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-10 w-max xl:mt-14 [@media(max-height:700px)]:mt-6">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center py-2.5 [@media(max-height:700px)]:py-2 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`mr-4 h-px transition-all duration-200 motion-reduce:transition-none ${
                    isActive
                      ? "w-16 bg-slate-200"
                      : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 motion-reduce:transition-none ${
                    isActive
                      ? "text-slate-200"
                      : "text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
