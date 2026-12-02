import { useCallback, useEffect, useRef, useState } from 'react'
import { publicAsset } from '@/lib/assets'
import { MusicBox } from '@/lib/music-box'
import { wedding } from '@/lib/wedding'

type Player = {
  play: () => Promise<void>
  pause: () => void
}

function createMusicBox(): Player {
  const box = new MusicBox()
  return { play: () => box.start(), pause: () => box.stop() }
}

/**
 * Plays `wedding.music.src` when set. If the file is missing or can't be
 * decoded, switches to the built-in music-box waltz so guests still hear
 * music. Autoplay refusals (NotAllowedError) are passed through unchanged.
 */
function createPlayer(src: string | null): Player {
  if (!src) return createMusicBox()

  const audio = new Audio(src)
  audio.loop = true
  audio.volume = 0.6
  let fallback: Player | null = null

  return {
    play: async () => {
      if (fallback) return fallback.play()
      try {
        await audio.play()
      } catch (error) {
        const blocked =
          error instanceof DOMException && error.name === 'NotAllowedError'
        if (blocked && !audio.error) throw error
        fallback = createMusicBox()
        await fallback.play()
      }
    },
    pause: () => (fallback ? fallback.pause() : audio.pause()),
  }
}

/**
 * Background music that only starts after a visitor interaction (browsers
 * block autoplay), pauses while the tab is hidden, and resumes on return.
 */
export function useBackgroundMusic() {
  const musicSrc = wedding.music.src ? publicAsset(wedding.music.src) : null
  const player = useRef<Player | null>(null)
  const [playing, setPlaying] = useState(false)
  const wantsMusic = useRef(false)
  const fileAvailable = useRef<boolean | null>(musicSrc ? null : false)

  // Check up front whether the song file exists, so a missing file falls back
  // to the music box inside the tap itself (Safari only starts audio there).
  useEffect(() => {
    if (!musicSrc) return
    const controller = new AbortController()
    fetch(musicSrc, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const type = res.headers.get('content-type') ?? ''
        fileAvailable.current = res.ok && !type.includes('text/html')
      })
      .catch(() => {
        if (!controller.signal.aborted) fileAvailable.current = false
      })
    return () => controller.abort()
  }, [musicSrc])

  const play = useCallback(async () => {
    player.current ??= createPlayer(
      fileAvailable.current === false ? null : musicSrc,
    )
    wantsMusic.current = true
    try {
      await player.current.play()
      setPlaying(true)
    } catch {
      wantsMusic.current = false
      setPlaying(false)
    }
  }, [musicSrc])

  const pause = useCallback(() => {
    wantsMusic.current = false
    player.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (wantsMusic.current) pause()
    else void play()
  }, [play, pause])

  useEffect(() => {
    const onVisibility = () => {
      if (!player.current || !wantsMusic.current) return
      if (document.hidden) {
        player.current.pause()
        setPlaying(false)
      } else {
        void player.current.play().then(() => setPlaying(true))
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      player.current?.pause()
    }
  }, [])

  return { playing, play, pause, toggle }
}
