import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BIG4_EVENTS_DATA, getQuotaStatus } from '../data/events'

gsap.registerPlugin(ScrollTrigger)

export default function EventsSection({
  eventsData = BIG4_EVENTS_DATA,
  activeEventId,
  onSelectEvent,
  onOpenGForm,
  prathenticSync,
  onRefreshPrathentic,
}) {
  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const ev = eventsData.find((item) => item.id === activeEventId) || eventsData[0]

  const totalQuota = ev.divisions.reduce((sum, d) => sum + d.total, 0)
  const totalRemaining = ev.divisions.reduce((sum, d) => sum + d.remaining, 0)

  // Varied bidirectional scroll animations (smooth on scroll down & back up)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.events-header',
        { y: 36, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none play reverse',
          },
        }
      )

      gsap.fromTo(
        '.event-tab-btn',
        {
          y: 28,
          opacity: 0,
          scale: 0.92,
          rotate: (i) => (i % 2 === 0 ? -2.5 : 2.5),
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.event-tabs-grid',
            start: 'top 92%',
            toggleActions: 'play none play reverse',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Animate detail panel on tab switch
  useEffect(() => {
    if (!panelRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' }
      )
      gsap.fromTo(
        '.division-card-item',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.035, ease: 'power2.out' }
      )
    }, panelRef)
    return () => ctx.revert()
  }, [activeEventId])

  return (
    <section
      id="acara-big4"
      ref={sectionRef}
      className="pt-20 pb-28 md:pt-28 md:pb-40 bg-white dark:bg-navy-deep relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="events-header text-center max-w-2xl mx-auto mb-12">
          <span className="font-script text-lofty-orange text-2xl sm:text-3xl font-bold block mb-1">
            Empat Panggung Utama
          </span>
          <h2 className="hero-wordmark text-[56px] sm:text-[84px] md:text-[98px] text-navy dark:text-white mb-4">
            PILIH ACARA BIG 4
          </h2>
          <p className="text-lofty-muted dark:text-slate-400 text-sm sm:text-base font-medium">
            Klik salah satu acara di bawah ini untuk melihat deskripsi lengkap,
            akun Instagram resmi, profil Ketua Pelaksana, sisa kuota tiap divisi,
            serta tautan Google Form pendaftaran.
          </p>
        </div>

        {/* 4 Interactive Event Tab Cards */}
        <div
          className="event-tabs-grid grid grid-cols-1 min-[460px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8"
          role="tablist"
          aria-label="Pilihan Acara Big 4"
        >
          {eventsData.map((item) => {
            const isActive = item.id === activeEventId
            const remainingSum = item.divisions.reduce(
              (acc, d) => acc + d.remaining,
              0
            )
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectEvent(item.id)}
                className={`event-tab-btn text-left p-4 sm:p-5 rounded-[22px] border-2 transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? `${item.theme.borderActive} -translate-y-1`
                    : 'bg-white dark:bg-navy border-navy/12 dark:border-white/15 text-navy dark:text-white hover:-translate-y-1 hover:border-navy/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl ${
                      isActive
                        ? 'bg-white/90 text-navy border border-navy/15'
                        : `${item.theme.bgSolid} ${item.theme.textOnSolid} border border-navy/10`
                    } flex items-center justify-center shrink-0`}
                  >
                    <i className={`fa-solid ${item.icon}`} />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isActive
                        ? 'bg-white/85 text-navy'
                        : 'bg-lofty-surface dark:bg-slate-800 text-navy dark:text-slate-200'
                    }`}
                  >
                    Sisa {remainingSum}
                  </span>
                </div>
                <div>
                  <h3 className="font-black text-base sm:text-lg leading-tight">
                    {item.shortName}
                  </h3>
                  <p
                    className={`text-xs font-medium line-clamp-1 mt-1 ${
                      isActive
                        ? 'opacity-85'
                        : 'text-lofty-muted dark:text-slate-400'
                    }`}
                  >
                    {item.tagline}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Event Detail Panel */}
        <div
          ref={panelRef}
          className="lofty-card rounded-[24px] sm:rounded-[28px] p-4 sm:p-7 lg:p-10"
        >
          {/* Top Split: Info & PO Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b-2 border-navy/8 dark:border-white/10">
            {/* Left (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold border ${ev.theme.badgeClass}`}
                  >
                    <i className={`fa-solid ${ev.icon}`} />
                    <span>{ev.shortName}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-lofty-surface dark:bg-slate-800 text-navy dark:text-slate-200 border border-navy/10 dark:border-white/10">
                    <i className="fa-regular fa-calendar" />
                    <span>Pelaksanaan: {ev.eventDate}</span>
                  </span>
                </div>

                <h3 className="font-black text-2xl sm:text-3xl md:text-4xl text-navy dark:text-white tracking-tight leading-tight mb-2">
                  {ev.fullName}
                </h3>
                <p className={`${ev.theme.accentText} font-bold text-sm sm:text-base mb-4`}>
                  {ev.tagline}
                </p>

                <p className="text-lofty-muted dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {ev.description}
                </p>

                <div className="mb-7">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-lofty-muted block mb-2.5">
                    Rangkaian Utama Acara:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ev.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lofty-surface dark:bg-slate-800 border border-navy/10 dark:border-white/10 text-xs font-bold text-navy dark:text-slate-200"
                      >
                        <i className={`fa-solid fa-check ${ev.theme.accentText}`} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenGForm(ev.id)}
                  disabled={totalRemaining <= 0}
                  className={`lofty-cta-primary px-6 py-3.5 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2.5 ${
                    totalRemaining <= 0
                      ? 'bg-lofty-surface dark:bg-slate-800 text-lofty-muted cursor-not-allowed opacity-70'
                      : `${ev.theme.btnBg} cursor-pointer`
                  }`}
                >
                  <i
                    className={`fa-solid ${
                      totalRemaining <= 0 ? 'fa-lock' : 'fa-user-plus'
                    }`}
                  />
                  <span>
                    {totalRemaining <= 0
                      ? `Semua Kuota ${ev.shortName} Penuh`
                      : `Daftar Kepanitiaan ${ev.shortName}`}
                  </span>
                </button>

                <a
                  href={ev.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-full bg-white dark:bg-slate-800 hover:bg-lofty-surface dark:hover:bg-slate-700 border-2 border-navy/15 dark:border-white/15 text-navy dark:text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <i className="fa-brands fa-instagram text-pink-600 dark:text-lofty-pink text-base" />
                  <span>{ev.instagramHandle}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-60" />
                </a>
              </div>
            </div>

            {/* Right (5 cols): Project Officer Card */}
            <div className="lg:col-span-5">
              <div
                className={`${ev.theme.softBg} border-2 border-navy/12 dark:border-white/15 rounded-[24px] p-6 h-full flex flex-col justify-between relative overflow-hidden`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-script text-2xl font-bold text-navy dark:text-white leading-none">
                      Project Officer
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 text-[11px] font-bold text-navy dark:text-white border border-navy/10">
                      Ketua Acara
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className={`w-16 h-16 rounded-2xl ${ev.leader.avatarBg} border-2 border-navy flex items-center justify-center font-black text-xl shrink-0 shadow-[0_4px_0_#030f2e]`}
                    >
                      {ev.leader.initials}
                    </div>
                    <div>
                      <h4 className="font-black text-lg text-navy dark:text-white leading-snug">
                        {ev.leader.name}
                      </h4>
                      <p className={`text-xs font-bold ${ev.theme.accentText}`}>
                        {ev.leader.role}
                      </p>
                      <p className="text-xs font-medium text-lofty-muted dark:text-slate-400 mt-0.5">
                        {ev.leader.major}
                      </p>
                    </div>
                  </div>

                  <blockquote className="bg-white dark:bg-navy/80 border-2 border-navy/10 dark:border-white/10 rounded-[18px] p-4 text-xs sm:text-sm font-medium text-navy dark:text-slate-200 italic leading-relaxed mb-5">
                    {ev.leader.quote}
                  </blockquote>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-navy/10 dark:border-white/10 text-xs">
                  <span className="text-lofty-muted dark:text-slate-400 font-semibold">
                    Kontak Ketua Acara:
                  </span>
                  <a
                    href={`https://instagram.com/${ev.leader.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-navy dark:text-white hover:text-lofty-orange font-extrabold transition-colors"
                  >
                    <i className="fa-brands fa-instagram text-pink-600 dark:text-lofty-pink" />
                    <span>{ev.leader.instagram}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Divisions Grid */}
          <div id="kuota-divisi" className="pt-8 scroll-mt-28">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h4 className="font-black text-xl sm:text-2xl text-navy dark:text-white tracking-tight">
                  Kuota Divisi — {ev.shortName}
                </h4>
                <p className="text-xs sm:text-sm text-lofty-muted dark:text-slate-400 font-medium">
                  Cek sisa kuota orang sebelum memilih divisi pada formulir
                  pendaftaran Google Form.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {ev.id === 'prathentic' && prathenticSync && (
                  <button
                    type="button"
                    onClick={onRefreshPrathentic}
                    title="Klik untuk sinkron ulang kuota dari Google Sheets"
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border-2 transition-colors cursor-pointer ${
                      prathenticSync.status === 'live'
                        ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500/60 text-emerald-800 dark:text-emerald-300'
                        : prathenticSync.status === 'error'
                        ? 'bg-lofty-coral/15 border-lofty-coral text-[#9c1d1d] dark:text-lofty-coral'
                        : prathenticSync.status === 'loading'
                        ? 'bg-lofty-blue/15 border-lofty-blue/60 text-navy dark:text-lofty-blue'
                        : 'bg-lofty-surface dark:bg-slate-800 border-navy/15 dark:border-white/15 text-lofty-muted dark:text-slate-300'
                    }`}
                  >
                    <i
                      className={`fa-solid ${
                        prathenticSync.status === 'loading'
                          ? 'fa-rotate fa-spin'
                          : prathenticSync.status === 'live'
                          ? 'fa-signal'
                          : prathenticSync.status === 'error'
                          ? 'fa-triangle-exclamation'
                          : 'fa-plug'
                      } text-[11px]`}
                    />
                    <span>
                      {prathenticSync.status === 'live'
                        ? `Live · Google Sheets${
                            prathenticSync.updatedAt
                              ? ` (${new Date(prathenticSync.updatedAt).toLocaleTimeString('id-ID', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })})`
                              : ''
                          }`
                        : prathenticSync.status === 'loading'
                        ? 'Menyinkronkan...'
                        : prathenticSync.status === 'error'
                        ? 'Gagal Sinkron · Coba Lagi'
                        : 'Menunggu URL Apps Script'}
                    </span>
                  </button>
                )}

                {ev.id !== 'prathentic' && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-lofty-surface dark:bg-slate-800 border-2 border-navy/10 dark:border-white/10 text-lofty-muted dark:text-slate-300">
                    <i className="fa-solid fa-database text-[10px]" />
                    <span>Data Statis</span>
                  </span>
                )}

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lofty-mint/25 border-2 border-lofty-mint text-xs sm:text-sm">
                  <span className="text-navy dark:text-white font-semibold">
                    Total Sisa:
                  </span>
                  <span className="font-black text-navy dark:text-lofty-mint">
                    {totalRemaining} / {totalQuota} Orang
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ev.divisions.map((div) => {
                const status = getQuotaStatus(div.remaining)
                const isLimited = !status.isFull && div.remaining <= 3
                const filled = div.total - div.remaining
                const fillPercentage = Math.min(
                  100,
                  Math.round((filled / div.total) * 100)
                )

                return (
                  <div
                    key={div.name}
                    className={`division-card-item bg-lofty-surface/70 dark:bg-slate-900/75 border-2 rounded-[20px] p-5 flex flex-col justify-between transition-colors ${
                      status.isFull
                        ? 'border-lofty-coral/40 opacity-80'
                        : 'border-navy/10 dark:border-white/10 hover:border-navy/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2.5 mb-2">
                        <h4 className="font-extrabold text-[15px] text-navy dark:text-white leading-snug">
                          {div.name}
                        </h4>
                        <span
                          className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${status.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`}
                          />
                          {status.label}
                        </span>
                      </div>
                      <p className="text-xs text-lofty-muted dark:text-slate-400 leading-relaxed mb-4">
                        {div.desc}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-lofty-muted dark:text-slate-400 font-medium">
                          Sisa Kuota
                        </span>
                        <span
                          className={`font-black ${
                            status.isFull
                              ? 'text-[#c02626] dark:text-lofty-coral'
                              : 'text-navy dark:text-white'
                          }`}
                        >
                          {div.remaining}{' '}
                          <span className="font-semibold text-lofty-muted dark:text-slate-500">
                            / {div.total} orang
                          </span>
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-white dark:bg-slate-800 border border-navy/15 dark:border-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            status.isFull ? 'bg-lofty-coral' : ev.theme.barFill
                          } transition-all duration-500`}
                          style={{ width: `${fillPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-semibold text-lofty-muted mt-1">
                        <span>Terisi: {filled} orang</span>
                        <span>{fillPercentage}%</span>
                      </div>

                      {isLimited && (
                        <p className="mt-2.5 text-[11px] font-bold text-[#9c6f00] dark:text-lofty-yellow flex items-center gap-1.5">
                          <i className="fa-solid fa-triangle-exclamation text-[10px]" />
                          <span>Hampir penuh! Masih bisa mendaftar.</span>
                        </p>
                      )}

                      <button
                        type="button"
                        disabled={status.isFull}
                        onClick={() => onOpenGForm(ev.id, div.name)}
                        className={`mt-3 w-full py-2 px-4 rounded-full text-xs font-extrabold border-2 transition-all flex items-center justify-center gap-1.5 ${
                          status.isFull
                            ? 'bg-lofty-coral/15 border-lofty-coral/50 text-[#9c1d1d] dark:text-lofty-coral cursor-not-allowed'
                            : `${ev.theme.btnBg} border-navy hover:-translate-y-0.5 cursor-pointer`
                        }`}
                      >
                        <i
                          className={`fa-solid ${
                            status.isFull ? 'fa-lock' : 'fa-arrow-up-right-from-square'
                          } text-[10px]`}
                        />
                        <span>
                          {status.isFull ? 'Ditutup (Penuh)' : 'Daftar Divisi Ini'}
                        </span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
