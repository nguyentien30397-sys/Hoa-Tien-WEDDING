import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { publicAsset } from '@/lib/assets'
import { wedding, type WeddingPhoto } from '@/lib/wedding'
import { Reveal } from '@/components/wedding/reveal'

const PLACEHOLDER_COUNT = 6
const AUTOPLAY_MS = 3500

export function PhotoAlbum() {
  const photos = wedding.photos
  const [open, setOpen] = useState<number | null>(null)

  if (photos.length === 0) {
    return (
      <>
        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
            <li
              key={i}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Reveal
                delay={i * 80}
                className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gold/60 bg-card/60 p-4 text-center"
              >
                <ImageIcon
                  aria-hidden="true"
                  className={i === 0 ? 'size-10 text-gold/70' : 'size-6 text-gold/70'}
                />
                {i === 0 && (
                  <p className="max-w-[14rem] text-sm italic text-muted-foreground">
                    Ảnh cưới đang được cập nhật
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Những khoảnh khắc đẹp nhất của chúng mình sẽ sớm được gửi đến bạn.
        </p>
      </>
    )
  }

  return (
    <>
      <Carousel photos={photos} onOpen={setOpen} />
      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </>
  )
}

function Carousel({
  photos,
  onOpen,
}: {
  photos: WeddingPhoto[]
  onOpen: (index: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || photos.length < 2) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % photos.length)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(timer)
  }, [paused, photos.length])

  const step = (delta: number) => {
    setIndex((current) => (current + delta + photos.length) % photos.length)
  }

  return (
    <div
      className="group/carousel mt-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-card/60 p-2 sm:p-3">
        <div
          className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpen(photoIndex)}
              aria-label={`Xem ảnh lớn: ${photo.alt}`}
              className="aspect-[4/5] min-w-full overflow-hidden rounded-2xl sm:aspect-[16/10]"
            >
              <AlbumImage
                photo={photo}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
              />
            </button>
          ))}
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Ảnh trước"
              className="absolute left-5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-background/85 text-foreground shadow-lg backdrop-blur transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-background/85 text-foreground shadow-lg backdrop-blur transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="mt-5 flex justify-center gap-2" aria-label="Chọn ảnh">
          {photos.map((photo, dotIndex) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(dotIndex)}
              aria-label={`Chuyển đến ảnh ${dotIndex + 1}`}
              aria-current={dotIndex === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${
                dotIndex === index
                  ? 'w-8 bg-primary'
                  : 'w-2.5 bg-gold/50 hover:bg-gold'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function AlbumImage({
  photo,
  className,
}: {
  photo: WeddingPhoto
  className?: string
}) {
  return (
    <img
      src={publicAsset(photo.src)}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

function Lightbox({
  photos,
  index,
  onChange,
}: {
  photos: WeddingPhoto[]
  index: number | null
  onChange: (index: number | null) => void
}) {
  const photo = index === null ? null : photos[index]
  const step = (delta: number) => {
    if (index === null) return
    onChange((index + delta + photos.length) % photos.length)
  }

  return (
    <Dialog
      open={photo !== null}
      onOpenChange={(next) => !next && onChange(null)}
    >
      <DialogContent
        className="max-w-[calc(100%-1.5rem)] gap-3 border-gold/40 bg-card p-3 sm:max-w-4xl sm:p-4"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        <DialogTitle className="sr-only">Album ảnh cưới</DialogTitle>
        <DialogDescription className="sr-only">
          {photo ? `Ảnh ${index! + 1} trên ${photos.length}: ${photo.alt}` : ''}
        </DialogDescription>
        {photo && (
          <img
            src={publicAsset(photo.src)}
            alt={photo.alt}
            className="max-h-[78svh] w-full rounded-lg object-contain"
          />
        )}
        {photos.length > 1 && (
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Ảnh trước"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gold/60 text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="text-xs tracking-[0.2em] text-muted-foreground">
              {index! + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Ảnh tiếp theo"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gold/60 text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
