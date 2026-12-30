import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TIMELINE_STEPS } from '../data/events'

gsap.registerPlugin(ScrollTrigger)

/**
 * 7 alternating scalloped cloud domes matching the Lofty Lab "WHY US?" section.
 * Seamless `#529dff` fill with a crisp `#030f2e` stroke along the rounded tops only.
 */
function CloudEdgeTop() {
  const domes = [
    { x: 0, w: 180, topY: 56 },
    { x: 180, w: 230, topY: 8 },
    { x: 410, w: 180, topY: 64 },
    { x: 590, w: 260, topY: 6 },
    { x: 850, w: 180, topY: 64 },
    { x: 1030, w: 230, topY: 8 },
    { x: 1260, w: 180, topY: 56 },
  ]

  return (
    <svg
      viewBox="0 0 1440 172"
      preserveAspectRatio="none"
      className="block w-full h-[90px] sm:h-[130px] md:h-[168px] overflow-visible"
      aria-hidden="true"
    >
      {/* Solid blue base overlap extending downward so scrub motion never shows a gap */}
      <rect x="0" y="162" width="1440" height="64" fill="#529dff" />
      {domes.map((d, i) => {
        const rx = d.w / 2
        const cy = 168
        const ry = Math.max(40, cy - d.topY)
        const dPath = `M ${d.x} ${cy} L ${d.x} ${d.topY + ry * 0.52} Q ${d.x} ${d.topY} ${
          d.x + rx
        } ${d.topY} Q ${d.x + d.w} ${d.topY} ${d.x + d.w} ${
          d.topY + ry * 0.52
        } L ${d.x + d.w} ${cy}`

        return (
          <g key={i}>
            <path d={`${dPath} Z`} fill="#529dff" />
            <path
              d={dPath}
              fill="none"
              stroke="#030f2e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )
      })}
    </svg>
  )
}

function CloudEdgeBottom() {
  const domes = [
    { x: 0, w: 180, botY: 116 },
    { x: 180, w: 230, botY: 164 },
    { x: 410, w: 180, botY: 108 },
    { x: 590, w: 260, botY: 166 },
    { x: 850, w: 180, botY: 108 },
    { x: 1030, w: 230, botY: 164 },
    { x: 1260, w: 180, botY: 116 },
  ]

  return (
    <svg
      viewBox="0 0 1440 172"
      preserveAspectRatio="none"
      className="block w-full h-[90px] sm:h-[130px] md:h-[168px] overflow-visible"
      aria-hidden="true"
    >
      {/* Solid blue top overlap extending upward so scrub motion never shows a gap */}
      <rect x="0" y="-56" width="1440" height="66" fill="#529dff" />
      {domes.map((d, i) => {
        const rx = d.w / 2
        const cy = 4
        const ry = Math.max(40, d.botY - cy)
        const dPath = `M ${d.x} ${cy} L ${d.x} ${d.botY - ry * 0.52} Q ${d.x} ${d.botY} ${
          d.x + rx
        } ${d.botY} Q ${d.x + d.w} ${d.botY} ${d.x + d.w} ${
          d.botY - ry * 0.52
        } L ${d.x + d.w} ${cy}`

        return (
          <g key={i}>
            <path d={`${dPath} Z`} fill="#529dff" />
            <path
              d={dPath}
              fill="none"
              stroke="#030f2e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )
      })}
    </svg>
  )
}

export default function TimelineSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth scrub parallax: top cloud rises smoothly to overlap the section above
      gsap.fromTo(
        '.timeline-cloud-top',
        { y: 42 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'top 25%',
            scrub: 0.7,
          },
        }
      )

      // Smooth scrub exit: bottom cloud glides smoothly into the FAQ section below
      gsap.fromTo(
        '.timeline-cloud-bottom',
        { y: -14 },
        {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'bottom 85%',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      )

      // Header & card entrances/exits (smooth on scroll down & back up)
      gsap.fromTo(
        '.timeline-header',
        { y: 36, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.timeline-body',
            start: 'top 90%',
            toggleActions: 'play none play reverse',
          },
        }
      )

      gsap.fromTo(
        '.timeline-card',
        {
          y: 42,
          opacity: 0,
          scale: 0.9,
          rotate: (i) => (i % 2 === 0 ? -3 : 3),
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.58,
          stagger: 0.08,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.timeline-grid',
            start: 'top 92%',
            toggleActions: 'play none play reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative z-20 -mt-12 sm:-mt-20 md:-mt-24 -mb-12 sm:-mb-20 md:-mb-24 pointer-events-none"
    >
      {/* Top Scalloped Cloud Edge (overlaps previous section on scroll) */}
      <div className="timeline-cloud-top relative z-20 pointer-events-none -mb-[2px]">
        <CloudEdgeTop />
      </div>

      {/* Main Vibrant Blue Cloud Body */}
      <div className="timeline-body relative z-10 bg-[#529dff] py-16 sm:py-20 md:py-24 pointer-events-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="timeline-header text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="font-script text-white text-2xl sm:text-3xl font-bold block mb-1">
              Linimasa Seleksi
            </span>
            <h2 className="hero-wordmark text-[56px] sm:text-[88px] md:text-[104px] text-navy mb-3 leading-[0.84]">
              ALUR & JADWAL
            </h2>
            <p className="text-navy/85 text-sm sm:text-base font-semibold">
              Pastikan kamu mencatat tanggal penting berikut agar tidak terlewat
              tahapan seleksi kepanitiaan BIG 4.
            </p>
          </div>

          <div className="timeline-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIMELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="timeline-card rounded-[24px] p-6 bg-white border-2 border-navy/12 shadow-[0_12px_28px_-14px_rgba(3,15,46,0.22)] hover:-translate-y-1.5 transition-transform flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`w-11 h-11 rounded-2xl ${item.badgeClass} border-2 border-navy/15 font-black text-base flex items-center justify-center shrink-0`}
                    >
                      {item.step}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-lofty-surface text-navy text-[11px] font-bold border border-navy/10">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-xl text-navy tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-lofty-muted text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Scalloped Cloud Edge (overlaps next section on scroll) */}
      <div className="timeline-cloud-bottom relative z-20 pointer-events-none -mt-[2px]">
        <CloudEdgeBottom />
      </div>
    </section>
  )
}
