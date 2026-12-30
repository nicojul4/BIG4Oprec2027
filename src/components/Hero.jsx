import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BIG4_EVENTS_DATA } from '../data/events'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ eventsData = BIG4_EVENTS_DATA }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-badge', {
        y: 22,
        opacity: 0,
        duration: 0.55,
      })
        .from(
          '.hero-line',
          {
            y: 48,
            opacity: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: 'back.out(1.2)',
          },
          '-=0.3'
        )
        .from(
          '.hero-video-card',
          {
            scale: 0.85,
            opacity: 0,
            rotation: -3,
            duration: 0.7,
            ease: 'back.out(1.5)',
          },
          '-=0.45'
        )
        .from(
          '.hero-sticker',
          {
            scale: 0,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: 'back.out(2)',
          },
          '-=0.5'
        )
        .from(
          '.hero-sub',
          {
            y: 20,
            opacity: 0,
            duration: 0.5,
          },
          '-=0.3'
        )
        .from(
          '.hero-cta',
          {
            y: 18,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
            clearProps: 'transform',
          },
          '-=0.25'
        )
        .from(
          '.hero-stat-card',
          {
            y: 24,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.25'
        )

      // Ambient continuous GSAP loops
      gsap.to('.cloud-left', {
        y: -12,
        x: 8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.cloud-right', {
        y: 10,
        x: -10,
        duration: 4.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.sticker-eyes', {
        rotation: 5,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.sticker-rainbow', {
        y: -8,
        rotation: 8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Smooth bidirectional scroll parallax when leaving / returning to Hero
      gsap.to('.hero-parallax-layer', {
        y: -60,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom 20%',
          scrub: 0.65,
        },
      })

      gsap.to('.cloud-left', {
        x: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })

      gsap.to('.cloud-right', {
        x: 70,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const totalEvents = eventsData.length
  let totalDivisions = 0
  let totalQuota = 0
  let totalRemaining = 0

  eventsData.forEach((ev) => {
    totalDivisions += ev.divisions.length
    ev.divisions.forEach((div) => {
      totalQuota += div.total
      totalRemaining += div.remaining
    })
  })

  const stats = [
    {
      label: 'Acara Besar Kampus',
      value: `${totalEvents} Acara`,
      icon: 'fa-star',
      bg: 'bg-lofty-blue text-navy',
    },
    {
      label: 'Total Pilihan Divisi',
      value: `${totalDivisions} Divisi`,
      icon: 'fa-layer-group',
      bg: 'bg-lofty-orange text-white',
    },
    {
      label: 'Kebutuhan Panitia',
      value: `${totalQuota} Orang`,
      icon: 'fa-users',
      bg: 'bg-lofty-pink text-navy',
    },
    {
      label: 'Sisa Kuota Terbuka',
      value: `${totalRemaining} Orang`,
      icon: 'fa-door-open',
      bg: 'bg-lofty-mint text-navy',
    },
  ]

  return (
    <section
      id="home"
      ref={heroRef}
      className="lofty-hero-bg relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Decorative Fluffy Cloud SVGs */}
      <svg
        className="cloud-left hidden sm:block absolute top-[28%] left-[9%] w-16 md:w-20 opacity-95 pointer-events-none"
        viewBox="0 0 120 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M24 58h72c12 0 22-8.5 22-19 0-9.6-8-17.6-18.3-18.8C95.4 8.7 84.5 2 72 2c-13.5 0-25 8.5-28.4 20.4C41 21.5 38.2 21 35.3 21 21.3 21 10 30.8 10 43c0 8.3 6.3 15 14 15Z"
          fill="#ffffff"
        />
      </svg>
      <svg
        className="cloud-right hidden sm:block absolute top-[24%] right-[11%] w-14 md:w-18 opacity-95 pointer-events-none"
        viewBox="0 0 120 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M24 58h72c12 0 22-8.5 22-19 0-9.6-8-17.6-18.3-18.8C95.4 8.7 84.5 2 72 2c-13.5 0-25 8.5-28.4 20.4C41 21.5 38.2 21 35.3 21 21.3 21 10 30.8 10 43c0 8.3 6.3 15 14 15Z"
          fill="#ffffff"
        />
      </svg>

      <div className="hero-parallax-layer max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-navy/70 border border-navy/15 dark:border-white/20 shadow-sm mb-5 sm:mb-7">
          <span className="w-2.5 h-2.5 rounded-full bg-lofty-mint animate-pulse" />
          <span className="text-xs sm:text-sm font-bold text-navy dark:text-white tracking-tight">
            Open Recruitment Mahasiswa Aktif
          </span>
          <span className="font-script text-lofty-orange text-lg sm:text-xl leading-none font-bold">
            2026!
          </span>
        </div>

        {/* Massive Stacked Display Typography */}
        <div className="relative flex flex-col items-center justify-center select-none mb-7 sm:mb-9">
          <h1 className="hero-line hero-wordmark text-[56px] min-[420px]:text-[70px] sm:text-[112px] md:text-[138px] lg:text-[176px] text-navy dark:text-white tracking-tight">
            WE RUN
          </h1>

          {/* Line 2 with Stickers */}
          <div className="relative inline-flex items-center justify-center max-w-full">
            {/* Sticker: Eyes */}
            <div
              className="hero-sticker sticker-eyes hidden sm:flex absolute -left-8 md:-left-12 lg:-left-16 top-1/2 -translate-y-1/2 -rotate-12 z-20 drop-shadow-md"
              aria-hidden="true"
            >
              <svg
                className="w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16"
                viewBox="0 0 80 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="24"
                  cy="32"
                  rx="18"
                  ry="25"
                  fill="#fff"
                  stroke="#030f2e"
                  strokeWidth="3.5"
                />
                <ellipse
                  cx="56"
                  cy="32"
                  rx="18"
                  ry="25"
                  fill="#fff"
                  stroke="#030f2e"
                  strokeWidth="3.5"
                />
                <ellipse cx="30" cy="35" rx="9" ry="13" fill="#529dff" />
                <ellipse cx="62" cy="35" rx="9" ry="13" fill="#529dff" />
                <ellipse cx="32" cy="36" rx="5.5" ry="8" fill="#030f2e" />
                <ellipse cx="64" cy="36" rx="5.5" ry="8" fill="#030f2e" />
                <circle cx="29" cy="31" r="2.6" fill="#fff" />
                <circle cx="61" cy="31" r="2.6" fill="#fff" />
              </svg>
            </div>

            <div className="hero-line hero-wordmark text-[56px] min-[420px]:text-[70px] sm:text-[112px] md:text-[138px] lg:text-[176px] text-navy dark:text-white tracking-tight">
              BIG 4 EVENTS
            </div>

            {/* Sticker: Rainbow Cloud */}
            <div
              className="hero-sticker sticker-rainbow hidden sm:flex absolute -right-8 md:-right-12 lg:-right-16 top-[45%] -translate-y-1/2 rotate-6 z-20 drop-shadow-md"
              aria-hidden="true"
            >
              <svg
                className="w-12 h-10 md:w-16 md:h-12 lg:w-18 lg:h-14"
                viewBox="0 0 96 68"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 48c0-16.6 13.4-30 30-30s30 13.4 30 30"
                  stroke="#ff7373"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M25 48c0-12.7 10.3-23 23-23s23 10.3 23 23"
                  stroke="#f8f47c"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M32 48c0-8.8 7.2-16 16-16s16 7.2 16 16"
                  stroke="#53c690"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M39 48c0-5 4-9 9-9s9 4 9 9"
                  stroke="#529dff"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 58h18c4 0 7-3 7-7s-3-7-7-7h-2c-1-4.5-5-8-9.5-8S10 39.5 9 44H9c-3.5 0-6.5 3-6.5 6.8S6 58 12 58Z"
                  fill="#fff"
                  stroke="#030f2e"
                  strokeWidth="2.5"
                />
                <path
                  d="M66 58h18c4 0 7-3 7-7s-3-7-7-7h-2c-1-4.5-5-8-9.5-8S64 39.5 63 44h0c-3.5 0-6.5 3-6.5 6.8S60 58 66 58Z"
                  fill="#fff"
                  stroke="#030f2e"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>

          {/* Line 3: Orange Word + User's Custom Video replacing the spotlight card */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mt-1 sm:mt-2 w-full">
            <span className="hero-line hero-wordmark text-[56px] min-[420px]:text-[70px] sm:text-[112px] md:text-[138px] lg:text-[176px] text-lofty-orange tracking-tight">
              PRADITA
            </span>

            <a
              href="#acara-big4"
              aria-label="Lihat Acara BIG 4"
              className="hero-video-card group relative w-full max-w-[290px] sm:max-w-none sm:w-[240px] md:w-[270px] lg:w-[300px] aspect-video rounded-[20px] bg-navy border-2 border-navy/20 dark:border-white/25 overflow-hidden shadow-[0_8px_0_#030f2e] dark:shadow-[0_8px_0_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-transform duration-300 shrink-0 block"
            >
              <video
                src="/hero-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </a>
          </div>
        </div>

        {/* Concise Description */}
        <p className="hero-sub text-lofty-muted dark:text-slate-300 font-medium text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
          Jadilah penggerak di balik empat panggung terbesar kampus:{' '}
          <strong className="text-navy dark:text-white">PKKMB</strong>,{' '}
          <strong className="text-navy dark:text-white">Pradita Champion</strong>,{' '}
          <strong className="text-navy dark:text-white">Pradita Awards</strong>, dan{' '}
          <strong className="text-navy dark:text-white">Prathentic</strong>. Cek
          kuota divisi dan daftarkan dirimu sekarang!
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
          <a
            href="#acara-big4"
            className="hero-cta lofty-cta-primary w-full sm:w-auto px-8 py-4 rounded-full bg-lofty-blue text-navy font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2.5"
          >
            <span>Pilih Acara & Daftar</span>
            <i className="fa-solid fa-arrow-down text-xs" />
          </a>
          <a
            href="#kuota-divisi"
            className="hero-cta w-full sm:w-auto px-7 py-4 rounded-full bg-white dark:bg-slate-800 border-2 border-navy/15 dark:border-white/20 text-navy dark:text-white font-bold text-sm sm:text-base hover:bg-lofty-surface dark:hover:bg-slate-700 transition-all inline-flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-magnifying-glass text-lofty-blue text-xs" />
            <span>Cek Kuota Divisi</span>
          </a>
        </div>

        {/* Dynamic Hero Stats */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="hero-stat-card bg-white/90 dark:bg-navy/85 backdrop-blur-md border-2 border-navy/10 dark:border-white/15 rounded-[20px] p-3.5 sm:p-4 text-left flex items-center gap-3 shadow-sm"
            >
              <div
                className={`w-10 h-10 rounded-xl ${stat.bg} border border-navy/15 flex items-center justify-center shrink-0`}
              >
                <i className={`fa-solid ${stat.icon} text-sm`} />
              </div>
              <div>
                <div className="font-black text-base sm:text-lg text-navy dark:text-white leading-tight">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs text-lofty-muted dark:text-slate-400 font-semibold">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
