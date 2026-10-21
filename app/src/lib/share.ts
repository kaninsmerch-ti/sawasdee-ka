import { logEvent } from './analytics'

export type ShareOutcome = 'shared' | 'cancelled' | 'fallback'

export function isInLine(): boolean {
  return /Line\//i.test(navigator.userAgent)
}

export function isIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent)
}

/**
 * Share a PNG blob through the native share sheet (LINE appears as a target
 * on both Android and iOS). Returns 'fallback' when the browser cannot share
 * files, so the caller can show the long-press-to-save overlay instead.
 */
export async function shareImage(blob: Blob, title: string): Promise<ShareOutcome> {
  const file = new File([blob], 'sawasdee.png', { type: 'image/png' })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  logEvent('share_attempt', { inLine: isInLine(), ios: isIOS() })
  if (typeof nav.share === 'function' && typeof nav.canShare === 'function' && nav.canShare({ files: [file] })) {
    try {
      await nav.share({ files: [file], title })
      logEvent('share_success')
      return 'shared'
    } catch (err) {
      // AbortError = user closed the sheet. Anything else: fall back.
      if ((err as Error).name === 'AbortError') return 'cancelled'
      logEvent('share_fallback', { reason: (err as Error).name })
      return 'fallback'
    }
  }
  logEvent('share_fallback', { reason: 'unsupported' })
  return 'fallback'
}

/** Trigger a download. On iOS Safari this opens the image; long-press saves it. */
export function downloadImage(blob: Blob, filename = 'sawasdee.png'): void {
  logEvent('save_attempt')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  logEvent('save_success')
}
