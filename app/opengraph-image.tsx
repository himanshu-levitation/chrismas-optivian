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
            "radial-gradient(1200px 700px at 80% -5%, rgba(168,199,60,.18), transparent 60%), radial-gradient(900px 600px at -10% 20%, rgba(122,143,44,.12), transparent 60%), #050505",
          color: "#e9efd8",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              border: "1px solid rgba(168,199,60,.5)",
              background: "linear-gradient(160deg, rgba(168,199,60,.25), rgba(168,199,60,.05))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
                stroke="#D7FF64"
                strokeWidth="1.6"
              />
              <path
                d="M12 7L16.33 9.5V14.5L12 17L7.66 14.5V9.5L12 7Z"
                stroke="#A8C73C"
                strokeWidth="1.4"
              />
            </svg>
          </div>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Optivian
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#A8C73C",
              fontWeight: 600,
            }}
          >
            Hosted deployment platform
          </span>
          <h1
            style={{
              fontSize: 88,
              lineHeight: 0.95,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              margin: 0,
              maxWidth: 1000,
            }}
          >
            <span>Push code.</span>
            <br />
            <span
              style={{
                background: "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Deploy globally.
            </span>
          </h1>
          <p style={{ fontSize: 24, color: "#a8b08c", margin: 0, maxWidth: 900 }}>
            Built for modern teams · India-first billing · GST &amp; UPI Autopay
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#6f7560",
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
