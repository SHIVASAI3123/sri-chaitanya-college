import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, BookOpenCheck, Check, ChevronDown, ChartNoAxesCombined, Clock3, HeartHandshake,
  LogIn, MapPin, MessageCircle, Phone, Quote, ShieldCheck, Sparkles, Target, Users, Star,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { publicService } from '../../services/api'
import { socialLinks } from '../../data/socialLinks'
import {
  SHOW_SAMPLE_TAGS, contact, stats, programs, reasons, steps, results, voices, leaders, gallery, faqs, facultyList,
} from '../../data/landingData'

const icons = { users: Users, clipboard: BookOpenCheck, target: Target, heart: HeartHandshake, chart: ChartNoAxesCombined, phone: Phone }
const HERO = '/images/placeholders/college-hero.png'
const SHEET_FACULTY = '/images/placeholders/faculty-contact-sheet.png'
const SHEET_GALLERY = '/images/placeholders/campus-gallery-contact-sheet.png'

export function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

export function Head({ eyebrow, title, text, light }) {
  return <Reveal className={`lp-head ${light ? 'light' : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</Reveal>
}

export function Sample() {
  return SHOW_SAMPLE_TAGS ? <i className="lp-sample">Sample</i> : null
}

export function LandingHeader({ onLogin, home = true }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const update = () => setSolid(scrollY > 30)
    update(); addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return <header className={`lp-header ${solid ? 'solid' : ''}`}>
    <div className="lp-wrap lp-header-in">
      <Link className="lp-brand" to="/" aria-label="Sri Chaitanya Junior College Korutla">
        <span className="lp-mark">SC</span>
        <span><b>Sri Chaitanya</b><small>Junior College · Korutla</small></span>
      </Link>
      <nav className="lp-nav" aria-label="Sections">
        {[['Programs', '#programs'], ['Why us', '#why'], ['Results', '#results'], ['Campus', '#campus'], ['Contact', '#contact']].map(([l, h]) => <Link key={h} to={`/${h}`}>{l}</Link>)}
      </nav>
      <div className="lp-header-cta">
        <button className="lp-login" onClick={onLogin} aria-label="Student and parent login"><LogIn size={16} /><span>Login</span></button>
        <a className="lp-btn lp-btn-red sm" href={home ? '#apply' : '#apply'}>Apply now</a>
      </div>
    </div>
  </header>
}

function Hero() {
  return <section className="lp-hero" id="top">
    <div className="lp-hero-bg" aria-hidden="true"><i /><i /><i /></div>
    <motion.div className="lp-hero-photo" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
      <img src={HERO} alt="" width="1250" height="1000" fetchPriority="high" />
    </motion.div>
    <div className="lp-wrap lp-hero-grid">
      <div className="lp-hero-copy">
        <motion.span className="lp-badge" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={14} /> Admissions open 2026–27</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.7 }}>
          Your child’s <em>bright future</em> starts right here.
        </motion.h1>
        <motion.p className="lp-te" lang="te" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>మీ పిల్లల భవిష్యత్తుకు మొదటి అడుగు — శ్రీ చైతన్య, కోరుట్ల</motion.p>
        <motion.p className="lp-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          MPC · BiPC · MEC · CEC with EAPCET, JEE Main, NEET and CA Foundation coaching, weekly tests and personal guidance.
        </motion.p>
        <motion.div className="lp-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <a className="lp-btn lp-btn-red" href="#apply">Apply now <ArrowRight size={18} /></a>
          <a className="lp-btn lp-btn-ghost" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hello, I would like to know about admissions at Sri Chaitanya Junior College, Korutla.')}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
        </motion.div>
        <ul className="lp-trust">
          <li><Check size={15} /> Separate blocks for girls &amp; boys</li>
          <li><Check size={15} /> Weekly tests</li>
          <li><Check size={15} /> Parent updates</li>
        </ul>
      </div>
      <div className="lp-hero-space" role="img" aria-label="Sri Chaitanya Junior College Korutla students and campus" />
    </div>
  </section>
}

function Stats() {
  return <section className="lp-stats" aria-label="College at a glance"><div className="lp-wrap lp-stats-grid">
    {stats.map((s, i) => <Reveal key={s.label} delay={i * 0.05}><b>{s.value}</b><span>{s.label}</span></Reveal>)}
  </div></section>
}

function Programs({ onPick }) {
  return <section className="lp-section" id="programs"><div className="lp-wrap"><div className="lp-box">
    <Head eyebrow="Our programs" title="Four pathways. One standard of excellence." text="Open a program to see its syllabus, faculty and career paths." />
    <div className="lp-programs">
      {programs.map((p, i) => <Reveal key={p.code} delay={i * 0.06}>
        <article className={`lp-program ${p.tone}`}>
          <div className="lp-program-top"><b>{p.code}</b><span>{p.exam}</span></div>
          <h3>{p.title}</h3>
          <p>{p.subjects}</p>
          <small>{p.careers}</small>
          <Link to={`/courses/${p.code.toLowerCase()}`}>View {p.code} details <ArrowRight size={16} /></Link>
          <button type="button" className="lp-enq" onClick={() => { onPick(p.code); document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' }) }}>Quick enquiry</button>
        </article>
      </Reveal>)}
    </div>
  </div></div></section>
}

function Why() {
  return <section className="lp-section lp-soft" id="why"><div className="lp-wrap">
    <Head eyebrow="Why parents choose us" title="Everything a student needs, in one focused place." />
    <div className="lp-why">
      {reasons.map((r, i) => { const Icon = icons[r.icon]; return <Reveal key={r.title} delay={i * 0.05} className={i === 0 ? 'lp-why-feature' : ''}>
        <article className={`lp-why-card c${i}`}>{i === 0 && <em className="lp-tag">Our strength</em>}<span><Icon size={i === 0 ? 28 : 22} /></span><h3>{r.title}</h3><p>{r.text}</p></article>
      </Reveal> })}
    </div>
  </div></section>
}

function Campus() {
  return <section className="lp-section" id="campus"><div className="lp-wrap"><div className="lp-box">
    <Head eyebrow="Care without compromise" title="Safe, separate learning spaces for girls and boys." />
    <div className="lp-campus">
      <Reveal><article className="lp-campus-card girls"><h3>Girls learning block</h3><ul>{['Separate learning block', 'Special care and regular monitoring', 'Personal guidance from the Principal'].map(x => <li key={x}><Check size={16} />{x}</li>)}</ul></article></Reveal>
      <Reveal delay={0.08}><article className="lp-campus-card boys"><h3>Boys learning block</h3><ul>{['Separate learning block', 'Academic discipline', 'Competitive, focused environment'].map(x => <li key={x}><Check size={16} />{x}</li>)}</ul></article></Reveal>
    </div>
    <div className="lp-gallery" aria-label="Campus gallery">
      {gallery.map(g => <figure key={g.title}><div role="img" aria-label={`${g.title} (sample image)`} style={{ backgroundImage: `url(${SHEET_GALLERY})`, backgroundPosition: g.crop }} /><figcaption>{g.title}{SHOW_SAMPLE_TAGS && <i className="lp-sample">Sample</i>}</figcaption></figure>)}
    </div>
  </div></div></section>
}

function Steps() {
  return <section className="lp-section lp-dark"><div className="lp-wrap">
    <Head light eyebrow="Admission made simple" title="From enquiry to classroom in four steps." />
    <ol className="lp-steps">{steps.map((s, i) => <Reveal key={s.n} delay={i * 0.07}><li><b>{s.n}</b><h3>{s.title}</h3><p>{s.text}</p></li></Reveal>)}</ol>
    <Reveal><a className="lp-btn lp-btn-red" href="#apply">Start your enquiry <ArrowRight size={18} /></a></Reveal>
  </div></section>
}

function Results() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI(x => (x + 1) % voices.length), 6000)
    return () => clearInterval(t)
  }, [reduce])
  return <section className="lp-section" id="results"><div className="lp-wrap">
    <Head eyebrow="Results & voices" title="Progress worth recognising." text="Verified result records and testimonials will replace the sample content below." />
    <div className="lp-results">{results.map((r, n) => <Reveal key={n} delay={n * 0.06}><article className="lp-result"><span className="lp-result-course">{r.course} · {r.year}</span><h3>{r.name}</h3><p>{r.note}</p><Sample /></article></Reveal>)}</div>
    <div className="lp-voice">
      <Quote size={30} aria-hidden="true" />
      <AnimatePresence mode="wait"><motion.blockquote key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        <p>“{voices[i].quote}”</p><footer>{voices[i].who} <Sample /></footer>
      </motion.blockquote></AnimatePresence>
      <div className="lp-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(n => <Star key={n} size={16} />)}</div>
      <div className="lp-dots">{voices.map((_, n) => <button key={n} className={n === i ? 'on' : ''} aria-label={`Show testimonial ${n + 1}`} onClick={() => setI(n)} />)}</div>
    </div>
  </div></section>
}

function Leaders() {
  const [group, setGroup] = useState('MPC')
  const list = facultyList.filter(f => f.groups.includes(group))
  return <section className="lp-section lp-soft" id="faculty"><div className="lp-wrap">
    <Head eyebrow="Our guiding team" title="Led with care. Taught by experts." text="Meet the leadership and the subject faculty for every program." />
    <div className="lp-leaders">{leaders.map((l, n) => <Reveal key={l.name} delay={n * 0.08}><article className="lp-leader">
      <div role="img" aria-label={`${l.name}, ${l.role} (placeholder portrait)`} style={{ backgroundImage: `url(${SHEET_FACULTY})`, backgroundPosition: l.crop }} />
      <div><span>{l.role}</span><h3>{l.name}</h3></div>
    </article></Reveal>)}</div>
    <div className="lp-subhead"><h3>Subject faculty</h3><p>Choose a program to see its teaching team.</p></div>
    <div className="lp-tabs" role="tablist" aria-label="Faculty by program">{programs.map(p => <button key={p.code} role="tab" aria-selected={group === p.code} className={group === p.code ? 'on' : ''} onClick={() => setGroup(p.code)}>{p.code}</button>)}</div>
    <div className="lp-faculty">{list.map(f => <article key={f.subject} className="lp-fac">
      <div role="img" aria-label={`${f.subject} faculty (placeholder portrait)`} style={{ backgroundImage: `url(${SHEET_FACULTY})`, backgroundPosition: f.crop }} />
      <span>{f.subject}</span><b>Name to be updated</b>{SHOW_SAMPLE_TAGS && <i className="lp-sample">Sample</i>}
    </article>)}</div>
  </div></section>
}

function Faq() {
  const [open, setOpen] = useState(0)
  return <section className="lp-section"><div className="lp-wrap lp-narrow">
    <Head eyebrow="Questions parents ask" title="Quick answers." />
    <div className="lp-faq">{faqs.map((f, n) => <div key={f.q} className={open === n ? 'open' : ''}>
      <button aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>{f.q}<ChevronDown size={20} /></button>
      <div className="lp-faq-a"><p>{f.a}</p></div>
    </div>)}</div>
  </div></section>
}

export function ApplyForm({ program, setProgram }) {
  const [form, setForm] = useState({ student: '', parent: '', mobile: '', message: '' })
  const [state, setState] = useState('idle')
  const [errors, setErrors] = useState({})
  const set = k => e => setForm({ ...form, [k]: e.target.value })
  const waText = `Hello, I am interested in admission at Sri Chaitanya Junior College, Korutla.\nStudent: ${form.student}\nParent: ${form.parent}\nProgram: ${program || 'Not decided'}\nMobile: ${form.mobile}`
  const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(waText)}`

  const submit = async e => {
    e.preventDefault()
    const next = {}
    if (!form.student.trim()) next.student = 'Please enter the student’s name'
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!program) next.program = 'Please choose a program'
    setErrors(next)
    if (Object.keys(next).length) return
    setState('sending')
    try {
      const note = [form.parent && `Parent: ${form.parent}`, form.message].filter(Boolean).join(' | ')
      await publicService.submitAdmission({ studentName: form.student.trim(), mobile: form.mobile.trim(), program: program.toUpperCase(), message: note || undefined })
      setState('done')
    } catch {
      setState('fallback')
    }
  }

  if (state === 'done') return <div className="lp-form-done"><span><Check size={28} /></span><h3>Thank you! Enquiry received.</h3><p>Our admissions team will call you soon on {form.mobile}.</p><a className="lp-btn lp-btn-green" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Also message us on WhatsApp</a></div>
  if (state === 'fallback') return <div className="lp-form-done"><span className="warn"><MessageCircle size={26} /></span><h3>One last tap to send</h3><p>We could not save your enquiry online right now. Send the same details on WhatsApp and we will reply quickly.</p><a className="lp-btn lp-btn-green" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Send on WhatsApp</a><button className="lp-link" onClick={() => setState('idle')}>Edit details</button></div>

  return <form className="lp-form" onSubmit={submit} noValidate>
    <label>Student name<input value={form.student} onChange={set('student')} autoComplete="name" placeholder="Student’s full name" aria-invalid={!!errors.student} />{errors.student && <em role="alert">{errors.student}</em>}</label>
    <label>Parent name <small>(optional)</small><input value={form.parent} onChange={set('parent')} placeholder="Parent / guardian name" /></label>
    <label>Mobile number<input value={form.mobile} onChange={set('mobile')} inputMode="numeric" maxLength={10} autoComplete="tel-national" placeholder="10-digit mobile number" aria-invalid={!!errors.mobile} />{errors.mobile && <em role="alert">{errors.mobile}</em>}</label>
    <fieldset><legend>Program of interest</legend>
      <div className="lp-chips">{programs.map(p => <button type="button" key={p.code} className={program === p.code ? 'on' : ''} aria-pressed={program === p.code} onClick={() => setProgram(p.code)}>{p.code}<small>{p.exam}</small></button>)}</div>
      {errors.program && <em role="alert">{errors.program}</em>}
    </fieldset>
    <label>Message <small>(optional)</small><textarea rows={3} value={form.message} onChange={set('message')} placeholder="Anything you would like us to know" /></label>
    <button className="lp-btn lp-btn-red full" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Request a call back'} <ArrowRight size={18} /></button>
    <p className="lp-privacy"><ShieldCheck size={14} /> Your details are used only to contact you about admissions.</p>
  </form>
}

