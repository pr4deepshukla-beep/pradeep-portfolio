"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import type { ProjectVisualization } from "@/types/portfolio";

interface MetricVisualizationProps {
  visualization: ProjectVisualization;
}

export function MetricVisualization({
  visualization,
}: MetricVisualizationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const revealNow = () => setRevealed(true);

    if (
      reducedMotionQuery.matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      const raf = window.requestAnimationFrame(revealNow);
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealNow();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        revealNow();
        observer.disconnect();
      }
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full max-w-[200px] overflow-hidden rounded border-2 border-slate-200/10 bg-[#0b1222] transition-colors duration-150 motion-reduce:transition-none lg:group-hover:border-slate-200/30"
    >
      {visualization.type === "before-after" ? (
        <BeforeAfterSvg data={visualization} revealed={revealed} />
      ) : null}

      {visualization.type === "indexed-bars" ? (
        <IndexedBarsSvg data={visualization} revealed={revealed} />
      ) : null}

      {visualization.type === "manpower-split" ? (
        <ManpowerSplitSvg data={visualization} revealed={revealed} />
      ) : null}

      {visualization.type === "hood-optimization" ? (
        <HoodOptimizationSvg data={visualization} revealed={revealed} />
      ) : null}

      {visualization.type === "greenfield-flow" ? (
        <GreenfieldFlowSvg data={visualization} revealed={revealed} />
      ) : null}
    </div>
  );
}

function BeforeAfterSvg({
  data,
  revealed,
}: {
  data: Extract<ProjectVisualization, { type: "before-after" }>;
  revealed: boolean;
}) {
  const trackWidth = 136;
  const beforeWidth = Math.round((data.before / data.after) * trackWidth);
  const initialScale = Number((beforeWidth / trackWidth).toFixed(2));

  return (
    <svg
      viewBox="0 0 160 100"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="25"
        fill="#5EEAD4"
        fontSize="15"
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        {data.deltaLabel}
      </text>
      <text
        x="148"
        y="24"
        textAnchor="end"
        fill="#94A3B8"
        fontSize="10.5"
        fontWeight="600"
      >
        {data.before} → {data.after} {data.unit}
      </text>

      <rect
        x="12"
        y="40"
        width={trackWidth}
        height="10"
        rx="5"
        fill="#1E293B"
      />
      <rect
        x="12"
        y="40"
        width={beforeWidth}
        height="10"
        rx="5"
        fill="#475569"
      />

      <rect
        x="12"
        y="57"
        width={trackWidth}
        height="10"
        rx="5"
        fill="#1E293B"
      />
      <rect
        x="12"
        y="57"
        width={trackWidth}
        height="10"
        rx="5"
        fill="#5EEAD4"
        className="metric-bar"
        style={{
          transform: `scaleX(${revealed ? 1 : initialScale})`,
        }}
      />

      <text x="12" y="86" fill="#64748B" fontSize="9.5" fontWeight="500">
        {data.subNote ?? data.metricLabel}
      </text>
    </svg>
  );
}

function IndexedBarsSvg({
  data,
  revealed,
}: {
  data: Extract<ProjectVisualization, { type: "indexed-bars" }>;
  revealed: boolean;
}) {
  const maxVal = 180;
  const maxTrackWidth = 96;
  const baseWidth = Math.round((100 / maxVal) * maxTrackWidth);

  return (
    <svg
      viewBox="0 0 160 100"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.04em"
      >
        INDEX (BASE = 100)
      </text>

      <line
        x1={12 + baseWidth}
        y1="28"
        x2={12 + baseWidth}
        y2="82"
        stroke="#475569"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {data.series.map((item, idx) => {
        const y = idx === 0 ? 41 : 69;
        const targetWidth = Math.round((item.value / maxVal) * maxTrackWidth);
        const startRatio = Number((baseWidth / targetWidth).toFixed(2));
        return (
          <g key={item.name}>
            <text
              x="12"
              y={y - 5}
              fill="#CBD5E1"
              fontSize="9"
              fontWeight="500"
            >
              {item.name}
            </text>
            <rect
              x="12"
              y={y}
              width={maxTrackWidth}
              height="9"
              rx="4.5"
              fill="#1E293B"
            />
            <rect
              x="12"
              y={y}
              width={targetWidth}
              height="9"
              rx="4.5"
              fill="#5EEAD4"
              className="metric-bar"
              style={{
                transform: `scaleX(${revealed ? 1 : startRatio})`,
              }}
            />
            <rect
              x="12"
              y={y}
              width={baseWidth}
              height="9"
              rx="4.5"
              fill="#475569"
            />
            <text
              x="148"
              y={y + 8}
              textAnchor="end"
              fill="#5EEAD4"
              fontSize="11.5"
              fontWeight="700"
            >
              {item.deltaLabel}
            </text>
          </g>
        );
      })}

      <text x="12" y="92" fill="#64748B" fontSize="8.5">
        Normalized 100 baseline
      </text>
    </svg>
  );
}

