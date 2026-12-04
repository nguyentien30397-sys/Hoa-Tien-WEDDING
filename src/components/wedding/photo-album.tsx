import { useState } from 'react'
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
import { cn } from '@/lib/utils'

/** Placeholder frames shown until photos are added in `wedding.photos`. */
const PLACEHOLDER_COUNT = 6

/** The first tile is large; the rest fill a 3-column grid around it. */
const tileClass = (index: number) =>
  cn(
    'relative overflow-hidden rounded-2xl',
    index === 0
      ? 'col-span-2 aspect-[4/5] sm:row-span-2 sm:aspect-auto'
      : 'aspect-[3/4]',
  )

export function PhotoAlbum() {
  const photos = wedding.photos
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.length === 0
          ? Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
              <li key={i} className={tileClass(i)}>
                <Reveal
                  delay={i * 80}
                  className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gold/60 bg-card/60 p-4 text-center"
                >
                  <ImageIcon
                    aria-hidden="true"
                    className={cn(
                      'text-gold/70',
                      i === 0 ? 'size-10' : 'size-6',
                    )}
                  />
                  {i === 0 && (
                    <p className="max-w-[14rem] text-sm italic text-muted-foreground">
                      Ảnh cưới đang được cập nhật
                    </p>
                  )}
                </Reveal>
              </li>
            ))
          : photos.map((photo, i) => (
              <li key={photo.src} className={tileClass(i)}>
                <Reveal delay={(i % 6) * 80} className="h-full w-full">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`Xem ảnh lớn: ${photo.alt}`}
                    className="group block h-full w-full overflow-hidden rounded-2xl ring-1 ring-gold/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                  >
                    <AlbumImage
                      photo={photo}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </button>
                </Reveal>
              </li>
            ))}
      </ul>

      {photos.length === 0 && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Những khoảnh khắc đẹp nhất của chúng mình sẽ sớm được gửi đến bạn.
        </p>
      )}

      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </>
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
