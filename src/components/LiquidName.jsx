import { useLayoutEffect, useRef, useState } from 'react'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildLensHref({ w, h, text, fontFamily, fontWeight, fontSize, letterSpacing, x, y, bezel }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="Y" x1="0" x2="0" y1="3%" y2="97%">
        <stop offset="0%" stop-color="#0F0"/>
        <stop offset="100%" stop-color="#000"/>
      </linearGradient>
      <linearGradient id="X" x1="2%" x2="98%" y1="0" y2="0">
        <stop offset="0%" stop-color="#F00"/>
        <stop offset="100%" stop-color="#000"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="#808080"/>
    <g filter="blur(2px)">
      <rect width="${w}" height="${h}" fill="#000080"/>
      <rect width="${w}" height="${h}" fill="url(#Y)" style="mix-blend-mode:screen"/>
      <rect width="${w}" height="${h}" fill="url(#X)" style="mix-blend-mode:screen"/>
      <text x="${x}" y="${y}" fill="#808080" font-family="${escapeXml(fontFamily)}" font-weight="${fontWeight}" font-size="${fontSize}" letter-spacing="${letterSpacing}" filter="blur(${bezel}px)">${escapeXml(text)}</text>
    </g>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export default function LiquidName({ children }) {
  const text = String(children)
  const inkRef = useRef(null)
  const [mask, setMask] = useState('none')
  const [lens, setLens] = useState({ w: 420, h: 80, href: '', scale: 72 })

  useLayoutEffect(() => {
    const el = inkRef.current
    if (!el) return

    const paint = () => {
      const styles = getComputedStyle(el)
      const box = el.getBoundingClientRect()
      const w = Math.max(1, Math.ceil(box.width))
      const h = Math.max(1, Math.ceil(box.height))

      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(w * dpr)
      canvas.height = Math.ceil(h * dpr)
      const ctx = canvas.getContext('2d')
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#fff'
      const fontFamily = styles.fontFamily.replace(/"/g, "'")
      ctx.font = `${styles.fontStyle} ${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      if ('letterSpacing' in ctx) ctx.letterSpacing = styles.letterSpacing

      const range = document.createRange()
      range.selectNodeContents(el)
      const tRect = range.getBoundingClientRect()
      const metrics = ctx.measureText(text)
      const descent = metrics.actualBoundingBoxDescent || 0
      const x = Math.max(0, tRect.left - box.left)
      const y = tRect.bottom - box.top - descent
      ctx.fillText(text, x, y)
      setMask(`url("${canvas.toDataURL('image/png')}")`)

      const bezel = Math.max(6, Math.round(h * 0.12))
      const scale = Math.round(Math.min(140, Math.max(56, h * 1.15)))
      setLens({
        w,
        h,
        href: buildLensHref({
          w,
          h,
          text,
          fontFamily,
          fontWeight: styles.fontWeight,
          fontSize: styles.fontSize,
          letterSpacing: styles.letterSpacing,
          x,
          y,
          bezel,
        }),
        scale,
      })
    }

    paint()
    const ro = new ResizeObserver(paint)
    ro.observe(el)
    document.fonts?.ready?.then(paint)
    window.addEventListener('resize', paint)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', paint)
    }
  }, [text])

  const maskStyle = {
    WebkitMaskImage: mask,
    maskImage: mask,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskMode: 'alpha',
    maskMode: 'alpha',
  }

  return (
    <span className="name-liquid">
      <svg width="0" height="0" className="lg-svg" aria-hidden="true" focusable="false">
        <filter id="lg-filter" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {lens.href ? (
            <>
              <feImage
                x="0"
                y="0"
                width={lens.w}
                height={lens.h}
                href={lens.href}
                result="displacementMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale={lens.scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feColorMatrix
                type="matrix"
                result="displacedR"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale={Math.max(8, lens.scale - 2)}
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feColorMatrix
                type="matrix"
                result="displacedG"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale={Math.max(6, lens.scale - 4)}
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feColorMatrix
                type="matrix"
                result="displacedB"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              />
              <feBlend in="displacedR" in2="displacedG" mode="screen" result="rg" />
              <feBlend in="rg" in2="displacedB" mode="screen" />
            </>
          ) : null}
        </filter>
      </svg>
      <span className="name-liquid-lens" aria-hidden="true" style={maskStyle} />
      <span className="name-liquid-frost" aria-hidden="true" style={maskStyle} />
      <span className="name-liquid-shine" aria-hidden="true" style={maskStyle} />
      <span ref={inkRef} className="name-liquid-ink">
        {text}
      </span>
    </span>
  )
}
