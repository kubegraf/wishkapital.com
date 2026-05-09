export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-emerald text-cream">
            <span style={{ fontFamily: "var(--font-display)" }} className="text-[15px] font-semibold">W</span>
          </span>
          <span style={{ fontFamily: "var(--font-display)" }} className="text-[18px] font-semibold tracking-tight">WishKapital</span>
        </a>
        <nav className="hidden items-center gap-7 text-[13.5px] text-ink-muted lg:flex">
          <a href="#dash" className="hover:text-ink">Dashboard</a>
          <a href="#goals" className="hover:text-ink">Goals</a>
          <a href="#auto" className="hover:text-ink">Invest</a>
          <a href="#advisor" className="hover:text-ink">Advisors</a>
          <a href="#fees" className="hover:text-ink">Fees</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-[13px] text-ink-muted hover:text-ink md:inline">Sign in</a>
          <a href="#open" className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-1.5 text-[13px] font-semibold text-cream shadow-[0_0_18px_rgba(16,185,129,0.30)] hover:bg-emerald-2">
            Open an account
          </a>
        </div>
      </div>
    </header>
  );
}
