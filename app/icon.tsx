import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#164478",
          color: "#FAF7F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
          fontWeight: 800,
          borderRadius: 6,
          border: "2px solid #B8924A",
        }}
      >
        RK
      </div>
    ),
    { ...size }
  );
}
