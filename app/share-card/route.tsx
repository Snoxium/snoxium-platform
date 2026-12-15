import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "92px", background: "#121416", color: "#f4f5f5", borderLeft: "20px solid #a8cfb7" }}>
      <div style={{ display: "flex", fontSize: 86, fontWeight: 700, letterSpacing: "-4px" }}>Snoxium Games</div>
      <div style={{ display: "flex", marginTop: 27, fontSize: 37, color: "#a8cfb7" }}>Independent games and Minecraft tools</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
