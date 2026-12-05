import { Btn, Cta, Faq, PageHero, Related, SecHead, Section } from "@/components/ui";
import { PLANS, PROMISES, RATES } from "@/lib/content";
import { meta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = meta({
  title: "Pricing: plans from $5 a month, published usage rates, a ceiling you set",
  description:
    "Optivian plans at $5, $20 and $50 a month, each including usage worth its price. Usage rates are published, seats are not billed, and you set the spending ceiling.",
  path: "/pricing/",
});

const FAQS = [
  { q: "What happens if I exceed my plan?", a: "Nothing is charged above the ceiling you set. We check the ceiling before any charge and send a notice before every debit. If a bill would go over, we talk to you first." },
  { q: "Do I pay for team members?", a: "No. Seats are not billed on any plan. Adding a teammate is not a billing event." },
  { q: "What does the included usage cover?", a: "Each plan includes usage worth its monthly price: $5 on Hobby, $20 on Pro and $50 on Business. Anything you run counts against it at the rates on this page. Usage beyond it is billed at the same rates, up to the ceiling you set." },
  { q: "Do I pay for outbound bandwidth?", a: "Yes, at the published rate per GB. It counts against your included usage first." },
  { q: "Will my price change in the middle of a billing period?", a: "No. Your rates are fixed when you subscribe. A price change applies from your next renewal and never to usage you have already run up." },
  { q: "Can I change plans later?", a: "Yes. Move between plans from the Billing page in the dashboard." },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing" }]}
        title={["You know November's bill", "in October."]}
        lede="You set a ceiling. We check it before any charge, and tell you the amount before money moves."
      >
        <div className="hero-ctas">
          <Cta />
          <Btn href="/contact/" variant="ghost">
            Talk to us
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section tone="mist">
          <SecHead title={<><span className="q">Three plans.</span> The same promises on each.</>} lede="Every account starts with a one-month trial. Plans differ in how much you can run, not in what you are allowed to know about your bill." />
          <div className="plans">
            {PLANS.map((p) => (
              <article key={p.code} className={`plan${p.code === "pro" ? " plan-pro" : ""}`}>
                <div>
                  <h3>{p.name}</h3>
                  <p className="tag">{p.tagline}</p>
                </div>
                <p className="price">
                  <b>${p.price}</b> a month
                  <span>Includes ${p.price} of usage</span>
                </p>
                <ul>
                  {p.limits.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                {p.code === "business" ? (
                  <Btn href="/contact/" variant="ghost">
                    Talk to us
                  </Btn>
                ) : (
                  <Btn href={SITE.signupUrl} variant={p.code === "pro" ? "light" : "ink"}>
                    Start {p.name}
                  </Btn>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="rates">
          <SecHead title={<><span className="q">Usage rates.</span> The same on every plan.</>} lede="You are billed by the minute for what runs. Your plan's included usage is spent first, and anything beyond it is billed at these rates, up to your ceiling." />
          <div className="tbl-wrap">
            <table className="tbl tbl-rates">
              <thead>
                <tr>
                  <th scope="col">What you use</th>
                  <th scope="col">Rate, USD</th>
                </tr>
              </thead>
              {RATES.map((g) => (
                <tbody key={g.group}>
                  <tr className="grp">
                    <th scope="colgroup" colSpan={2}>
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td className="us">{v}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="tbl-note">Monthly figures are per-minute rates over a 30-day month, rounded. Prices are in US dollars.</p>
        </Section>

        <Section tone="mist">
          <div className="bill">
            <div>
              <h2 className="h">
                <span className="q">What you are</span> billed for.
              </h2>
              <p className="sub">These five hold on every plan. They are how the bill stays a number you already knew.</p>
            </div>
            <div className="slip">
              <div className="slip-head">
                <span>On your invoice</span>
                <span>every plan</span>
              </div>
              <dl>
                {PROMISES.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <span className="dots" aria-hidden="true" />
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section tone="dark">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">What happens</span> at the limit.
              </h2>
            </div>
            <ul className="points">
              <li>
                <h3>At your plan&apos;s limits</h3>
                <p>Limits such as projects and replicas are checked when you make the change. You are told which limit you reached and which plan lifts it.</p>
              </li>
              <li>
                <h3>At your ceiling</h3>
                <p>A charge above the ceiling you set is not taken on its own. It becomes a conversation with you first.</p>
              </li>
              <li>
                <h3>Before every debit</h3>
                <p>You get a notice with the amount before money moves, every time.</p>
              </li>
              <li>
                <h3>When prices change</h3>
                <p>The new price applies from your next renewal. Usage you have already run up is never re-priced.</p>
              </li>
            </ul>
          </div>
        </Section>

        <Faq items={FAQS} title={["Questions about", "billing."]} />
        <Related
          links={[
            { href: "/blog/billing-with-a-ceiling/", title: "Billing with a ceiling", body: "Why predictability matters more than the rate." },
            { href: "/platform/", title: "What you get", body: "Six services in one project." },
            { href: "/compare/", title: "Compare", body: "What each platform includes and how it bills." },
          ]}
        />
      </main>
    </>
  );
}
