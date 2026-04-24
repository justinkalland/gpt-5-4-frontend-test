import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "48px",
          background:
            "radial-gradient(circle at 18% 18%, rgba(225,193,141,0.22), transparent 28%), linear-gradient(180deg, #15100d 0%, #0d0a08 72%)",
          color: "#f7f1e8",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: "100%",
            height: "100%",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "34px",
            padding: "48px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                fontSize: "13px",
                letterSpacing: "0.45em",
                textTransform: "uppercase",
                color: "#d9ba87",
                fontWeight: 700,
              }}
            >
              Bespoke Luxury Travel
            </div>
            <div
              style={{
                fontSize: "80px",
                letterSpacing: "-0.06em",
                lineHeight: 0.92,
                maxWidth: "760px",
                fontFamily: "Georgia, serif",
              }}
            >
              AURELIA PRIVATE JOURNEYS
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div
              style={{
                maxWidth: "640px",
                fontSize: "28px",
                lineHeight: 1.45,
                color: "rgba(247,241,232,0.72)",
              }}
            >
              Cinematic, discreet, and deeply tailored travel shaped around
              private residences, rare access, and calm precision.
            </div>
            <div
              style={{
                fontSize: "14px",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "rgba(247,241,232,0.48)",
              }}
            >
              aureliaprivatejourneys.com
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
