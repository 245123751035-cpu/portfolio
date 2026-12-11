import { useCallback, useEffect, useState } from 'react'

function useSoftPhoto(src) {
  const [url, setUrl] = useState(src)

  useEffect(() => {
    let dead = false
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const w = 56
      const h = Math.max(40, Math.round((img.naturalHeight / img.naturalWidth) * w))
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, w, h)
      try {
        const next = canvas.toDataURL('image/jpeg', 0.74)
        if (!dead) setUrl(next)
      } catch {
        if (!dead) setUrl(src)
      }
    }
    img.src = src
    return () => {
      dead = true
    }
  }, [src])

  return url
}
import Navbar from './components/Navbar'
import SlideDots from './components/SlideDots'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Loader from './components/Loader'
import { person } from './data'
import './index.css'

const slideIds = ['top', 'about', 'projects', 'certifications', 'achievements', 'contact']

function App() {
  const [active, setActive] = useState('top')
  const [ready, setReady] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const softPhoto = useSoftPhoto(person.photo)

  useEffect(() => {
    document.body.classList.toggle('is-booting', !ready)
    return () => document.body.classList.remove('is-booting')
  }, [ready])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 920px)')
    const sync = () => setNarrow(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!ready) return
    const slides = document.querySelectorAll('.slide')
    const ratios = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('in')
          ratios.set(entry.target.id, entry.intersectionRatio)
        }
        let best = 'top'
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }
        if (bestRatio > 0) setActive(best)
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75] }
    )
    slides.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [ready])

  useEffect(() => {
    if (!ready) return
    const root = document.documentElement
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      root.style.setProperty('--stage-blur', `${(p * 28).toFixed(2)}px`)
      root.style.setProperty('--stage-veil', (0.12 + p * 0.42).toFixed(3))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ready])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (!ready) return <Loader onDone={onReady} />

  return (
    <>
      <div className="stage-photo" aria-hidden="true">
        <img className="stage-photo-wash" src={softPhoto} alt="" />
        <img className="stage-photo-extend" src={narrow ? softPhoto : person.photo} alt="" />
        <img className="stage-photo-face" src={person.photo} alt="" />
      </div>
      <div className="stage-veil" aria-hidden="true" />
      <div className="app-shell is-ready">
        <Navbar active={active} />
        <main className="deck">
          <Hero />
          <About />
          <Projects />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
        <SlideDots ids={slideIds} active={active} onSelect={goTo} />
      </div>
    </>
  )
}

export default App
