import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { WorldMapDots } from "@/components/visuals/world-map";

export function Hero() {
  return (
    <section className="relative pt-16 pb-[90px] overflow-hidden max-md:pt-10 max-md:pb-[60px]">
      <div className="container-wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10 items-center max-[1100px]:grid-cols-1 max-[1100px]:gap-[60px]">
        <div>
          <Eyebrow>Hosted deployment platform</Eyebrow>
          <h1 className="text-[clamp(48px,7vw,96px)] leading-[0.96] font-extrabold tracking-[-0.04em] mt-4 mb-6">
            Push code.
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                filter: "drop-shadow(0 0 40px rgba(168,199,60,.25))",
              }}
            >
              Deploy globally.
            </span>
          </h1>
          <p className="text-[var(--color-text-2)] text-[17px] leading-[1.55] max-w-[480px] mb-9">
            One platform for your apps, databases, workers, and cron jobs. India-first billing
            with GST and UPI Autopay, built on global bare-metal infra.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button href="/signup/">Start deploying →</Button>
            <Button href="/products/" variant="ghost">
              Explore products
            </Button>
          </div>

          <div className="mt-9 flex gap-6 items-center text-[12.5px] text-[var(--color-text-3)] flex-wrap">
            <span className="inline-flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "var(--color-lime)",
                  boxShadow: "0 0 6px var(--color-lime)",
                  animation: "pinpulse 2s ease-in-out infinite",
                }}
                aria-hidden="true"
              />
              Available today
            </span>
            <span>Deploy from GitHub in minutes</span>
            <span>Daily encrypted backups</span>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative h-[520px] max-md:h-[440px]">
      <div
        className="absolute"
        style={{
          inset: "-40px",
          background:
            "radial-gradient(60% 50% at 60% 50%, rgba(168,199,60,.18), transparent 70%), radial-gradient(40% 30% at 30% 30%, rgba(215,255,100,.10), transparent 70%)",
          filter: "blur(20px)",
          zIndex: -1,
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 grid place-items-center">
        <svg
          viewBox="0 0 700 460"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-w-[680px]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D7FF64" stopOpacity=".18" />
              <stop offset="60%" stopColor="#A8C73C" stopOpacity=".05" />
              <stop offset="100%" stopColor="#A8C73C" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFCC" />
              <stop offset="40%" stopColor="#D7FF64" />
              <stop offset="100%" stopColor="#A8C73C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="arcGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#A8C73C" stopOpacity="0" />
              <stop offset="50%" stopColor="#D7FF64" stopOpacity=".7" />
              <stop offset="100%" stopColor="#A8C73C" stopOpacity="0" />
            </linearGradient>
            <filter id="softblur">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
          </defs>

          <ellipse cx="350" cy="230" rx="320" ry="180" fill="url(#globeGlow)" />

          <WorldMapDots width={700} height={460} spacing={9} radius={1.3} />

          <g fill="none" stroke="url(#arcGrad)" strokeWidth="1.2" strokeDasharray="4 8" style={{ animation: "arcDash 3s linear infinite" }}>
            <path id="arcH1" d="M 350 70 Q 250 0 145 145" opacity=".7" />
            <path id="arcH2" d="M 350 70 Q 450 30 555 195" opacity=".7" />
            <path id="arcH3" d="M 350 230 Q 280 320 195 280" opacity=".7" />
            <path id="arcH4" d="M 350 230 Q 480 270 555 195" opacity=".8" />
            <path id="arcH5" d="M 350 230 Q 480 360 545 285" opacity=".7" />
            <path id="arcH6" d="M 350 230 Q 250 130 145 145" opacity=".5" />
          </g>

          {/* Travelling pulses on each arc */}
          <g style={{ filter: "drop-shadow(0 0 4px #D7FF64)" }}>
            {[
              { id: "arcH1", dur: "3.6s", begin: "0s" },
              { id: "arcH2", dur: "4s", begin: "0.5s" },
              { id: "arcH3", dur: "3.2s", begin: "1.1s" },
              { id: "arcH4", dur: "3.4s", begin: "0.3s" },
              { id: "arcH5", dur: "3.8s", begin: "1.4s" },
              { id: "arcH6", dur: "4.4s", begin: "0.8s" },
            ].map((p) => (
              <circle key={p.id} r="2.6" fill="#FFFFCC">
                <animateMotion dur={p.dur} begin={p.begin} repeatCount="indefinite">
                  <mpath href={`#${p.id}`} />
                </animateMotion>
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.15;0.85;1"
                  dur={p.dur}
                  begin={p.begin}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>

          {/* City nodes with ripples */}
          {[
            { cx: 350, cy: 70, name: "Stockholm", begin: "0s" },
            { cx: 145, cy: 145, name: "New York", begin: "0.6s" },
            { cx: 195, cy: 280, name: "São Paulo", begin: "1.2s" },
            { cx: 555, cy: 195, name: "Singapore", begin: "0.3s" },
            { cx: 545, cy: 285, name: "Sydney", begin: "1.5s" },
          ].map((node) => (
            <g key={node.name}>
              <circle cx={node.cx} cy={node.cy} r="14" fill="url(#nodeGrad)" opacity=".7" />
              <circle cx={node.cx} cy={node.cy} r="6" fill="none" stroke="#D7FF64" strokeWidth="1.2" opacity="0">
                <animate
                  attributeName="r"
                  values="5;26"
                  dur="2.6s"
                  begin={node.begin}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.6;0"
                  dur="2.6s"
                  begin={node.begin}
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx={node.cx} cy={node.cy} r="3.5" fill="#FFFFCC">
                <animate
                  attributeName="opacity"
                  values="1;0.6;1"
                  dur="2.4s"
                  begin={node.begin}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}

          {/* Mumbai aux node — India-first emphasis */}
          <g>
            <circle cx="495" cy="220" r="9" fill="url(#nodeGrad)" opacity=".55" />
            <circle cx="495" cy="220" r="2.4" fill="#D7FF64">
              <animate
                attributeName="opacity"
                values="1;0.4;1"
                dur="2s"
                begin="0.6s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        </svg>

        {/* Centre hex */}
        <div
          className="absolute"
          style={{
            left: "50%",
            top: "48%",
            transform: "translate(-50%,-50%)",
            width: 54,
            height: 54,
            display: "grid",
            placeItems: "center",
            background: "linear-gradient(160deg, rgba(168,199,60,.25), rgba(168,199,60,.05))",
            border: "1px solid rgba(168,199,60,.5)",
            borderRadius: 12,
            boxShadow:
              "0 0 30px rgba(168,199,60,.5), 0 0 60px rgba(168,199,60,.25), inset 0 0 20px rgba(168,199,60,.2)",
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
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

        <DeployLogCard />
      </div>
    </div>
  );
}

function DeployLogCard() {
  return (
    <div
      className="absolute right-[12%] bottom-[6%] w-[300px] p-4 max-[1100px]:right-2 max-md:hidden"
      style={{
        background: "rgba(10,12,8,.85)",
        border: "1px solid rgba(168,199,60,.18)",
        borderRadius: 12,
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        color: "var(--color-text-2)",
        backdropFilter: "blur(14px)",
        boxShadow:
          "0 30px 60px -20px rgba(0,0,0,.8), 0 0 0 1px rgba(168,199,60,.06) inset",
      }}
      aria-hidden="true"
    >
      <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/[0.06] text-[var(--color-text)]">
        <span>$ optivian deploy --prod</span>
        <span className="inline-flex items-center gap-1.5 text-[10.5px] text-[var(--color-lime)] font-sans tracking-[0.05em]">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--color-lime)", boxShadow: "0 0 8px var(--color-lime)" }}
          />
          Live
        </span>
      </div>
      <ul className="grid gap-1.5 list-none">
        {[
          "Building application",
          "Provisioning database",
          "Deploying to selected regions",
          "Health checks",
        ].map((step) => (
          <li key={step} className="flex justify-between items-center text-[11.5px]">
            <span className="text-[var(--color-text-3)] mr-2">›</span>
            <span className="flex-1">{step}</span>
            <span className="text-[var(--color-lime)]">✓</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 pt-2 border-t text-[11.5px]" style={{ borderColor: "rgba(168,199,60,.15)" }}>
        <span className="text-[var(--color-lime)] font-semibold">› Deployment successful</span>
      </div>
    </div>
  );
}
