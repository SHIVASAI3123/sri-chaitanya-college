import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, ArrowRight, Award, Bell, BookOpen, CalendarDays, CheckCircle2,
  ChevronRight, CircleDollarSign, ClipboardCheck, Clock3, Download, FileText,
  GraduationCap, Grid2X2, Image, LayoutDashboard, LogOut, Menu, Moon, Phone,
  Search, Settings, ShieldCheck, Sparkles, TrendingUp, Upload, UserRound,
  Users, WalletCards, X
} from 'lucide-react'
import { college, courses, faculty, gallery } from './data/collegeData'

const publicNav = ['Home', 'About', 'Courses', 'Faculty', 'Campus Life', 'Gallery', 'Results', 'Achievements', 'Admissions', 'Contact', 'FAQs']
const portalTypes = [
  { id: 'student', label: 'Student', caption: 'Learning, progress & campus life', icon: GraduationCap },
  { id: 'parent', label: 'Parent', caption: 'Stay connected to every milestone', icon: Users },
  { id: 'faculty', label: 'Faculty', caption: 'Teach, evaluate & inspire', icon: BookOpen },
  { id: 'admin', label: 'Admin', caption: 'Operate the entire institution', icon: ShieldCheck },
]
const dashboardMenus = {
  student: ['Overview', 'My Profile', 'Attendance', 'Performance', 'Assignments', 'Study Materials', 'Exam Timetable', 'Fee Details', 'Academic Calendar', 'Certificates', 'Digital ID Card'],
  parent: ['Overview', 'Attendance', 'Performance', 'Fee Status', 'Teacher Remarks', 'Circulars', 'Academic Calendar'],
  faculty: ['Overview', 'Take Attendance', 'Upload Marks', 'Assignments', 'Upload Notes', 'Announcements', 'Performance', 'Class Statistics'],
  admin: ['Overview', 'Admissions', 'Students', 'Faculty', 'Courses', 'Website CMS', 'Results', 'Attendance', 'Fee Management', 'Events & News', 'Notifications', 'Users & Roles', 'SEO Settings', 'Analytics', 'System Settings'],
}
const notices = [
  { type: 'Exam', title: 'Weekly assessment schedule released', date: '28 Jul' },
  { type: 'Holiday', title: 'Bonalu holiday circular', date: '01 Aug' },
  { type: 'Academic', title: 'JEE practice material — Set 08', date: '03 Aug' },
]
const featureCards = [
  { icon: ClipboardCheck, title: 'Outcome-led learning', text: 'Weekly diagnostics, monthly reviews and focused mentoring turn effort into measurable progress.' },
  { icon: Users, title: 'Personal attention', text: 'Small learning cohorts and active parent communication keep every student visible and supported.' },
  { icon: TrendingUp, title: 'Competitive edge', text: 'Integrated preparation builds strong board fundamentals alongside entrance-exam confidence.' },
]

function Logo({ compact = false }) {
  return <button className="brand" onClick={() => location.hash = 'home'} aria-label="Go home">
    <span className="brand-mark"><GraduationCap size={compact ? 19 : 23}/></span>
    {!compact && <span><b>Sri Chaitanya</b><small>Junior College · Korutla</small></span>}
  </button>
}

function PublicHeader({ onPortal }) {
  const [open, setOpen] = useState(false)
  return <header className="public-header">
    <div className="header-inner">
      <Logo />
      <nav className="desktop-nav">{publicNav.slice(0, 6).map(x => <a key={x} href={`#${x.toLowerCase().replace(' ', '-')}`}>{x}</a>)}</nav>
      <div className="header-actions">
        <button className="btn ghost desktop-only" onClick={onPortal}>Portal login</button>
        <a className="btn primary desktop-only" href="#admissions">Apply for admission <ArrowRight size={16}/></a>
        <button className="icon-btn mobile-only" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
    <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}>
      {publicNav.map(x => <a key={x} onClick={() => setOpen(false)} href={`#${x.toLowerCase().replace(' ', '-')}`}>{x}<ChevronRight size={16}/></a>)}
      <button className="btn primary" onClick={onPortal}>Open student portal</button>
    </motion.div>}</AnimatePresence>
  </header>
}

