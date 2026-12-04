import { createFileRoute } from '@tanstack/react-router'
import { CalendarPlus, Clock, MapPin } from 'lucide-react'
import {
  dateParts,
  mapsUrl,
  toVietnamDate,
  wedding,
  type Person,
  type WeddingEvent,
} from '@/lib/wedding'
import { InvitationGate } from '@/components/wedding/invitation-gate'
import { MusicToggle } from '@/components/wedding/music-toggle'
import { Countdown, WeddingCalendar } from '@/components/wedding/countdown'
import { Reveal } from '@/components/wedding/reveal'
import { HySeal, SectionLabel } from '@/components/wedding/ornaments'
import { PhotoAlbum } from '@/components/wedding/photo-album'
import { useBackgroundMusic } from '@/components/wedding/use-background-music'
import { publicAsset } from '@/lib/assets'

export const Route = createFileRoute('/')({
  component: Home,
})

const PENDING = 'Đang cập nhật'

function Home() {
  const music = useBackgroundMusic()

  return (
    <>
      <InvitationGate
        onOpen={(withMusic) => {
          if (withMusic) void music.play()
        }}
      />
      <main className="relative overflow-x-clip bg-background paper-grain">
        <Hero />
        <Invitation />
        <Couple />
        <Album />
        <SaveTheDate />
        <Events />
        <QrCodes />
        <Closing />
      </main>
      <MusicToggle playing={music.playing} onToggle={music.toggle} />
    </>
  )
}

const PETALS = [
  { left: '8%', delay: '0s', duration: '14s', drift: '60px', size: 10 },
  { left: '22%', delay: '4s', duration: '17s', drift: '-40px', size: 8 },
  { left: '41%', delay: '9s', duration: '15s', drift: '80px', size: 12 },
  { left: '63%', delay: '2s', duration: '19s', drift: '-70px', size: 9 },
  { left: '78%', delay: '7s', duration: '16s', drift: '50px', size: 11 },
  { left: '92%', delay: '11s', duration: '18s', drift: '-30px', size: 8 },
]

