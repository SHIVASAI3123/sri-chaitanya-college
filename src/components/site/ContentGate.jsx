import { Fragment, useEffect, useState } from 'react'
import { setSite, site } from '../../data/live'

const CACHE = 'scjc-content'

function stored() {
  try { return JSON.parse(localStorage.getItem(CACHE)) } catch { return null }
}

// The phone number inside the data Google reads follows the saved number.
function updateSearchData() {
  const node = document.querySelector('script[type="application/ld+json"]')
  if (node) node.textContent = node.textContent.replace(/("telephone":")[^"]*(")/g, `$1${site.contact.phoneLink}$2`)
}

// Shows the website with what the owner saved. A returning visitor sees the last copy at
// once; a first visitor waits a moment, then gets the built-in content if the server is slow.
export default function ContentGate({ children }) {
  const [shown, setShown] = useState(() => {
    const copy = stored()
    if (!copy) return null
    setSite(copy.content)
    return copy.version
  })

  useEffect(() => {
    let alive = true
    const timer = setTimeout(() => setShown(v => v ?? 0), 2500)
    fetch('/api/site/content', { cache: 'no-store' })
      .then(r => r.json())
      .then(data => {
        if (!alive || typeof data.version !== 'number') return
        try { localStorage.setItem(CACHE, JSON.stringify(data)) } catch { /* private mode */ }
        setSite(data.content)
        updateSearchData()
        setShown(data.version)
      })
      .catch(() => { if (alive) setShown(v => v ?? 0) })
    return () => { alive = false; clearTimeout(timer) }
  }, [])

  if (shown === null) return null
  return <Fragment key={shown}>{children}</Fragment>
}
