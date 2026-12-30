import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FAQ_ITEMS } from '../data/events'

gsap.registerPlugin(ScrollTrigger)

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-header',
        { y: 34, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none play reverse',
          },
        }
      )
      gsap.fromTo(
        '.faq-item',
        {
          x: (i) => (i % 2 === 0 ? -40 : 40),
          y: 16,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-list',
            start: 'top 92%',
            toggleActions: 'play none play reverse',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const toggle = (idx) => setOpenIndex((prev) => (prev === idx ? null : idx))

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="pt-28 pb-20 md:pt-40 md:pb-28 bg-white dark:bg-navy-deep relative z-10"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="faq-header text-center mb-12">
          <span className="font-script text-lofty-orange text-2xl sm:text-3xl font-bold block mb-1">
            Pusat Informasi
          </span>
          <h2 className="hero-wordmark text-[56px] sm:text-[84px] text-navy dark:text-white">
            PERTANYAAN UMUM
          </h2>
        </div>

        <div className="faq-list space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className="faq-item lofty-card rounded-[22px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-extrabold text-base sm:text-lg text-navy dark:text-white hover:text-lofty-blue transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span
                    className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}
                  >
                    <i
                      className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-lofty-muted dark:text-slate-300 leading-relaxed border-t border-navy/5 dark:border-white/10 pt-3.5">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
