import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt =
  "Pradeep Shukla — Automotive Manufacturing & Operations Leader";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F172A",
          backgroundImage:
            "radial-gradient(circle at 22% 25%, rgba(29, 78, 216, 0.28), transparent 60%)",
          padding: "72px 84px",
          color: "#E2E8F0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              backgroundColor: "rgba(45, 212, 191, 0.1)",
              border: "2px solid rgba(94, 234, 212, 0.4)",
              color: "#5EEAD4",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            PS
          </div>
          <span
            style={{
              color: "#5EEAD4",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#E2E8F0",
              lineHeight: 1.08,
            }}
          >
            {portfolioData.profile.name}
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: "#5EEAD4",
              lineHeight: 1.25,
            }}
          >
            {portfolioData.profile.title}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#94A3B8",
              maxWidth: 920,
              lineHeight: 1.45,
            }}
          >
            {portfolioData.profile.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          {[
            "25+ Years Experience",
            "BIW & Weld Shop",
            "EV Manufacturing",
            "Robotic Welding",
            "Operational Excellence",
          ].map((chip) => (
            <div
              key={chip}
              style={{
                padding: "10px 20px",
                borderRadius: 9999,
                backgroundColor: "rgba(45, 212, 191, 0.12)",
                color: "#5EEAD4",
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
