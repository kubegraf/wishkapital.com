interface Story { who: string; goal: string; amt: string; days: string; quote: string; tone: string }

const STORIES: Story[] = [
  { who: "Lina, designer", goal: "First home", amt: "$60K", days: "2 months early", quote: "Set the goal. Forgot about it. Hit target before my lease ended. I cried.", tone: "from-emerald/20 to-emerald/0" },
  { who: "Rohit, founder", goal: "Tax bucket", amt: "$18K", days: "Year 1", quote: "Tax-aware contributions auto-set. CA stopped sighing in March. I stopped sweating in April.", tone: "from-gold/20 to-gold/0" },
  { who: "Mei, engineer", goal: "Family pool", amt: "$120K", days: "Shared", quote: "Three of us — me, mum, brother — saving for a holiday house. Different cities. One pool.", tone: "from-forest/20 to-forest/0" },
];

export default function GoalStories() {
  return (
    <section id="goals" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// goal stories</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            Three real goals.{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald">All hit.</span>
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {STORIES.map((s) => (
            <article key={s.who} className="overflow-hidden rounded-3xl border border-rule bg-card shadow-[0_20px_60px_-20px_rgba(20,30,22,0.10)]">
              <div className={`bg-gradient-to-br ${s.tone} p-6 border-b border-rule`}>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">GOAL</div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[26px] font-semibold leading-tight">{s.goal}</div>
                <div className="mt-3 flex items-baseline gap-3">
                  <span style={{ fontFamily: "var(--font-display)" }} className="text-[34px] font-semibold leading-none text-emerald">{s.amt}</span>
                  <span className="rounded-full border border-emerald/30 bg-emerald/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald">{s.days}</span>
                </div>
              </div>
              <div className="p-6">
                <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-[16px] leading-relaxed text-ink">
                  "{s.quote}"
                </p>
                <div className="mt-5 text-[12.5px] text-ink-muted">— {s.who}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
