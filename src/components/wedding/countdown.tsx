import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { dateParts, toVietnamDate, wedding } from '@/lib/wedding'
import { cn } from '@/lib/utils'

function remaining(target: number) {
  const diff = Math.max(0, target - Date.now())
  return {
    done: diff === 0,
    units: [
      { label: 'Ngày', value: Math.floor(diff / 86_400_000) },
      { label: 'Giờ', value: Math.floor(diff / 3_600_000) % 24 },
      { label: 'Phút', value: Math.floor(diff / 60_000) % 60 },
      { label: 'Giây', value: Math.floor(diff / 1000) % 60 },
    ],
  }
}

export function Countdown() {
  const target = toVietnamDate(wedding.date).getTime()
  const [time, setTime] = useState<ReturnType<typeof remaining> | null>(null)

  useEffect(() => {
    const tick = () => setTime(remaining(target))
    const first = window.setTimeout(tick, 0)
    const id = window.setInterval(tick, 1000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [target])

  if (time?.done) {
    return (
      <p className="font-display text-3xl italic text-primary">
        Hôm nay là ngày vui của chúng mình! Giờ thì ăn cưới cho trọn nhé! 🥂
      </p>
    )
  }

  const units = time?.units ?? [
    { label: 'Ngày', value: null },
    { label: 'Giờ', value: null },
    { label: 'Phút', value: null },
    { label: 'Giây', value: null },
  ]

  return (
    <div className="space-y-5">
      <p className="text-center text-sm italic text-primary/80 lg:text-left">
        Còn một chút nữa là cô dâu chú rể chính thức “dính nhau trọn đời” rồi! 💕
      </p>
      <div
        className="grid grid-cols-4 gap-2 sm:gap-4"
        role="timer"
        aria-label="Thời gian còn lại đến ngày cưới"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center rounded-2xl border border-gold/40 bg-card/70 px-2 py-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:px-5 sm:py-5"
          >
            <span
              key={`${unit.label}-${unit.value}`}
              className={cn(
                'font-display text-4xl tabular-nums text-primary sm:text-5xl',
                unit.value === null
                  ? 'animate-pulse text-primary/30'
                  : 'animate-[rise-in_0.45s_ease-out]',
              )}
            >
              {unit.value === null ? '--' : String(unit.value).padStart(2, '0')}
            </span>
            <span className="mt-1 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-center lg:justify-start">
        <span
          aria-label="Thiệp xác nhận tham dự mang tính trang trí, không gửi phản hồi"
          className="inline-flex cursor-default items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-5 py-3 text-sm font-medium text-primary shadow-sm"
        >
          <CheckCircle2 className="size-4" aria-hidden="true" />
          Xác nhận tham dự
          <span aria-hidden="true">♡</span>
        </span>
      </div>
      <p className="text-center text-xs italic text-muted-foreground lg:text-left">
        (Nút xinh xinh cho thiệp thêm vui — không cần bấm đâu nhé!)
      </p>
    </div>
  )
}

const WEEK_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

export function WeddingCalendar() {
  const d = dateParts(wedding.date)
  const firstWeekday = new Date(Date.UTC(d.year, d.month - 1, 1)).getUTCDay()
  const offset = (firstWeekday + 6) % 7
  const daysInMonth = new Date(Date.UTC(d.year, d.month, 0)).getUTCDate()
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  return (
    <div className="rounded-3xl border border-gold/40 bg-card/80 p-6 shadow-[0_20px_50px_-30px_oklch(0.3_0.05_40/0.5)] sm:p-8">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-2xl text-primary">Tháng {d.month}</p>
        <p className="font-display text-lg text-muted-foreground">{d.year}</p>
      </div>
      <div className="gold-rule my-4" />
      <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
        {WEEK_HEADERS.map((header) => (
          <span
            key={header}
            className="pb-1 text-[0.65rem] font-medium uppercase tracking-widest text-gold"
          >
            {header}
          </span>
        ))}
        {cells.map((day, i) =>
          day === d.day ? (
            <span
              key={i}
              className="relative mx-auto flex size-9 items-center justify-center font-semibold text-primary-foreground"
              aria-label={`Ngày cưới: ${day} tháng ${d.month}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="absolute inset-0 size-9 fill-primary"
                aria-hidden="true"
              >
                <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.2 4.5 6.9 4.5c2.1 0 3.6 1.1 5.1 3 1.5-1.9 3-3 5.1-3 3.7 0 6 3.7 4.5 7.2C19.5 16.4 12 21 12 21z" />
              </svg>
              <span className="relative text-xs">{day}</span>
            </span>
          ) : (
            <span
              key={i}
              className="flex size-9 items-center justify-center justify-self-center text-foreground/70"
            >
              {day ?? ''}
            </span>
          ),
        )}
      </div>
    </div>
  )
}
