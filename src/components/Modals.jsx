import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { getQuotaStatus } from '../data/events'

export function GFormModal({
  event,
  initialDivisionName,
  prathenticSyncStatus,
  onClose,
  onCopyToast,
}) {
  const cardRef = useRef(null)
  const [selectedDivision, setSelectedDivision] = useState('')

  useEffect(() => {
    if (!event) return
    if (initialDivisionName) {
      setSelectedDivision(initialDivisionName)
    } else {
      const firstOpen = event.divisions.find((d) => d.remaining > 0)
      setSelectedDivision(firstOpen ? firstOpen.name : event.divisions[0]?.name || '')
    }
  }, [event, initialDivisionName])

  useEffect(() => {
    if (!event || !cardRef.current) return
    gsap.fromTo(
      cardRef.current,
      { scale: 0.9, opacity: 0, y: 18 },
      { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: 'back.out(1.6)' }
    )
  }, [event])

  if (!event) return null

  const activeDivision =
    event.divisions.find((d) => d.name === selectedDivision) || event.divisions[0]
  const activeStatus = activeDivision
    ? getQuotaStatus(activeDivision.remaining)
    : { isFull: true, label: 'Penuh', badgeClass: '', dotClass: '' }
  const isLimited = activeDivision && !activeStatus.isFull && activeDivision.remaining <= 3

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(event.googleFormUrl)
      onCopyToast('Tautan Google Form berhasil disalin!')
    } catch {
      const temp = document.createElement('textarea')
      temp.value = event.googleFormUrl
      document.body.appendChild(temp)
      temp.select()
      try {
        document.execCommand('copy')
        onCopyToast('Tautan Google Form berhasil disalin!')
      } catch {
        onCopyToast('Gagal menyalin tautan.')
      }
      document.body.removeChild(temp)
    }
  }

  const handleProceed = (e) => {
    if (!activeDivision || activeStatus.isFull) {
      e.preventDefault()
      onCopyToast('Maaf, kuota divisi ini sudah penuh dan ditutup.')
      return
    }
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={cardRef}
        className="bg-white dark:bg-navy border-2 border-navy/15 dark:border-white/15 rounded-[28px] max-w-md w-full p-6 sm:p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-lofty-surface dark:bg-slate-800 hover:bg-lofty-border dark:hover:bg-slate-700 text-navy dark:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 bg-lofty-blue/20 text-navy dark:text-lofty-blue">
          <i className="fa-brands fa-google" />
          <span>Formulir Pendaftaran Resmi</span>
        </div>

        <h3 className="font-black text-2xl text-navy dark:text-white tracking-tight mb-2">
          Daftar Kepanitiaan {event.shortName}
        </h3>
        <p className="text-lofty-muted dark:text-slate-300 text-sm leading-relaxed mb-4">
          Pilih divisi untuk{' '}
          <strong className="text-navy dark:text-white">{event.fullName}</strong>.{' '}
          {event.id === 'prathentic'
            ? prathenticSyncStatus === 'live'
              ? 'Kuota Prathentic tersinkron otomatis dari Google Sheets setelah kamu submit formulir.'
              : 'Pastikan URL Google Apps Script sudah dipasang di .env agar kuota Prathentic tersinkron real-time.'
            : 'Integrasi database real-time untuk acara ini akan dihubungkan pada tahap berikutnya.'}
        </p>

        {/* Division Selector inside Modal */}
        <div className="mb-4">
          <label
            htmlFor="modal-division-select"
            className="block text-[11px] font-bold uppercase tracking-wider text-lofty-muted mb-1.5"
          >
            Pilih Divisi Tujuan:
          </label>
          <select
            id="modal-division-select"
            value={selectedDivision}
            onChange={(e) => setSelectedDivision(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-lofty-surface dark:bg-slate-900 border-2 border-navy/15 dark:border-white/15 text-sm font-bold text-navy dark:text-white focus:outline-none focus:border-lofty-blue cursor-pointer"
          >
            {event.divisions.map((div) => (
              <option
                key={div.name}
                value={div.name}
                disabled={div.remaining <= 0}
              >
                {div.name} —{' '}
                {div.remaining <= 0
                  ? 'DITUTUP (Penuh)'
                  : `Sisa ${div.remaining}/${div.total} orang`}
              </option>
            ))}
          </select>

          {activeDivision && (
            <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="text-lofty-muted dark:text-slate-300 font-semibold">
                Sisa kuota:{' '}
                <strong className="text-navy dark:text-white">
                  {activeDivision.remaining} dari {activeDivision.total} orang
                </strong>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${activeStatus.badgeClass}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeStatus.dotClass}`} />
                {activeStatus.label}
              </span>
            </div>
          )}

          {isLimited && (
            <div className="mt-2.5 px-3.5 py-2 rounded-xl bg-lofty-yellow/40 border border-[#c9be14] text-navy text-xs font-bold flex items-center gap-2">
              <i className="fa-solid fa-triangle-exclamation text-[#9c6f00]" />
              <span>
                Kuota divisi ini hampir penuh ({activeDivision.remaining} orang tersisa),
                tapi kamu masih bisa mendaftar!
              </span>
            </div>
          )}

          {activeStatus.isFull && (
            <div className="mt-2.5 px-3.5 py-2 rounded-xl bg-lofty-coral/20 border border-lofty-coral text-[#9c1d1d] dark:text-lofty-coral text-xs font-bold flex items-center gap-2">
              <i className="fa-solid fa-lock" />
              <span>
                Kuota divisi ini sudah penuh dan otomatis ditutup. Silakan pilih divisi lain.
              </span>
            </div>
          )}
        </div>

        <div className="bg-lofty-surface dark:bg-slate-900 border border-navy/10 dark:border-white/10 rounded-2xl p-3.5 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-lofty-muted block mb-1">
            Tautan Google Form Tujuan:
          </span>
          <div className="flex items-center justify-between gap-2">
            <code className="font-mono text-xs text-blue-600 dark:text-lofty-blue font-medium truncate block">
              {event.googleFormUrl}
            </code>
            <button
              type="button"
              onClick={copyLink}
              className="shrink-0 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-navy/15 dark:border-white/15 text-xs text-navy dark:text-white font-bold hover:bg-lofty-yellow transition-colors cursor-pointer"
            >
              <i className="fa-regular fa-copy mr-1" />
              Salin
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={activeStatus.isFull ? undefined : event.googleFormUrl}
            target={activeStatus.isFull ? undefined : '_blank'}
            rel={activeStatus.isFull ? undefined : 'noopener noreferrer'}
            onClick={handleProceed}
            aria-disabled={activeStatus.isFull}
            className={`lofty-cta-primary flex-1 py-3 px-4 rounded-full font-extrabold text-sm text-center inline-flex items-center justify-center gap-2 ${
              activeStatus.isFull
                ? 'bg-lofty-surface dark:bg-slate-800 text-lofty-muted cursor-not-allowed pointer-events-none opacity-70'
                : 'bg-lofty-blue text-navy cursor-pointer'
            }`}
          >
            <span>
              {activeStatus.isFull ? 'Divisi Ditutup' : 'Lanjut ke Google Form'}
            </span>
            <i
              className={`fa-solid ${
                activeStatus.isFull ? 'fa-lock' : 'fa-arrow-up-right-from-square'
              } text-xs`}
            />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="py-3 px-5 rounded-full bg-lofty-surface dark:bg-slate-800 hover:bg-lofty-border/70 text-navy dark:text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  )
}

export function AdminGuideModal({
  isOpen,
  onClose,
  prathenticSync,
  onRefreshPrathentic,
}) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (!isOpen || !cardRef.current) return
    gsap.fromTo(
      cardRef.current,
      { scale: 0.9, opacity: 0, y: 18 },
      { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: 'back.out(1.6)' }
    )
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={cardRef}
        className="bg-white dark:bg-navy border-2 border-navy/15 dark:border-white/15 rounded-[28px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Panduan"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-lofty-surface dark:bg-slate-800 hover:bg-lofty-border text-navy dark:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-lofty-yellow text-navy border-2 border-navy/15 flex items-center justify-center shrink-0">
            <i className="fa-solid fa-code text-lg" />
          </div>
          <div>
            <h3 className="font-black text-xl sm:text-2xl text-navy dark:text-white tracking-tight">
              Panduan Kustomisasi Data Website
            </h3>
            <p className="text-xs text-lofty-muted dark:text-slate-400 font-medium">
              Semua data acara terpusat di{' '}
              <code className="font-mono">src/data/events.js</code>
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-lofty-muted dark:text-slate-300 leading-relaxed">
          <p>
            Website ini dibangun dengan React + GSAP agar data mudah diperbarui
            tanpa merusak tampilan. Edit file{' '}
            <code className="font-mono text-navy bg-lofty-yellow px-1.5 py-0.5 rounded font-bold">
              src/data/events.js
            </code>{' '}
            pada bagian <code className="font-mono font-bold">BIG4_EVENTS_DATA</code>:
          </p>

          <ul className="space-y-2.5 list-disc pl-5">
            <li>
              <strong className="text-navy dark:text-white">
                Setup Kuota Real-Time Prathentic (Google Sheets + Apps Script):
              </strong>{' '}
              Buka file{' '}
              <code className="font-mono text-blue-600 dark:text-lofty-blue">
                google-apps-script/prathentic-quota.gs
              </code>
              , paste ke Extensions → Apps Script di Google Sheet hasil respon Google Form Prathentic, lalu Deploy sebagai Web App (Access: <em>Anyone</em>).
            </li>
            <li>
              <strong className="text-navy dark:text-white">
                Hubungkan URL ke Website:
              </strong>{' '}
              Salin{' '}
              <code className="font-mono text-blue-600 dark:text-lofty-blue">
                .env.example
              </code>{' '}
              menjadi{' '}
              <code className="font-mono text-blue-600 dark:text-lofty-blue">
                .env
              </code>
              , isi{' '}
              <code className="font-mono text-emerald-600 dark:text-lofty-mint">
                VITE_PRATHENTIC_QUOTA_API_URL
              </code>{' '}
              dengan URL Web App (berakhiran <code>/exec</code>), lalu restart{' '}
              <code>npm run dev</code> / build ulang.
            </li>
            <li>
              <strong className="text-navy dark:text-white">
                Status Koneksi Saat Ini:
              </strong>{' '}
              <span className="font-bold">
                {prathenticSync?.status === 'live'
                  ? 'Live (terhubung ke Google Sheets)'
                  : prathenticSync?.status === 'error'
                  ? `Gagal sinkron (${prathenticSync.error || 'cek URL/izin Web App'})`
                  : prathenticSync?.status === 'loading'
                  ? 'Sedang menyinkronkan...'
                  : 'Belum terhubung (menunggu VITE_PRATHENTIC_QUOTA_API_URL di .env)'}
              </span>
            </li>
            <li>
              <strong className="text-navy dark:text-white">
                Mengganti Link / Info Acara:
              </strong>{' '}
              Edit <code className="font-mono">googleFormUrl</code>,{' '}
              <code className="font-mono">instagramUrl</code>, dan kuota awal di{' '}
              <code className="font-mono">src/data/events.js</code>.
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {onRefreshPrathentic && prathenticSync?.status !== 'unconfigured' && (
            <button
              type="button"
              onClick={onRefreshPrathentic}
              className="px-5 py-2.5 rounded-full bg-lofty-mint/25 hover:bg-lofty-mint/40 text-navy dark:text-lofty-mint border-2 border-lofty-mint font-bold text-xs sm:text-sm transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <i className="fa-solid fa-rotate text-xs" />
              <span>Sinkronkan Ulang Prathentic</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="lofty-cta-primary px-6 py-2.5 rounded-full bg-lofty-blue text-navy font-extrabold text-sm cursor-pointer ml-auto"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  )
}

export function Toast({ message }) {
  return (
    <div
      className={`fixed bottom-5 right-5 z-50 transition-all duration-300 pointer-events-none ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <div className="bg-lofty-mint text-navy border-2 border-navy px-5 py-3 rounded-full shadow-xl flex items-center gap-2.5 text-sm font-extrabold">
        <i className="fa-solid fa-circle-check" />
        <span>{message}</span>
      </div>
    </div>
  )
}
