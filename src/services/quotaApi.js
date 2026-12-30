/**
 * Service untuk mengambil kuota real-time Prathentic dari Google Sheets (via Apps Script Web App).
 * URL diset lewat file `.env`:
 *   VITE_PRATHENTIC_QUOTA_API_URL=https://script.google.com/macros/s/.../exec
 */

export const PRATHENTIC_QUOTA_API_URL = (
  import.meta.env.VITE_PRATHENTIC_QUOTA_API_URL || ''
).trim()

export function isPrathenticApiConfigured() {
  return (
    PRATHENTIC_QUOTA_API_URL.startsWith('https://') &&
    !PRATHENTIC_QUOTA_API_URL.includes('GANTI_DENGAN_DEPLOYMENT_ID')
  )
}

export async function fetchPrathenticQuotas() {
  if (!isPrathenticApiConfigured()) {
    return { status: 'unconfigured', divisions: null, updatedAt: null }
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 10000)

  try {
    const separator = PRATHENTIC_QUOTA_API_URL.includes('?') ? '&' : '?'
    const response = await fetch(
      `${PRATHENTIC_QUOTA_API_URL}${separator}t=${Date.now()}`,
      {
        method: 'GET',
        signal: controller.signal,
        cache: 'no-store',
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    if (!data || data.ok !== true || !Array.isArray(data.divisions)) {
      throw new Error(data?.error || 'Format respons API tidak valid.')
    }

    return {
      status: 'live',
      divisions: data.divisions,
      updatedAt: data.updatedAt || new Date().toISOString(),
    }
  } catch (error) {
    return {
      status: 'error',
      error: error?.message || 'Gagal mengambil data kuota.',
      divisions: null,
      updatedAt: null,
    }
  } finally {
    clearTimeout(timeoutId)
  }
}
