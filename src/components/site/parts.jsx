import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, ClipboardPen, Clock3, House, Images, Mail, MapPin, Menu, MessageCircle, Phone, Play, ShieldCheck, X } from 'lucide-react'
import { useOverlay } from './navigation'
import { developerContact, socialLinks } from '../../data/socialLinks'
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
  const menu = useOverlay('menu')
  const open = !!menu.state
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const back = () => window.history.state?.idx > 0
    ? navigate(-1)
    : navigate(pathname.startsWith('/courses/') ? '/courses' : '/', { replace: true })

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
      <div className="st-lead">
        {pathname !== '/' && <button className="st-back" onClick={back} aria-label="Go back"><ChevronLeft size={24} /></button>}
        <Link className="lp-brand" to="/" replace={open} aria-label="Sri Chaitanya Junior College Korutla">
          <img className="st-logo" src="/images/logo.webp" alt="" width="256" height="256" />
          <span><b>Sri Chaitanya</b><small>Junior College <em>Korutla</em></small></span>
        </Link>
      </div>
      <nav className="st-nav" aria-label="Main">{nav.map(([l, h]) => <NavLink key={h} to={h} end={h === '/'}>{l}</NavLink>)}</nav>
      <div className="lp-header-cta">
        <Link className="lp-btn lp-btn-red sm" to="/admissions" replace={open}>Apply now</Link>
        <button className="st-burger" onClick={() => (open ? menu.close() : menu.open())} aria-expanded={open} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </div>
    {open && <nav className="st-drawer" aria-label="Mobile">
      {nav.map(([l, h]) => <NavLink key={h} to={h} end={h === '/'} replace>{l}<ChevronRight size={18} /></NavLink>)}
      <NavLink to="/admissions" replace>Admission form<ChevronRight size={18} /></NavLink>
      <div className="st-drawer-actions">
        <a className="lp-btn lp-btn-blue" href={`tel:${contact.phoneLink}`}><Phone size={18} /> Call us</a>
        <a className="lp-btn lp-btn-green" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
      </div>
    </nav>}
  </header>
}

// lucide has no brand logos, so these three are drawn here.
const Instagram = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" /></svg>
const Facebook = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.8l.5-3.3h-3.3V8.600c0-.9.4-1.8 1.9-1.8h1.5V4c-.3 0-1.3-.2-2.400-.2-2.500 0-4.100 1.500-4.100 4.200v2.700H7.600V14h2.800v8z" /></svg>
const Youtube = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.200a3 3 0 0 0-2.1-2.1C18 5.600 12 5.600 12 5.600s-6 0-7.900.5A3 3 0 0 0 2 8.200 31 31 0 0 0 1.600 12 31 31 0 0 0 2 15.800a3 3 0 0 0 2.100 2.100c1.900.5 7.900.5 7.900.5s6 0 7.900-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.3-3.800zM10 15.200V8.800l5.500 3.2z" /></svg>

const skills = ['Website Development', 'Social Media Marketing', 'Digital Marketing', 'Content Creation', 'Video Production', 'Branding & Promotions']

