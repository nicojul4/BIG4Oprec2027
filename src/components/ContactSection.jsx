import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection({ onNotify }) {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-card-anim',
        {
          x: (i) => (i === 0 ? -48 : 48),
          y: 24,
          scale: 0.96,
          rotate: (i) => (i === 0 ? -1.5 : 1.5),
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none play reverse',
          },
        }
      )

      gsap.to('.contact-sticker-left', {
        rotation: -14,
        y: -5,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.contact-sticker-right', {
        rotation: 12,
        y: 5,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify?.('Mohon lengkapi Name, Email, dan Message terlebih dahulu.')
      return
    }
    onNotify?.(`Terima kasih ${form.name}, pesan kamu berhasil dikirim!`)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-lofty-blue py-20 md:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* LEFT CARD: Dark Navy "say hi! READY TO BIG4 EVENT 2027?" */}
        <div className="contact-card-anim bg-navy rounded-[24px] px-6 sm:px-10 py-16 lg:py-20 min-h-[480px] lg:min-h-[600px] flex flex-col items-center justify-center text-center relative overflow-hidden">
          <span className="font-script text-lofty-yellow text-3xl sm:text-4xl font-bold mb-2 leading-none -rotate-3">
            say hi!
          </span>

          <h2 className="hero-wordmark text-[74px] sm:text-[96px] md:text-[108px] text-lofty-yellow leading-[0.84] tracking-tight mb-2">
            READY TO
          </h2>

          {/* White Pill Blob + Flanking Stickers */}
          <div className="relative inline-flex items-center justify-center mt-1">
            {/* Left Sticker: Retro Badge "SUPERB" */}
            <div
              className="contact-sticker-left hidden sm:flex absolute -left-11 -top-2 z-20 -rotate-12 bg-lofty-mint text-navy border-2 border-navy rounded-full px-2.5 py-1 text-[10px] font-black tracking-wider shadow-[0_3px_0_#030f2e] select-none"
              aria-hidden="true"
            >
              <span className="bg-lofty-yellow px-1.5 py-0.5 rounded-full border border-navy/40">
                SUPERB
              </span>
            </div>

            {/* White Rounded Speech Blob */}
            <div className="bg-white rounded-[26px] sm:rounded-[38px] px-5 sm:px-8 py-3 sm:py-4 shadow-[0_10px_28px_rgba(0,0,0,0.28)] -rotate-1 max-w-full">
              <span className="hero-wordmark text-[30px] min-[420px]:text-[38px] sm:text-[52px] md:text-[56px] lg:text-[62px] text-navy leading-[0.86] tracking-tight block">
                BIG4 EVENT 2027?
              </span>
            </div>

            {/* Right Sticker: Megaphone / High Vibe */}
            <div
              className="contact-sticker-right hidden sm:flex absolute -right-10 -top-4 z-20 rotate-12 select-none"
              aria-hidden="true"
            >
              <div className="bg-lofty-orange text-white border-2 border-navy rounded-2xl px-2.5 py-1.5 flex items-center gap-1 shadow-[0_3px_0_#030f2e]">
                <i className="fa-solid fa-bullhorn text-lofty-yellow text-sm" />
                <span className="text-[9px] font-black leading-none uppercase">
                  High
                  <br />
                  Vibe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CARD: White Contact Info + Form */}
        <div className="contact-card-anim bg-white rounded-[24px] p-6 sm:p-8 flex flex-col justify-between min-h-[480px] lg:min-h-[600px] shadow-[0_14px_34px_-16px_rgba(3,15,46,0.2)]">
          {/* Top Header + Social Icons */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-black text-[28px] sm:text-[32px] text-navy tracking-tight leading-none">
                Contact Us
              </h2>

              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/bempradita/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram BEM Pradita"
                  title="Instagram @bempradita"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-navy text-navy hover:bg-lofty-pink hover:-translate-y-0.5 flex items-center justify-center transition-all"
                >
                  <i className="fa-brands fa-instagram text-base" />
                </a>
                <a
                  href="http://tiktok.com/@bempradita"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok BEM Pradita"
                  title="TikTok @bempradita"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] border-navy text-navy hover:bg-lofty-yellow hover:-translate-y-0.5 flex items-center justify-center transition-all"
                >
                  <i className="fa-brands fa-tiktok text-base" />
                </a>
              </div>
            </div>

            {/* Orange Accent Divider */}
            <div className="h-[1.5px] bg-lofty-orange my-5" />

            {/* Contact Details List */}
            <div className="space-y-4 sm:space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-lofty-orange text-navy flex items-center justify-center shrink-0 mt-0.5">
                  <i className="fa-solid fa-building text-sm" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[15px] text-navy leading-snug">
                    Address
                  </h3>
                  <p className="text-[13px] sm:text-sm text-lofty-muted font-medium leading-relaxed">
                    Scientia Business Park, Jl. Gading Serpong Boulevard No.1
                    Tower 1, Curug Sangereng, Kecamatan Kelapa Dua, Kabupaten
                    Tangerang, Banten 15810.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-lofty-pink text-navy flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-phone text-sm" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[15px] text-navy leading-snug">
                    Phone
                  </h3>
                  <a
                    href="tel:+6281413309364"
                    className="text-[13px] sm:text-sm text-lofty-muted hover:text-lofty-blue font-medium transition-colors"
                  >
                    +62 814-1330-9364
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-lofty-mint text-navy flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-envelope text-sm" />
                </div>
                <div>
                  <h3 className="font-extrabold text-[15px] text-navy leading-snug">
                    Email
                  </h3>
                  <a
                    href="mailto:bem@pradita.ac.id"
                    className="text-[13px] sm:text-sm text-lofty-muted hover:text-lofty-blue font-medium transition-colors"
                  >
                    bem@pradita.ac.id
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Form */}
          <form onSubmit={handleSubmit} className="mt-8 pt-2">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch">
              {/* Inputs Column */}
              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-navy mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Johnny Huynh"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#efefef] text-navy placeholder-lofty-muted/80 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-lofty-blue/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-navy mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="mail@gmail.com"
                      className="w-full px-4 py-3 rounded-[12px] bg-[#efefef] text-navy placeholder-lofty-muted/80 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-lofty-blue/50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-navy mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me a story, or project idea.."
                    className="w-full px-4 py-3 rounded-[12px] bg-[#efefef] text-navy placeholder-lofty-muted/80 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-lofty-blue/50 resize-y"
                  />
                </div>
              </div>

              {/* Tall Blue Send Button */}
              <button
                type="submit"
                aria-label="Kirim Pesan"
                className="sm:w-[70px] sm:mt-[22px] min-h-[52px] rounded-[14px] bg-lofty-blue border-[1.5px] border-navy text-navy flex items-center justify-center hover:bg-[#3f91ff] hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer shrink-0"
              >
                <i className="fa-solid fa-paper-plane text-lg" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
