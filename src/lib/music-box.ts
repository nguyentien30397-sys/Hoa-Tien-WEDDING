/**
 * A small music-box synthesizer that plays an original waltz in F major,
 * written for this invitation. It runs entirely on the Web Audio API, so the
 * site ships no audio file and the music loops seamlessly.
 */

type Note = [midi: number | null, beats: number]

// 16 bars of 3/4. Each bar's melody adds up to 3 beats.
const MELODY: Note[][] = [
  [
    [72, 1.5],
    [69, 0.5],
    [72, 1],
  ],
  [
    [74, 2],
    [72, 1],
  ],
  [
    [70, 1],
    [69, 1],
    [67, 1],
  ],
  [
    [67, 2],
    [72, 1],
  ],
  [
    [77, 1.5],
    [76, 0.5],
    [74, 1],
  ],
  [
    [72, 2],
    [69, 1],
  ],
  [
    [74, 1],
    [72, 1],
    [70, 1],
  ],
  [[72, 3]],
  [
    [69, 1],
    [72, 1],
    [74, 1],
  ],
  [
    [77, 2],
    [74, 1],
  ],
  [
    [72, 1.5],
    [69, 0.5],
    [67, 1],
  ],
  [
    [67, 2],
    [69, 1],
  ],
  [
    [74, 1.5],
    [72, 0.5],
    [69, 1],
  ],
  [
    [70, 1],
    [74, 1],
    [72, 1],
  ],
  [
    [67, 2],
    [76, 1],
  ],
  [[77, 3]],
]

// Bass root plus two chord tones for the "oom-pah-pah" accompaniment.
const F: [number, number[]] = [41, [57, 60]]
const Dm: [number, number[]] = [38, [57, 62]]
const Bb: [number, number[]] = [46, [58, 62]]
const C: [number, number[]] = [48, [55, 64]]
const Am: [number, number[]] = [45, [57, 64]]
const CHORDS = [F, Dm, Bb, C, F, Am, Bb, C, Dm, Bb, F, C, Dm, Bb, C, F]

const BPM = 84
const BEAT = 60 / BPM
const BAR = BEAT * 3
const LOOKAHEAD = 0.25
const TICK_MS = 60

const freq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)

export class MusicBox {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private bus: GainNode | null = null
  private timer: number | null = null
  private nextBarTime = 0
  private bar = 0
  private loop = 0

  get isRunning() {
    return this.timer !== null
  }

  async start() {
    if (this.timer !== null) return
    if (!this.ctx) this.setup()
    const ctx = this.ctx!
    if (ctx.state === 'suspended') await ctx.resume()

    const now = ctx.currentTime
    this.master!.gain.cancelScheduledValues(now)
    this.master!.gain.setValueAtTime(this.master!.gain.value, now)
    this.master!.gain.linearRampToValueAtTime(0.55, now + 1.2)

    this.nextBarTime = now + 0.1
    this.timer = window.setInterval(() => this.schedule(), TICK_MS)
    this.schedule()
  }

  stop() {
    if (!this.ctx || this.timer === null) return
    window.clearInterval(this.timer)
    this.timer = null
    const now = this.ctx.currentTime
    const gain = this.master!.gain
    gain.cancelScheduledValues(now)
    gain.setValueAtTime(gain.value, now)
    gain.linearRampToValueAtTime(0, now + 0.6)
    // Restart from the top next time, after the fade-out finishes.
    window.setTimeout(() => {
      if (this.timer === null) {
        this.bar = 0
        this.loop = 0
        this.ctx?.suspend()
      }
    }, 800)
  }

  private setup() {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    const ctx = new Ctor()
    this.ctx = ctx

    this.master = ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(ctx.destination)

    // Dry bus plus a soft hall reverb built from a decaying noise impulse.
    this.bus = ctx.createGain()
    const dry = ctx.createGain()
    dry.gain.value = 0.8
    const wet = ctx.createGain()
    wet.gain.value = 0.45
    const reverb = ctx.createConvolver()
    reverb.buffer = this.impulse(ctx, 3.2)
    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 5200

    this.bus.connect(lowpass)
    lowpass.connect(dry).connect(this.master)
    lowpass.connect(reverb).connect(wet).connect(this.master)
  }

  private impulse(ctx: AudioContext, seconds: number) {
    const length = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6)
      }
    }
    return buffer
  }

  private schedule() {
    const ctx = this.ctx
    if (!ctx) return
    while (this.nextBarTime < ctx.currentTime + LOOKAHEAD) {
      this.scheduleBar(this.bar, this.nextBarTime)
      this.nextBarTime += BAR
      this.bar = (this.bar + 1) % MELODY.length
      if (this.bar === 0) this.loop++
    }
  }

  private scheduleBar(index: number, t0: number) {
    const [root, tones] = CHORDS[index]
    // Every other pass, lift the melody an octave for a twinkling variation.
    const lift = this.loop % 2 === 1 ? 12 : 0

    this.pluck(root, t0, 0.32, 2.8, 'bass')
    this.pluck(tones[0], t0 + BEAT, 0.12, 1.4)
    this.pluck(tones[1], t0 + BEAT, 0.1, 1.4)
    this.pluck(tones[0], t0 + BEAT * 2, 0.1, 1.4)
    this.pluck(tones[1], t0 + BEAT * 2, 0.08, 1.4)

    let t = t0
    for (const [midi, beats] of MELODY[index]) {
      if (midi !== null) {
        this.pluck(midi + lift, t, lift ? 0.2 : 0.26, 2.6 + beats * 0.4)
      }
      t += beats * BEAT
    }

    // A quiet chime on the downbeat of each phrase.
    if (index % 4 === 0) this.pluck(tones[1] + 24, t0, 0.05, 3.5)
  }

  private pluck(
    midi: number,
    when: number,
    velocity: number,
    decay: number,
    kind: 'bell' | 'bass' = 'bell',
  ) {
    const ctx = this.ctx!
    const f = freq(midi)
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, when)
    env.gain.linearRampToValueAtTime(velocity, when + 0.006)
    env.gain.exponentialRampToValueAtTime(0.0001, when + decay)
    env.connect(this.bus!)

    // Music-box timbre: a pure fundamental with quickly fading upper partials.
    const partials =
      kind === 'bass'
        ? [
            [1, 1],
            [2, 0.25],
          ]
        : [
            [1, 1],
            [2, 0.32],
            [3, 0.12],
            [5.04, 0.06],
          ]

    for (const [ratio, amp] of partials) {
      const osc = ctx.createOscillator()
      osc.type = kind === 'bass' ? 'triangle' : 'sine'
      osc.frequency.value = f * ratio
      const g = ctx.createGain()
      g.gain.setValueAtTime(amp, when)
      if (ratio > 1) {
        g.gain.exponentialRampToValueAtTime(
          Math.max(amp * 0.02, 0.0001),
          when + decay * 0.35,
        )
      }
      osc.connect(g).connect(env)
      osc.start(when)
      osc.stop(when + decay + 0.05)
    }
  }
}
