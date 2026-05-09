interface Tier { name: string; price: string; sub: string; cells: { k: string; v: string }[]; cta: string; star?: boolean }

const TIERS: Tier[] = [
  { name: "Free", price: "$0", sub: "up to $10,000 invested", cells: [
    { k: "AUM fee", v: "0%" },
    { k: "Goals", v: "3 active" },
    { k: "Auto-invest", v: "yes" },
    { k: "Advisor chat", v: "—" },
  ], cta: "Open free" },
  { name: "Premium", price: "$5", sub: "/ month · serious savers", cells: [
    { k: "AUM fee", v: "0.18% all-in" },
    { k: "Goals", v: "unlimited" },
    { k: "Auto-invest", v: "tax-aware" },
    { k: "Advisor chat", v: "included" },
  ], cta: "Choose Premium", star: true },
  { name: "Family", price: "$15", sub: "/ month · pool of 6", cells: [
    { k: "AUM fee", v: "0.18% all-in" },
    { k: "Goals", v: "unlimited · shared" },
    { k: "Auto-invest", v: "tax-aware" },
    { k: "Advisor chat", v: "video included" },
  ], cta: "Choose Family" },
  { name: "Pro", price: "$29", sub: "/ month · freelancers + pros", cells: [
    { k: "AUM fee", v: "0.18% all-in" },
    { k: "Goals", v: "unlimited" },
    { k: "Auto-invest", v: "tax + estimate ladder" },
    { k: "Advisor chat", v: "video + tax sessions" },
  ], cta: "Choose Pro" },
];

export default function FeeTable() {
  return (
    <section id="fees" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// fees</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            All-in.{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald">No fine print.</span>
          </h2>
          <p className="mt-3 max-w-prose text-[14.5px] text-ink-muted">
            One number: 0.18%. That's the platform, the rebalances, the advisors. No load fees, no trade fees, no exit fees, no inactivity fees.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((t) => (
            <article key={t.name} className={`relative overflow-hidden rounded-2xl p-6 ${t.star ? "border-2 border-emerald bg-card shadow-[0_30px_60px_-20px_rgba(16,185,129,0.30)]" : "border border-rule bg-card"}`}>
              {t.star && (<span className="absolute right-5 top-5 rounded-full bg-emerald/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald">Most chosen</span>)}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{t.name}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[40px] font-semibold tracking-[-0.02em]">{t.price}</span>
              </div>
              <p className="mt-1 text-[12.5px] text-ink-muted">{t.sub}</p>
              <dl className="mt-5 divide-y divide-rule">
                {t.cells.map((c) => (
                  <div key={c.k} className="grid grid-cols-2 py-2.5 text-[12.5px]">
                    <dt className="text-ink-muted">{c.k}</dt>
                    <dd className="text-right font-mono">{c.v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#open" className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-[13px] font-semibold ${
                t.star ? "bg-emerald text-cream hover:bg-emerald-2" : "border border-rule-strong bg-card-2 text-ink"
              }`}>
                {t.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
