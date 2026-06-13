import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function DxSection() {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-[280px_1fr_280px] gap-[18px] items-stretch max-[1100px]:grid-cols-1">
          <div className="flex flex-col justify-center">
            <Eyebrow>Developer experience</Eyebrow>
            <h2 className="text-[32px] font-bold tracking-[-0.02em] leading-[1.1] mt-3.5 mb-4">
              Push to a branch.
              <br />
              Get a URL.
            </h2>
            <p className="text-[var(--color-text-3)] text-[13.5px] leading-[1.6] mb-[18px]">
              Connect a GitHub repo and every push gets a build, every PR gets its own preview
              URL. Same flow whether it&apos;s a Next.js app, a Django service, or a background
              worker.
            </p>
            <a
              href="/docs/"
              className="text-[13px] text-[var(--color-lime)] font-medium inline-flex items-center gap-1.5 hover:text-[var(--color-lime-2)]"
            >
              Read the deploy guide →
            </a>
          </div>

          <Terminal />

          <Sidebar />
        </div>
      </Container>
    </Section>
  );
}

function Terminal() {
  return (
    <div
      className="rounded-[14px] overflow-hidden flex flex-col min-h-[340px]"
      style={{
        background: "linear-gradient(180deg, rgba(13,15,10,.95), rgba(8,10,6,.95))",
        border: "1px solid rgba(255,255,255,.06)",
      }}
    >
      <div
        className="flex gap-0.5 px-2 border-b border-white/[0.05]"
        style={{ background: "rgba(8,10,6,.5)" }}
      >
        <span
          className="px-[18px] py-3.5 text-[12.5px] font-medium border-b-2 text-[var(--color-text)]"
          style={{ borderColor: "var(--color-lime)" }}
        >
          deploy
        </span>
        <span className="px-[18px] py-3.5 text-[12.5px] font-medium text-[var(--color-text-3)] border-b-2 border-transparent">
          logs
        </span>
        <span className="px-[18px] py-3.5 text-[12.5px] font-medium text-[var(--color-text-3)] border-b-2 border-transparent">
          env
        </span>
      </div>
      <div
        className="px-6 py-5 flex-1"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          color: "var(--color-text-2)",
          lineHeight: 1.85,
        }}
      >
        <div>
          <span className="text-[var(--color-lime)] select-none mr-2">$</span>
          <span className="text-[var(--color-text)]">optivian login</span>
        </div>
        <div className="text-[var(--color-text-3)]">
          ✓ Authenticated as{" "}
          <span className="text-[var(--color-lime-2)] underline decoration-[rgba(215,255,100,.3)]">
            you@company.com
          </span>
        </div>
        <div className="mt-1.5">
          <span className="text-[var(--color-lime)] select-none mr-2">$</span>
          <span className="text-[var(--color-text)]">optivian link</span>
        </div>
        <div className="text-[var(--color-text-3)]">
          ✓ Connected to project{" "}
          <span className="text-[var(--color-lime)]">acme-web</span>
        </div>
        <div className="mt-1.5">
          <span className="text-[var(--color-lime)] select-none mr-2">$</span>
          <span className="text-[var(--color-text)]">git push origin main</span>
        </div>
        <div className="text-[var(--color-text-3)]">→ Deploy started · build #214</div>
        <div className="text-[var(--color-text-3)]">→ Image built · 38.2s</div>
        <div className="text-[var(--color-text-3)]">→ Health checks passed</div>
        <div className="text-[var(--color-lime)]">
          ✓ Live at{" "}
          <span className="text-[var(--color-lime-2)] underline decoration-[rgba(215,255,100,.3)]">
            https://acme-web.optivian.app
          </span>
        </div>
        <div className="mt-1.5">
          <span className="text-[var(--color-lime)] select-none mr-2">$</span>
          <span
            className="inline-block w-[7px] h-[14px] -mb-[2px] align-middle"
            style={{
              background: "var(--color-lime)",
              animation: "blink 1s steps(2) infinite",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  const items = [
    {
      title: "Preview deploys",
      body: "Every PR gets a unique URL. Spin up, soak, tear down on close.",
    },
    {
      title: "GitHub-native",
      body: "OAuth-connected. Webhooks signed. Branches and tags map cleanly.",
    },
    {
      title: "Encrypted env vars",
      body: "AES-256-GCM at rest. Decrypted only inside your container at deploy.",
    },
    {
      title: "Live logs",
      body: "ANSI-coloured stream with search. Never tails into the void.",
    },
  ];
  return (
    <div
      className="rounded-[14px] p-[22px] flex flex-col gap-1.5"
      style={{
        background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
        border: "1px solid rgba(255,255,255,.06)",
      }}
    >
      {items.map((it, i) => (
        <div
          key={it.title}
          className="flex gap-3.5 py-3"
          style={{
            borderBottom: i === items.length - 1 ? "none" : "1px solid rgba(255,255,255,.04)",
          }}
        >
          <span
            className="w-9 h-9 flex-none rounded-[9px] grid place-items-center text-[var(--color-lime)]"
            style={{
              background: "linear-gradient(160deg, rgba(168,199,60,.12), rgba(168,199,60,.02))",
              border: "1px solid rgba(168,199,60,.18)",
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
              <path
                d="M3.5 8L7 11.5l5.5-7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <h4 className="text-[13.5px] font-semibold text-[var(--color-text)] mb-1">
              {it.title}
            </h4>
            <p className="text-[12px] text-[var(--color-text-3)] leading-[1.5]">{it.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
