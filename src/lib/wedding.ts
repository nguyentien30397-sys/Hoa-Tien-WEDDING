/**
 * All wedding details live here. Edit this file to update the names, date,
 * families, events, and background music shown on the invitation.
 *
 * Fields set to `TBA` render as "Đang cập nhật" (being updated) on the page.
 */

export const TBA = null

export type Person = {
  name: string
  role: string
  title: string
  father: string | null
  mother: string | null
  hometown: string | null
}

export type WeddingEvent = {
  id: string
  name: string
  englishName: string
  /** Local date-time in Vietnam (UTC+7), ISO format without offset. */
  startsAt: string
  venue: string
  address: string | null
  note?: string
}

export type Wedding = {
  groom: Person
  bride: Person
  date: string
  lunarDate: string | null
  verse: string
  invitation: string
  events: WeddingEvent[]
  music: { src: string | null; title: string; artist: string }
  /** Wedding photos for the album section, in display order. */
  photos: WeddingPhoto[]
}

export type WeddingPhoto = {
  /** Path to an image in /public, e.g. '/img/album/anh-01.jpg'. */
  src: string
  /** Short description of the photo, read by screen readers. */
  alt: string
}

export const wedding: Wedding = {
  groom: {
    name: 'Nguyễn Tiến',
    role: 'Chú rể',
    title: 'Nhà trai',
    father: 'Nguyễn Văn Mấm',
    mother: 'Phạm Thị Chim',
    hometown: 'Thôn Cổ Chất - Xã Ninh Giang - Tỉnh Ninh Bình',
  },
  bride: {
    name: 'Phương Hoa',
    role: 'Cô dâu',
    title: 'Nhà gái',
    father: 'Nguyễn Văn Phiệu',
    mother: 'Nguyễn Thị Lan',
    hometown: 'Thôn Đình Cựu - Xã Cổ Lễ - Tỉnh Ninh Bình',
  },

  /** Main wedding day — drives the hero date, calendar, and countdown. */
  date: '2026-12-27T15:00:00',
  /** Lunar date line shown under the solar date. */
  lunarDate: 'Tức ngày 19 tháng 11 năm Bính Ngọ',

  verse: 'Trăm năm tình viên mãn — Bạc đầu nghĩa phu thê',
  invitation:
    'Hai trái tim cùng chung một nhịp, hai gia đình cùng chung một niềm vui. Chúng mình trân trọng kính mời bạn đến chung vui và chứng kiến khoảnh khắc thiêng liêng nhất của cuộc đời chúng mình.',

  events: [
    {
      id: 'vu-quy',
      name: 'Lễ Vu Quy',
      englishName: 'Tea ceremony · Bride’s family',
      startsAt: '2026-12-26T14:00:00',
      venue: 'Tư gia nhà gái',
      address: 'Thôn Đình Cựu - Xã Cổ Lễ - Tỉnh Ninh Bình',
    },
    {
      id: 'thanh-hon',
      name: 'Lễ Thành Hôn',
      englishName: 'Wedding ceremony · Groom’s family',
      startsAt: '2026-12-27T15:00:00',
      venue: 'Tư gia nhà trai',
      address: 'Thôn Cổ Chất - Xã Ninh Giang - Tỉnh Ninh Bình',
    },
  ],

  music: {
    /** Path to the wedding song stored in `public/music/`. */
    src: '/music/một đời.mp3',
    title: 'Một Đời',
    artist: '14 Casper & Bon Nghiêm',
  },

  photos: [
    {
      src: '/img/album/Anh1.jpg',
      alt: 'Khoảnh khắc cô dâu chú rể trong ngày vui',
    },
    {
      src: '/img/album/Anh2.jpg',
      alt: 'Khoảnh khắc kỷ niệm của cô dâu và chú rể',
    },
    {
      src: '/img/album/Anh3.jpg',
      alt: 'Cô dâu và chú rể cùng gia đình',
    },
    {
      src: '/img/album/Anh4.jpg',
      alt: 'Khoảnh khắc hạnh phúc trong lễ cưới',
    },
    {
      src: '/img/album/Anh5.jpg',
      alt: 'Ảnh cưới của cô dâu và chú rể',
    },
    {
      src: '/img/album/Anh6.jpg',
      alt: 'Khoảnh khắc tình yêu đẹp nhất',
    },
     {
      src: '/img/album/Anh7.jpg',
      alt: 'Khoảnh khắc tình yêu đẹp nhất',
    },
  ],
}
 qrCodes: [
    {
      title: 'QR của chú rể',
      src: '/img/qr-chu-re.jpg',
      alt: 'Mã QR mừng cưới chú rể',
    },
    {
      title: 'QR của cô dâu',
      src: '/img/qr-co-dau.jpg',
      alt: 'Mã QR mừng cưới cô dâu',
    },
  ],
const VN_OFFSET = '+07:00'

/** Parses a wedding date-time string as Vietnam local time. */
export function toVietnamDate(localIso: string) {
  return new Date(localIso + VN_OFFSET)
}

const WEEKDAYS = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
]

/** Splits a local ISO string into display parts without timezone drift. */
export function dateParts(localIso: string) {
  const [datePart, timePart = '00:00'] = localIso.split('T')
  const [year, month, day] = datePart.split('-').map(Number)
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  return {
    year,
    month,
    day,
    weekday: WEEKDAYS[weekday],
    weekdayIndex: weekday,
    time: timePart.slice(0, 5),
    dd: String(day).padStart(2, '0'),
    mm: String(month).padStart(2, '0'),
  }
}

export function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}
