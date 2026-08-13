import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { person } from '../data'
import useMagnetic from '../hooks/useMagnetic'

const links = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['certifications', 'Certifications'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
]

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0, visible: false })
  const listRef = useRef(null)
  const itemRefs = useRef({})
  const magnetic = useMagnetic(8)

  const movePill = useCallback((id) => {
    const list = listRef.current
    const el = id ? itemRefs.current[id] : null
    if (!list || !el) {
      setPill((p) => ({ ...p, visible: false }))
      return
    }
    if (getComputedStyle(list).display === 'none') {
      setPill((p) => ({ ...p, visible: false }))
      return
    }
    const lr = list.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    setPill({
      x: er.left - lr.left,
      y: er.top - lr.top,
      w: er.width,
      h: er.height,
      visible: true,
    })
  }, [])

  const highlighted = active === 'top' ? '' : active

  useLayoutEffect(() => {
    movePill(highlighted)
  }, [highlighted, open, movePill])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const onResize = () => movePill(highlighted)
    const ro = new ResizeObserver(onResize)
    ro.observe(list)
    window.addEventListener('resize', onResize)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [highlighted, movePill])

  useEffect(() => {
    const onScroll = () => setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a
          href="#top"
          className="nav-brand"
          onClick={() => {
            setOpen(false)
            movePill('')
          }}
        >
          KS<span className="nav-brand-dot">.</span>
        </a>
        <div ref={listRef} className={`nav-track${open ? ' open' : ''}`}>
          <span
            className={`nav-pill${pill.visible ? ' visible' : ''}`}
            style={{
              width: pill.w,
              height: pill.h,
              transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
            }}
            aria-hidden="true"
          />
          <ul className="nav-links">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  ref={(node) => {
                    itemRefs.current[href] = node
                  }}
                  href={`#${href}`}
                  className={highlighted === href ? 'active' : ''}
                  onClick={() => {
                    setOpen(false)
                    movePill(href)
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a
          className="btn btn-primary nav-cta"
          href={`mailto:${person.email}`}
          {...magnetic}
        >
          Hire Me
        </a>
        <button
          className={`nav-toggle${open ? ' open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
