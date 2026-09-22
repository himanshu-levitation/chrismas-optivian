import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "Optivian — Push code. Deploy globally.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(900px 560px at 88% -12%, rgba(102,68,232,.12), transparent 62%), radial-gradient(760px 520px at -8% 16%, rgba(167,139,250,.12), transparent 60%), #FAF9F6",
          color: "#17171B",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "#17171B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize: 29,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "#FAF9F6",
              }}
            >
              O
            </span>
          </div>
          <span
            style={{
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "#17171B",
            }}
          >
            optivian
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#6644E8",
              fontWeight: 600,
            }}
          >
            Hosted deployment platform
          </span>
          <h1
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 88,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              margin: 0,
              maxWidth: 1000,
            }}
          >
            <span style={{ color: "#17171B" }}>Push code.</span>
            <span style={{ color: "#6644E8" }}>Deploy globally.</span>
          </h1>
          <p style={{ fontSize: 24, color: "#56565C", margin: 0, maxWidth: 900 }}>
            Built for modern teams · India-first billing · GST &amp; UPI Autopay
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #EBE9E3",
            paddingTop: 24,
            color: "#8B8779",
            fontSize: 18,
          }}
        >
          <span>{SITE.domain}</span>
          <span>30-day free trial · no card</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
