import { useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ImageIcon,
  Pause,
  Play,
} from 'lucide-react'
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
const AUTOPLAY_MS = 4000

const newAlbumPhotos: WeddingPhoto[] = [
  {
    src: '/img/album/photobot1.jpg',
    alt: 'Khoảnh khắc đáng nhớ trong album cưới',
  },
  {
    src: '/img/album/photobot2.jpg',
    alt: 'Một khoảnh khắc yêu thương của cô dâu và chú rể',
  },
]

const photoCaptions = [
  'Giữa muôn người, chúng mình tìm thấy nhau và chọn nắm tay nhau qua những chặng đường.',
  'Yêu thương không chỉ là lời hứa, mà còn là những dịu dàng dành cho nhau mỗi ngày.',
  'Niềm vui hôm nay được vun đầy bởi tình yêu thương và sự chúc phúc của gia đình.',
  'Một ngày đáng nhớ, nơi hai tiếng “đồng ý” mở ra hành trình chung đôi.',
  'Từ hôm nay, mọi bình yên và ước mơ đều có một người cùng sẻ chia.',
  'Cảm ơn bạn đã hiện diện, để ngày vui của chúng mình thêm trọn vẹn.',
  'Từng khoảnh khắc bên nhau góp thành câu chuyện tình yêu của chúng mình.',
  'Mong chặng đường phía trước luôn đầy ắp tiếng cười, yêu thương và bình yên.',
]

export function PhotoAlbum() {
  const photos = [...wedding.photos, ...newAlbumPhotos]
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
    <div className="mt-16">
      <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-card/60 p-2 shadow-[0_24px_70px_-35px_oklch(0.4_0.12_27/0.55)] sm:p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted sm:aspect-[16/10]">
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpen(photoIndex)}
              aria-label={`Xem ảnh lớn: ${photo.alt}`}
              aria-hidden={photoIndex !== index}
              tabIndex={photoIndex === index ? 0 : -1}
              className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                photoIndex === index
                  ? 'z-10 opacity-100'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <AlbumImage
                photo={photo}
                className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out motion-reduce:transition-none ${
                  photoIndex === index ? 'scale-105' : 'scale-100'
                }`}
              />
            </button>
          ))}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pb-8 pt-28 text-left text-white sm:px-12 sm:pb-12">
            {photos.map((photo, photoIndex) => (
              <div
                key={photo.src}
                aria-hidden={photoIndex !== index}
                className={`absolute inset-x-6 bottom-8 transition-all duration-700 sm:inset-x-12 sm:bottom-12 ${
                  photoIndex === index
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-3 opacity-0'
                }`}
              >
                <Heart
                  aria-hidden="true"
                  className="mb-3 size-5 fill-current text-rose-200"
                />
                <p className="max-w-2xl font-display text-xl leading-relaxed drop-shadow sm:text-3xl">
                  {photoCaptions[photoIndex] ?? photo.alt}
                </p>
                <p className="mt-3 text-xs tracking-[0.25em] text-white/75">
                  {String(photoIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </p>
              </div>
            ))}
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Ảnh trước"
                className="absolute left-4 top-1/2 z-30 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/30 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/80 sm:left-6"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Ảnh tiếp theo"
                className="absolute right-4 top-1/2 z-30 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/30 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/80 sm:right-6"
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((current) => !current)}
                aria-label={paused ? 'Tiếp tục tự động chuyển ảnh' : 'Tạm dừng tự động chuyển ảnh'}
                aria-pressed={paused}
                className="absolute right-4 top-4 z-30 inline-flex size-10 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white shadow-lg backdrop-blur transition hover:bg-black/60 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/80 sm:right-6 sm:top-6"
              >
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
            </>
          )}
        </div>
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
      loading="eager"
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
