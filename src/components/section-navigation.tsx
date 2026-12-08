"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types/portfolio";

interface SectionNavigationProps {
  items: NavItem[];
}

export function SectionNavigation({ items }: SectionNavigationProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "about");
  const activeIdRef = useRef<string>(items[0]?.id ?? "about");
  const targetNavIdRef = useRef<string | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  const clearTargetLock = useCallback(() => {
    targetNavIdRef.current = null;
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }, []);

  const commitActiveId = useCallback((nextId: string) => {
    if (activeIdRef.current === nextId) return;
    activeIdRef.current = nextId;
    setActiveId(nextId);
  }, []);

  const lockToTarget = useCallback(
    (id: string, maxDurationMs = 1200) => {
      targetNavIdRef.current = id;
      commitActiveId(id);
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      unlockTimerRef.current = window.setTimeout(() => {
        targetNavIdRef.current = null;
        unlockTimerRef.current = null;
      }, maxDurationMs);
    },
    [commitActiveId]
  );

  useEffect(() => {
    const sectionIds = items.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    let scrollRafId: number | null = null;

    const computeActiveSection = () => {
      const targetId = targetNavIdRef.current;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (targetId) {
        const targetEl = document.getElementById(targetId);
        const isLast = targetId === sectionIds[sectionIds.length - 1];
        const arrived =
          (targetEl &&
            targetEl.getBoundingClientRect().top <= 140 &&
            targetEl.getBoundingClientRect().bottom > 80) ||
          (isLast && nearBottom);

        if (!arrived) {
          return;
        }
        clearTargetLock();
      }

      if (window.scrollY <= 24) {
        commitActiveId(sectionIds[0]);
        return;
      }

      if (nearBottom) {
        commitActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const activationLine = Math.min(window.innerHeight * 0.35, 280);
      let currentId = sectionIds[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentId = section.id;
        }
      }

      commitActiveId(currentId);
    };

    const scheduleEvaluation = () => {
      if (scrollRafId === null) {
        scrollRafId = window.requestAnimationFrame(() => {
          scrollRafId = null;
          computeActiveSection();
        });
      }
    };

    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && sectionIds.includes(hashId)) {
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reducedMotion) {
          commitActiveId(hashId);
        } else {
          lockToTarget(hashId, 1100);
        }
      } else {
        scheduleEvaluation();
      }
    };

    const initialRaf = window.requestAnimationFrame(syncFromHash);

    const sectionObserver = new IntersectionObserver(scheduleEvaluation, {
      rootMargin: "-15% 0px -40% 0px",
      threshold: [0, 0.2, 0.5],
    });

    for (const section of sections) {
      sectionObserver.observe(section);
    }

    const footerEl = document.getElementById("site-footer");
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(scheduleEvaluation, {
        threshold: [0, 0.1],
      });
      footerObserver.observe(footerEl);
    }

    const handleManualInterrupt = () => {
      if (targetNavIdRef.current) {
        clearTargetLock();
      }
    };

    window.addEventListener("scroll", scheduleEvaluation, { passive: true });
    window.addEventListener("resize", scheduleEvaluation, { passive: true });
    window.addEventListener("wheel", handleManualInterrupt, { passive: true });
    window.addEventListener("touchstart", handleManualInterrupt, {
      passive: true,
    });
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.cancelAnimationFrame(initialRaf);
      if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
      }
      clearTargetLock();
      sectionObserver.disconnect();
      footerObserver?.disconnect();
      window.removeEventListener("scroll", scheduleEvaluation);
      window.removeEventListener("resize", scheduleEvaluation);
      window.removeEventListener("wheel", handleManualInterrupt);
      window.removeEventListener("touchstart", handleManualInterrupt);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [items, clearTargetLock, commitActiveId, lockToTarget]);

  const handleNavClick = (id: string) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      clearTargetLock();
      commitActiveId(id);
      return;
    }
    lockToTarget(id, 1200);
  };

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-14 w-max [@media(max-height:740px)]:mt-8">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center py-2.5 [@media(max-height:740px)]:py-2 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`mr-4 h-px transition-all duration-150 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "w-16 bg-slate-200"
                      : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-widest transition-colors duration-150 motion-reduce:transition-none ${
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
