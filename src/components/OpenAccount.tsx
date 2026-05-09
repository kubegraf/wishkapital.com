export default function OpenAccount() {
  return (
    <section id="open" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="drift absolute -top-32 left-1/3 h-[480px] w-[480px] rounded-full bg-emerald/15 blur-[120px]" />
        <div className="drift absolute -bottom-32 right-1/3 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[120px]" style={{ animationDelay: "-4s" }} />
      </div>
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[68px]">
          Open an account in three minutes.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-ink-muted">
          No paperwork. No minimums. SIPC + FDIC partner-protected. SOC 2 Type II. Independent audit available on request.
        </p>

        <form className="mx-auto mt-9 grid max-w-md gap-3 sm:grid-cols-[1fr_auto]">
          <input type="email" required placeholder="you@home.com" className="rounded-full border border-rule-strong bg-card px-5 py-3.5 text-[14.5px] outline-none focus:border-emerald" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-[14.5px] font-semibold text-cream shadow-[0_0_22px_rgba(16,185,129,0.35)] hover:bg-emerald-2">
            Begin
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-ink-muted">
          <span>SIPC + FDIC partner</span><span aria-hidden="true">·</span>
          <span>SOC 2 Type II</span><span aria-hidden="true">·</span>
          <span>Free up to $10K</span>
        </div>
      </div>
    </section>
  );
}
