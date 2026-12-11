import { useMemo } from 'react'

export default function useMagnetic(strength = 8) {
  return useMemo(() => {
    const reduced = () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return {
      onPointerMove: (e) => {
        if (reduced()) return
        const el = e.currentTarget
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`
      },
      onPointerLeave: (e) => {
        e.currentTarget.style.transform = ''
      },
    }
  }, [strength])
}
