"use client";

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

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full max-w-[200px] overflow-hidden rounded border-2 border-slate-200/10 bg-[#0b1222] transition-colors group-hover:border-slate-200/30"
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
  const maxTrackWidth = 104;
  const beforeWidth = Math.round((data.before / data.after) * maxTrackWidth);
  const initialScale = Number((beforeWidth / maxTrackWidth).toFixed(2));

  return (
    <svg
      viewBox="0 0 180 112"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="22"
        fill="#94A3B8"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
      >
        {data.metricLabel.toUpperCase()}
      </text>
      <text
        x="168"
        y="22"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="10.5"
        fontWeight="700"
      >
        {data.deltaLabel}
      </text>

      <text x="12" y="44" fill="#64748B" fontSize="8" fontWeight="600">
        PRE
      </text>
      <rect
        x="40"
        y="37"
        width={maxTrackWidth}
        height="8"
        rx="4"
        fill="#1E293B"
      />
      <rect
        x="40"
        y="37"
        width={beforeWidth}
        height="8"
        rx="4"
        fill="#475569"
      />
      <text
        x="168"
        y="44"
        textAnchor="end"
        fill="#94A3B8"
        fontSize="9"
        fontWeight="600"
      >
        {data.before}
      </text>

      <text x="12" y="68" fill="#5EEAD4" fontSize="8" fontWeight="600">
        POST
      </text>
      <rect
        x="40"
        y="61"
        width={maxTrackWidth}
        height="8"
        rx="4"
        fill="#1E293B"
      />
      <g
        style={{
          transform: `translateX(40px) scaleX(${revealed ? 1 : initialScale})`,
          transformOrigin: "0 0",
        }}
        className="metric-bar"
      >
        <rect
          x="0"
          y="61"
          width={maxTrackWidth}
          height="8"
          rx="4"
          fill="#5EEAD4"
        />
      </g>
      <text
        x="168"
        y="68"
        textAnchor="end"
        fill="#E2E8F0"
        fontSize="9.5"
        fontWeight="700"
      >
        {data.after}
      </text>

      <line
        x1="12"
        y1="85"
        x2="168"
        y2="85"
        stroke="#1E293B"
        strokeWidth="1"
      />
      <text x="12" y="99" fill="#64748B" fontSize="8.5" fontWeight="500">
        {data.unit} · {data.subNote ?? "Verified"}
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
  const maxTrackWidth = 102;
  const baseWidth = Math.round((100 / maxVal) * maxTrackWidth);

  return (
    <svg
      viewBox="0 0 180 112"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.04em"
      >
        INDEX (BASE = 100)
      </text>

      <line
        x1={12 + baseWidth}
        y1="30"
        x2={12 + baseWidth}
        y2="86"
        stroke="#475569"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {data.series.map((item, idx) => {
        const y = idx === 0 ? 43 : 71;
        const targetWidth = Math.round((item.value / maxVal) * maxTrackWidth);
        const startRatio = Number((baseWidth / targetWidth).toFixed(2));
        return (
          <g key={item.name}>
            <text x="12" y={y - 5} fill="#94A3B8" fontSize="8" fontWeight="500">
              {item.name}
            </text>
            <rect
              x="12"
              y={y}
              width={maxTrackWidth}
              height="8"
              rx="4"
              fill="#1E293B"
            />
            <g
              style={{
                transform: `translateX(12px) scaleX(${
                  revealed ? 1 : startRatio
                })`,
                transformOrigin: "0 0",
              }}
              className="metric-bar"
            >
              <rect
                x="0"
                y={y}
                width={targetWidth}
                height="8"
                rx="4"
                fill="#5EEAD4"
              />
            </g>
            <rect
              x="12"
              y={y}
              width={baseWidth}
              height="8"
              rx="4"
              fill="#475569"
            />
            <text
              x="168"
              y={y + 7}
              textAnchor="end"
              fill="#5EEAD4"
              fontSize="9.5"
              fontWeight="700"
            >
              {item.deltaLabel}
            </text>
          </g>
        );
      })}

      <text x="12" y="100" fill="#64748B" fontSize="8">
        100 baseline → 160 / 180 index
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
      viewBox="0 0 180 112"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.05em"
      >
        LINE BALANCING
      </text>

      {/* First separate organization block */}
      <text x="12" y="39" fill="#CBD5E1" fontSize="8.5" fontWeight="600">
        {first?.company}
      </text>
      <text
        x="168"
        y="39"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="9"
        fontWeight="700"
      >
        {first?.headline}
      </text>
      <text x="12" y="51" fill="#64748B" fontSize="8">
        {first?.detail}
      </text>

      <line
        x1="12"
        y1="60"
        x2="168"
        y2="60"
        stroke="#1E293B"
        strokeWidth="1"
      />

      {/* Second separate organization block */}
      <text x="12" y="76" fill="#CBD5E1" fontSize="8.5" fontWeight="600">
        {second?.company}
      </text>
      <text
        x="168"
        y="76"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="9"
        fontWeight="700"
      >
        {second?.headline}
      </text>
      <rect x="12" y="85" width="156" height="5" rx="2.5" fill="#334155" />
      <g
        style={{
          transform: `translateX(12px) scaleX(${
            revealed ? secondAfterRatio : 1
          })`,
          transformOrigin: "0 0",
        }}
        className="metric-bar"
      >
        <rect x="0" y="85" width="156" height="5" rx="2.5" fill="#5EEAD4" />
      </g>
      <text x="12" y="102" fill="#64748B" fontSize="8">
        {second?.detail} (separate lines)
      </text>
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
  const maxTrackWidth = 104;
  const beforeWidth = Math.round((data.before / data.after) * maxTrackWidth);
  const startScale = Number((beforeWidth / maxTrackWidth).toFixed(2));

  return (
    <svg
      viewBox="0 0 180 112"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.05em"
      >
        HOOD OUTPUT
      </text>
      <text
        x="168"
        y="21"
        textAnchor="end"
        fill="#5EEAD4"
        fontSize="10"
        fontWeight="700"
      >
        {data.deltaLabel}
      </text>

      <text x="12" y="40" fill="#64748B" fontSize="8">
        24/hr
      </text>
      <rect
        x="42"
        y="33"
        width={maxTrackWidth}
        height="7"
        rx="3.5"
        fill="#1E293B"
      />
      <rect
        x="42"
        y="33"
        width={beforeWidth}
        height="7"
        rx="3.5"
        fill="#475569"
      />

      <text x="12" y="57" fill="#5EEAD4" fontSize="8" fontWeight="600">
        31/hr
      </text>
      <rect
        x="42"
        y="50"
        width={maxTrackWidth}
        height="7"
        rx="3.5"
        fill="#1E293B"
      />
      <g
        style={{
          transform: `translateX(42px) scaleX(${revealed ? 1 : startScale})`,
          transformOrigin: "0 0",
        }}
        className="metric-bar"
      >
        <rect
          x="0"
          y="50"
          width={maxTrackWidth}
          height="7"
          rx="3.5"
          fill="#5EEAD4"
        />
      </g>

      <line
        x1="12"
        y1="69"
        x2="168"
        y2="69"
        stroke="#1E293B"
        strokeWidth="1"
      />
      <text x="12" y="83" fill="#CBD5E1" fontSize="8" fontWeight="600">
        {data.projectsCompleted} Error-Proofing Projects
      </text>

      {Array.from({ length: data.projectsCompleted }).map((_, idx) => (
        <rect
          key={idx}
          x={12 + idx * 13}
          y="91"
          width="8"
          height="6"
          rx="1.5"
          fill={revealed ? "#2DD4BF" : "#334155"}
          style={{
            transition: `fill 280ms ease ${idx * 35}ms`,
          }}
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
  return (
    <svg
      viewBox="0 0 180 112"
      className="block h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="12"
        y="21"
        fill="#94A3B8"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.05em"
      >
        GREENFIELD EV LINE
      </text>

      <line
        x1="28"
        y1="52"
        x2="152"
        y2="52"
        stroke="#334155"
        strokeWidth="1.5"
      />
      <g
        style={{
          transform: `translateX(28px) scaleX(${revealed ? 1 : 0.35})`,
          transformOrigin: "0 0",
        }}
        className="metric-bar"
      >
        <line
          x1="0"
          y1="52"
          x2="124"
          y2="52"
          stroke="#5EEAD4"
          strokeWidth="1.5"
        />
      </g>

      {[
        { x: 28, label: data.stages[0] ?? "Setup" },
        { x: 90, label: data.stages[1] ?? "Weld" },
        { x: 152, label: data.stages[2] ?? "Launch" },
      ].map((node, index) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy="52"
            r="9"
            fill="#0F172A"
            stroke={revealed || index === 0 ? "#5EEAD4" : "#475569"}
            strokeWidth="1.5"
          />
          <circle
            cx={node.x}
            cy="52"
            r="3"
            fill={revealed || index === 0 ? "#5EEAD4" : "#64748B"}
          />
          <text
            x={node.x}
            y="73"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="7.5"
            fontWeight="500"
          >
            {node.label}
          </text>
        </g>
      ))}

      <line
        x1="12"
        y1="84"
        x2="168"
        y2="84"
        stroke="#1E293B"
        strokeWidth="1"
      />
      <text x="12" y="99" fill="#5EEAD4" fontSize="8.5" fontWeight="600">
        {data.models.join(" · ")}
      </text>
    </svg>
  );
}
