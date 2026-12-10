import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Award, BookOpen, BookOpenCheck, ChartNoAxesCombined, Check, ChevronDown, Clock3, HeartHandshake, Images, MapPin,
  MessageCircle, Phone, Sparkles, Target, UserRound, Users, Video, Volume2, VolumeX,
} from 'lucide-react'
import { img } from '../../data/siteData'
import { site, t } from '../../data/live'
import { AdmissionForm, Head, PageHero, PhotoGrid, Reels, Reveal, SiteLayout, Split, VideoSlot, VideoTabs, hello, waLink } from './parts'

const icons = { users: Users, clipboard: BookOpenCheck, target: Target, heart: HeartHandshake, chart: ChartNoAxesCombined, phone: Phone }
const pick = names => names.map(n => site.photos.find(p => p.name === n) || { name: n, title: 'Our college' })

// Texts saved in /studio may contain {year}.
const words = block => Object.fromEntries(Object.entries(block).map(([k, v]) => [k, t(v)]))

function ProgramCards() {
  return <div className="lp-programs">{site.programs.map((p, i) => <Reveal key={p.code} delay={i * 0.05}>
    <Link className="st-course" to={`/courses/${p.code.toLowerCase()}`}>
      <Split girls={p.girls} boys={p.boys} />
      <div>
        <b>{p.code}</b><h3>{p.title}</h3>
        <p>{p.subjects.join(' · ')}</p>
        <ul>{p.tracks.map(t => <li key={t}>{t}</li>)}</ul>
        <span>View details <ArrowRight size={16} /></span>
      </div>
    </Link>
  </Reveal>)}</div>
}

function WhyCards() {
  return <div className="st-why">{site.reasons.map((r, i) => {
    const Icon = icons[r.icon] || Users
    return <Reveal key={i} delay={i * 0.05} className={i === 0 ? 'feature' : ''}>
      <article className={`w${i % 6}`}>
        <i className="ghost" aria-hidden="true"><Icon size={96} strokeWidth={1.4} /></i>
        <span className="ico"><Icon size={i === 0 ? 28 : 22} /></span>
        {i === 0 && <em>Our strength</em>}
        <h3>{r.title}</h3><p>{r.text}</p>
      </article>
    </Reveal>
  })}</div>
}

function Toppers() {
  return <div className="st-toppers">{site.toppers.map((x, i) => <Reveal key={i} delay={i * 0.06}>
    <article>
      <span className="face">{x.photo ? <img src={img(x.photo)} alt={x.name} loading="lazy" /> : <em aria-hidden="true">{x.name.split(' ').map(w => w[0]).join('')}</em>}<i><Award size={15} /></i></span>
      <b>{x.marks}</b><span className="group">{x.group}</span><h3>{x.name}</h3>
    </article>
  </Reveal>)}</div>
}