function DeveloperCard() {
  const { instagram, whatsapp, facebook, email } = developerContact
  const links = [
    ['Instagram', instagram, Instagram],
    ['WhatsApp', whatsapp && `https://wa.me/${whatsapp}`, MessageCircle],
    ['Facebook', facebook, Facebook],
    ['Email', email && `mailto:${email}`, Mail],
  ].filter(([, url]) => url)
  return <aside className="st-dev" aria-label="Website developer">
    <p className="st-dev-head">Website Designed &amp; Developed By</p>
    <article>
      <header>
        <span className="mark" aria-hidden="true">SJ</span>
        <span><h3>Shivasai Jagilam</h3><em>Website Developer · Social Media Marketer · Content Creator · Digital Branding &amp; Marketing</em></span>
      </header>
      <p>Shivasai Jagilam is a digital creator and web developer focused on building modern digital experiences, website solutions, social media marketing strategies and creative brand promotions.</p>
      <ul>{skills.map(s => <li key={s}>{s}</li>)}</ul>
      {links.length > 0 && <nav aria-label="Contact the developer">{links.map(([name, url, Icon]) => <a key={name} href={url} target={url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer"><Icon size={18} />{name}</a>)}</nav>}
    </article>
  </aside>
}

function Footer() {
  // A network appears only when its real link is filled in src/data/socialLinks.js.
  const socials = [
    ['Instagram', socialLinks.college.instagram, Instagram],
    ['WhatsApp', waLink(hello), MessageCircle],
    ['Facebook', socialLinks.college.facebook, Facebook],
    ['YouTube', socialLinks.college.youtube, Youtube],
  ].filter(([, url]) => url && url !== '#')
  return <footer className="lp-footer"><div className="lp-wrap">
    <div className="st-foot">
      <div>
        <span className="lp-brand-f"><img className="st-logo" src="/images/logo.webp" alt="" width="256" height="256" loading="lazy" /><b>Sri Chaitanya Junior College</b></span>
        <p>Intermediate college in Korutla, recognised by the Government of Telangana. MPC, BiPC, CEC and MEC, with separate classrooms for girls and boys.</p>
        <ul className="st-social">{socials.map(([name, url, Icon]) => <li key={name}><a className={name.toLowerCase()} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}><Icon /></a></li>)}</ul>
      </div>
      <div><h3>Quick links</h3>{nav.map(([l, h]) => <Link key={h} to={h}>{l}</Link>)}<Link to="/admissions">Admissions</Link></div>
      <div><h3>Courses</h3>{programs.map(p => <Link key={p.code} to={`/courses/${p.code.toLowerCase()}`}>{p.code} · {p.title}</Link>)}</div>
      <div>
        <h3>Contact</h3>
        <a href={`tel:${contact.phoneLink}`}><Phone size={16} />{contact.phoneDisplay}</a>
        <a href={contact.mapUrl} target="_blank" rel="noreferrer"><MapPin size={16} />{contact.address}</a>
        <p><Clock3 size={16} />{contact.hours}</p>
      </div>
    </div>
    <DeveloperCard />
    <small>© {new Date().getFullYear()} Sri Chaitanya Junior College, Korutla. All rights reserved.</small>
  </div></footer>
}

function BottomBar() {
  const { state } = useLocation()
  const [typing, setTyping] = useState(false)
  // Step aside while the phone keyboard is open, or behind the menu and photo viewer.
  useEffect(() => {
    const focus = e => setTyping(e.target.matches('input, textarea, select'))
    const blur = () => setTyping(false)
    document.addEventListener('focusin', focus)
    document.addEventListener('focusout', blur)
    return () => { document.removeEventListener('focusin', focus); document.removeEventListener('focusout', blur) }
  }, [])
  return <nav className={`lp-sticky ${typing || state?.overlay ? '' : 'show'}`} aria-label="Quick actions">
    <NavLink to="/" end><i><House size={21} /></i>Home</NavLink>
    <NavLink to="/courses"><i><BookOpen size={21} /></i>Courses</NavLink>
    <NavLink className="apply" to="/admissions"><i><ClipboardPen size={21} /></i>Apply</NavLink>
    <NavLink to="/gallery"><i><Images size={21} /></i>Gallery</NavLink>
    <a href={`tel:${contact.phoneLink}`}><i><Phone size={21} /></i>Call</a>
  </nav>
}

export function SiteLayout({ children }) {
  return <div className="lp">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main id="main-content">{children}</main>
    <Footer /><BottomBar />
  </div>
}

export function PageHero({ eyebrow, title, text, photo, compact }) {
  return <section className={`st-pagehero ${compact ? 'compact' : ''}`}>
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
  const viewer = useOverlay('photo')
  const count = items.length
  const at = viewer.state && items[viewer.state.at] ? viewer.state.at : null
  const touch = useRef(0)
  const show = i => viewer.update({ at: (i + count) % count })
  const swipe = e => {
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1))
  }
  useEffect(() => {
    if (at === null) return undefined
    const keys = e => {
      if (e.key === 'Escape') viewer.close()
      if (e.key === 'ArrowRight') show(at + 1)
      if (e.key === 'ArrowLeft') show(at - 1)
    }
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', keys)
    return () => { removeEventListener('keydown', keys); document.body.style.overflow = '' }
  })
  return <>
    <div className="st-grid">{items.map((p, i) => <button key={p.name} onClick={() => viewer.open({ at: i })}>
      <img src={img(p.name, true)} alt={p.title} loading="lazy" decoding="async" /><span>{p.title}</span>
    </button>)}</div>
    {at !== null && <div className="st-lightbox" role="dialog" aria-modal="true" aria-label={items[at].title}
      onTouchStart={e => { touch.current = e.touches[0].clientX }} onTouchEnd={swipe}>
      <button className="close" onClick={viewer.close} aria-label="Close" autoFocus><X /></button>
      <button className="prev" onClick={() => show(at - 1)} aria-label="Previous photo"><ChevronLeft /></button>
      <img src={img(items[at].name)} alt={items[at].title} />
      <button className="next" onClick={() => show(at + 1)} aria-label="Next photo"><ChevronRight /></button>
      <p>{items[at].title} · {at + 1}/{count}</p>
    </div>}
  </>
}

export function AdmissionForm({ initialProgram = '' }) {
  const [program, setProgram] = useState(initialProgram)
  const [form, setForm] = useState({ student: '', parent: '', mobile: '', village: '', school: '', block: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState('')
  // Extra questions are folded away on phones so the form fits one screen.
  const [wide] = useState(() => window.matchMedia('(min-width: 960px)').matches)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const set = k => e => {
    let value = e.target.value
    if (k === 'mobile') {
      value = value.replace(/\D/g, '')
      if (value.length > 10) value = value.replace(/^(91|0)/, '')
      value = value.slice(0, 10)
    }
    setForm(f => ({ ...f, [k]: value }))
    setErrors(x => ({ ...x, [k]: '' }))
  }
  useEffect(() => { if (sent) doneRef.current?.scrollIntoView({ block: 'center' }) }, [sent])

  const submit = e => {
    e.preventDefault()
    const next = {}
    if (!form.student.trim()) next.student = 'Please enter the student’s name'
    if (!/^[6-9]\d{9}$/.test(form.mobile)) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!program) next.program = 'Please choose a group'
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      formRef.current.querySelector(`[data-field="${first}"] :is(input, button)`)?.focus()
      return
    }
    const lines = [
      '*New admission enquiry* (website)',
      `Student: ${form.student.trim()}`,
      form.parent && `Parent: ${form.parent.trim()}`,
      `Mobile: ${form.mobile}`,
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

  if (sent) return <div className="lp-form-done" ref={doneRef}>
    <span><MessageCircle size={28} /></span>
    <h3>Now press “Send” in WhatsApp</h3>
    <p>Your details are typed for you. The enquiry reaches the college only after you press send.</p>
    <a className="lp-btn lp-btn-green" href={sent} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Open WhatsApp again</a>
    <button className="lp-link" onClick={() => setSent('')}>Edit details</button>
  </div>

  return <form className="lp-form" ref={formRef} onSubmit={submit} noValidate>
    <label data-field="student">Student name *<input name="student" value={form.student} onChange={set('student')} autoComplete="name" autoCapitalize="words" placeholder="Full name" aria-invalid={!!errors.student} />{errors.student && <em role="alert">{errors.student}</em>}</label>
    <label data-field="mobile">Mobile number *<input name="mobile" type="tel" value={form.mobile} onChange={set('mobile')} inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" aria-invalid={!!errors.mobile} />{errors.mobile && <em role="alert">{errors.mobile}</em>}</label>
    <fieldset data-field="program"><legend>Group *</legend>
      <div className="lp-chips st-groups">{programs.map(p => <button type="button" key={p.code} className={program === p.code ? 'on' : ''} aria-pressed={program === p.code} onClick={() => { setProgram(p.code); setErrors(x => ({ ...x, program: '' })) }}>{p.code}<small>{p.tracks.join(' · ')}</small></button>)}</div>
      {errors.program && <em role="alert">{errors.program}</em>}
    </fieldset>
    <fieldset><legend>Student is a</legend><div className="lp-chips st-two">{['Boy', 'Girl'].map(x => <button type="button" key={x} className={form.block === x ? 'on' : ''} aria-pressed={form.block === x} onClick={() => setForm({ ...form, block: form.block === x ? '' : x })}>{x}</button>)}</div></fieldset>
    <details className="st-extra" open={wide || undefined}>
      <summary>Add more details <small>optional</small></summary>
      <div>
        <label>Parent name<input name="parent" value={form.parent} onChange={set('parent')} autoCapitalize="words" placeholder="Father or mother" /></label>
        <label>Village / Town<input name="village" value={form.village} onChange={set('village')} autoComplete="address-level2" autoCapitalize="words" placeholder="Where you live" /></label>
        <label>10th class school<input name="school" value={form.school} onChange={set('school')} autoCapitalize="words" placeholder="School name" /></label>
        <label>Message<textarea name="message" rows={2} value={form.message} onChange={set('message')} placeholder="Any question for us" /></label>
      </div>
    </details>
    <button className="lp-btn lp-btn-red full"><Phone size={18} /> Request call back</button>
    <p className="lp-privacy"><ShieldCheck size={14} /> WhatsApp opens with your details. Press Send.</p>
  </form>
}
