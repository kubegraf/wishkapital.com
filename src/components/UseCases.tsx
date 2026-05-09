const CASES = [
  { title: "Young families", body: "Save for your first home, your first child, and your first holiday — without sacrificing one for the others.", items: ["Multi-goal portfolios", "Family pool savings", "529-style education accounts"] },
  { title: "Freelancers", body: "Smooth out the bumps. WishKapital sets aside taxes, builds an emergency fund, and grows the rest.", items: ["Tax buckets auto-set", "Income-aware contributions", "Health-cover sidecar"] },
  { title: "First-time investors", body: "No jargon. No timing the market. Goal-based portfolios with the lowest costs and a real human advisor.", items: ["Beginner-friendly UI", "Auto-pilot mode", "On-demand advisor chat"] },
  { title: "Near-retirees", body: "Glide to retirement with confidence. Risk auto-de-tunes, withdrawals plan ahead, taxes stay in check.", items: ["Glide-path investing", "Withdrawal planner", "Healthcare buffer"] },
];

export default function UseCases() {
  return (
    <section id="use" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">Who it's for</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Built for every chapter.</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CASES.map((c) => (
            <article key={c.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-8 transition-all hover:border-accent/40">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand/0 via-brand/60 to-accent/0 opacity-0 transition-opacity group-hover:opacity-100" />
              <h3 className="text-[22px] font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{c.body}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {c.items.map((it) => (<li key={it} className="flex items-start gap-2 text-[13.5px] text-ink-muted"><span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent" />{it}</li>))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
