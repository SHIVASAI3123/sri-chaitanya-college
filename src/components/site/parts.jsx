import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, ClipboardPen, House, Menu, MessageCircle, Phone, Play, ShieldCheck, X } from 'lucide-react'
import { socialLinks } from '../../data/socialLinks'
import { contact, img, nav, parentReviews, programs, reels, studentReviews, videos } from '../../data/siteData'

export const waLink = text => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
export const hello = 'Hello, I would like to know about admissions at Sri Chaitanya Junior College, Korutla.'

export function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px 25% 0px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

export function Head({ eyebrow, title, text, light }) {
  return <Reveal className={`lp-head ${light ? 'light' : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</Reveal>
}

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const update = () => setSolid(scrollY > 20)
    update(); addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return <header className={`lp-header ${solid || open ? 'solid' : ''}`}>
    <div className="lp-wrap lp-header-in">
      <Link className="lp-brand" to="/" aria-label="Sri Chaitanya Junior College Korutla">
        <img className="st-logo" src="/images/logo.webp" alt="" width="256" height="256" />
        <span><b>Sri Chaitanya</b><small>Junior College · Korutla</small></span>
      </Link>
      <nav className="st-nav" aria-label="Main">{nav.map(([l, h]) => <NavLink key={h} to={h} end={h === '/'}>{l}</NavLink>)}</nav>
      <div className="lp-header-cta">
        <Link className="lp-btn lp-btn-red sm" to="/admissions">Apply now</Link>
        <button className="st-burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </div>
    {open && <nav className="st-drawer" aria-label="Mobile">
      {nav.map(([l, h]) => <NavLink key={h} to={h} end={h === '/'} onClick={() => setOpen(false)}>{l}<ChevronRight size={18} /></NavLink>)}
      <a className="lp-btn lp-btn-blue" href={`tel:${contact.phoneLink}`}><Phone size={18} /> {contact.phoneDisplay}</a>
    </nav>}
  </header>
}

function Footer() {
  return <footer className="lp-footer"><div className="lp-wrap">
    <div className="st-foot">
      <div><span className="lp-brand-f"><img className="st-logo" src="/images/logo.webp" alt="" width="256" height="256" /><b>Sri Chaitanya Junior College</b></span><p>{contact.address}</p><p>{contact.hours}</p></div>
      <div><h3>Explore</h3>{nav.slice(1).map(([l, h]) => <Link key={h} to={h}>{l}</Link>)}</div>
      <div><h3>Courses</h3>{programs.map(p => <Link key={p.code} to={`/courses/${p.code.toLowerCase()}`}>{p.code} · {p.title}</Link>)}</div>
      <div><h3>Contact</h3><a href={`tel:${contact.phoneLink}`}>{contact.phoneDisplay}</a><a href={waLink(hello)} target="_blank" rel="noreferrer">WhatsApp</a><a href={socialLinks.college.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={contact.mapUrl} target="_blank" rel="noreferrer">Google Maps</a></div>
    </div>
    <small>© 2026 Sri Chaitanya Junior College, Korutla. All rights reserved. · Designed &amp; developed by Shivasai Jagilam</small>
  </div></footer>
}

function StickyBar() {
  return <nav className="lp-sticky show" aria-label="Quick actions">
    <NavLink to="/" end><House size={20} />Home</NavLink>
    <NavLink to="/courses"><BookOpen size={20} />Courses</NavLink>
    <Link className="apply" to="/admissions"><i><ClipboardPen size={22} /></i>Apply</Link>
    <a href={`tel:${contact.phoneLink}`}><Phone size={20} />Call</a>
    <a className="wa" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={20} />WhatsApp</a>
  </nav>
}

export function SiteLayout({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return <div className="lp">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main id="main-content">{children}</main>
    <Footer /><StickyBar />
  </div>
}

export function PageHero({ eyebrow, title, text, photo }) {
  return <section className="st-pagehero">
    <img src={img(photo)} alt="" aria-hidden="true" />
    <div className="lp-wrap"><span className="lp-badge">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
  </section>
}

function youtubeId(url) {
  return url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1]
}

export function VideoSlot({ id }) {
  const v = videos[id]
  const [playing, setPlaying] = useState(false)
  const yt = v.src ? youtubeId(v.src) : null
  return <figure className="st-video">
    <div>
      {v.src && !yt && <video src={v.src} poster={img(v.poster)} controls muted loop playsInline autoPlay preload="metadata" />}
      {yt && playing && <iframe src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      {(!v.src || (yt && !playing)) && <>
        <img src={img(v.poster)} alt="" loading="lazy" />
        {yt
          ? <button className="st-play" onClick={() => setPlaying(true)} aria-label={`Play ${v.title}`}><Play size={26} /></button>
          : <><span className="st-play idle" aria-hidden="true"><Play size={24} /></span><span className="st-soon">Coming soon</span></>}
      </>}
    </div>
    <figcaption><b>{v.title}</b><span>{v.hint}</span></figcaption>
  </figure>
}

// One picture, two halves: girls and boys study separately.
export function Split({ girls, boys, small = true, className = '' }) {
  return <div className={`st-duo ${className}`}>
    <figure className="girls"><img src={img(girls, small)} alt="Girls’ classroom" loading="lazy" /><figcaption>Girls</figcaption></figure>
    <figure className="boys"><img src={img(boys, small)} alt="Boys’ classroom" loading="lazy" /><figcaption>Boys</figcaption></figure>
  </div>
}

function Reel({ reel }) {
  const [playing, setPlaying] = useState(false)
  const code = reel.url.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p)\/([\w-]+)/)?.[1]
  if (/\.(mp4|webm)$/i.test(reel.url)) return <figure className="st-reel">
    <video src={reel.url} poster={img(reel.poster, true)} controls playsInline preload="none" aria-label={reel.title} />
  </figure>
  return <figure className="st-reel">
    {code && playing
      ? <iframe src={`https://www.instagram.com/reel/${code}/embed/`} title={reel.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <>
        <img src={img(reel.poster, true)} alt="" loading="lazy" />
        {code
          ? <button className="st-play" onClick={() => setPlaying(true)} aria-label={`Play ${reel.title}`}><Play size={26} /></button>
          : <><span className="st-play idle" aria-hidden="true"><Play size={22} /></span><span className="st-soon">Coming soon</span></>}
        <figcaption>{reel.title}</figcaption>
      </>}
  </figure>
}

