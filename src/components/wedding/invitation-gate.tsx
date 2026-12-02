import { useEffect, useRef, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import { dateParts, wedding } from '@/lib/wedding'
import { cn } from '@/lib/utils'
import { HySeal } from './ornaments'

/**
 * Opening card shown on arrival. Tapping "Mở thiệp" both reveals the
 * invitation and starts the background music (browsers need a tap first).
 */
export function InvitationGate({
  onOpen,
}: {
  onOpen: (withMusic: boolean) => void
}) {
  const [state, setState] = useState<'closed' | 'opening' | 'gone'>('closed')
  const button = useRef<HTMLButtonElement>(null)
  const d = dateParts(wedding.date)

  useEffect(() => {
    button.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const open = (withMusic: boolean) => {
    onOpen(withMusic)
    setState('opening')
    document.body.style.overflow = ''
    window.setTimeout(() => setState('gone'), 1100)
  }

  if (state === 'gone') return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background paper-grain px-6 transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none',
        state === 'opening' && 'pointer-events-none scale-105 opacity-0',
      )}
    >
      <div className="pointer-events-none absolute inset-6 rounded-[2rem] border border-gold/40 sm:inset-10" />
      <div className="pointer-events-none absolute inset-8 rounded-[1.6rem] border border-gold/20 sm:inset-12" />

      <div className="relative flex max-w-md flex-col items-center text-center animate-rise">
        <HySeal className="size-20 text-4xl" />
        <p className="mt-8 text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
          Thiệp mời cưới
        </p>
        <p
          id="gate-title"
          className="mt-4 font-display text-5xl leading-tight text-primary sm:text-6xl"
        >
          {wedding.groom.name}
          <span className="block font-script text-4xl text-gold sm:text-5xl">
            &amp;
          </span>
          {wedding.bride.name}
        </p>
        <p className="mt-6 font-display text-xl tracking-[0.25em] text-foreground/80">
          {d.dd} · {d.mm} · {d.year}
        </p>

        <button
          ref={button}
          type="button"
          onClick={() => open(true)}
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground shadow-[0_12px_30px_-12px_oklch(0.47_0.15_27/0.8)] transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 active:translate-y-0 motion-reduce:transition-none"
        >
          <Music2 className="size-4 transition group-hover:rotate-12" />
          Mở thiệp
        </button>
        <button
          type="button"
          onClick={() => open(false)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <VolumeX className="size-3.5" />
          Xem thiệp không có nhạc
        </button>
      </div>
    </div>
  )
}
