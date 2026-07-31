import { useState } from 'react'

const FALLBACK_IMAGE = '/images/placeholders/profile.svg'

export default function ProfileImage({ src, alt, ...props }) {
  const [failed, setFailed] = useState(false)
  return <img {...props} src={failed || !src ? FALLBACK_IMAGE : src} alt={alt} onError={() => setFailed(true)} />
}
