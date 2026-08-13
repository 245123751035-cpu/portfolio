import { useEffect, useState } from 'react'
import { person, projects, certificates, achievements } from '../data'

function mediaSrc(item) {
  return typeof item === 'string' ? item : item.src
}

function collectAssets() {
  const urls = [person.photo]
  for (const group of [projects, certificates, achievements]) {
    for (const item of group) {
      for (const media of item.media || []) {
        const src = mediaSrc(media)
        if (src) urls.push(src)
      }
    }
  }
  return [...new Set(urls)]
}

function loadAsset(src) {
  return new Promise((resolve) => {
    const finish = () => resolve(src)
    const timer = window.setTimeout(finish, 10000)

    if (src.endsWith('.mp4')) {
      const video = document.createElement('video')
      video.preload = 'auto'
      video.muted = true
      video.playsInline = true
      video.onloadeddata = () => {
        window.clearTimeout(timer)
        finish()
      }
      video.onerror = () => {
        window.clearTimeout(timer)
        finish()
      }
      video.src = src
      return
    }

    const img = new Image()
    img.onload = () => {
      window.clearTimeout(timer)
      finish()
    }
    img.onerror = () => {
      window.clearTimeout(timer)
      finish()
    }
    img.src = src
  })
}

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cancelled = false
    const assets = collectAssets()
    const started = performance.now()
    let finished = 0

    const tick = () => {
      finished += 1
      if (!cancelled) setProgress(Math.round((finished / (assets.length + 1)) * 100))
    }

    const run = async () => {
      const fontWait = document.fonts?.ready?.catch(() => {}) || Promise.resolve()
      fontWait.then(tick)

      await Promise.all(assets.map((src) => loadAsset(src).then(tick)))
      await fontWait

      const elapsed = performance.now() - started
      if (elapsed < 700) {
        await new Promise((r) => setTimeout(r, 700 - elapsed))
      }
      if (!cancelled) {
        setProgress(100)
        onDone()
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [onDone])

  return (
    <div className="boot" role="status" aria-live="polite" aria-label="Loading portfolio">
      <p className="boot-mark">
        KS<span>.</span>
      </p>
      <div className="boot-track">
        <span className="boot-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
