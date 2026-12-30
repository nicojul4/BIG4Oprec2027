import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'

function playNoticeChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return false
    const ctx = new AudioCtx()

    const now = ctx.currentTime
    // Pleasant 2-note soft chime (C6 -> E6)
    const notes = [
      { freq: 659.25, start: 0, dur: 0.22, gain: 0.14 },
      { freq: 880.0, start: 0.11, dur: 0.34, gain: 0.12 },
    ]

    notes.forEach(({ freq, start, dur, gain }) => {
      const osc = ctx.createOscillator()
      const amp = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + start)

      amp.gain.setValueAtTime(0.0001, now + start)
      amp.gain.exponentialRampToValueAtTime(gain, now + start + 0.025)
      amp.gain.exponentialRampToValueAtTime(0.0001, now + start + dur)

      osc.connect(amp)
      amp.connect(ctx.destination)
      osc.start(now + start)
      osc.stop(now + start + dur + 0.02)
    })

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
      return false
    }
    return true
  } catch {
    return false
  }
}

export default function DevNoticeModal({ isOpen, isRead, onClose }) {
  const cardRef = useRef(null)
  const backdropRef = useRef(null)
  const hasPlayedRef = useRef(false)

  const triggerSound = useCallback(() => {
    playNoticeChime()
  }, [])

  useEffect(() => {
    if (!isOpen) {
      hasPlayedRef.current = false
      return
    }

    if (!hasPlayedRef.current) {
      hasPlayedRef.current = true
      playNoticeChime()
    }

    // GSAP entrance
    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out' }
      )
      gsap.fromTo(
        cardRef.current,
        { scale: 0.86, y: 28, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.6)' }
      )
    })

    return () => {
      ctx.revert()
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleClose = () => {
    playNoticeChime()
    gsap.to(cardRef.current, {
      scale: 0.9,
      y: 16,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
    })
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: onClose,
    })
  }

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dev-notice-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-navy/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div
        ref={cardRef}
        className="bg-white dark:bg-navy border-2 border-navy/15 dark:border-white/15 rounded-[28px] max-w-lg w-full p-5 sm:p-7 shadow-[0_24px_60px_-16px_rgba(3,15,46,0.45)] relative max-h-[90vh] overflow-y-auto"
      >
        {/* Top Action Row */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-lofty-yellow text-navy border border-navy/20">
              <i className="fa-solid fa-bell" />
              <span>Pemberitahuan Website</span>
            </div>
            {isRead && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-lofty-mint/25 text-[#0e5a37] dark:text-lofty-mint border border-lofty-mint">
                <i className="fa-solid fa-check text-[10px]" />
                Sudah dibaca
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={triggerSound}
              title="Putar bunyi notifikasi"
              aria-label="Putar bunyi notifikasi"
              className="w-9 h-9 rounded-full bg-lofty-blue/20 hover:bg-lofty-blue/35 text-navy dark:text-lofty-blue flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-volume-high text-xs" />
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup Pemberitahuan"
              className="w-9 h-9 rounded-full bg-lofty-surface dark:bg-slate-800 hover:bg-lofty-border dark:hover:bg-slate-700 text-navy dark:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        </div>

        <h3
          id="dev-notice-title"
          className="font-black text-xl sm:text-2xl text-navy dark:text-white tracking-tight leading-snug mb-2"
        >
          Website Masih Dalam Tahap Pengembangan
        </h3>
        <p className="text-xs sm:text-sm text-lofty-muted dark:text-slate-300 leading-relaxed mb-5">
          Halo! Sebelum menjelajahi portal <strong>BIG 4 Campus Events</strong>,
          berikut beberapa informasi penting terkait status data saat ini:
        </p>

        {/* Checklist Info Items */}
        <ul className="space-y-2.5 mb-6 text-xs sm:text-sm">
          <li className="flex items-start gap-3 p-3 rounded-2xl bg-[#ecfaf3] dark:bg-emerald-500/10 border border-lofty-mint/60">
            <span className="w-7 h-7 rounded-xl bg-lofty-mint text-navy flex items-center justify-center shrink-0 mt-0.5">
              <i className="fa-solid fa-check text-xs" />
            </span>
            <span className="text-navy dark:text-slate-100 leading-relaxed">
              <strong>Data Prathentic Sudah Otomatis:</strong> ketika kamu
              mendaftar melalui Google Form, sisa kuota akan langsung terupdate
              dan terlihat otomatis di website.
            </span>
          </li>

          <li className="flex items-start gap-3 p-3 rounded-2xl bg-[#fff8dc] dark:bg-yellow-400/10 border border-[#e3be12]/60">
            <span className="w-7 h-7 rounded-xl bg-lofty-yellow text-navy flex items-center justify-center shrink-0 mt-0.5">
              <i className="fa-regular fa-calendar text-xs" />
            </span>
            <span className="text-navy dark:text-slate-100 leading-relaxed">
              <strong>Alur & Jadwal Belum Pasti:</strong> tanggal dan tahapan
              yang ditampilkan masih bersifat sementara dan akan diperbarui.
            </span>
          </li>

          <li className="flex items-start gap-3 p-3 rounded-2xl bg-[#fbf0ff] dark:bg-fuchsia-500/10 border border-lofty-pink/60">
            <span className="w-7 h-7 rounded-xl bg-lofty-pink text-navy flex items-center justify-center shrink-0 mt-0.5">
              <i className="fa-regular fa-circle-question text-xs" />
            </span>
            <span className="text-navy dark:text-slate-100 leading-relaxed">
              <strong>Pertanyaan Umum (FAQ) Masih Perlu Diubah:</strong> isi
              informasi FAQ masih dalam tahap penyesuaian akhir.
            </span>
          </li>
        </ul>

        <button
          type="button"
          onClick={handleClose}
          className="lofty-cta-primary w-full py-3.5 px-6 rounded-full bg-lofty-blue text-navy font-extrabold text-sm cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <span>Mengerti & Lanjutkan</span>
          <i className="fa-solid fa-arrow-right text-xs" />
        </button>
      </div>
    </div>
  )
}
