import { Music, Pause } from 'lucide-react'
import { wedding } from '@/lib/wedding'
import { cn } from '@/lib/utils'

/** Floating play/pause control for the background music. */
export function MusicToggle({
  playing,
  onToggle,
}: {
  playing: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      title={`${wedding.music.title} — ${wedding.music.artist}`}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full border border-gold/50 bg-card/90 py-2 pr-4 pl-2 shadow-[0_10px_30px_-12px_oklch(0.3_0.05_40/0.45)] backdrop-blur transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 motion-reduce:transition-none sm:right-6 sm:bottom-6"
    >
      <span className="relative flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <span
          className={cn(
            'absolute inset-1 rounded-full border border-dashed border-primary-foreground/40',
            playing &&
              'animate-[slow-spin_6s_linear_infinite] motion-reduce:animate-none',
          )}
        />
        {playing ? <Pause className="size-4" /> : <Music className="size-4" />}
      </span>
      <span className="flex flex-col items-start text-left leading-tight">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {playing ? 'Đang phát' : 'Nhạc nền'}
        </span>
        <span className="flex items-end gap-0.5 pt-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn(
                'h-3 w-[3px] origin-bottom rounded-full bg-gold',
                playing
                  ? 'animate-[eq-bar_1s_ease-in-out_infinite] motion-reduce:animate-none'
                  : 'scale-y-[0.35]',
              )}
              style={{ animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </span>
      </span>
    </button>
  )
}
