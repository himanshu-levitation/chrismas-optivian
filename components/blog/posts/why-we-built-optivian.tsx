import { ArticleShell, H2, Quote } from "@/components/blog/article-shell";
import { getPost } from "@/lib/blog";

export function PostWhyWeBuiltOptivian() {
  const post = getPost("why-we-built-optivian")!;
  return (
    <ArticleShell post={post}>
      <p>
        Indian businesses pay more to host on the cloud than American or European ones — not
        because the bits cost more, but because everyone routes through a stack designed for a
        different country&apos;s tax code, currency, and payment habits. Pile FX surcharges,
        cross-border GST headaches, and customer-support hours that overlap with your sleep, and
        the bill quietly grows past where it ought to be.
      </p>

      <p>
        We tried — repeatedly, like everyone else — to wrangle existing platforms into something
        Indian-friendly. Heroku invoices that we&apos;d translate by hand for our accountant.
        Vercel charges in USD that the bank would convert at a rate that felt creative. Render
        and Railway billing that didn&apos;t know what UPI was. Every bill was a small chore.
      </p>

      <H2>The premise</H2>

      <p>
        Optivian started from one stubborn idea: a cloud platform that&apos;s as good for an
        Indian-incorporated startup as Heroku-2014 was for a San Francisco one. Same crisp
        developer experience. But your invoice has a real GSTIN on it. Your payment method is
        UPI Autopay. Your account manager picks up at 11 in the morning, not 11 at night.
      </p>

      <p>
        We didn&apos;t want to make a regional clone of an American product. The technical bar
        had to be the same — push to deploy, managed Postgres, encrypted env vars, audit logs,
        TLS-on-custom-domain. The pricing had to be honest. The platform had to be on a faster
        development pace than the incumbents, not a slower one.
      </p>

      <H2>What &ldquo;hosting in India&rdquo; actually costs in 2026</H2>

      <p>
        Here&apos;s a small table of friction points we kept hitting, in our own bills before we
        built our own thing:
      </p>

      <ul className="list-disc pl-6 flex flex-col gap-2 my-2">
        <li>
          <strong className="text-[var(--color-text)]">FX surcharge.</strong> Indian banks
          typically add 2–4% on top of the day&apos;s rate when converting INR to charge a USD
          card. Your $19 plan ends up at ~₹1,750 instead of the true ₹1,650.
        </li>
        <li>
          <strong className="text-[var(--color-text)]">No GST line item.</strong> When the
          vendor doesn&apos;t issue a GST invoice, your tax filing has to treat the whole
          spend as a non-creditable expense. You can&apos;t reclaim the input.
        </li>
        <li>
          <strong className="text-[var(--color-text)]">No UPI Autopay.</strong> Cards keep
          failing on bank-side rules. Companies that bill 10K per month in INR equivalent end
          up with three retries and a manually-paid invoice every cycle.
        </li>
        <li>
          <strong className="text-[var(--color-text)]">Latency to APAC end users.</strong>
          When the platform&apos;s nearest region is Frankfurt, every customer in Delhi gets a
          150ms penalty on every request.
        </li>
      </ul>

      <p>
        None of these are catastrophic on their own. Together, they make the cloud economically
        worse for Indian teams in a way that bigger US incumbents have no reason to fix.
      </p>

      <H2>What we&apos;re building, in plain terms</H2>

      <p>
        Optivian is a hosted, multi-tenant deployment platform that does the same job as
        Heroku/Render/Vercel — push code from GitHub, get a URL — with a few differences that
        matter:
      </p>

      <ul className="list-disc pl-6 flex flex-col gap-2 my-2">
        <li>Bills in INR, with proper GST lines, with a real Indian GSTIN.</li>
        <li>Accepts UPI Autopay, so recurring billing actually recurs.</li>
        <li>Runs on bare metal we operate, in regions that include India.</li>
        <li>
          Defaults to audit-grade behaviour out of the box: encrypted env vars, mTLS service
          mesh, audit log on every mutation, daily encrypted backups.
        </li>
        <li>
          Costs less, by a meaningful margin, because the infrastructure underneath is
          substantially cheaper than hyperscaler markup.
        </li>
      </ul>

      <H2>What we&apos;re not</H2>

      <p>
        We&apos;re not building a hyperscaler. We&apos;re building a platform that does the
        well-trodden 80% of cloud workloads — web services, databases, workers, cron — without
        the 20% complexity tax. If you need very specific compliance regions, very specific
        instance shapes, or services that only exist on AWS, Optivian will not be the right
        answer for you. We will tell you that.
      </p>

      <Quote>
        Honest defaults beat aspirational marketing every time.
      </Quote>

      <p>
        We don&apos;t have all the products yet. The trust center has a roadmap that lists the
        compliance work in progress. The product page lists everything that ships today vs.
        what&apos;s on the way. If we don&apos;t ship something, we don&apos;t put it on the
        homepage; if we&apos;re working on it, it goes on the roadmap with a date.
      </p>

      <H2>Where we go from here</H2>

      <p>
        We&apos;re in early access — the platform runs production workloads for a small set of
        friendly customers. The next twelve months are about widening the funnel: more regions,
        more product surface, more compliance certifications. We&apos;ll publish what we ship
        the day it ships.
      </p>

      <p>
        If you&apos;re leaving Heroku, Vercel, or Render and the math feels off, talk to us.
        We&apos;ll be honest about whether Optivian fits — and if it does, we&apos;ll help you
        cut over.
      </p>
    </ArticleShell>
  );
}