function ManpowerSplitSvg({
  data,
  revealed,
}: {
  data: Extract<ProjectVisualization, { type: "manpower-split" }>;
  revealed: boolean;
}) {
  const first = data.items[0];
  const second = data.items[1];
  const secondAfterRatio =
    second?.before && second?.after
      ? Number((second.after / second.before).toFixed(2))
      : 0.86;

  return (
    <svg
      viewBox="0 0 160 100"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.04em"
      >
        LINE BALANCING
      </text>

      <text x="12" y="40" fill="#CBD5E1" fontSize="10" fontWeight="600">
        {first?.company}
      </text>
      <text
        x="148"
        y="40"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="11"
        fontWeight="700"
      >
        {first?.headline}
      </text>

      <line
        x1="12"
        y1="52"
        x2="148"
        y2="52"
        stroke="#1E293B"
        strokeWidth="1"
      />

      <text x="12" y="70" fill="#CBD5E1" fontSize="10" fontWeight="600">
        {second?.company === "Belrise Industries"
          ? "Belrise"
          : second?.company}
      </text>
      <text
        x="148"
        y="70"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="11"
        fontWeight="700"
      >
        {second?.headline}
      </text>

      <rect x="12" y="79" width="136" height="6" rx="3" fill="#334155" />
      <rect
        x="12"
        y="79"
        width="136"
        height="6"
        rx="3"
        fill="#5EEAD4"
        className="metric-bar"
        style={{
          transform: `scaleX(${revealed ? secondAfterRatio : 1})`,
        }}
      />
    </svg>
  );
}

function HoodOptimizationSvg({
  data,
  revealed,
}: {
  data: Extract<ProjectVisualization, { type: "hood-optimization" }>;
  revealed: boolean;
}) {
  const trackWidth = 136;
  const beforeWidth = Math.round((data.before / data.after) * trackWidth);
  const startScale = Number((beforeWidth / trackWidth).toFixed(2));

  return (
    <svg
      viewBox="0 0 160 100"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text x="12" y="24" fill="#5EEAD4" fontSize="14" fontWeight="700">
        {data.deltaLabel}
      </text>
      <text
        x="148"
        y="23"
        textAnchor="end"
        fill="#94A3B8"
        fontSize="10"
        fontWeight="600"
      >
        {data.before} → {data.after}/hr
      </text>

      <rect
        x="12"
        y="36"
        width={trackWidth}
        height="8"
        rx="4"
        fill="#1E293B"
      />
      <rect
        x="12"
        y="36"
        width={beforeWidth}
        height="8"
        rx="4"
        fill="#475569"
      />

      <rect
        x="12"
        y="49"
        width={trackWidth}
        height="8"
        rx="4"
        fill="#1E293B"
      />
      <rect
        x="12"
        y="49"
        width={trackWidth}
        height="8"
        rx="4"
        fill="#5EEAD4"
        className="metric-bar"
        style={{
          transform: `scaleX(${revealed ? 1 : startScale})`,
        }}
      />

      <text x="12" y="74" fill="#CBD5E1" fontSize="9.5" fontWeight="600">
        {data.projectsCompleted} Error-Proofing
      </text>

      {Array.from({ length: data.projectsCompleted }).map((_, idx) => (
        <rect
          key={idx}
          x={12 + idx * 11.65}
          y="81"
          width="7.5"
          height="6"
          rx="1.5"
          fill={revealed ? "#2DD4BF" : "#334155"}
          className="metric-dot"
          style={
            {
              "--dot-delay": `${idx * 35}ms`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}

function GreenfieldFlowSvg({
  data,
  revealed,
}: {
  data: Extract<ProjectVisualization, { type: "greenfield-flow" }>;
  revealed: boolean;
}) {
  const nodes = [
    { x: 28, label: data.stages[0] ?? "Setup" },
    { x: 80, label: data.stages[1] ?? "Weld" },
    { x: 132, label: data.stages[2] ?? "Launch" },
  ];

  return (
    <svg
      viewBox="0 0 160 100"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.04em"
      >
        GREENFIELD EV LINE
      </text>

      <rect x="28" y="46.25" width="104" height="1.5" rx="0.75" fill="#334155" />
      <rect
        x="28"
        y="46.25"
        width="104"
        height="1.5"
        rx="0.75"
        fill="#5EEAD4"
        className="metric-bar"
        style={{
          transform: `scaleX(${revealed ? 1 : 0.35})`,
        }}
      />

      {nodes.map((node, index) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy="47"
            r="8.5"
            fill="#0F172A"
            stroke={revealed || index === 0 ? "#5EEAD4" : "#475569"}
            strokeWidth="1.5"
          />
          <circle
            cx={node.x}
            cy="47"
            r="3"
            fill={revealed || index === 0 ? "#5EEAD4" : "#64748B"}
          />
          <text
            x={node.x}
            y="67"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="9"
            fontWeight="500"
          >
            {node.label}
          </text>
        </g>
      ))}

      <text x="12" y="88" fill="#5EEAD4" fontSize="9.5" fontWeight="600">
        {data.models.join(" · ")}
      </text>
    </svg>
  );
}
