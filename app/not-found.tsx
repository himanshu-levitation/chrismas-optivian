import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container>
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-24">
        <Eyebrow>404 · Not found</Eyebrow>
        <h1 className="text-[clamp(48px,7vw,88px)] leading-[0.96] font-extrabold tracking-[-0.04em] mt-4 mb-5">
          That page is{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
            }}
          >
            off the grid
          </span>
        </h1>
        <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[480px] mb-9">
          The link may be broken, or the page may have moved. Try one of these instead.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Button href="/">Back to home →</Button>
          <Button href="/products/" variant="ghost">
            Browse products
          </Button>
          <Button href="/docs/" variant="ghost">
            Read the docs
          </Button>
        </div>

        <div className="mt-14 text-[13px] text-[var(--color-text-3)]">
          Looking for something specific? Try{" "}
          <Link href="/blog/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
            the blog
          </Link>
          ,{" "}
          <Link href="/pricing/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
            pricing
          </Link>
          , or{" "}
          <Link href="/contact/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
            contact us
          </Link>
          .
        </div>
      </div>
    </Container>
  );
}
