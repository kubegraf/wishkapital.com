type Icon = "goal" | "auto" | "family" | "tax" | "advisor" | "shield";

const FEATURES: { icon: Icon; title: string; body: string }[] = [
  { icon: "goal", title: "Goal-based savings", body: "Each dream gets a portfolio. Trip, home, retirement — risk and timeline tuned automatically." },
  { icon: "auto", title: "Automated investing", body: "Auto-contribute. Auto-invest in low-cost index funds. Auto-rebalance with tax efficiency in mind." },
  { icon: "family", title: "Family pools", body: "Save together for shared goals — vacations, education, weddings. Track contributions, celebrate milestones." },
  { icon: "tax", title: "Tax optimization", body: "Tax-aware rebalancing, harvest losses, route contributions to the right account type. Keep more of what you grow." },
  { icon: "advisor", title: "Advisor on demand", body: "Talk to a real, certified advisor — by chat, video, or call. From $5/mo. No strings, no hidden fees." },
  { icon: "shield", title: "Regulator grade", body: "Fully regulated. Funds custodied with top-tier partners. Insured and audited. Sleep well." },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-brand-bright">What it does</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Six pillars. One peaceful plan.</h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-7 transition-all hover:border-brand/40 hover:bg-bg-elev">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-bright ring-1 ring-inset ring-brand/30">
                <FeatureIcon name={f.icon} />
              </div>
              <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: Icon }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "goal": return (<svg {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>);
    case "auto": return (<svg {...props}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>);
    case "family": return (<svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
    case "tax": return (<svg {...props}><line x1="12" y1="2" x2="12" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>);
    case "advisor": return (<svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4 22a8 8 0 0 1 16 0" /><path d="M19 11l1 2 2-1" /></svg>);
    case "shield": return (<svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>);
  }
}