const reelSets = { reels, students: studentReviews, parents: parentReviews }

export function Reels({ set = 'reels' }) {
  return <div className="st-reels">{reelSets[set].map(r => <Reel key={r.title} reel={r} />)}</div>
}

export function VideoTabs() {
  const [set, setSet] = useState('reels')
  return <>
    <div className="st-vtabs" role="group" aria-label="Choose videos">
      {[['reels', 'Reels'], ['students', 'Students say'], ['parents', 'Parents say']].map(([id, label]) => <button key={id} className={set === id ? 'on' : ''} aria-pressed={set === id} onClick={() => setSet(id)}>{label}</button>)}
    </div>
    <Reels key={set} set={set} />
    <a className="st-more" href={socialLinks.college.instagram} target="_blank" rel="noreferrer">Follow us on Instagram <ArrowRight size={16} /></a>
  </>
}

export function PhotoGrid({ items }) {
  const [at, setAt] = useState(null)
  const count = items.length
  useEffect(() => {
    if (at === null) return
    const keys = e => {
      if (e.key === 'Escape') setAt(null)
      if (e.key === 'ArrowRight') setAt(i => (i + 1) % count)
      if (e.key === 'ArrowLeft') setAt(i => (i + count - 1) % count)
    }
    addEventListener('keydown', keys)
    return () => removeEventListener('keydown', keys)
  }, [at, count])
  return <>
    <div className="st-grid">{items.map((p, i) => <button key={p.name} onClick={() => setAt(i)}>
      <img src={img(p.name, true)} alt={p.title} loading="lazy" /><span>{p.title}</span>
    </button>)}</div>
    {at !== null && items[at] && <div className="st-lightbox" role="dialog" aria-modal="true" aria-label={items[at].title}>
      <button className="close" onClick={() => setAt(null)} aria-label="Close"><X /></button>
      <button className="prev" onClick={() => setAt((at + count - 1) % count)} aria-label="Previous photo"><ChevronLeft /></button>
      <img src={img(items[at].name)} alt={items[at].title} />
      <button className="next" onClick={() => setAt((at + 1) % count)} aria-label="Next photo"><ChevronRight /></button>
      <p>{items[at].title} · {at + 1}/{count}</p>
    </div>}
  </>
}

