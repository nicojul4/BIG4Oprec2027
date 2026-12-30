import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FLIPBOOK_FRAMES = [
  {
    tag: '01 / 04',
    title: 'PKKMB',
    subtitle: 'Orientasi Mahasiswa Baru',
    bg: '#529dff',
    text: '#030f2e',
    accent: '#f8f47c',
    rotate: '-3deg',
    icon: 'fa-compass',
  },
  {
    tag: '02 / 04',
    title: 'CHAMPION',
    subtitle: 'Sports & E-Sports Tournament',
    bg: '#ff742e',
    text: '#ffffff',
    accent: '#030f2e',
    rotate: '3deg',
    icon: 'fa-trophy',
  },
  {
    tag: '03 / 04',
    title: 'AWARDS',
    subtitle: 'Night of Appreciation',
    bg: '#f8f47c',
    text: '#030f2e',
    accent: '#ff742e',
    rotate: '-2deg',
    icon: 'fa-award',
  },
  {
    tag: '04 / 04',
    title: 'PRATHENTIC',
    subtitle: 'Art, Culture & Music Festival',
    bg: '#e5a0fa',
    text: '#030f2e',
    accent: '#53c690',
    rotate: '2deg',
    icon: 'fa-masks-theater',
  },
]

export default function FlipbookPreloader({ onComplete }) {
  const overlayRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  const [frameIndex, setFrameIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const counter = { val: 0 }
    const stepTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLIPBOOK_FRAMES.length)
    }, 340)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearInterval(stepTimer)
          document.body.style.overflow = prevOverflow
          setHidden(true)
          requestAnimationFrame(() => ScrollTrigger.refresh())
          onCompleteRef.current?.()
        },
      })

      tl.to(counter, {
        val: 100,
        duration: 1.55,
        ease: 'power2.inOut',
        onUpdate: () => setProgress(Math.round(counter.val)),
      })
        .to(
          '.preloader-card',
          {
            scale: 0.9,
            y: -24,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
          },
          '+=0.1'
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: 'power4.inOut',
          },
          '-=0.1'
        )
    }, overlayRef)

    return () => {
      clearInterval(stepTimer)
      document.body.style.overflow = prevOverflow
      ctx.revert()
    }
  }, [])

  if (hidden) return null

  const frame = FLIPBOOK_FRAMES[frameIndex]

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Memuat BIG 4 Campus Events"
      className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center px-6 overflow-hidden select-none"
    >
      {/* Subtle Comic Halftone Dots */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top Logos Pill */}
      <div className="relative z-10 inline-flex items-center gap-3 bg-white rounded-full px-5 py-2.5 shadow-lg mb-8 border-2 border-navy">
        <img
          src="/logo-bem.png"
          alt="BEM Pradita University"
          className="h-7 w-auto object-contain"
        />
        <span className="w-px h-5 bg-navy/15" aria-hidden="true" />
        <img
          src="/logo-aksara.png"
          alt="AKSARA"
          className="h-7 w-auto object-contain"
        />
      </div>

      {/* Flipbook Stacked Comic Deck */}
      <div className="preloader-card relative w-full max-w-[360px] h-[230px] sm:h-[250px] flex items-center justify-center">
        {/* Back Offset Card Layers */}
        <div
          className="absolute inset-0 rounded-[28px] border-[3px] border-white/25 bg-[#53c690] translate-x-3 translate-y-3 rotate-6"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 rounded-[28px] border-[3px] border-white/30 bg-[#f8f47c] -translate-x-2.5 translate-y-2 -rotate-6"
          aria-hidden="true"
        />

        {/* Active Flipbook Card */}
        <div
          key={frame.title}
          className="relative w-full h-full rounded-[28px] border-[3px] border-white shadow-[0_14px_0_rgba(0,0,0,0.35)] flex flex-col justify-between p-6 transition-colors duration-150"
          style={{
            backgroundColor: frame.bg,
            color: frame.text,
            transform: `rotate(${frame.rotate})`,
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono text-xs font-bold px-3 py-1 rounded-full border-2 border-current/25"
              style={{
                backgroundColor: frame.accent,
                color: frame.accent === '#030f2e' ? '#ffffff' : '#030f2e',
              }}
            >
              {frame.tag}
            </span>
            <i className={`fa-solid ${frame.icon} text-2xl opacity-90`} />
          </div>

          <div className="text-center">
            <div className="hero-wordmark text-[42px] min-[420px]:text-[52px] sm:text-[64px] leading-[0.82] tracking-tight">
              {frame.title}
            </div>
            <p className="text-xs sm:text-sm font-bold opacity-85 mt-2">
              {frame.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono font-bold opacity-75">
            <span>BIG 4 EVENTS</span>
            <span>2027</span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar & Counter */}
      <div className="relative z-10 w-full max-w-[360px] mt-10">
        <div className="flex items-baseline justify-between mb-2">
          <span className="font-script text-lofty-yellow text-2xl font-bold leading-none">
            loading big 4...
          </span>
          <span className="hero-wordmark text-3xl text-white leading-none tabular-nums">
            {progress}%
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-white/15 border border-white/25 overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-lofty-yellow transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
