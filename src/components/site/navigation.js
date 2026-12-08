import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'

// Scroll position of every history entry, so "back" returns to the same place.
const positions = new Map()

export function ScrollManager() {
  const location = useLocation()
  const type = useNavigationType()
  const entry = useRef(location.key)
  const previous = useRef(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const save = () => positions.set(entry.current, window.scrollY)
    addEventListener('scroll', save, { passive: true })
    return () => removeEventListener('scroll', save)
  }, [])

  useLayoutEffect(() => {
    const before = previous.current
    previous.current = location
    entry.current = location.key
    // Opening or closing the menu / a photo, or switching a filter, must not move the page.
    if (before && before !== location && before.pathname === location.pathname
      && (before.state?.overlay || location.state?.overlay || location.state?.keepScroll)) {
      positions.set(location.key, window.scrollY)
      return undefined
    }
    if (location.hash) return undefined
    const top = type === 'POP' ? positions.get(location.key) || 0 : 0
    let frame = 0
    let tries = 0
    const move = () => {
      window.scrollTo({ top, behavior: 'instant' })
      if (Math.abs(window.scrollY - top) > 2 && ++tries < 30) frame = requestAnimationFrame(move)
    }
    move()
    return () => cancelAnimationFrame(frame)
  }, [location, type])

  return null
}

// A menu or photo viewer that is part of history: the phone's back button closes it.
export function useOverlay(name) {
  const location = useLocation()
  const navigate = useNavigate()
  const closing = useRef(false)
  const state = location.state?.overlay === name ? location.state : null
  const here = location.pathname + location.search
  useEffect(() => { closing.current = false }, [location])
  return {
    state,
    open: extra => navigate(here, { state: { overlay: name, ...extra } }),
    update: extra => navigate(here, { replace: true, state: { overlay: name, ...extra } }),
    close: () => {
      if (closing.current) return
      closing.current = true
      navigate(-1)
    },
  }
}
