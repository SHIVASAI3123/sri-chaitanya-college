import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Check, ChevronRight, GraduationCap, MessageCircle, Phone, Target } from 'lucide-react'
import { programs as programContent } from '../../data/publicContent'
import { SHOW_SAMPLE_TAGS, contact, facultyList, programs as programList } from '../../data/landingData'
import { ApplyForm, Footer, Head, LandingHeader, Reveal, StickyBar, useHashScroll } from './Landing'

const SHEET_FACULTY = '/images/placeholders/faculty-contact-sheet.png'

export default function CoursePage(props) {
  const { course } = useParams()
  return <CourseView key={course} course={course} {...props} />
}

function CourseView({ course, onPortal, NotFound }) {
  const data = programContent[course?.toLowerCase()]
  const meta = programList.find(p => p.code.toLowerCase() === course?.toLowerCase())
  const [program, setProgram] = useState(meta?.code || '')
  useHashScroll()
  useEffect(() => { window.scrollTo(0, 0) }, [])
  if (!data || !meta) return <NotFound />
  const faculty = facultyList.filter(f => f.groups.includes(meta.code))
  const others = programList.filter(p => p.code !== meta.code)
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello, I would like to know more about ${data.code} at Sri Chaitanya Junior College, Korutla.`)}`

  return <div className="lp lp-course">
    <LandingHeader onLogin={onPortal} home={false} />
    <main id="main-content">
      <section className="lp-chero">
        <div className="lp-wrap">
          <nav className="lp-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/#programs">Programs</Link><ChevronRight size={14} /><span>{data.code}</span></nav>
          <span className="lp-badge"><GraduationCap size={14} /> {data.identity}</span>
          <h1>{data.code}<small>{data.heading}</small></h1>
          <p className="lp-sub">{data.intro}</p>
          <div className="lp-cfacts">
            <div><b>{data.coaching}</b><span>Competitive coaching</span></div>
            <div><b>{data.subjects.length}</b><span>Core subjects</span></div>
            <div><b>Weekly</b><span>Tests &amp; reviews</span></div>
          </div>
          <div className="lp-actions">
            <a className="lp-btn lp-btn-red" href="#apply">Enquire for {data.code} <ArrowRight size={18} /></a>
            <a className="lp-btn lp-btn-ghost" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>
          </div>
        </div>
      </section>

      <section className="lp-section"><div className="lp-wrap">
        <Head eyebrow="Program highlights" title={`What you get in ${data.code}`} />
        <ul className="lp-checks">{data.overview.map((o, i) => <Reveal key={o} delay={i * 0.04}><li><span><Check size={16} /></span>{o}</li></Reveal>)}</ul>
      </div></section>

      <section className="lp-section lp-soft" id="syllabus"><div className="lp-wrap">
        <Head eyebrow="Subjects & syllabus" title="What your child will study." text="Indicative topic outline. The detailed syllabus is confirmed by the college during counselling." />
        <div className="lp-subjects">{data.subjects.map(([name, topics], i) => <Reveal key={name} delay={i * 0.05}>
          <article className="lp-subject"><span className="lp-sn">0{i + 1}</span><h3>{name}</h3>
            <ul>{topics.map(t => <li key={t}><Check size={14} />{t}</li>)}</ul></article>
        </Reveal>)}</div>
      </div></section>

      <section className="lp-section lp-dark"><div className="lp-wrap">
        <Head light eyebrow="Learning journey" title="How a student progresses." />
        <ol className="lp-journey">{data.journey.map((j, i) => <Reveal key={j} delay={i * 0.04}><li><b>{String(i + 1).padStart(2, '0')}</b><span>{j}</span></li></Reveal>)}</ol>
      </div></section>

      <section className="lp-section"><div className="lp-wrap">
        <Head eyebrow="Where it leads" title="Career and higher-study paths." />
        <div className="lp-careers">{data.careers.map(c => <span key={c}><Target size={15} />{c}</span>)}</div>
      </div></section>

      <section className="lp-section lp-soft" id="faculty"><div className="lp-wrap">
        <Head eyebrow="Your teachers" title={`${data.code} subject faculty`} text="Names and photographs will be updated with college-approved details." />
        <div className="lp-faculty">{faculty.map(f => <article key={f.subject} className="lp-fac">
          <div role="img" aria-label={`${f.subject} faculty (placeholder portrait)`} style={{ backgroundImage: `url(${SHEET_FACULTY})`, backgroundPosition: f.crop }} />
          <span>{f.subject}</span><b>Name to be updated</b>{SHOW_SAMPLE_TAGS && <i className="lp-sample">Sample</i>}
        </article>)}</div>
      </div></section>

      <section className="lp-section lp-apply" id="apply"><div className="lp-wrap lp-apply-grid">
        <Reveal className="lp-apply-copy">
          <span className="lp-badge dark"><BookOpenCheck size={14} /> Admissions 2026–27</span>
          <h2>Interested in {data.code}?</h2>
          <p>Share a few details and our admissions team will call you with fee, seat and campus-visit information.</p>
          <a className="lp-call" href={`tel:${contact.phoneLink}`}><Phone size={18} /> {contact.phoneDisplay}</a>
        </Reveal>
        <Reveal delay={0.1} className="lp-form-card"><ApplyForm program={program} setProgram={setProgram} /></Reveal>
      </div></section>

      <section className="lp-section"><div className="lp-wrap">
        <Head eyebrow="Explore more" title="Other programs" />
        <div className="lp-others">{others.map(p => <Link key={p.code} to={`/courses/${p.code.toLowerCase()}`}><b>{p.code}</b><span>{p.title}</span><ArrowRight size={18} /></Link>)}</div>
      </div></section>
    </main>
    <Footer /><StickyBar />
  </div>
}
