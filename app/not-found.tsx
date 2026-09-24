import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <div className="wrap">
        <div className="big" aria-hidden="true">404</div>
        <h1>This page is not here.</h1>
        <p className="muted" style={{ marginBottom: 26 }}>It may have moved, or the address may be wrong. Nothing on our side is down.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-y">Back to the homepage</Link>
          <Link href="/docs/" className="btn btn-o">Read the docs</Link>
        </div>
      </div>
    </main>
  );
}