function Hero() {
  const d = dateParts(wedding.date)
  return (
    <section className="relative isolate flex min-h-[100svh] items-center px-4 pt-20 pb-24 sm:px-6">
      <img
        src={publicAsset('/img/hero-blossoms.png')}
        alt=""
        aria-hidden="true"
        className="hero-art pointer-events-none absolute -top-6 -right-16 -z-10 w-[min(92vw,760px)] opacity-60 mix-blend-multiply sm:-right-6 sm:opacity-90 animate-[drift_14s_ease-in-out_infinite] motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden"
      >
        {PETALS.map((p, i) => (
          <span
            key={i}
            className="absolute -top-4 rounded-[60%_0_60%_0] bg-blush/80"
            style={
              {
                left: p.left,
                width: p.size,
                height: p.size,
                animation: `petal-fall ${p.duration} linear ${p.delay} infinite`,
                '--petal-drift': p.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-content">
        <div className="max-w-2xl">
          <p
            className="animate-rise text-[0.7rem] font-medium uppercase tracking-[0.4em] text-gold"
            style={{ animationDelay: '0.1s' }}
          >
            Save the date · Lễ thành hôn
          </p>
          <h1
            className="mt-6 font-display text-[clamp(3.4rem,11vw,7.5rem)] leading-[0.92] font-medium text-primary"
            aria-label={`${wedding.groom.name} và ${wedding.bride.name}`}
          >
            <span
              className="block animate-rise"
              style={{ animationDelay: '0.25s' }}
            >
              {wedding.groom.name}
            </span>
            <span
              className="block animate-rise pl-[12%] font-script text-[0.62em] leading-[1.15] text-gold-foil"
              style={{ animationDelay: '0.4s' }}
            >
              &amp;
            </span>
            <span
              className="block animate-rise pl-[18%] italic"
              style={{ animationDelay: '0.55s' }}
            >
              {wedding.bride.name}
            </span>
          </h1>

          <div
            className="mt-12 flex animate-rise items-center gap-5 sm:gap-8"
            style={{ animationDelay: '0.75s' }}
          >
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {d.weekday}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {d.time}
              </p>
            </div>
            <div className="h-14 w-px bg-gold/60" />
            <p className="font-display text-6xl leading-none text-primary sm:text-7xl">
              {d.dd}
            </p>
            <div className="h-14 w-px bg-gold/60" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Tháng {d.mm}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {d.year}
              </p>
            </div>
          </div>
          {wedding.lunarDate && (
            <p className="mt-4 text-sm italic text-muted-foreground">
              {wedding.lunarDate}
            </p>
          )}
        </div>
      </div>

      <a
        href="#loi-moi"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-md text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
      >
        Kéo xuống
        <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </a>
    </section>
  )
}

function Invitation() {
  return (
    <section id="loi-moi" className="scroll-mt-8 px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="mx-auto flex max-w-reading flex-col items-center text-center">
        <HySeal className="size-16 text-3xl" />
        <p className="mt-10 font-display text-3xl leading-snug italic text-primary sm:text-4xl">
          “{wedding.verse}”
        </p>
        <div className="gold-rule my-10 w-40" />
        <p className="text-base leading-8 text-foreground/80 sm:text-lg sm:leading-9">
          {wedding.invitation}
        </p>
      </Reveal>
    </section>
  )
}

function FamilyCard({
  person,
  align,
}: {
  person: Person
  align: 'left' | 'right'
}) {
  return (
    <Reveal
      delay={align === 'right' ? 150 : 0}
      className={`flex flex-col ${align === 'right' ? 'md:items-start md:text-left' : 'md:items-end md:text-right'} items-center text-center`}
    >
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.35em] text-gold">
        {person.title}
      </p>
      <dl className="mt-5 space-y-1.5 text-sm text-muted-foreground">
        <div>
          <dt className="sr-only">Bố</dt>
          <dd>Ông {person.father ?? <Pending />}</dd>
        </div>
        <div>
          <dt className="sr-only">Mẹ</dt>
          <dd>Bà {person.mother ?? <Pending />}</dd>
        </div>
        <div>
          <dt className="sr-only">Quê quán</dt>
          <dd>
            {person.hometown ?? <Pending label="Địa chỉ đang cập nhật" />}
          </dd>
        </div>
      </dl>
      <div className="gold-rule my-8 w-32" />
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
        {person.role}
      </p>
      <h2 className="mt-2 font-display text-5xl text-primary sm:text-6xl">
        {person.name}
      </h2>
    </Reveal>
  )
}

function Pending({ label = PENDING }: { label?: string }) {
  return <span className="italic text-muted-foreground/70">{label}</span>
}

function Couple() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-content">
        <Reveal>
          <SectionLabel>Cô dâu &amp; Chú rể</SectionLabel>
        </Reveal>
        <div className="mt-16 grid items-center gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-10">
          <FamilyCard person={wedding.groom} align="left" />
          <span
            aria-hidden="true"
            className="text-center font-script text-7xl text-gold-foil md:text-8xl"
          >
            &amp;
          </span>
          <FamilyCard person={wedding.bride} align="right" />
        </div>
      </div>
    </section>
  )
}

function Album() {
  return (
    <section id="album" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-content">
        <Reveal>
          <SectionLabel>Album cưới</SectionLabel>
          <h2 className="mt-6 text-center font-display text-5xl text-primary sm:text-6xl">
            Khoảnh khắc yêu thương
          </h2>
        </Reveal>
        <PhotoAlbum />
      </div>
    </section>
  )
}

function SaveTheDate() {
  const d = dateParts(wedding.date)
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-content items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <SectionLabel>Ngày chung đôi</SectionLabel>
          <h2 className="mt-8 text-center font-display text-5xl leading-tight text-primary sm:text-6xl lg:text-left">
            {d.weekday}, ngày {d.dd}
            <span className="block italic text-foreground/70">
              tháng {d.mm} năm {d.year}
            </span>
          </h2>
          {wedding.lunarDate && (
            <p className="mt-4 text-center italic text-muted-foreground lg:text-left">
              {wedding.lunarDate}
            </p>
          )}
          <div className="mt-10">
            <Countdown />
          </div>
        </Reveal>
        <Reveal delay={150} className="mx-auto w-full max-w-sm">
          <WeddingCalendar />
        </Reveal>
      </div>
    </section>
  )
}

function calendarLink(event: WeddingEvent) {
  const start = toVietnamDate(event.startsAt)
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)
  const fmt = (date: Date) =>
    date
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.name} — ${wedding.groom.name} & ${wedding.bride.name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: [event.venue, event.address].filter(Boolean).join(', '),
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

function Events() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-content">
        <Reveal>
          <SectionLabel>Chương trình</SectionLabel>
          <h2 className="mt-6 text-center font-display text-5xl text-primary sm:text-6xl">
            Sự kiện cưới
          </h2>
        </Reveal>
        <ol className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {wedding.events.map((event, i) => {
            const t = dateParts(event.startsAt)
            return (
              <li key={event.id} className="flex">
                <Reveal
                  delay={i * 120}
                  className="group relative flex w-full flex-col rounded-3xl border border-gold/40 bg-card/80 p-7 transition-[border-color,box-shadow] hover:border-gold hover:shadow-[0_24px_50px_-30px_oklch(0.47_0.15_27/0.55)] motion-reduce:transition-none"
                >
                  <span className="font-display text-sm text-gold">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-primary">
                    {event.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {event.englishName}
                  </p>
                  <div className="gold-rule my-6" />
                  <div className="flex items-baseline gap-3">
                    <Clock className="size-4 shrink-0 translate-y-0.5 text-gold" />
                    <p>
                      <span className="font-display text-3xl text-foreground">
                        {t.time}
                      </span>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {t.weekday}, {t.dd}/{t.mm}/{t.year}
                      </span>
                    </p>
                  </div>
                  {event.note && (
                    <p className="mt-1 pl-7 text-sm text-muted-foreground">
                      {event.note}
                    </p>
                  )}
                  <div className="mt-4 flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">
                        {event.venue}
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        {event.address ?? (
                          <Pending label="Địa chỉ đang cập nhật" />
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {event.address && (
                      <a
                        href={mapsUrl(event.address)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                      >
                        <MapPin className="size-3.5" />
                        Chỉ đường
                      </a>
                    )}
                    <a
                      href={calendarLink(event)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                    >
                      <CalendarPlus className="size-3.5" />
                      Lưu vào lịch
                    </a>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
function QrCodes() {
  if (!wedding.qrCodes?.length) return null

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <Reveal>
        <h2 className="font-script text-4xl sm:text-5xl text-primary mb-8">
          Mừng cưới
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
          {wedding.qrCodes.map((qr, index) => (
            <div key={index} className="flex flex-col items-center">
              <img
                src={publicAsset(qr.src)}
                alt={qr.alt}
                loading="lazy"
                className="w-64 sm:w-72 h-auto rounded-2xl shadow-md border border-gold/20"
              />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
function Closing() {
  return (
    <section className="relative isolate mt-12 overflow-hidden">
      <img
        src={publicAsset('/img/lotus-pond.png')}
        alt="Đầm sen lúc bình minh với đôi hạc bay"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/55 to-background/0" />
      <Reveal className="mx-auto flex min-h-[80svh] max-w-reading flex-col items-center px-4 pt-24 pb-56 text-center sm:px-6">
        <p className="font-script text-5xl text-primary sm:text-6xl">
          Rất hân hạnh được đón tiếp
        </p>
        <p className="mt-6 max-w-md text-base leading-8 text-foreground/80">
          Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.
        </p>
        <p className="mt-10 font-display text-3xl text-primary">
          {wedding.groom.name}{' '}
          <span className="font-script text-gold">&amp;</span>{' '}
          {wedding.bride.name}
        </p>
      </Reveal>
      <footer className="absolute inset-x-0 bottom-0 flex justify-center pb-6">
        <p className="rounded-full bg-background/75 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.3em] text-foreground/75 backdrop-blur">
          Made with love · {dateParts(wedding.date).year}
        </p>
      </footer>
    </section>
  )
}