function Hero({ onPortal }) {
  return <section className="hero" id="home">
    <div className="ambient a1"/><div className="ambient a2"/>
    <div className="page-shell hero-grid">
      <motion.div className="hero-copy" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
        <span className="pill"><Sparkles size={14}/> Admissions open · {college.admissionsYear}</span>
        <h1>Where ambition becomes <span>achievement.</span></h1>
        <p>A future-ready learning ecosystem built around academic excellence, personal mentoring and the confidence to lead.</p>
        <div className="button-row">
          <a className="btn primary large" href="#admissions">Start your application <ArrowRight size={18}/></a>
          <button className="btn ghost large" onClick={onPortal}>Explore student portal</button>
        </div>
        <div className="trust-row">
          <span><CheckCircle2/> 100% pass results</span><span><CheckCircle2/> Integrated preparation</span><span><CheckCircle2/> Personal mentoring</span>
        </div>
      </motion.div>
      <motion.div className="hero-product" initial={{opacity:0,scale:.96,y:25}} animate={{opacity:1,scale:1,y:0}} transition={{delay:.18,duration:.75}}>
        <div className="product-top"><span className="live-dot"/> Student success dashboard <Bell size={17}/></div>
        <div className="student-chip"><div className="avatar">AS</div><div><b>Good morning, Aadhya</b><span>MPC · Year II · Roll 24018</span></div><span className="rank">Top 5%</span></div>
        <div className="metric-grid">
          <div><span>Attendance</span><b>94.8%</b><small className="positive">↑ 2.4% this month</small></div>
          <div><span>Weekly score</span><b>486<small>/500</small></b><small>Test · 27 July</small></div>
        </div>
        <div className="chart-card"><div><span>Academic progress</span><b>Consistent growth</b></div><div className="bars">{[44,57,52,70,64,80,76,92,87,96].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div><div className="chart-labels"><span>May</span><span>June</span><span>July</span></div></div>
        <div className="up-next"><CalendarDays/><div><span>Up next</span><b>Physics · Electrostatics</b></div><small>10:30 AM</small></div>
      </motion.div>
    </div>
  </section>
}

function SectionHead({ eyebrow, title, text }) {
  return <div className="section-head"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function PublicSite({ onPortal }) {
  return <><PublicHeader onPortal={onPortal}/><main>
    <Hero onPortal={onPortal}/>
    <section className="stats-strip"><div className="page-shell">{[['1,000+','successful students'],['100%','pass results'],['4','career pathways'],['7+','years of excellence']].map(x=><div key={x[1]}><b>{x[0]}</b><span>{x[1]}</span></div>)}</div></section>
    <section className="section" id="about"><div className="page-shell"><SectionHead eyebrow="The Chaitanya advantage" title="Education designed around the student." text="A calm, disciplined and ambitious environment where teachers know every learner and progress never goes unnoticed."/><div className="feature-grid">{featureCards.map((f,i)=><motion.article className="feature-card" key={f.title} whileHover={{y:-6}}><span className="card-index">0{i+1}</span><f.icon/><h3>{f.title}</h3><p>{f.text}</p><a href="#contact">Discover more <ArrowRight size={15}/></a></motion.article>)}</div></div></section>
    <section className="section soft-section" id="courses"><div className="page-shell"><SectionHead eyebrow="Academic pathways" title="A clear path for every ambition." text="Purpose-built programmes with strong fundamentals and a precise view of what comes next."/><div className="course-grid">{courses.map((c,i)=><article className="course-card" key={c.code}><div className={`course-icon c${i}`}><span>{c.code}</span></div><span className="course-tag">{c.tag}</span><h3>{c.title}</h3><p>{c.text}</p><a href="#admissions">View programme <ArrowRight size={15}/></a></article>)}</div></div></section>
    <section className="section" id="faculty"><div className="page-shell split-title"><SectionHead eyebrow="People who make the difference" title="Mentors, not just teachers."/><p>Experienced educators who combine subject depth with the patience and personal attention students need to thrive.</p></div><div className="page-shell faculty-row">{faculty.slice(0,4).map(f=><article key={f.name}><img src={f.image} alt={f.name}/><div><span>{f.subject}</span><h3>{f.name}</h3><p>{f.role}</p></div></article>)}</div></section>
    <section className="section gallery-section" id="gallery"><div className="page-shell"><SectionHead eyebrow="Campus life" title="More than a classroom."/><div className="masonry">{gallery.map((g,i)=><figure key={g.src} className={`g${i}`}><img src={g.src} alt={g.alt}/><figcaption>{g.alt}<Image size={16}/></figcaption></figure>)}</div></div></section>
    <section className="section" id="results"><div className="page-shell dual-grid"><div className="result-panel"><span className="mini-label">Result centre</span><h2>Find your result in seconds.</h2><p>Search securely using a hall ticket number, student name, year and group.</p><div className="search-box"><Search/><input aria-label="Hall ticket number" placeholder="Enter hall ticket number"/><button className="btn primary">Search result</button></div><small><ShieldCheck/> Student records remain private and secure.</small></div><div className="notice-panel"><div className="panel-title"><div><span>Notice board</span><h3>Latest updates</h3></div><Bell/></div>{notices.map(n=><div className="notice" key={n.title}><span>{n.date}</span><div><small>{n.type}</small><b>{n.title}</b></div><ChevronRight/></div>)}<a href="#downloads">View all notices <ArrowRight size={15}/></a></div></div></section>
    <section className="section admissions" id="admissions"><div className="page-shell admission-card"><div><span className="pill dark"><Sparkles size={14}/> Admission desk</span><h2>Your next chapter starts here.</h2><p>Apply online, upload documents, download your application and track every step from one simple dashboard.</p><div className="button-row"><button className="btn light large">Apply online <ArrowRight size={18}/></button><button className="btn outline-light large">Track application</button></div></div><div className="steps">{['Create application','Add student details','Upload documents','Track verification'].map((x,i)=><div key={x}><span>{i+1}</span><div><b>{x}</b><small>{i===0?'Takes less than 2 minutes':'Save and continue anytime'}</small></div>{i<3&&<CheckCircle2/>}</div>)}</div></div></section>
    <section className="section" id="contact"><div className="page-shell contact-grid"><div><SectionHead eyebrow="We’re here to help" title="Come, see where learning feels different." text={college.address}/><div className="contact-actions"><a href={`tel:${college.phone}`}><Phone/> Call admission desk <b>{college.phone}</b></a><a href={`https://wa.me/${college.whatsapp}`}><Bell/> Chat on WhatsApp <b>Usually replies instantly</b></a></div></div><form className="enquiry" onSubmit={e=>e.preventDefault()}><h3>Request a callback</h3><p>Our admissions team will reach you shortly.</p><input placeholder="Parent / Guardian name" aria-label="Name"/><input placeholder="Mobile number" aria-label="Mobile"/><select aria-label="Course"><option>Select interested course</option>{courses.map(c=><option key={c.code}>{c.code}</option>)}</select><button className="btn primary">Send enquiry <ArrowRight size={16}/></button></form></div></section>
  </main><footer><div className="page-shell"><Logo/><p>Empowering students with knowledge, discipline and confidence.</p><div>{publicNav.slice(1,7).map(x=><a key={x} href={`#${x.toLowerCase().replace(' ','-')}`}>{x}</a>)}</div><small>© 2026 {college.name}. All rights reserved.</small></div></footer></>
}

function PortalPicker({ onClose, onSelect }) {
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={onClose}><motion.div className="portal-modal" initial={{opacity:0,y:24,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}} onMouseDown={e=>e.stopPropagation()}>
    <button className="modal-close" onClick={onClose}><X/></button><span className="pill"><ShieldCheck size={14}/> Secure access</span><h2>Choose your portal</h2><p>One connected campus. A focused experience for every role.</p><div className="portal-grid">{portalTypes.map(p=><button key={p.id} onClick={()=>onSelect(p.id)}><span><p.icon/></span><div><b>{p.label} portal</b><small>{p.caption}</small></div><ArrowRight/></button>)}</div>
  </motion.div></motion.div>
}

function Login({ role, onBack, onLogin }) {
  const p = portalTypes.find(x=>x.id===role)
  return <div className="login-page"><div className="login-brand"><Logo/><button className="btn ghost" onClick={onBack}>Back to website</button></div><div className="login-layout"><motion.div className="login-copy" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}><span className="pill dark"><Sparkles size={14}/> Sri Chaitanya One</span><h1>Everything that matters, <span>in one place.</span></h1><p>Simple, secure access to learning, performance and campus life.</p><div className="login-proof"><div><Activity/><span><b>Live progress</b><small>Clear, current and actionable</small></span></div><div><ShieldCheck/><span><b>Private by design</b><small>Your information stays protected</small></span></div></div></motion.div><motion.form className="login-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} onSubmit={e=>{e.preventDefault();onLogin()}}><span className="login-icon"><p.icon/></span><h2>Welcome to the {p.label} Portal</h2><p>Enter your credentials to continue.</p><label>{role==='parent'?'Student ID or parent ID':role==='faculty'?'Faculty ID':'User ID'}<input required defaultValue={role==='student'?'SCJC24018':''} placeholder="Enter your ID"/></label><label>Password<div className="password"><input required type="password" defaultValue="password" placeholder="Enter password"/><button type="button">Show</button></div></label><div className="form-meta"><label><input type="checkbox"/> Remember me</label><button type="button">Forgot password?</button></div><button className="btn primary large full">Sign in securely <ArrowRight size={18}/></button><small className="demo-note"><ShieldCheck/> Demo mode — use any credentials to preview</small></motion.form></div></div>
}

const menuIcons = [LayoutDashboard, UserRound, ClipboardCheck, TrendingUp, FileText, BookOpen, CalendarDays, CircleDollarSign, CalendarDays, Award, Settings]
function Dashboard({ role, onExit }) {
  const [active, setActive] = useState('Overview'), [dark,setDark]=useState(false), [menu,setMenu]=useState(false)
  const roleName = portalTypes.find(x=>x.id===role).label
  return <div className={`dashboard ${dark?'dark':''}`}>
    <aside className={menu?'open':''}><div className="dash-logo"><Logo/><button className="mobile-only icon-btn" onClick={()=>setMenu(false)}><X/></button></div><div className="workspace"><span>Workspace</span><b>{roleName} Portal</b><small>{role==='admin'?'Institution control centre':'Sri Chaitanya One'}</small></div><nav>{dashboardMenus[role].map((m,i)=>{const I=menuIcons[i%menuIcons.length];return <button className={active===m?'active':''} key={m} onClick={()=>{setActive(m);setMenu(false)}}><I/>{m}{m==='Notifications'&&<i>4</i>}</button>})}</nav><div className="aside-bottom"><button onClick={()=>setDark(!dark)}><Moon/> Dark appearance <span className={`toggle ${dark?'on':''}`}/></button><button onClick={onExit}><LogOut/> Sign out</button></div></aside>
    <div className="dash-main"><header><button className="icon-btn mobile-only" onClick={()=>setMenu(true)}><Menu/></button><div><small>{roleName} portal</small><b>{active}</b></div><div className="dash-actions"><button className="search-btn"><Search/><span>Search anything</span><kbd>⌘ K</kbd></button><button className="icon-btn notification"><Bell/><i>3</i></button><div className="dash-user"><span>{role==='admin'?'AD':role==='faculty'?'SK':'AS'}</span><div><b>{role==='admin'?'Administrator':role==='faculty'?'Dr. S. Kumar':'Aadhya Sharma'}</b><small>{roleName}</small></div></div></div></header><DashboardContent role={role} active={active}/></div>
  </div>
}

function DashboardContent({role,active}) {
  if(active!=='Overview') return <main className="dash-content"><div className="page-title"><div><span>Workspace</span><h1>{active}</h1><p>This module is structured and ready to connect to your future API.</p></div><button className="btn primary">{active.includes('Upload')?'Upload new':'Create new'} <ArrowRight size={16}/></button></div><div className="empty-module"><span><Grid2X2/></span><h2>{active} workspace</h2><p>Filters, tables, detail views and actions will populate here from your backend service.</p><div><span>API ready</span><span>Role protected</span><span>Responsive</span></div></div></main>
  const admin = role==='admin', facultyRole=role==='faculty'
  const metrics = admin?[['2,486','Active students','+8.2%',Users],['184','New applications','+12.4%',FileText],['94.6%','Attendance today','+1.8%',ClipboardCheck],['₹18.4L','Fees collected','82% of target',WalletCards]]:facultyRole?[['142','My students','4 classes',Users],['94.2%','Class attendance','Today',ClipboardCheck],['28','Pending reviews','Assignments',FileText],['86.4%','Average score','+3.2%',TrendingUp]]:[['94.8%','Attendance','+2.4%',ClipboardCheck],['486 / 500','Weekly score','Rank 8',Award],['92.4%','Monthly average','+4.1%',TrendingUp],['₹12,500','Pending fees','Due 08 Aug',WalletCards]]
  return <main className="dash-content"><div className="page-title"><div><span>Monday, 27 July</span><h1>{admin?'Good morning, Admin.':facultyRole?'Good morning, Dr. Kumar.':'Good morning, Aadhya.'}</h1><p>{admin?'Here’s what’s happening across your institution today.':facultyRole?'Your classes and evaluations are on track.':'You’re making excellent progress. Keep the momentum going.'}</p></div><button className="btn primary">{admin?'Export report':facultyRole?'Take attendance':'View timetable'} <ArrowRight size={16}/></button></div>
    <div className="dash-metrics">{metrics.map(([v,l,s,I])=><article key={l}><span><I/></span><div><small>{l}</small><b>{v}</b><em>{s}</em></div></article>)}</div>
    <div className="dash-grid"><section className="performance-card"><div className="widget-head"><div><small>Performance</small><h3>{admin?'Academic performance':'Progress overview'}</h3></div><select><option>Last 6 months</option></select></div><div className="line-chart"><div className="y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><svg viewBox="0 0 700 220" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#635bff" stopOpacity=".25"/><stop offset="1" stopColor="#635bff" stopOpacity="0"/></linearGradient></defs><path d="M0 190 C80 180 80 135 150 145 S260 105 330 112 S430 65 500 80 S610 32 700 45 L700 220 L0 220Z" fill="url(#fill)"/><path d="M0 190 C80 180 80 135 150 145 S260 105 330 112 S430 65 500 80 S610 32 700 45" fill="none" stroke="#635bff" strokeWidth="4" strokeLinecap="round"/></svg><div className="x-labels">{['Feb','Mar','Apr','May','Jun','Jul'].map(x=><span key={x}>{x}</span>)}</div></div></section>
    <section className="schedule-card"><div className="widget-head"><div><small>Today</small><h3>{admin?'Campus activity':'Up next'}</h3></div><button>View all</button></div>{[['09:00','Mathematics','Room 204'],['10:30','Physics','Science Lab'],['12:15','Chemistry','Room 106']].map((x,i)=><div className="schedule-item" key={x[0]}><span className={`dot d${i}`}/><time>{x[0]}</time><div><b>{x[1]}</b><small>{x[2]}</small></div><ChevronRight/></div>)}</section></div>
    <div className="dash-lower"><section><div className="widget-head"><div><small>Overview</small><h3>{admin?'Recent applications':'Subject performance'}</h3></div><button>View details</button></div>{[['Mathematics',96,'Excellent'],['Physics',91,'Strong'],['Chemistry',88,'On track'],['English',94,'Excellent']].map((x,i)=><div className="subject-row" key={x[0]}><span className={`subject-icon s${i}`}>{x[0][0]}</span><div><b>{x[0]}</b><span><i style={{width:`${x[1]}%`}}/></span></div><strong>{x[1]}%</strong><small>{x[2]}</small></div>)}</section><section><div className="widget-head"><div><small>Updates</small><h3>Recent notices</h3></div><button>View all</button></div>{notices.map(n=><div className="dash-notice" key={n.title}><span><Bell/></span><div><b>{n.title}</b><small>{n.type} · {n.date}</small></div></div>)}</section></div>
  </main>
}

export default function App() {
  const [screen,setScreen]=useState('public'), [portal,setPortal]=useState(false), [role,setRole]=useState('student')
  useEffect(()=>window.scrollTo(0,0),[screen])
  return <AnimatePresence mode="wait"><motion.div key={screen} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.2}}>
    {screen==='public'&&<PublicSite onPortal={()=>setPortal(true)}/>}
    {screen==='login'&&<Login role={role} onBack={()=>setScreen('public')} onLogin={()=>setScreen('dashboard')}/>}
    {screen==='dashboard'&&<Dashboard role={role} onExit={()=>setScreen('public')}/>}
    <AnimatePresence>{portal&&<PortalPicker onClose={()=>setPortal(false)} onSelect={r=>{setRole(r);setPortal(false);setScreen('login')}}/>}</AnimatePresence>
  </motion.div></AnimatePresence>
}
