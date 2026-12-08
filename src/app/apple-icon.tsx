import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0F172A",
          borderRadius: 36,
          border: "4px solid rgba(94, 234, 212, 0.35)",
          color: "#E2E8F0",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        PS
      </div>
    ),
    { ...size }
  );
}
