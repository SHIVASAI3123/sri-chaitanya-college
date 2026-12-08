import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Award, BookOpen, BookOpenCheck, ChartNoAxesCombined, Check, ChevronDown, Clock3, HeartHandshake, Images, MapPin,
  MessageCircle, Phone, Sparkles, Target, UserRound, Users, Video,
} from 'lucide-react'
import { programs as detail } from '../../data/publicContent'
import { syllabus } from '../../data/syllabus'
import {
  contact, faculty, facts, faqs, heroPhotos, heroVideo, img, languages, leaders, photos, programs, reasons, spaces, steps, toppers,
} from '../../data/siteData'
import { AdmissionForm, Head, PageHero, PhotoGrid, Reels, Reveal, SiteLayout, Split, VideoSlot, VideoTabs, hello, waLink } from './parts'

const icons = { users: Users, clipboard: BookOpenCheck, target: Target, heart: HeartHandshake, chart: ChartNoAxesCombined, phone: Phone }
const pick = names => names.map(n => photos.find(p => p.name === n))

function ProgramCards() {
  return <div className="lp-programs">{programs.map((p, i) => <Reveal key={p.code} delay={i * 0.05}>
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
  return <div className="lp-why">{reasons.map((r, i) => {
    const Icon = icons[r.icon]
    return <Reveal key={r.title} delay={i * 0.04} className={i === 0 ? 'lp-why-feature' : ''}>
      <article className={`lp-why-card c${i}`}>{i === 0 && <em className="lp-tag">Our strength</em>}<span><Icon size={i === 0 ? 28 : 22} /></span><h3>{r.title}</h3><p>{r.text}</p></article>
    </Reveal>
  })}</div>
}

function Toppers() {
  return <div className="st-toppers">{toppers.map((t, i) => <Reveal key={t.group} delay={i * 0.06}>
    <article>
      <span className="face">{t.photo ? <img src={t.photo} alt={t.name} loading="lazy" /> : <em aria-hidden="true">{t.name.split(' ').map(w => w[0]).join('')}</em>}<i><Award size={15} /></i></span>
      <b>{t.marks}</b><span className="group">{t.group}</span><h3>{t.name}</h3>
    </article>
  </Reveal>)}</div>
}

function Spaces() {
  return <section className="lp-section st-spaces"><div className="lp-wrap">
    <Head eyebrow="Girls & boys study separately" title="Two spaces. Equal care." text="Separate classrooms for girls and for boys, so every student studies comfortably." />
    <div className="st-spaces-grid">{spaces.map((x, i) => <Reveal key={x.who} delay={i * 0.1}>
      <article className={x.tone}>
        <img src={img(x.photo)} alt={x.title} loading="lazy" />
        <div><span>{x.who}</span><h3>{x.title}</h3><ul>{x.points.map(t => <li key={t}><Check size={16} />{t}</li>)}</ul><Link to="/admissions">Apply now <ArrowRight size={16} /></Link></div>
      </article>
    </Reveal>)}</div>
  </div></section>
}

function FacultyGrid({ group = 'All' }) {
  const list = faculty.filter(f => group === 'All' || f.groups.includes(group))
  return <div className="st-faculty">{list.map(f => <article key={`${f.subject}-${f.name}`}>
    <span className="face">{f.photo ? <img src={f.photo} alt={f.name} loading="lazy" /> : <UserRound size={30} aria-hidden="true" />}</span>
    <h3>{f.subject}</h3>
    <p>{f.name || 'Name & photo soon'}</p>
    {f.qualification && <p className="qual">{f.qualification}</p>}
    {f.experience && <p className="exp">{f.experience} experience</p>}
    <small>{f.groups.length === 4 ? 'All groups' : f.groups.join(' · ')}</small>
  </article>)}</div>
}

function AllFaculty() {
  const [group, setGroup] = useState('All')
  return <>
    <div className="lp-tabs st-grouptabs">{['All', ...programs.map(p => p.code)].map(g => <button key={g} className={g === group ? 'on' : ''} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
    <FacultyGrid group={group} />
  </>
}

function HeroMedia() {
  return <motion.div className="lp-hero-photo" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
    {heroVideo
      ? <video src={heroVideo} poster={img(heroPhotos[0])} autoPlay muted loop playsInline />
      : <div className="st-slides">{heroPhotos.map((n, i) => <img key={n} src={img(n)} alt="" style={{ animationDelay: `${i * 6 - 1.5}s` }} fetchPriority={i ? 'low' : 'high'} />)}</div>}
  </motion.div>
}

function Leaders() {
  return <div className="st-leaders">{leaders.map((l, i) => <Reveal key={l.name} delay={i * 0.08}>
    <article><img src={img(l.photo)} alt={`${l.name}, ${l.role}`} loading="lazy" /><div><span>{l.role}</span><h3>{l.name}</h3><p>“{l.message}”</p></div></article>
  </Reveal>)}</div>
}

function ApplyBanner() {
  return <section className="lp-section lp-dark"><div className="lp-wrap st-banner">
    <div><h2>Admissions open for 2027–28</h2><p>Fill the form in one minute. Your details come to us on WhatsApp.</p></div>
    <div className="lp-actions"><Link className="lp-btn lp-btn-red" to="/admissions">Admission form <ArrowRight size={18} /></Link><a className="lp-btn lp-btn-ghost" href={`tel:${contact.phoneLink}`}><Phone size={18} /> Call us</a></div>
  </div></section>
}

function QuickMenu() {
  const items = [['Courses', '/courses', BookOpen], ['Results', '/results', Award], ['Faculty', '/faculty', Users], ['Photos', '/gallery', Images], ['Videos', '/videos', Video], ['Contact', '/contact', MapPin]]
  return <div className="st-quickwrap"><nav className="lp-wrap st-quick" aria-label="Explore">{items.map(([label, to, Icon]) => <Link key={to} to={to}><span><Icon size={20} /></span>{label}</Link>)}</nav></div>
}

export function Home() {
  return <SiteLayout>
    <section className="lp-hero">
      <div className="lp-hero-bg" aria-hidden="true"><i /><i /><i /></div>
      <HeroMedia />
      <div className="lp-wrap lp-hero-grid">
        <div>
          <span className="lp-badge"><Sparkles size={14} /> Admissions open 2027–28</span>
          <h1>Your child’s <em>bright future</em> starts right here.</h1>
          <p className="lp-te" lang="te">మీ పిల్లల భవిష్యత్తుకు మొదటి అడుగు — శ్రీ చైతన్య, కోరుట్ల</p>
          <p className="lp-sub">Sri Chaitanya Junior College, Korutla. MPC · BiPC · CEC · MEC with IIT-JEE, EAPCET, NEET and CA Foundation coaching.</p>
          <div className="st-both"><span className="girls">Girls</span><span className="boys">Boys</span><b>Separate classrooms</b></div>
          <div className="lp-actions">
            <Link className="lp-btn lp-btn-red" to="/admissions">Admission form <ArrowRight size={18} /></Link>
            <a className="lp-btn lp-btn-ghost" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
          </div>
          <ul className="lp-trust"><li><Check size={15} /> Weekly tests</li><li><Check size={15} /> Parent updates</li></ul>
        </div>
        <div className="lp-hero-space" role="img" aria-label="Sri Chaitanya Junior College, Korutla" />
      </div>
    </section>
    <section className="lp-stats" aria-label="College at a glance"><div className="lp-wrap lp-stats-grid">{facts.map(f => <div key={f.label}><b>{f.value}</b><span>{f.label}</span><span className="st-short">{f.short}</span></div>)}</div></section>
    <QuickMenu />

    <Spaces />

    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head eyebrow="2025 Intermediate results" title="Our toppers." text="Marks announced by the college for the 2025 results." />
      <Toppers />
      <Link className="st-more" to="/results">See results <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section"><div className="lp-wrap">
      <Head eyebrow="Our courses" title="Four groups. Clear goals." text="Open a group to see its subjects, full chapter list and career paths." />
      <ProgramCards />
    </div></section>

    <section className="lp-section lp-soft"><div className="lp-wrap st-split">
      <Reveal><VideoSlot id="tour" /></Reveal>
      <Reveal delay={0.1}><span className="lp-eyebrow">About the college</span><h2>A focused, disciplined place to study.</h2><p>Recognised by the Government of Telangana, our college in Chinnathota Wada, Korutla offers intermediate education with competitive exam coaching, personal guidance and separate classrooms for girls and boys.</p><Link className="lp-btn lp-btn-blue" to="/about">Know more <ArrowRight size={18} /></Link></Reveal>
    </div></section>

    <section className="lp-section lp-dark"><div className="lp-wrap"><Head light eyebrow="Why parents choose us" title="Everything a student needs, in one place." /><WhyCards /></div></section>

    <section className="lp-section"><div className="lp-wrap">
      <Head eyebrow="Our faculty" title="The people who guide your child." />
      <Leaders />
      <h3 className="st-subhead">All faculty</h3>
      <AllFaculty />
      <Link className="st-more" to="/faculty">Meet the faculty <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head eyebrow="Campus in photos" title="See the college." />
      <div className="st-compact"><PhotoGrid items={pick(['entrance', 'class-girls-1', 'class-boys-2', 'reception', 'class-girls-2', 'class-boys-4'])} /></div>
      <Link className="st-more" to="/gallery">All photos <ArrowRight size={16} /></Link>
    </div></section>

    <section className="lp-section lp-dark"><div className="lp-wrap">
      <Head light eyebrow="Videos" title="Watch our college." text="Our classrooms, reels, and what students and parents say." />
      <div className="st-feature"><VideoSlot id="classroom" /></div>
      <VideoTabs />
      <Link className="st-more st-more-gap" to="/videos">All videos <ArrowRight size={16} /></Link>
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function About() {
  return <SiteLayout>
    <PageHero photo="building" eyebrow="About us" title="Sri Chaitanya Junior College, Korutla" text="Intermediate education with discipline, regular tests and personal guidance since 2019." />
    <section className="lp-section"><div className="lp-wrap st-split">
      <Reveal><img className="st-photo" src={img('entrance')} alt="Main entrance of the college" /></Reveal>
      <Reveal delay={0.1}><span className="lp-eyebrow">Who we are</span><h2>Close to home. Serious about results.</h2><p>We are a junior college in Chinnathota Wada, Korutla, recognised by the Government of Telangana (college code 36230).</p><p>Students study MPC, BiPC, CEC or MEC, with IIT-JEE, EAPCET, NEET or CA Foundation coaching, in separate classrooms for girls and boys.</p></Reveal>
    </div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap st-narrow-video"><Head eyebrow="College video" title="Take a look inside." /><VideoSlot id="tour" /></div></section>
    <Spaces />
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Leadership" title="Messages from our leaders." /><Leaders /><div className="st-videos two"><VideoSlot id="correspondent" /><VideoSlot id="principal" /></div></div></section>
    <section className="lp-section lp-dark"><div className="lp-wrap"><Head light eyebrow="Our approach" title="How we support students." /><WhyCards /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Facilities" title="Around the campus." /><PhotoGrid items={pick(['reception', 'gate', 'corridor', 'class-teaching'])} /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Courses() {
  return <SiteLayout>
    <PageHero photo="class-boys-2" eyebrow="Courses" title="Choose your group" text="MPC, BiPC, CEC and MEC with competitive exam coaching." />
    <section className="lp-section lp-soft"><div className="lp-wrap"><ProgramCards /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

function Syllabus({ code }) {
  const subjects = syllabus[code]
  const [year, setYear] = useState(0)
  const [at, setAt] = useState(0)
  const chapters = subjects[at].years[year]
  return <div className="st-syl">
    <div className="st-years" role="group" aria-label="Year">{['1st year', '2nd year'].map((y, i) => <button key={y} className={year === i ? 'on' : ''} aria-pressed={year === i} onClick={() => setYear(i)}>{y}</button>)}</div>
    <div className="st-subtabs" role="group" aria-label="Subject">{subjects.map((x, i) => <button key={x.name} className={at === i ? 'on' : ''} aria-pressed={at === i} onClick={() => setAt(i)}>
      <b>{x.name}</b><small>{x.years[year] ? `${x.years[year].length} chapters` : 'Ask the college'}</small>
    </button>)}</div>
    <div className="st-chapters">
      <h3>{subjects[at].name} · {year ? '2nd' : '1st'} year</h3>
      {chapters
        ? <ol>{chapters.map((c, i) => <li key={c}><b>{String(i + 1).padStart(2, '0')}</b><span>{c}</span></li>)}</ol>
        : <p>The chapter list for this subject will be added soon. Please <a href={waLink(`Hello, please share the ${code} ${subjects[at].name} syllabus.`)} target="_blank" rel="noreferrer">ask us on WhatsApp</a>.</p>}
    </div>
    <p className="st-note">Chapter lists follow the Telangana Intermediate syllabus and may be revised by the Board. Languages: {languages.join(' and ')}.</p>
  </div>
}

export function Course({ NotFound }) {
  const { course } = useParams()
  const data = detail[course?.toLowerCase()]
  const meta = programs.find(p => p.code.toLowerCase() === course?.toLowerCase())
  if (!data || !meta) return <NotFound />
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
      <div className="lp-apply-copy"><h2>Interested in {meta.code}?</h2><p>Send your details on WhatsApp. Our admissions team will contact you with fee, seat and campus-visit information.</p><a className="lp-call" href={`tel:${contact.phoneLink}`}><Phone size={18} /> {contact.phoneDisplay}</a></div>
      <div className="lp-form-card"><AdmissionForm initialProgram={meta.code} /></div>
    </div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Explore more" title="Other groups" />
      <div className="lp-others">{programs.filter(p => p.code !== meta.code).map(p => <Link key={p.code} to={`/courses/${p.code.toLowerCase()}`}><b>{p.code}</b><span>{p.title}</span><ArrowRight size={18} /></Link>)}</div>
    </div></section>
  </SiteLayout>
}

export function Faculty() {
  return <SiteLayout>
    <PageHero photo="class-teaching" eyebrow="Faculty" title="The people who teach and guide" text="Leadership and subject teachers for every group." />
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Leadership" title="Correspondent and Principal." /><Leaders /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap">
      <Head eyebrow="All faculty" title="Teachers for every group." text="Tap a group to see its teachers." />
      <AllFaculty />
    </div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="In class" title="Teaching at work." /><PhotoGrid items={pick(['class-teaching', 'class-boys-3', 'class-girls-2'])} /></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Results() {
  return <SiteLayout>
    <PageHero photo="reception" eyebrow="Results" title="2025 Intermediate toppers" text="Marks announced by the college for the 2025 results." />
    <section className="lp-section"><div className="lp-wrap"><Toppers /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap st-split">
      <VideoSlot id="results" />
      <div><span className="lp-eyebrow">How we prepare</span><h2>Steady work, all year.</h2><p>Weekly tests, error review, revision before exams and regular updates to parents.</p></div>
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Gallery() {
  const cats = ['All', ...new Set(photos.map(p => p.cat))]
  // The chosen filter lives in the address, so "back" brings the same photos again.
  const [params, setParams] = useSearchParams()
  const cat = cats.includes(params.get('cat')) ? params.get('cat') : 'All'
  const setCat = c => setParams(c === 'All' ? {} : { cat: c }, { replace: true, state: { keepScroll: true } })
  return <SiteLayout>
    <PageHero photo="entrance" eyebrow="Photo gallery" title="Our college in photos" />
    <section className="lp-section"><div className="lp-wrap">
      <div className="lp-tabs">{cats.map(c => <button key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <PhotoGrid key={cat} items={photos.filter(p => cat === 'All' || p.cat === cat)} />
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Videos() {
  return <SiteLayout>
    <PageHero photo="class-teaching" eyebrow="Video gallery" title="Watch our college" text="Campus tour, student and parent reviews, reels and messages." />
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Start here" title="Campus tour." /><div className="st-feature"><VideoSlot id="tour" /></div></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Student reviews" title="What our students say." /><Reels set="students" /></div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="Parent reviews" title="What parents say." /><Reels set="parents" /></div></section>
    <section className="lp-section lp-dark"><div className="lp-wrap"><Head light eyebrow="Instagram" title="Reels." /><Reels /></div></section>
    <section className="lp-section lp-soft"><div className="lp-wrap"><Head eyebrow="Messages" title="From our leaders." /><div className="st-videos two"><VideoSlot id="principal" /><VideoSlot id="correspondent" /></div></div></section>
    <section className="lp-section"><div className="lp-wrap"><Head eyebrow="College life" title="Classrooms and results." /><div className="st-videos two"><VideoSlot id="classroom" /><VideoSlot id="results" /></div></div></section>
    <ApplyBanner />
  </SiteLayout>
}

export function Admissions() {
  const [params] = useSearchParams()
  const wanted = programs.find(p => p.code.toLowerCase() === params.get('group')?.toLowerCase())?.code
  const [open, setOpen] = useState(0)
  return <SiteLayout>
    <PageHero compact photo="office" eyebrow="Admissions 2027–28" title="Admission form" text="Fill your details and send them to the college on WhatsApp." />
    <section className="lp-section lp-apply"><div className="lp-wrap lp-apply-grid top">
      <div className="lp-apply-copy">
        <h2>Four simple steps</h2>
        <ol className="st-steps">{steps.map(s => <li key={s.n}><b>{s.n}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        <a className="lp-call" href={`tel:${contact.phoneLink}`}><Phone size={18} /> {contact.phoneDisplay}</a>
      </div>
      <div className="lp-form-card"><AdmissionForm initialProgram={wanted} /></div>
    </div></section>
    <section className="lp-section"><div className="lp-wrap lp-narrow"><Head eyebrow="Questions parents ask" title="Quick answers." />
      <div className="lp-faq">{faqs.map((f, n) => <div key={f.q} className={open === n ? 'open' : ''}>
        <button aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>{f.q}<ChevronDown size={20} /></button>
        <div className="lp-faq-a"><p>{f.a}</p></div>
      </div>)}</div>
    </div></section>
  </SiteLayout>
}

export function Contact() {
  return <SiteLayout>
    <PageHero photo="gate" eyebrow="Contact" title="Visit or call us" />
    <section className="lp-section"><div className="lp-wrap st-split">
      <div className="lp-contact"><span className="lp-eyebrow">Visit us</span><h2>We are happy to help.</h2>
        <ul><li><MapPin size={18} /><span>{contact.address}</span></li><li><Phone size={18} /><a href={`tel:${contact.phoneLink}`}>{contact.phoneDisplay}</a></li><li><Clock3 size={18} /><span>{contact.hours}</span></li></ul>
        <div className="lp-actions"><a className="lp-btn lp-btn-blue" href={contact.mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} /> Open in Maps</a><a className="lp-btn lp-btn-green" href={waLink(hello)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a></div>
      </div>
      <img className="st-photo" src={img('entrance')} alt="College entrance, Chinnathota Wada" />
    </div></section>
    <ApplyBanner />
  </SiteLayout>
}
