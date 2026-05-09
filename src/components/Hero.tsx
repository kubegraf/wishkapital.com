export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] animate-drift" />
        <div className="absolute right-[-12%] top-1/3 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px] animate-float-slow" />
        <div className="absolute inset-0 grain opacity-[0.03]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-medium text-ink-muted backdrop-blur-md">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-bright opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-brand-bright" />
          </span>
          Regulator-grade · 0% AUM fee
        </div>
        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[64px] md:text-[78px]">
          Save for what truly{" "}
          <span className="bg-gradient-to-r from-brand-bright via-brand to-accent bg-clip-text text-transparent">matters.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">
          WishKapital is the goal-based savings and wealth platform for families, freelancers, and first-time investors. Set the dream. Watch it grow. Stay calm.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-bg shadow-xl shadow-brand/20 transition-transform hover:scale-[1.02]">Set my first goal
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3.5 text-[15px] font-medium text-ink hover:border-brand/60 hover:bg-brand-soft">See how it works</a>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-ink-dim">
          <Trust label="SIPC + FDIC partners" />
          <Trust label="0% AUM on first $10K" />
          <Trust label="Auto-invest weekly" />
          <Trust label="Tax-aware rebalancing" />
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <div className="relative rounded-2xl border border-border-strong bg-bg-elev/70 p-2 backdrop-blur-xl shadow-2xl shadow-brand/10">
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-accent/10 blur-xl" />
          <div className="rounded-xl border border-border bg-bg-soft p-6 sm:p-8">
            <div className="flex items-center gap-2 pb-5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-[11px] text-ink-dim">wishkapital · goals</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Goal label="Trip to Japan" amount="$3,250" target="$8,000" pct={40} tone="brand" />
              <Goal label="Down payment" amount="$24,800" target="$60,000" pct={41} tone="accent" />
              <Goal label="Emergency fund" amount="$12,400" target="$15,000" pct={83} tone="emerald" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Wide title="This week, automatically" rows={["Wed · $250 → trip goal", "Fri · $400 → home goal", "Sun · rebalance · tax-aware"]} />
              <Wide title="Portfolio · auto-invested" rows={["Index funds · 65% · low cost", "Bonds · 25% · stable", "Cash · 10% · withdrawable"]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust({ label }: { label: string }) {
  return (<span className="inline-flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="rgb(251,191,36)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{label}</span>);
}

function Goal({ label, amount, target, pct, tone }: { label: string; amount: string; target: string; pct: number; tone: "brand" | "accent" | "emerald" }) {
  const t = tone === "brand" ? "from-brand/15 to-brand/0 ring-brand/30 [&_.bar]:bg-brand" : tone === "accent" ? "from-accent/15 to-accent/0 ring-accent/30 [&_.bar]:bg-accent" : "from-emerald-500/15 to-emerald-500/0 ring-emerald-500/30 [&_.bar]:bg-emerald-400";
  return (
    <div className={`rounded-xl bg-gradient-to-br ${t} ring-1 ring-inset p-4`}>
      <div className="flex items-baseline justify-between">
        <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{label}</div>
        <div className="text-[11px] font-mono text-ink-muted">{pct}%</div>
      </div>
      <div className="mt-2 text-[20px] font-semibold leading-snug text-ink">{amount}</div>
      <div className="mt-0.5 text-[11.5px] text-ink-muted">of {target}</div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-bg-elev">
        <div className="bar h-full rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Wide({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{title}</div>
      <ul className="mt-3 space-y-2">{rows.map((r) => (<li key={r} className="flex items-center gap-2.5 text-[13.5px] text-ink-muted"><span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />{r}</li>))}</ul>
    </div>
  );
}