function Spaces() {
  return <section className="lp-section st-spaces"><div className="lp-wrap">
    <Head {...words(site.text.home.spaces)} />
    <div className="st-spaces-grid">{site.spaces.map((x, i) => <Reveal key={i} delay={i * 0.1}>
      <article className={x.tone}>
        <img src={img(x.photo)} alt={x.title} loading="lazy" />
        <div><span>{x.who}</span><h3>{x.title}</h3><ul>{x.points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul><Link to="/admissions">Apply now <ArrowRight size={16} /></Link></div>
      </article>
    </Reveal>)}</div>
  </div></section>
}

function FacultyGrid({ group = 'All' }) {
  const list = site.faculty.filter(f => group === 'All' || f.groups.includes(group))
  return <div className="st-faculty">{list.map((f, i) => <article key={i}>
    <span className="face">{f.photo ? <img src={img(f.photo)} alt={f.name} loading="lazy" /> : <UserRound size={30} aria-hidden="true" />}</span>
    <h3>{f.subject}</h3>
    {f.designation && <p className="st-role">{f.designation}</p>}
    <dl>
      <div><dt>Name</dt><dd>{f.name || '—'}</dd></div>
      <div><dt>Qualification</dt><dd>{f.qualification || '—'}</dd></div>
      <div><dt>Experience</dt><dd>{f.experience || '—'}</dd></div>
    </dl>
  </article>)}</div>
}

function AllFaculty() {
  const [group, setGroup] = useState('All')
  return <>
    <div className="lp-tabs st-grouptabs">{['All', ...site.programs.map(p => p.code)].map(g => <button key={g} className={g === group ? 'on' : ''} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
    <FacultyGrid group={group} />
  </>
}

// Without a home video, the college photos change one by one behind the headline.
function HeroMedia() {
  return <motion.div className="lp-hero-photo" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
    <div className="st-slides">{site.heroPhotos.map((n, i) => <img key={n} src={img(n)} alt="" style={{ animationDelay: `${i * 6 - 1.5}s` }} fetchPriority={i ? 'low' : 'high'} />)}</div>
  </motion.div>
}

// The college video melts into the blue hero: from the bottom on phones, from the left on laptops.
function HeroVideo() {
  const [muted, setMuted] = useState(true)
  return <div className="st-herovideo">
    <div><video src={site.heroVideo} poster={img(site.heroPhotos[0])} autoPlay muted={muted} loop playsInline preload="auto" aria-label="College video" /></div>
    <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
  </div>
}

function Leaders() {
  return <div className="st-leaders">{site.leaders.map((l, i) => <Reveal key={i} delay={i * 0.08}>
    <article><img src={img(l.photo)} alt={`${l.name}, ${l.role}`} loading="lazy" /><div><span>{l.role}</span><h3>{l.name}</h3><p>“{l.message}”</p></div></article>
  </Reveal>)}</div>
}

function ApplyBanner() {
  return <section className="lp-section lp-dark"><div className="lp-wrap st-banner">
    <div><h2>{t(site.text.banner.title)}</h2><p>{t(site.text.banner.text)}</p></div>
    <div className="lp-actions"><Link className="lp-btn lp-btn-red" to="/admissions">Admission form <ArrowRight size={18} /></Link><a className="lp-btn lp-btn-ghost" href={`tel:${site.contact.phoneLink}`}><Phone size={18} /> Call us</a></div>
  </div></section>
}

function QuickMenu() {
  const items = [['Courses', '/courses', BookOpen], ['Results', '/results', Award], ['Faculty', '/faculty', Users], ['Photos', '/gallery', Images], ['Videos', '/videos', Video], ['Contact', '/contact', MapPin]]
  return <div className="st-quickwrap"><nav className="lp-wrap st-quick" aria-label="Explore">{items.map(([label, to, Icon]) => <Link key={to} to={to}><span><Icon size={20} /></span>{label}</Link>)}</nav></div>
}

export function Home() {
  const home = site.text.home
  return <SiteLayout>
    <section className={`lp-hero ${site.heroVideo ? 'has-video' : ''}`}>
      <div className="lp-hero-bg" aria-hidden="true"><i /><i /><i /></div>
      {site.heroVideo ? <HeroVideo /> : <HeroMedia />}
      <div className="lp-wrap lp-hero-grid">
        <div>
          <span className="lp-badge"><Sparkles size={14} /> {t(home.badge)}</span>
          <h1>{t(home.titleStart)} <em>{t(home.titleHighlight)}</em> {t(home.titleEnd)}</h1>
          <p className="lp-te" lang="te">{t(home.telugu)}</p>
          <p className="lp-sub">{t(home.sub)}</p>
          <div className="st-both"><span className="girls">Girls</span><span className="boys">Boys</span><b>{home.separate}</b></div>
          <div className="lp-actions">
            <Link className="lp-btn lp-btn-red" to="/admissions">Admission form <ArrowRight size={18} /></Link>
            <a className="lp-btn lp-btn-ghost" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
          </div>
          <ul className="lp-trust">{home.ticks.map(x => <li key={x}><Check size={15} /> {x}</li>)}</ul>
        </div>
        <div className="lp-hero-space" role="img" aria-label="Sri Chaitanya Junior College, Korutla" />
      </div>
    </section>
    <section className="lp-stats" aria-label="College at a glance"><div className="lp-wrap lp-stats-grid">{site.facts.map((f, i) => <div key={i}><b>{f.value}</b><span>{f.label}</span><span className="st-short">{f.short}</span></div>)}</div></section>
    <QuickMenu />

    <Spaces />

    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head {...words(home.toppers)} />
      <Toppers />
      <Link className="st-more" to="/results">See results <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section"><div className="lp-wrap">
      <Head {...words(home.courses)} />
      <ProgramCards />
    </div></section>

    <section className="lp-section lp-soft"><div className="lp-wrap st-split">
      <Reveal><VideoSlot id="tour" /></Reveal>
      <Reveal delay={0.1}><span className="lp-eyebrow">{t(home.about.eyebrow)}</span><h2>{t(home.about.title)}</h2><p>{t(home.about.text)}</p><Link className="lp-btn lp-btn-blue" to="/about">Know more <ArrowRight size={18} /></Link></Reveal>
    </div></section>

    <section className="lp-section lp-dark"><div className="lp-wrap"><Head light {...words(home.why)} /><WhyCards /></div></section>

    <section className="lp-section"><div className="lp-wrap">
      <Head {...words(home.faculty)} />
      <Leaders />
      <h3 className="st-subhead">All faculty</h3>
      <AllFaculty />
      <Link className="st-more" to="/faculty">Meet the faculty <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head {...words(home.photos)} />
      <div className="st-compact"><PhotoGrid items={pick(site.homePhotos)} /></div>
      <Link className="st-more" to="/gallery">All photos <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section lp-dark"><div className="lp-wrap">
      <Head light {...words(home.videos)} />
      <div className="st-feature"><VideoSlot id="classroom" /></div>
      <VideoTabs />
      <Link className="st-more st-more-gap" to="/videos">All videos <ArrowRight size={16} /></Link>
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function About() {
  const page = site.text.about
  return <SiteLayout>
    <PageHero {...words(page.hero)} />
    <section className="lp-section"><div className="lp-wrap st-split">
      <Reveal><img className="st-photo" src={img(page.photo)} alt="Main entrance of the college" /></Reveal>
      <Reveal delay={0.1}><span className="lp-eyebrow">{t(page.who.eyebrow)}</span><h2>{t(page.who.title)}</h2><p>{t(page.who.text)}</p><p>{t(page.whoMore)}</p></Reveal>
    </div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap st-narrow-video"><Head {...words(page.video)} /><VideoSlot id="tour" /></div></section>
    <Spaces />
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head {...words(page.leaders)} /><Leaders /><div className="st-videos two"><VideoSlot id="correspondent" /><VideoSlot id="principal" /></div></div></section>
    <section className="lp-section lp-dark"><div className="lp-wrap"><Head light {...words(page.approach)} /><WhyCards /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head {...words(page.facilities)} /><PhotoGrid items={pick(site.aboutPhotos)} /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Courses() {
  return <SiteLayout>
    <PageHero {...words(site.text.courses.hero)} />
    <section className="lp-section lp-soft"><div className="lp-wrap"><ProgramCards /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

function Syllabus({ code }) {
  const subjects = site.syllabus.filter(s => s.groups.includes(code))
  const [year, setYear] = useState(0)
  const [at, setAt] = useState(0)
  const key = year ? 'year2' : 'year1'
  const chapters = subjects[at]?.[key]?.length ? subjects[at][key] : null
  if (!subjects.length) return <p className="st-note">The syllabus for this group will be added soon.</p>
  return <div className="st-syl">
    <div className="st-years" role="group" aria-label="Year">{['1st year', '2nd year'].map((y, i) => <button key={y} className={year === i ? 'on' : ''} aria-pressed={year === i} onClick={() => setYear(i)}>{y}</button>)}</div>
    <div className="st-subtabs" role="group" aria-label="Subject">{subjects.map((x, i) => <button key={x.name} className={at === i ? 'on' : ''} aria-pressed={at === i} onClick={() => setAt(i)}>
      <b>{x.name}</b><small>{x[key]?.length ? `${x[key].length} chapters` : 'Ask the college'}</small>
    </button>)}</div>
    <div className="st-chapters">
      <h3>{subjects[at].name} · {year ? '2nd' : '1st'} year</h3>
      {chapters
        ? <ol>{chapters.map((c, i) => <li key={c}><b>{String(i + 1).padStart(2, '0')}</b><span>{c}</span></li>)}</ol>
        : <p>The chapter list for this subject will be added soon. Please <a href={waLink(`Hello, please share the ${code} ${subjects[at].name} syllabus.`)} target="_blank" rel="noreferrer">ask us on WhatsApp</a>.</p>}
    </div>
    <p className="st-note">Chapter lists follow the Telangana Intermediate syllabus and may be revised by the Board. Languages: {site.languages.join(' and ')}.</p>
  </div>
}

export function Course({ NotFound }) {
  const { course } = useParams()
  const meta = site.programs.find(p => p.code.toLowerCase() === course?.toLowerCase())
  if (!meta) return <NotFound />
  const data = meta
  return <SiteLayout key={meta.code}>
    <section className={`st-chero ${meta.tone}`}>
      <div className="lp-wrap">
        <div>
          <nav aria-label="Breadcrumb"><Link to="/courses">Courses</Link> / {meta.code}</nav>
          <strong>{meta.code}</strong>
          <h1>{meta.title}</h1>
          <p>{data.intro}</p>
          <ul>{meta.tracks.map(t => <li key={t}><Target size={14} />{t}</li>)}</ul>
          <div className="lp-actions"><Link className="lp-btn lp-btn-red" to={`/admissions?group=${meta.code}`}>Apply for {meta.code} <ArrowRight size={18} /></Link><button type="button" className="lp-btn lp-btn-ghost" onClick={() => document.getElementById('syllabus')?.scrollIntoView({ behavior: 'smooth' })}>See syllabus</button></div>
        </div>
        <Split girls={meta.girls} boys={meta.boys} small={false} className="tall" />
      </div>
    </section>
    <section className="lp-section"><div className="lp-wrap">
      <Head eyebrow="What you get" title={`Why study ${meta.code} here.`} />
      <div className="st-perks">{data.overview.map((o, i) => <Reveal key={o} delay={i * 0.05}><article><b>{String(i + 1).padStart(2, '0')}</b><p>{o}</p></article></Reveal>)}</div>
    </div></section>
    <section className="lp-section lp-soft" id="syllabus"><div className="lp-wrap">
      <Head eyebrow="Subjects & syllabus" title="What your child will study." text="Choose the year, then tap a subject." />
      <Syllabus code={meta.code} />
    </div></section>
    <section className="lp-section"><div className="lp-wrap">
      <Head eyebrow={`${meta.code} faculty`} title={`Who teaches ${meta.code}.`} />
      <FacultyGrid group={meta.code} />
    </div></section>
    <section className="lp-section lp-dark"><div className="lp-wrap">
      <Head light eyebrow="Learning journey" title="How a student progresses." />
      <ol className="lp-journey">{data.journey.map((j, i) => <li key={j}><b>{String(i + 1).padStart(2, '0')}</b><span>{j}</span></li>)}</ol>
    </div></section>
    <section className="lp-section"><div className="lp-wrap st-split">
      <div><span className="lp-eyebrow">Where it leads</span><h2>Career and study paths.</h2><div className="lp-careers">{data.careers.map(c => <span key={c}><Target size={15} />{c}</span>)}</div></div>
      <VideoSlot id="classroom" />
    </div></section>
    <section className="lp-section lp-apply"><div className="lp-wrap lp-apply-grid">
      <div className="lp-apply-copy"><h2>Interested in {meta.code}?</h2><p>Send your details on WhatsApp. Our admissions team will contact you with fee, seat and campus-visit information.</p><a className="lp-call" href={`tel:${site.contact.phoneLink}`}><Phone size={18} /> {site.contact.phoneDisplay}</a></div>
      <div className="lp-form-card"><AdmissionForm initialProgram={meta.code} /></div>
    </div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Explore more" title="Other groups" />
      <div className="lp-others">{site.programs.filter(p => p.code !== meta.code).map(p => <Link key={p.code} to={`/courses/${p.code.toLowerCase()}`}><b>{p.code}</b><span>{p.title}</span><ArrowRight size={18} /></Link>)}</div>
    </div></section>
  </SiteLayout>
}

export function Faculty() {
  return <SiteLayout>
    <PageHero {...words(site.text.faculty.hero)} />
    <section className="lp-section"><div className="lp-wrap"><Head {...words(site.text.faculty.leaders)} /><Leaders /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head {...words(site.text.faculty.all)} />
      <AllFaculty />
    </div></section>
    <section className="lp-section"><div className="lp-wrap"><Head {...words(site.text.faculty.inClass)} /><PhotoGrid items={pick(site.facultyPhotos)} /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Results() {
  return <SiteLayout>
    <PageHero {...words(site.text.results.hero)} />
    <section className="lp-section"><div className="lp-wrap"><Toppers /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap st-split">
      <VideoSlot id="results" />
      <div><span className="lp-eyebrow">{t(site.text.results.prepare.eyebrow)}</span><h2>{t(site.text.results.prepare.title)}</h2><p>{t(site.text.results.prepare.text)}</p></div>
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Gallery() {
  const cats = ['All', ...new Set(site.photos.map(p => p.cat).filter(Boolean))]
  // The chosen filter lives in the address, so "back" brings the same photos again.
  const [params, setParams] = useSearchParams()
  const cat = cats.includes(params.get('cat')) ? params.get('cat') : 'All'
  const setCat = c => setParams(c === 'All' ? {} : { cat: c }, { replace: true, state: { keepScroll: true } })
  return <SiteLayout>
    <PageHero {...words(site.text.gallery.hero)} />
    <section className="lp-section"><div className="lp-wrap">
      <div className="lp-tabs">{cats.map(c => <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <PhotoGrid key={cat} items={site.photos.filter(p => (p.name || p.more?.length) && (cat === 'All' || p.cat === cat))} />
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Videos() {
  return <SiteLayout>
    <PageHero {...words(site.text.videos.hero)} />
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Start here" title="Campus tour." /><div className="st-feature"><VideoSlot id="tour" /></div></div></section>
    {site.studentReviews.length > 0 && <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Student reviews" title="What our students say." /><Reels set="students" /></div></section>}
    {site.parentReviews.length > 0 && <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Parent reviews" title="What parents say." /><Reels set="parents" /></div></section>}
    {site.reels.length > 0 && <section className="lp-section lp-dark"><div className="lp-wrap"><Head light eyebrow="Instagram" title="Reels." /><Reels /></div></section>}
    {site.videoSections.filter(x => x.reels?.length).map((x, i) => <section key={i} className="lp-section"><div className="lp-wrap"><Head eyebrow="Videos" title={x.title || 'More videos'} /><Reels items={x.reels} /></div></section>)}
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Messages" title="From our leaders." /><div className="st-videos two"><VideoSlot id="principal" /><VideoSlot id="correspondent" /></div></div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="College life" title="Classrooms and results." /><div className="st-videos two"><VideoSlot id="classroom" /><VideoSlot id="results" /></div></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Admissions() {
  const [params] = useSearchParams()
  const wanted = site.programs.find(p => p.code.toLowerCase() === params.get('group')?.toLowerCase())?.code
  const [open, setOpen] = useState(0)
  return <SiteLayout>
    <PageHero compact {...words(site.text.admissions.hero)} />
    <section className="lp-section lp-apply"><div className="lp-wrap lp-apply-grid top">
      <div className="lp-apply-copy">
        <h2>{site.text.admissions.stepsTitle}</h2>
        <ol className="st-steps">{site.steps.map((s, i) => <li key={i}><b>{s.n}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        <a className="lp-call" href={`tel:${site.contact.phoneLink}`}><Phone size={18} /> {site.contact.phoneDisplay}</a>
      </div>
      <div className="lp-form-card"><AdmissionForm initialProgram={wanted} /></div>
    </div></section>
    <section className="lp-section"><div className="lp-wrap lp-narrow"><Head {...words(site.text.admissions.faq)} />
      <div className="lp-faq">{site.faqs.map((f, n) => <div key={n} className={open === n ? 'open' : ''}>
        <button aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>{f.q}<ChevronDown size={20} /></button>
        <div className="lp-faq-a"><p>{f.a}</p></div>
      </div>)}</div>
    </div></section>
  </SiteLayout>
}

export function Contact() {
  return <SiteLayout>
    <PageHero {...words(site.text.contact.hero)} />
    <section className="lp-section"><div className="lp-wrap st-split">
      <div className="lp-contact"><span className="lp-eyebrow">{t(site.text.contact.visit.eyebrow)}</span><h2>{t(site.text.contact.visit.title)}</h2>
        <ul><li><MapPin size={18} /><span>{site.contact.address}</span></li><li><Phone size={18} /><a href={`tel:${site.contact.phoneLink}`}>{site.contact.phoneDisplay}</a></li><li><Clock3 size={18} /><span>{site.contact.hours}</span></li></ul>
        <div className="lp-actions"><a className="lp-btn lp-btn-blue" href={site.contact.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} /> Open in Maps</a><a className="lp-btn lp-btn-green" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a></div>
      </div>
      <img className="st-photo" src={img(site.text.contact.photo)} alt="College entrance, Chinnathota Wada" />
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}
