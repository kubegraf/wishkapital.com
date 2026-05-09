interface Goal { name: string; amount: string; target: string; pct: number; tone: string }

const GOALS: Goal[] = [
  { name: "Trip to Japan", amount: "$3,250", target: "$8,000", pct: 41, tone: "emerald" },
  { name: "First home", amount: "$24,800", target: "$60,000", pct: 41, tone: "gold" },
  { name: "Emergency fund", amount: "$12,400", target: "$15,000", pct: 83, tone: "forest" },
];

const SPARK = [12, 14, 13, 17, 19, 22, 21, 24, 28, 27, 30, 33, 38, 41, 44, 48];

const ACTIVITY = [
  { date: "MAY 8", desc: "Index fund · auto buy · weekly", amt: "+$240" },
  { date: "MAY 6", desc: "Trip goal · drip", amt: "+$50" },
  { date: "MAY 5", desc: "Tax-loss harvest · realised", amt: "+$84" },
  { date: "MAY 1", desc: "Rebalance · low-cost mix", amt: "—" },
];

export default function DashboardHero() {
  return (
    <section id="dash" className="relative isolate overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="drift absolute -top-20 -left-20 h-[420px] w-[420px] rounded-full bg-emerald/15 blur-[120px]" />
        <div className="drift absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]" style={{ animationDelay: "-6s" }} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_minmax(0,1.2fr)] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-card px-3 py-1 text-[12px] font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            SIPC + FDIC partner-protected
          </span>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="mt-7 text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] text-balance sm:text-[64px] lg:text-[78px]">
            Wealth, with{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald">intention.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-muted">
            WishKapital is a goal-based wealth platform for families, freelancers, and first-time investors. Set your dream. Your portfolio is built, contributed to, and rebalanced — for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#open" className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3 text-[14px] font-semibold text-cream shadow-[0_0_22px_rgba(16,185,129,0.35)] hover:bg-emerald-2">
              Open an account
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#goals" className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-card px-6 py-3 text-[14px] font-medium text-ink hover:bg-card-2">
              See goal stories
            </a>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-4 text-[12.5px]">
            {[["0.18%", "all-in fees"], ["3 min", "to open"], ["$1.2B+", "members' wealth"]].map(([v, k]) => (
              <div key={k} className="border-l-2 border-emerald pl-3">
                <div style={{ fontFamily: "var(--font-display)" }} className="text-[24px] leading-tight">{v}</div>
                <div className="text-ink-muted">{k}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mock */}
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[36px] bg-emerald/10 blur-2xl" />
          <div className="rounded-3xl border border-rule-strong bg-card shadow-[0_30px_80px_-20px_rgba(20,30,22,0.18)]">
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald text-cream font-bold">W</span>
                <span>Maya · home</span>
              </div>
              <span className="rounded-full bg-emerald/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald">PORTFOLIO LIVE</span>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-[1fr_minmax(0,1.4fr)]">
              {/* portfolio total + sparkline */}
              <div className="rounded-2xl bg-card-2 p-5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">PORTFOLIO · MAY '26</div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1.5 text-[44px] font-semibold leading-tight tracking-[-0.02em]">
                  $40,450
                </div>
                <div className="mt-1 flex items-center gap-2 text-[12px]">
                  <span className="rounded-full bg-emerald/15 px-2 py-0.5 font-mono font-semibold text-emerald">+12.4% YTD</span>
                  <span className="text-ink-muted">vs. SPY +9.8%</span>
                </div>

                <div className="mt-5 flex items-end gap-1 h-20">
                  {SPARK.map((v, i) => (
                    <span
                      key={i}
                      className="spark-grow flex-1 rounded-sm bg-gradient-to-t from-emerald to-emerald-2"
                      style={{ height: `${(v / 50) * 100}%`, animationDelay: `${i * 40}ms` }}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {GOALS.map((g) => (
                  <GoalRing key={g.name} goal={g} />
                ))}
              </div>
            </div>

            <div className="border-t border-rule px-6 pb-6">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">RECENT ACTIVITY</div>
              <ul className="mt-3 divide-y divide-rule rounded-2xl border border-rule bg-card-2 px-2">
                {ACTIVITY.map((a) => (
                  <li key={a.date} className="grid grid-cols-[80px_1fr_auto] items-baseline gap-3 px-3 py-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{a.date}</span>
                    <span className="text-[13.5px]">{a.desc}</span>
                    <span className="font-mono text-[13px] text-emerald">{a.amt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoalRing({ goal }: { goal: Goal }) {
  const radius = 36;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (goal.pct / 100) * circ;
  const stroke = goal.tone === "emerald" ? "#10b981" : goal.tone === "gold" ? "#d4a426" : "#064e3b";
  return (
    <div className="rounded-2xl bg-card-2 p-4 text-center">
      <div className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-muted leading-tight">
        {goal.name}
      </div>
      <div className="relative mx-auto mt-2 h-24 w-24">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(20,30,22,0.10)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="ring-fill"
            style={{ "--ring-circ": circ, "--ring-offset": offset } as React.CSSProperties}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span style={{ fontFamily: "var(--font-display)" }} className="text-[20px] font-semibold leading-none">{goal.pct}%</span>
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-display)" }} className="mt-2 text-[16px] font-semibold leading-tight">{goal.amount}</div>
      <div className="text-[11px] text-ink-muted">of {goal.target}</div>
    </div>
  );
}
