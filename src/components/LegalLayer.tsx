const COLS = [
  { t: "Product", l: ["Goals", "Auto-invest", "Tax-aware rebalance", "Family pools", "Mobile app"] },
  { t: "Trust", l: ["SIPC + FDIC partners", "SOC 2 Type II", "Audit reports", "Insurance"] },
  { t: "Advisors", l: ["Find a CFP", "First call free", "Tax sessions", "Estate planning"] },
  { t: "Legal", l: ["Terms", "Privacy", "ADV brochure", "Form CRS"] },
];

export default function LegalLayer() {
  return (
    <footer className="border-t border-rule bg-card-2/60">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-md bg-emerald text-cream">
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[16px] font-semibold">W</span>
              </span>
              <span style={{ fontFamily: "var(--font-display)" }} className="text-[20px] font-semibold tracking-tight">WishKapital</span>
            </div>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink-muted">
              Wealth, with intention. A goal-based platform built around the small things that matter most.
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="mt-5 text-[15px] text-emerald">
              Singapore · Mumbai · Toronto
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.t}>
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
              <ul className="mt-3 space-y-2">
                {c.l.map((x) => <li key={x}><a href="#" className="text-[13px] text-ink-muted hover:text-ink">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl border-t border-rule pt-6 text-[10.5px] leading-relaxed text-ink-dim">
          <p>
            WishKapital LLC is an SEC-registered investment adviser. Investing involves risk; past performance is not indicative of future results. Securities held in your account are SIPC-insured to applicable limits. Cash sweep accounts are FDIC-insured at partner banks. See <a href="#" className="underline decoration-emerald">Form ADV</a> and <a href="#" className="underline decoration-emerald">Form CRS</a> for full disclosures.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[12px] text-ink-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} WishKapital — wealth, with intention.</p>
          <p className="font-mono">v1.0 · audited 2026 · 0.18% all-in fees</p>
        </div>
      </div>
    </footer>
  );
}
