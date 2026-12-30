import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Navbar({
  isDark,
  onToggleTheme,
  hasUnreadNotice,
  onOpenNotice,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-pill-inner', {
        y: -40,
        opacity: 0,
        duration: 0.75,
        ease: 'back.out(1.6)',
        clearProps: 'transform',
      })
    }, navRef)
    return () => ctx.revert()
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      ref={navRef}
      className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <div className="nav-pill-inner w-full max-w-[calc(100vw-24px)] md:w-fit md:max-w-fit mx-auto lofty-nav-pill rounded-[20px] sm:rounded-[22px] px-2.5 sm:px-3.5 lg:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 lg:gap-3 pointer-events-auto">
        {/* Brand Logos: BEM Pradita University + AKSARA */}
        <a
          href="#home"
          aria-label="BEM Pradita University & AKSARA"
          className="flex items-center gap-1.5 sm:gap-2.5 pr-1 sm:pr-2 shrink-0 dark:bg-white dark:px-2 dark:py-1 dark:rounded-[12px] transition-all hover:scale-[1.03]"
        >
          <img
            src="/logo-bem.png"
            alt="BEM Pradita University"
            className="h-7 sm:h-8 lg:h-9 w-auto object-contain select-none"
          />
          <span className="w-px h-5 sm:h-6 bg-navy/15 shrink-0" aria-hidden="true" />
          <img
            src="/logo-aksara.png"
            alt="AKSARA"
            className="h-7 sm:h-8 lg:h-9 w-auto object-contain select-none"
          />
        </a>

        {/* Nav Links (Desktop & Tablet) */}
        <nav
          className="hidden md:flex items-center gap-1.5 lg:gap-2"
          aria-label="Navigasi Utama"
        >
          <a
            href="#home"
            className="nav-squircle bg-lofty-blue text-navy border-lofty-blue"
          >
            Home
          </a>
          <a
            href="#acara-big4"
            className="nav-squircle bg-white dark:bg-slate-900/60 text-navy dark:text-white border-[#e5d24c] hover:bg-lofty-yellow/40 dark:hover:bg-lofty-yellow/20"
          >
            Acara
          </a>
          <a
            href="#kuota-divisi"
            className="nav-squircle bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-mint hover:bg-lofty-mint/20"
          >
            Divisi
          </a>
          <a
            href="#timeline"
            className="nav-squircle bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-pink hover:bg-lofty-pink/25"
          >
            Jadwal
          </a>
          <a
            href="#faq"
            className="nav-squircle bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-coral hover:bg-lofty-coral/20"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="nav-squircle bg-lofty-orange text-navy border-lofty-orange hover:bg-lofty-orange/90"
          >
            Contact
          </a>
        </nav>

        {/* Divider */}
        <div className="hidden md:block w-px h-7 bg-navy/10 dark:bg-white/15 mx-0.5" />

        {/* Right Controls: Notification Bell, Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenNotice}
            aria-label="Lihat Pemberitahuan Website"
            title="Pemberitahuan Website"
            className="relative h-10 w-10 rounded-[13px] border border-navy/15 dark:border-white/20 bg-lofty-surface/80 dark:bg-slate-800 hover:bg-lofty-yellow dark:hover:bg-slate-700 text-navy dark:text-lofty-yellow flex items-center justify-center transition-all cursor-pointer"
          >
            <i className="fa-solid fa-bell text-sm" />
            {hasUnreadNotice ? (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-lofty-orange border-2 border-white dark:border-navy animate-pulse" />
            ) : (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-lofty-mint border-2 border-white dark:border-navy" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Ganti Tema Tampilan"
            className="h-10 w-10 rounded-[13px] border border-navy/15 dark:border-white/20 bg-lofty-surface/80 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 text-navy dark:text-lofty-yellow flex items-center justify-center transition-all cursor-pointer"
            title="Ganti Mode Terang / Gelap"
          >
            <i
              className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-sm`}
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka Menu"
            className="md:hidden h-10 px-3 rounded-[13px] border border-lofty-blue bg-lofty-blue text-navy font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Dropdown Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden max-w-sm mx-auto mt-2.5 lofty-nav-pill rounded-[22px] p-3 pointer-events-auto">
          <div className="grid grid-cols-2 gap-2">
            <a
              href="#home"
              onClick={closeMobile}
              className="nav-squircle w-full bg-lofty-blue text-navy border-lofty-blue"
            >
              Home
            </a>
            <a
              href="#acara-big4"
              onClick={closeMobile}
              className="nav-squircle w-full bg-white dark:bg-slate-900/60 text-navy dark:text-white border-[#e5d24c]"
            >
              Acara
            </a>
            <a
              href="#kuota-divisi"
              onClick={closeMobile}
              className="nav-squircle w-full bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-mint"
            >
              Divisi
            </a>
            <a
              href="#timeline"
              onClick={closeMobile}
              className="nav-squircle w-full bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-pink"
            >
              Jadwal
            </a>
            <a
              href="#faq"
              onClick={closeMobile}
              className="nav-squircle w-full bg-white dark:bg-slate-900/60 text-navy dark:text-white border-lofty-coral"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={closeMobile}
              className="nav-squircle w-full bg-lofty-orange text-navy border-lofty-orange"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
