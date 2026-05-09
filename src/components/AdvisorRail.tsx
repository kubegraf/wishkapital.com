const ADVISORS = [
  { name: "Priya, CFP", spec: "First-time investors", cities: "Mumbai · remote", fee: "$5/mo · in your plan" },
  { name: "James, CFA", spec: "Cross-border tax", cities: "London · NYC", fee: "$25/session add-on" },
  { name: "Mei-Ling, CFP", spec: "Family pools · estates", cities: "Singapore · remote", fee: "$5/mo · in your plan" },
  { name: "Carlos, CFP", spec: "Freelance income", cities: "Mexico City · remote", fee: "$5/mo · in your plan" },
];

export default function AdvisorRail() {
  return (
    <section id="advisor" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-6 md:grid-cols-[1.4fr_minmax(0,1fr)] md:gap-12">
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            Advisors,{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald">on demand.</span>
          </h2>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            Talk to a real, certified advisor from $5/mo. By chat, by video, by call — your choice. Every call gets a written summary. No hard-sells, no commissions, ever.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADVISORS.map((a) => (
            <article key={a.name} className="rounded-2xl border border-rule bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(20,30,22,0.16)]">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald to-gold text-[16px] font-semibold text-cream" style={{ fontFamily: "var(--font-display)" }}>
                  {a.name.charAt(0)}
                </span>
                <div>
                  <div style={{ fontFamily: "var(--font-display)" }} className="text-[18px] font-semibold leading-tight">{a.name}</div>
                  <div className="text-[11.5px] uppercase tracking-[0.16em] text-ink-muted">{a.spec}</div>
                </div>
              </div>
              <div className="mt-4 space-y-1.5 text-[12.5px]">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Coverage</span>
                  <span>{a.cities}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Fee</span>
                  <span className="font-mono text-emerald">{a.fee}</span>
                </div>
              </div>
              <button className="mt-5 w-full rounded-full border border-rule-strong bg-card-2 py-2 text-[12.5px] font-semibold hover:bg-card">
                Book a call →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
