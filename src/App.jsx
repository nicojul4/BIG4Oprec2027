import { useState, useEffect, useCallback, useRef } from 'react'
import { BIG4_EVENTS_DATA } from './data/events'
import {
  fetchPrathenticQuotas,
  isPrathenticApiConfigured,
} from './services/quotaApi'
import FlipbookPreloader from './components/FlipbookPreloader'
import DevNoticeModal from './components/DevNoticeModal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EventsSection from './components/EventsSection'
import TimelineSection from './components/TimelineSection'
import FaqSection from './components/FaqSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { GFormModal, AdminGuideModal, Toast } from './components/Modals'

const POLL_INTERVAL_MS = 15000
const MIN_SYNC_GAP_MS = 2000

function normalizeDivisionKey(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/^divisi\s+/, '')
    .replace(/\btalenthic\b/g, 'telenthic')
    .replace(/\s+/g, ' ')
    .trim()
}

function applyPrathenticLiveQuotas(baseEvents, liveDivisions) {
  return baseEvents.map((ev) => {
    if (ev.id !== 'prathentic') return ev
    return {
      ...ev,
      divisions: ev.divisions.map((div) => {
        const divKey = normalizeDivisionKey(div.name)
        const match = liveDivisions.find(
          (item) => normalizeDivisionKey(item.name) === divKey
        )
        if (!match) return div

        const total =
          typeof match.total === 'number' && match.total > 0
            ? match.total
            : div.total
        const remaining =
          typeof match.remaining === 'number'
            ? Math.max(0, Math.min(total, match.remaining))
            : div.remaining

        return { ...div, total, remaining }
      }),
    }
  })
}

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [eventsData, setEventsData] = useState(BIG4_EVENTS_DATA)
  const [activeEventId, setActiveEventId] = useState('pkkmb')
  const [modalState, setModalState] = useState(null) // { eventId, divisionName }
  const [adminOpen, setAdminOpen] = useState(false)
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [noticeRead, setNoticeRead] = useState(() => {
    try {
      return sessionStorage.getItem('big4_notice_read_v1') === '1'
    } catch {
      return false
    }
  })
  const [toastMsg, setToastMsg] = useState('')

  const [prathenticSync, setPrathenticSync] = useState({
    status: isPrathenticApiConfigured() ? 'loading' : 'unconfigured',
    updatedAt: null,
    error: null,
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const showToast = useCallback((msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 3500)
  }, [])

  const lastSyncRef = useRef(0)

  const syncPrathentic = useCallback(
    async ({ silent = false, force = false } = {}) => {
      if (!isPrathenticApiConfigured()) {
        setPrathenticSync({
          status: 'unconfigured',
          updatedAt: null,
          error: null,
        })
        return
      }

      const now = Date.now()
      if (!force && now - lastSyncRef.current < MIN_SYNC_GAP_MS) {
        return
      }
      lastSyncRef.current = now

      if (!silent) {
        setPrathenticSync((prev) => ({ ...prev, status: 'loading', error: null }))
      }

      const result = await fetchPrathenticQuotas()

      if (result.status === 'live' && result.divisions) {
        setEventsData((prev) => applyPrathenticLiveQuotas(prev, result.divisions))
        setPrathenticSync({
          status: 'live',
          updatedAt: result.updatedAt,
          error: null,
        })
        if (!silent) {
          showToast('Kuota Prathentic berhasil disinkronkan dari Google Sheets.')
        }
      } else if (result.status === 'error') {
        setPrathenticSync((prev) => ({
          ...prev,
          status: 'error',
          error: result.error,
        }))
        if (!silent) {
          showToast(
            result.error
              ? `Gagal sinkron: ${result.error}`
              : 'Gagal sinkron kuota Prathentic. Coba lagi.'
          )
        }
      }
    },
    [showToast]
  )

  useEffect(() => {
    if (!isPrathenticApiConfigured()) return

    // 1. Ambil data terbaru segera saat halaman pertama kali dibuka
    syncPrathentic({ silent: true, force: true })

    // 2. Polling hemat kuota tiap 15 detik hanya saat tab sedang aktif/terlihat
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        syncPrathentic({ silent: true })
      }
    }, POLL_INTERVAL_MS)

    // 3. Refresh instan begitu pengunjung kembali ke tab ini (misal setelah submit Google Form)
    const handleReturnToTab = () => {
      if (document.visibilityState === 'visible') {
        syncPrathentic({ silent: true })
      }
    }

    document.addEventListener('visibilitychange', handleReturnToTab)
    window.addEventListener('focus', handleReturnToTab)

    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', handleReturnToTab)
      window.removeEventListener('focus', handleReturnToTab)
    }
  }, [syncPrathentic])

  const openGForm = useCallback((eventId, divisionName = null) => {
    setModalState({ eventId, divisionName })
  }, [])

  const selectEventAndScroll = useCallback((eventId) => {
    setActiveEventId(eventId)
    const section = document.getElementById('acara-big4')
    if (section) section.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const modalEvent = modalState
    ? eventsData.find((item) => item.id === modalState.eventId) || null
    : null

  const handlePreloaderComplete = useCallback(() => {
    try {
      const alreadyRead = sessionStorage.getItem('big4_notice_read_v1') === '1'
      if (!alreadyRead) {
        setNoticeOpen(true)
      }
    } catch {
      setNoticeOpen(true)
    }
  }, [])

  const handleCloseNotice = useCallback(() => {
    setNoticeOpen(false)
    setNoticeRead(true)
    try {
      sessionStorage.setItem('big4_notice_read_v1', '1')
    } catch {
      // ignore storage errors
    }
    showToast('Pemberitahuan disimpan di ikon lonceng kanan atas.')
  }, [showToast])

  return (
    <div className="min-h-screen">
      <FlipbookPreloader onComplete={handlePreloaderComplete} />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        hasUnreadNotice={!noticeRead}
        onOpenNotice={() => setNoticeOpen(true)}
      />

      <main>
        <Hero eventsData={eventsData} />

        <EventsSection
          eventsData={eventsData}
          activeEventId={activeEventId}
          onSelectEvent={setActiveEventId}
          onOpenGForm={openGForm}
          prathenticSync={prathenticSync}
          onRefreshPrathentic={() =>
            syncPrathentic({ silent: false, force: true })
          }
        />

        <TimelineSection />

        <FaqSection />

        <ContactSection onNotify={showToast} />
      </main>

      <Footer onSelectEventAndScroll={selectEventAndScroll} />

      <GFormModal
        event={modalEvent}
        initialDivisionName={modalState?.divisionName || null}
        prathenticSyncStatus={prathenticSync.status}
        onClose={() => setModalState(null)}
        onCopyToast={showToast}
      />

      <AdminGuideModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        prathenticSync={prathenticSync}
        onRefreshPrathentic={() =>
          syncPrathentic({ silent: false, force: true })
        }
      />

      <DevNoticeModal
        isOpen={noticeOpen}
        isRead={noticeRead}
        onClose={handleCloseNotice}
      />

      <Toast message={toastMsg} />
    </div>
  )
}
