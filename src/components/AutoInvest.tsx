const PILLARS = [
  { kicker: "01 · Glide-path", title: "Risk auto-tunes to your timeline.", body: "A 6-month goal sits in cash. A 30-year goal rides equities. We adjust the mix every quarter — so your dream isn't held hostage to a bad year." },
  { kicker: "02 · Tax-aware", title: "Every rebalance pays attention.", body: "Loss harvesting, location optimisation, contribution routing across taxable + tax-advantaged accounts. The math, by us; the dream, by you." },
  { kicker: "03 · Honest costs", title: "0.18% all-in. Zero loaded funds.", body: "We use the cheapest broad-market index funds available. No platform kickbacks, no proprietary funds, no surprises in your statement." },
];

const ALLOC = [
  { name: "Total stock · low-cost", pct: 55, c: "#10b981" },
  { name: "International stock", pct: 18, c: "#34d399" },
  { name: "Bonds · investment grade", pct: 18, c: "#d4a426" },
  { name: "Cash · short-term", pct: 9, c: "#7d8b7d" },
];

export default function AutoInvest() {
  return (
    <section id="auto" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_minmax(0,1fr)]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// auto-invest</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            Three pillars,{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald">always working.</span>
          </h2>

          <div className="mt-8 space-y-4">
            {PILLARS.map((p) => (
              <article key={p.kicker} className="grid gap-4 rounded-2xl border border-rule bg-card p-6 sm:grid-cols-[120px_1fr]">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald">{p.kicker}</div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)" }} className="text-[20px] font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 max-w-prose text-[14px] leading-relaxed text-ink-muted">{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-3xl border border-rule bg-card p-6 shadow-[0_20px_60px_-20px_rgba(20,30,22,0.12)]">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">ALLOCATION · TRIP GOAL</div>

            <div className="relative mt-5 h-44">
              <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full">
                <Donut alloc={ALLOC} cx={100} cy={100} r={88} />
              </svg>
              <div className="absolute inset-x-0 bottom-0 text-center">
                <div style={{ fontFamily: "var(--font-display)" }} className="text-[28px] font-semibold leading-none">$3,250</div>
                <div className="mt-0.5 text-[12px] text-ink-muted">across 4 instruments</div>
              </div>
            </div>

            <ul className="mt-5 space-y-2">
              {ALLOC.map((a) => (
                <li key={a.name} className="grid grid-cols-[14px_1fr_auto] items-center gap-2 text-[12.5px]">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: a.c }} />
                  <span className="text-ink">{a.name}</span>
                  <span className="font-mono text-ink-muted">{a.pct}%</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-rule pt-5 text-[12px]">
              <div>
                <div className="font-mono uppercase tracking-[0.16em] text-ink-muted">FEES · ALL-IN</div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[20px] font-semibold leading-none text-emerald">0.18%</div>
              </div>
              <div>
                <div className="font-mono uppercase tracking-[0.16em] text-ink-muted">REBALANCED</div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[20px] font-semibold leading-none">12d ago</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Donut({ alloc, cx, cy, r }: { alloc: typeof ALLOC; cx: number; cy: number; r: number }) {
  let cumulative = 0;
  return (
    <g>
      {alloc.map((a) => {
        const start = (cumulative / 100) * 180;
        cumulative += a.pct;
        const end = (cumulative / 100) * 180;
        const startRad = (Math.PI * (180 + start)) / 180;
        const endRad = (Math.PI * (180 + end)) / 180;
        const x1 = cx + r * Math.cos(startRad);
        const y1 = cy + r * Math.sin(startRad);
        const x2 = cx + r * Math.cos(endRad);
        const y2 = cy + r * Math.sin(endRad);
        const large = end - start > 90 ? 1 : 0;
        return (
          <path
            key={a.name}
            d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
            fill="none"
            stroke={a.c}
            strokeWidth="20"
            strokeLinecap="butt"
          />
        );
      })}
    </g>
  );
}
