import { MessageCircle } from 'lucide-react'

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H8V13h2.8v8h3.4Z" fill="currentColor" stroke="none"/></svg>
}

const iconMap = { instagram: InstagramIcon, whatsapp: MessageCircle, facebook: FacebookIcon }

export function SocialIconLink({platform,href,label,className=''}) {
  const Icon=iconMap[platform]
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon/></a>
}
