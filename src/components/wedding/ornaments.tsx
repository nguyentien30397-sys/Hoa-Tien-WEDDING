/** The red "song hỷ" (double happiness) seal used across the invitation. */
export function HySeal({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full bg-primary font-display text-primary-foreground shadow-[0_6px_20px_-8px_oklch(0.47_0.15_27/0.7)] ring-1 ring-gold/60 ring-offset-2 ring-offset-background ${className}`}
    >
      囍
    </span>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-gold">
      <span className="h-px w-8 bg-gold/70" />
      {children}
      <span className="h-px w-8 bg-gold/70" />
    </p>
  )
}
