import Link from "next/link";

export default function NotFound() {
  return (
    <section className="about-hero" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <span className="mono muted">404</span>
        <h1>This page is not here.</h1>
        <p className="muted" style={{ marginTop: 18 }}>
          <Link href="/" className="btn btn-o">Back to the homepage</Link>
        </p>
      </div>
    </section>
  );
}