export function AdmissionForm({ initialProgram = '' }) {
  const [program, setProgram] = useState(initialProgram)
  const [form, setForm] = useState({ student: '', parent: '', mobile: '', village: '', school: '', block: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState('')
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    const next = {}
    if (!form.student.trim()) next.student = 'Please enter the student’s name'
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!program) next.program = 'Please choose a group'
    setErrors(next)
    if (Object.keys(next).length) return
    const lines = [
      '*New admission enquiry* (website)',
      `Student: ${form.student.trim()}`,
      form.parent && `Parent: ${form.parent.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      form.village && `Village/Town: ${form.village.trim()}`,
      form.school && `10th school: ${form.school.trim()}`,
      form.block && `Student is a: ${form.block}`,
      `Group: ${program}`,
      form.message && `Message: ${form.message.trim()}`,
    ].filter(Boolean).join('\n')
    const link = waLink(lines)
    setSent(link)
    window.open(link, '_blank', 'noopener')
  }

  if (sent) return <div className="lp-form-done">
    <span><MessageCircle size={28} /></span>
    <h3>Now press “Send” in WhatsApp</h3>
    <p>Your details are typed for you. The enquiry reaches the college only after you press send.</p>
    <a className="lp-btn lp-btn-green" href={sent} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Open WhatsApp again</a>
    <button className="lp-link" onClick={() => setSent('')}>Edit details</button>
  </div>

  return <form className="lp-form" onSubmit={submit} noValidate>
    <label>Student name *<input value={form.student} onChange={set('student')} autoComplete="name" aria-invalid={!!errors.student} />{errors.student && <em role="alert">{errors.student}</em>}</label>
    <label>Parent name<input value={form.parent} onChange={set('parent')} /></label>
    <label>Mobile number *<input value={form.mobile} onChange={set('mobile')} inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile number" aria-invalid={!!errors.mobile} />{errors.mobile && <em role="alert">{errors.mobile}</em>}</label>
    <label>Village / Town<input value={form.village} onChange={set('village')} /></label>
    <label>10th class school<input value={form.school} onChange={set('school')} /></label>
    <fieldset><legend>Student is a</legend><div className="lp-chips">{['Boy', 'Girl'].map(x => <button type="button" key={x} className={form.block === x ? 'on' : ''} aria-pressed={form.block === x} onClick={() => setForm({ ...form, block: x })}>{x}</button>)}</div></fieldset>
    <fieldset><legend>Group *</legend>
      <div className="lp-chips">{programs.map(p => <button type="button" key={p.code} className={program === p.code ? 'on' : ''} aria-pressed={program === p.code} onClick={() => setProgram(p.code)}>{p.code}<small>{p.tracks.join(' · ')}</small></button>)}</div>
      {errors.program && <em role="alert">{errors.program}</em>}
    </fieldset>
    <label>Message<textarea rows={3} value={form.message} onChange={set('message')} /></label>
    <button className="lp-btn lp-btn-green full"><MessageCircle size={18} /> Send on WhatsApp <ArrowRight size={18} /></button>
    <p className="lp-privacy"><ShieldCheck size={14} /> Your details go only to the college’s WhatsApp.</p>
  </form>
}
