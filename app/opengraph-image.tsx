import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#164478",
          color: "#FAF7F0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          border: "16px solid #2B4D48",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(250,247,240,0.24)",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 22 }}>
            <span style={{ color: "#E5D7BC", fontWeight: 700 }}>BLUEPRINT RK-2026</span>
            <span style={{ color: "rgba(250,247,240,0.6)" }}>21.1458° N, 79.0882° E</span>
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              background: "#C24D33",
              color: "#FAF7F0",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            AVAILABLE IMMEDIATELY · B.TECH &apos;26
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 82, fontWeight: 800, lineHeight: 1.0, letterSpacing: "0.02em" }}>
            RISHIKESH KOLI
          </div>
          <div style={{ fontSize: 34, color: "#E5D7BC", fontWeight: 600 }}>
            SOFTWARE ENGINEER · FULL STACK | CLOUD | DEVOPS | AI/ML
          </div>
          <div style={{ fontSize: 24, color: "rgba(250,247,240,0.85)", maxWidth: 920, lineHeight: 1.4 }}>
            Event-driven Apache Kafka orchestration · OpenVINO INT8 inference · Concurrent FastAPI & React applications · MRSAC Technical Intern.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "1px solid rgba(250,247,240,0.24)",
            paddingTop: "22px",
            fontSize: 20,
            color: "#EFE8D6",
          }}
        >
          <span>Every great system begins with an unexplored idea.</span>
          <span>•</span>
          <span>github.com/Rishikoli</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
