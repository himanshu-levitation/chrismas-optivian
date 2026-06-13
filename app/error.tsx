"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container>
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-24">
        <Eyebrow>500 · Something broke</Eyebrow>
        <h1 className="text-[clamp(48px,7vw,88px)] leading-[0.96] font-extrabold tracking-[-0.04em] mt-4 mb-5">
          Unexpected error
        </h1>
        <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[480px] mb-9">
          The page failed to render. We&apos;ve logged it and are looking into it. Try again, or
          head back home.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Button onClick={reset}>Try again</Button>
          <Button href="/" variant="ghost">
            Back to home
          </Button>
        </div>
        {error.digest ? (
          <div className="mt-12 text-[12px] text-[var(--color-text-3)] font-mono">
            Error ID: {error.digest}
          </div>
        ) : null}
      </div>
    </Container>
  );
}