export function Apply({ program, setProgram }) {
  return <section className="lp-section lp-apply" id="apply"><div className="lp-wrap lp-apply-grid">
    <Reveal className="lp-apply-copy">
      <span className="lp-badge dark"><Sparkles size={14} /> Admissions 2026–27</span>
      <h2>Take the first step today.</h2>
      <p>Share a few details and our team will call you to guide you on programs, campus visit and admission.</p>
      <ul><li><Check size={16} /> Free guidance, no obligation</li><li><Check size={16} /> Quick call back from the admissions team</li><li><Check size={16} /> Campus visit on request</li></ul>
      <a className="lp-call" href={`tel:${contact.phoneLink}`}><Phone size={18} /> {contact.phoneDisplay}</a>
    </Reveal>
    <Reveal delay={0.1} className="lp-form-card"><ApplyForm program={program} setProgram={setProgram} /></Reveal>
  </div></section>
}

export function Contact() {
  return <section className="lp-section" id="contact"><div className="lp-wrap lp-contact">
    <Reveal><span className="lp-eyebrow">Visit us</span><h2>Come experience the difference.</h2>
      <ul>
        <li><MapPin size={18} /><span>{contact.address}</span></li>
        <li><Phone size={18} /><a href={`tel:${contact.phoneLink}`}>{contact.phoneDisplay}</a></li>
        <li><Clock3 size={18} /><span>{contact.hours}</span></li>
      </ul>
      <div className="lp-actions"><a className="lp-btn lp-btn-blue" href={contact.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} /> Open in Maps</a>
        <a className="lp-btn lp-btn-outline" href={socialLinks.college.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></div>
    </Reveal>
  </div></section>
}

export function Footer() {
  return <footer className="lp-footer"><div className="lp-wrap">
    <div className="lp-footer-top"><span className="lp-brand-f"><span className="lp-mark">SC</span><b>Sri Chaitanya Junior College · Korutla</b></span><a href="#top">Back to top ↑</a></div>
    <small>© 2026 Sri Chaitanya Junior College, Korutla. All rights reserved. · Designed &amp; developed by Shivasai Jagilam</small>
  </div></footer>
}

export function StickyBar() {
  const [show, setShow] = useState(false)
  const lock = useRef(false)
  useEffect(() => {
    const update = () => setShow(scrollY > 520 && !lock.current)
    const form = document.getElementById('apply')
    const io = form && new IntersectionObserver(([e]) => { lock.current = e.isIntersecting; update() }, { threshold: 0.15 })
    io?.observe(form)
    update(); addEventListener('scroll', update, { passive: true })
    return () => { io?.disconnect(); removeEventListener('scroll', update) }
  }, [])
  return <div className={`lp-sticky ${show ? 'show' : ''}`} role="navigation" aria-label="Quick actions">
    <a href={`tel:${contact.phoneLink}`}><Phone size={18} />Call</a>
    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
    <a className="primary" href="#apply">Apply now</a>
  </div>
}

export function useHashScroll() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) { return }
    const go = () => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' })
    const timers = [setTimeout(go, 150), setTimeout(go, 700)]
    return () => timers.forEach(clearTimeout)
  }, [hash])
}

export default function Landing({ onPortal }) {
  useHashScroll()
  const [program, setProgram] = useState('')
  return <div className="lp">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <LandingHeader onLogin={onPortal} />
    <main id="main-content">
      <Hero /><Stats />
      <Programs onPick={setProgram} />
      <Why /><Campus /><Steps /><Results /><Leaders /><Faq />
      <Apply program={program} setProgram={setProgram} />
      <Contact />
    </main>
    <Footer /><StickyBar />
  </div>
}
