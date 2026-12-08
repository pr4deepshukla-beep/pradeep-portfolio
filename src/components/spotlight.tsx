"use client";

import { useEffect, useRef } from "react";

export function Spotlight() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const applyPosition = () => {
      rafId = null;
      el.style.setProperty("--mouse-x", `${latestX}px`);
      el.style.setProperty("--mouse-y", `${latestY}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latestX = event.clientX;
      latestY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    const syncListeners = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }

      if (finePointerQuery.matches && !reducedMotionQuery.matches) {
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
      } else {
        el.style.setProperty("--mouse-x", "0px");
        el.style.setProperty("--mouse-y", "0px");
      }
    };

    syncListeners();
    finePointerQuery.addEventListener("change", syncListeners);
    reducedMotionQuery.addEventListener("change", syncListeners);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      finePointerQuery.removeEventListener("change", syncListeners);
      reducedMotionQuery.removeEventListener("change", syncListeners);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{
        background:
          "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(29, 78, 216, 0.15), transparent 80%)",
      }}
    />
  );
}
