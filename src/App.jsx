import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Activity, ArrowRight, Award, Bell, BookOpen, Building2, CalendarDays, CheckCircle2,
  ChevronRight, CircleDollarSign, ClipboardCheck, Clock3, Download, FileText,
  FlaskConical, GraduationCap, Grid2X2, HeartHandshake, Image,
  LayoutDashboard, Library, LogOut, Menu, MessageCircle, MonitorPlay, Moon, Phone,
  Quote, Search, Settings, ShieldCheck, Sparkles, Trophy, TrendingUp, Upload,
  UserRound, Users, WalletCards, X
} from 'lucide-react'
import { courses, faculty, gallery, publicNotices, resultHighlights, testimonials } from './data/collegeData'
import { useAuth, useTheme } from './context/AppContexts'
import { DEMO_PASSWORD } from './data/erpData'
import { AdminAnalytics, AttendanceCalendar, FeePanel, PerformanceAnalytics, PredictionCard } from './components/erp/Analytics'
import PortalModule from './components/erp/PortalModule'
import { portalModules } from './data/portalContent'
import { FloatingActions, ScrollProgress } from './components/erp/SharedUI'
import PremiumNavbar from './components/public/PremiumNavbar'
import PremiumHero from './components/public/PremiumHero'
import PremiumHomeSections from './components/public/PremiumHomeSections'
import PremiumClosingSections from './components/public/PremiumClosingSections'
import PremiumAuth from './components/auth/PremiumAuth'
import RouteMetadata from './components/seo/RouteMetadata'
import InternalPublicPage from './components/public/InternalPublicPages'
import StudentDashboard from './components/student/StudentDashboard'
import FacultyPortal from './components/faculty/FacultyPortal'
import FacultyLogin from './components/faculty/FacultyLogin'
import { AdminTimetableManager } from './components/faculty/FacultyTimetable'
import FeeManagement from './components/admin/FeeManagement'
import AdmissionCRM from './components/admin/AdmissionCRM'
import ExecutiveDashboard from './components/admin/ExecutiveDashboard'
import SystemAdminDashboard from './components/system/SystemAdminDashboard'
import { homeForRole, UserRole } from './permissions/rbac'
import ProfileImage from './components/ProfileImage'

const portalTypes = [
  { id: 'student', label: 'Student', caption: 'Learning, progress & campus life', icon: GraduationCap },
  { id: 'parent', label: 'Parent', caption: 'Stay connected to every milestone', icon: Users },
  { id: 'faculty', label: 'Faculty', caption: 'Teach, evaluate & inspire', icon: BookOpen },
  { id: 'admin', label: 'Admin', caption: 'Operate the entire institution', icon: ShieldCheck },
]
const portalHome = homeForRole
const dashboardMenus = {
  student: ['Overview','Attendance','Tests','Performance','Assignments','Fees','Calendar','Downloads','Announcements','Profile','Settings'],
  parent: ['Overview','Attendance','Performance','Tests','Fees','Remarks','Announcements','Calendar','Profile','Settings'],
  faculty: ['Overview','Classes','Students','Attendance','Marks','Assignments','Announcements','Reports','Profile','Settings'],
  admin: ['Overview','Admissions','Students','Faculty','Attendance','Weekly Tests','Assignments','Study Materials','Timetable','Fees','Reports','Analytics','Communication','Settings'],
}
const mobilePortalMenus = {
  student:['Overview','Attendance','Tests','Performance','Profile'],
  parent:['Overview','Attendance','Performance','Fees','Profile'],
  faculty:['Overview','Classes','Attendance','Marks','Profile'],
  admin:['Overview','Students','Admissions','Content','More'],
}
const notices = [
  { type: 'Exam', title: 'Weekly assessment schedule released', date: '28 Jul' },
  { type: 'Holiday', title: 'Bonalu holiday circular', date: '01 Aug' },
  { type: 'Academic', title: 'JEE practice material — Set 08', date: '03 Aug' },
]
const featuredCourses = ['MPC','BiPC','CEC','MEC'].map(code=>courses.find(course=>course.code===code))
function Logo({ compact = false }) {
  return <button className="brand" onClick={() => location.hash = 'home'} aria-label="Go home">
    <span className="brand-mark"><i>S</i><i>C</i></span>
    {!compact && <span><b><em>Sri Chaitanya</em> Junior College</b><small>KORUTLA · EST. 2019</small></span>}
  </button>
}

function SectionHead({ eyebrow, title, text }) {
  return <div className="section-head"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function CampusAndStory() {
  return <section className="section campus-section" id="campus-life"><div className="page-shell"><SectionHead eyebrow="Care without compromise" title="Safe, Caring & Separate Learning Spaces" text="Separate learning blocks provide a focused, supportive and disciplined environment for every student."/><div className="campus-grid">
    <article className="campus-card girls"><div className="campus-photo"><img src="/images/gallery-2.svg" alt="Girls learning block"/><span><ShieldCheck/> Girls Learning Block</span></div><div><small>Personal guidance and care</small><h3>A safe and supportive learning environment.</h3><ul>{['Separate learning block','Special care and regular monitoring','Individual academic attention','Guidance from Principal Swetha Reddy'].map(x=><li key={x}><CheckCircle2/>{x}</li>)}</ul><p>Principal Swetha Reddy Madam gives special attention to girl students, with focus on academics, discipline, confidence and overall development in a safe and supportive learning environment.</p></div></article>
    <article className="campus-card boys"><div className="campus-photo"><img src="/images/gallery-1.svg" alt="Boys learning block"/><span><ShieldCheck/> Boys Learning Block</span></div><div><small>Discipline and progress</small><h3>A focused, competitive learning environment.</h3><ul>{['Separate learning block','Academic discipline','Competitive learning environment','Experienced faculty and regular monitoring'].map(x=><li key={x}><CheckCircle2/>{x}</li>)}</ul><p>Structured teaching, consistent monitoring and personal academic guidance help boys build strong habits and make steady progress.</p></div></article>
  </div></div></section>
}

function LeadershipAndLife() {
  const [story,setStory]=useState(0)
  return <>
    <section className="section leadership-section" id="faculty"><div className="page-shell"><SectionHead eyebrow="The people who guide us" title="Our Guiding Team"/><div className="leadership-grid">{faculty.slice(0,2).map((p)=><article key={p.name}><ProfileImage loading="lazy" src={p.image} alt={`${p.name}, ${p.role}`}/><div><span>{p.role}</span><h3>{p.name}</h3><Quote/><p>“{p.message}”</p></div></article>)}</div></div></section>
    <section className="section life-section"><div className="page-shell"><SectionHead eyebrow="Student life" title="Learning beyond the textbook."/><div className="life-grid">{[['Academic Activities & Weekly Tests',ClipboardCheck],['Sports & Competitions',Trophy],['Cultural Events & Celebrations',Sparkles],['Career Guidance',GraduationCap]].map(([x,Icon])=><article key={x}><Icon/><h3>{x}</h3><p>Purposeful experiences that develop confidence, teamwork and direction.</p></article>)}</div></div></section>
    <section className="section testimonials"><div className="page-shell testimonial-editorial"><div><SectionHead eyebrow="Voices of our community" title="Trusted by students. Valued by parents."/><div className="slider-controls"><button aria-label="Previous testimonial" onClick={()=>setStory((story+2)%3)}>←</button><span>{story+1} / 3</span><button aria-label="Next testimonial" onClick={()=>setStory((story+1)%3)}>→</button></div></div><motion.article key={story} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><Quote/><p>“{testimonials[story].quote}”</p><b>{testimonials[story].name}</b><span>{testimonials[story].category} · Temporary testimonial</span><i style={{width:`${(story+1)*33.33}%`}}/></motion.article></div></section>
  </>
}

function ResultsAndNotices() {
  const [group,setGroup]=useState('All')
  return <section className="section results-showcase" id="results"><div className="page-shell"><div className="results-heading"><SectionHead eyebrow="Results & achievements" title="Progress worth recognising." text="Preview profiles are temporary and ready to be replaced with management-approved result records."/><div><select value={group} onChange={e=>setGroup(e.target.value)} aria-label="Filter by group"><option>All</option>{courses.map(c=><option key={c.code}>{c.code}</option>)}</select><select aria-label="Filter by year"><option>2026</option></select></div></div><div className="result-stories">{resultHighlights.filter(x=>group==='All'||x.group===group).map((x,i)=><article key={x.name}><span>0{i+1}</span><div><small>{x.year} · {x.group}</small><h3>{x.name}</h3><p>{x.note}</p></div><Award/></article>)}</div><div className="notice-board"><div><span>Latest notices</span><h3>College updates</h3></div>{publicNotices.map(n=><article key={n.category}><small>{n.category}</small><b>{n.title}</b><time>{n.date}</time><a href="#contact">Read more <ArrowRight/></a></article>)}</div></div></section>
}

function GalleryShowcase() {
  const [selected,setSelected]=useState(null), [category,setCategory]=useState('All')
  useEffect(()=>{const close=e=>e.key==='Escape'&&setSelected(null);addEventListener('keydown',close);return()=>removeEventListener('keydown',close)},[])
  const visible=gallery.filter(g=>category==='All'||g.category===category)
  return <section className="section gallery-section" id="gallery"><div className="page-shell"><div className="gallery-heading"><SectionHead eyebrow="Campus in focus" title="A closer look at college life."/><div>{['All','Campus','Classrooms','Events','Activities'].map(x=><button onClick={()=>setCategory(x)} aria-pressed={category===x} className={category===x?'active':''} key={x}>{x}</button>)}</div></div><div className="masonry">{visible.map((g,i)=><button onClick={()=>setSelected(g)} key={g.src} className={`g${i}`}><img loading="lazy" src={g.src} alt={g.alt}/><span>{g.alt}<Image size={16}/></span></button>)}</div></div>{selected&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.alt} onClick={()=>setSelected(null)}><button aria-label="Close image"><X/></button><img src={selected.src} alt={selected.alt}/><span>{selected.alt}</span></div>}</section>
}

export function PublicSite({ onPortal }) {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><ScrollProgress/><PremiumNavbar onLogin={onPortal}/><main id="main-content">
    <PremiumHero/>
    <section className="quick-courses" aria-label="Featured programs"><div className="page-shell">{featuredCourses.map((c,i)=><a href={`/courses/${c.code.toLowerCase()}`} key={c.code}><span><GraduationCap/><b>{c.code}</b><small>{['EAPCET · JEE Main','NEET Coaching','CA Foundation','CA Foundation'][i]}</small></span><ArrowRight/></a>)}</div></section>
    <PremiumHomeSections/>
    <PremiumClosingSections/>
  </main><FloatingActions/></>
}

function PortalPicker({ onClose, onSelect }) {
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={onClose}><motion.div className="portal-modal" initial={{opacity:0,y:24,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}} onMouseDown={e=>e.stopPropagation()}>
    <button className="modal-close" onClick={onClose}><X/></button><span className="pill"><ShieldCheck size={14}/> Secure access</span><h2>Login</h2><p>Select the appropriate access area.</p><div className="portal-grid">{[{id:'student',label:'Student / Parent Login',caption:'Academic details and progress',icon:GraduationCap},{id:'admin',label:'Admin Login',caption:'College administration',icon:ShieldCheck}].map(p=><button key={p.id} onClick={()=>onSelect(p.id)}><span><p.icon/></span><div><b>{p.label}</b><small>{p.caption}</small></div><ArrowRight/></button>)}</div>
  </motion.div></motion.div>
}

export function Login({ role, onBack, onLogin }) {
  const p = portalTypes.find(x=>x.id===role)
  const accountDomain = import.meta.env.VITE_DEMO_MODE === 'true' ? 'scjc.demo' : 'scjc.local'
  const email = `${role === 'admin' ? 'admin' : 'student'}@${accountDomain}`
  const [credentials,setCredentials]=useState({email,password:DEMO_PASSWORD}), [error,setError]=useState('')
  return <div className="login-page"><div className="login-brand"><Logo/><button className="btn ghost" onClick={onBack}>Back to website</button></div><div className="login-layout"><motion.div className="login-copy" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}><span className="pill dark"><Sparkles size={14}/> Secure college access</span><h1>{role==='admin'?'Administration, clearly organized.':'Your academic progress, in one place.'}</h1><p>This is a frontend demonstration prepared for future secure backend integration.</p></motion.div><motion.form className="login-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} onSubmit={async e=>{e.preventDefault();setError('');try{await onLogin(credentials.email,credentials.password)}catch(err){setError(err.message)}}}><span className="login-icon"><p.icon/></span><h2>{role==='admin'?'Admin Login':'Student / Parent Login'}</h2><p>Enter the demo details to continue.</p><label>{role==='admin'?'Admin email':'Roll Number'}<input required type={role==='admin'?'email':'text'} value={credentials.email} onChange={e=>setCredentials({...credentials,email:e.target.value})}/></label><label>Password<div className="password"><input required type="password" value={credentials.password} onChange={e=>setCredentials({...credentials,password:e.target.value})}/><button type="button">Show</button></div></label>{error&&<p className="form-error" role="alert">{error}</p>}<div className="form-meta"><label><input type="checkbox"/> Remember me</label><button type="button">Forgot password?</button></div><button className="btn primary large full">Sign in securely <ArrowRight size={18}/></button><small className="demo-note"><ShieldCheck/> Demo: {email} · {DEMO_PASSWORD}</small></motion.form></div></div>
}

const menuIcons = [LayoutDashboard, UserRound, ClipboardCheck, TrendingUp, FileText, BookOpen, CalendarDays, CircleDollarSign, CalendarDays, Award, Settings]
function Dashboard({ role, onExit }) {
  const location=useLocation(),navigate=useNavigate()
  const routeModule=location.pathname.split('/').filter(Boolean).at(-1)
  const routeActive=['student','parent','faculty-dashboard','admin','dashboard'].includes(routeModule)?'Overview':routeModule?.replace(/(^|-)(\w)/g,(_,space,char)=>`${space?' ':''}${char.toUpperCase()}`)||'Overview'
  const active=routeActive
  const [menu,setMenu]=useState(false),[searchOpen,setSearchOpen]=useState(false),[notificationsOpen,setNotificationsOpen]=useState(false),[notificationsRead,setNotificationsRead]=useState(false)
  const {theme,resolvedTheme,toggleTheme}=useTheme()
  const dark=resolvedTheme==='dark'
  const roleName = portalTypes.find(x=>x.id===role).label
  useEffect(()=>{const shortcuts=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearchOpen(true)}if(e.key==='Escape'){setSearchOpen(false);setNotificationsOpen(false)}};addEventListener('keydown',shortcuts);return()=>removeEventListener('keydown',shortcuts)},[])
  return <div className={`dashboard ${dark?'dark':''}`}>
    <aside className={menu?'open':''}><div className="dash-logo"><Logo/><button className="mobile-only icon-btn" onClick={()=>setMenu(false)}><X/></button></div><div className="workspace"><span>Workspace</span><b>{roleName} Portal</b><small>{role==='admin'?'Institution control centre':'Sri Chaitanya One'}</small></div><nav>{dashboardMenus[role].map((m,i)=>{const I=menuIcons[i%menuIcons.length];const slug=m==='Overview'?'':m.toLowerCase().replaceAll(' ','-');const base=role==='faculty'?'/faculty-dashboard':`/${role}`;return <button className={active===m?'active':''} key={m} onClick={()=>{navigate(`${base}${slug?`/${slug}`:''}`);setMenu(false)}}><I/>{m}{m==='Announcements'&&<i>4</i>}</button>})}</nav><div className="aside-bottom"><button onClick={toggleTheme} title="Cycle light, dark and system themes"><Moon/> Theme: {theme} <span className={`toggle ${dark?'on':''}`}/></button><button onClick={onExit}><LogOut/> Sign out</button></div></aside>
    <div className="dash-main"><header><button className="icon-btn mobile-only" onClick={()=>setMenu(true)}><Menu/></button><div><small>{roleName} portal</small><b>{active}</b></div><div className="dash-actions"><button className="search-btn" onClick={()=>setSearchOpen(true)}><Search/><span>Search students, courses, assignments and files</span><kbd>⌘ K</kbd></button><button className="icon-btn notification" aria-label="Open notifications" aria-expanded={notificationsOpen} onClick={()=>setNotificationsOpen(!notificationsOpen)}><Bell/><i>3</i></button><div className="dash-user"><span>{role==='admin'?'AD':role==='faculty'?'SK':'AS'}</span><div><b>{role==='admin'?'Administrator':role==='faculty'?'Dr. S. Kumar':'Aadhya Sharma'}</b><small>{roleName}</small></div></div></div></header><DashboardContent role={role} active={active}/></div>
    <nav className="mobile-bottom-nav">{mobilePortalMenus[role].map((m,i)=>{const I=m==='More'?Menu:menuIcons[i%menuIcons.length];const slug=m==='Overview'?'':m.toLowerCase();const base=role==='faculty'?'/faculty-dashboard':`/${role}`;return <button className={active===m?'active':''} key={m} onClick={()=>m==='More'?setMenu(true):navigate(`${base}${slug?`/${slug}`:''}`)}><I/><span>{m}</span></button>})}</nav>
    <button className="mobile-fab" onClick={()=>setMenu(true)} aria-label="Open workspace actions"><Sparkles/></button>
    <AnimatePresence>{searchOpen&&<motion.div className="command-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={()=>setSearchOpen(false)}><motion.section role="dialog" aria-modal="true" aria-label="Global search" initial={{opacity:0,y:-15,scale:.98}} animate={{opacity:1,y:0,scale:1}} onMouseDown={e=>e.stopPropagation()}><label><Search/><input autoFocus placeholder={`Search ${roleName.toLowerCase()} workspace`}/><kbd>ESC</kbd></label><small>Pages and recent destinations</small>{dashboardMenus[role].slice(0,7).map((x,i)=><button key={x} onClick={()=>{const base=role==='faculty'?'/faculty-dashboard':`/${role}`;navigate(`${base}${x==='Overview'?'':`/${x.toLowerCase().replaceAll(' ','-')}`}`);setSearchOpen(false)}}><span>{i+1}</span>{x}<ArrowRight/></button>)}</motion.section></motion.div>}{notificationsOpen&&<motion.aside className="notification-panel" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:20}}><header><div><small>Digital Campus</small><h2>Notifications</h2></div><button onClick={()=>setNotificationsOpen(false)} aria-label="Close notifications"><X/></button></header>{['Weekly assessment schedule updated','Attendance marked for today','Assignment feedback available'].map((x,i)=><article key={x}><span className={!notificationsRead&&i===0?'unread':''}/><div><b>{x}</b><small>{i+1}h ago · Demo notification</small></div><ArrowRight/></article>)}<button onClick={()=>setNotificationsRead(true)}>{notificationsRead?'All notifications read':'Mark all as read'}</button></motion.aside>}</AnimatePresence>
  </div>
}

function DashboardContent({role,active}) {
  const admin = role==='admin', facultyRole=role==='faculty'
  const moduleKey=active.toLowerCase().replaceAll(' ','-')
  if (admin && active==='Overview') return <main className="dash-content executive-admin-content"><ExecutiveDashboard/></main>
  if (admin && active==='Analytics') return <main className="dash-content"><div className="page-title"><div><span>Institution intelligence</span><h1>Analytics command centre</h1><p>Live-ready operational visibility across academics, admissions, finance and digital reach.</p></div><button className="btn primary">Export report <Download size={16}/></button></div><AdminAnalytics/></main>
  if (admin && active==='Timetable') return <main className="dash-content"><div className="page-title"><div><span>Academic scheduling</span><h1>Timetable Management</h1><p>Create conflict-free schedules, assign rooms and prepare published timetable updates.</p></div></div><AdminTimetableManager/></main>
  if (admin && active==='Fees') return <main className="dash-content fee-admin-content"><FeeManagement/></main>
  if (admin && active==='Admissions') return <main className="dash-content crm-admin-content"><AdmissionCRM/></main>
  if(portalModules[role]?.[moduleKey])return <PortalModule role={role} module={moduleKey}/>
  if ((role==='student'||role==='parent') && ['Attendance','Performance','Overview','Fee Status','Fee Details'].includes(active)) {
    const parent = role==='parent'
    return <main className="dash-content"><div className="page-title"><div><span>{parent?'Read-only family view':'Student intelligence'}</span><h1>{active==='Overview'?(parent?'Aadhya’s progress':'Good morning, Aadhya.'):active}</h1><p>{parent?'A clear, read-only view of attendance, academics and campus updates.':'Your attendance, assessments and next actions in one calm workspace.'}</p></div>{!parent&&<button className="btn primary">Download report <Download size={16}/></button>}</div>
      <div className="student-profile-strip"><div className="avatar large-avatar">AS</div><div><small>Student profile</small><b>Aadhya Sharma</b><span>Roll 24018 · MPC · 2026–27</span></div><div><small>Overall progress</small><b>92.4%</b><span className="positive">↑ 4.1% this month</span></div><div><small>Fee balance</small><b>₹12,500</b><span>Due 08 August</span></div></div>
      {(active==='Overview'||active==='Attendance')&&<div className="student-overview-grid"><AttendanceCalendar/><PredictionCard/></div>}
      {(active==='Overview'||active==='Performance')&&<PerformanceAnalytics/>}
      {(active==='Overview'||active.includes('Fee'))&&<FeePanel readOnly={parent}/>}
    </main>
  }
  if(active!=='Overview') return <main className="dash-content"><div className="page-title"><div><span>Workspace</span><h1>{active}</h1><p>This module is structured and ready to connect to your future API.</p></div><button className="btn primary">{active.includes('Upload')?'Upload new':'Create new'} <ArrowRight size={16}/></button></div><div className="empty-module"><span><Grid2X2/></span><h2>{active} workspace</h2><p>Filters, tables, detail views and actions will populate here from your backend service.</p><div><span>API ready</span><span>Role protected</span><span>Responsive</span></div></div></main>
  const metrics = admin?[['2,486','Active students','+8.2%',Users],['184','New applications','+12.4%',FileText],['94.6%','Attendance today','+1.8%',ClipboardCheck],['₹18.4L','Fees collected','82% of target',WalletCards]]:facultyRole?[['142','My students','4 classes',Users],['94.2%','Class attendance','Today',ClipboardCheck],['28','Pending reviews','Assignments',FileText],['86.4%','Average score','+3.2%',TrendingUp]]:[['94.8%','Attendance','+2.4%',ClipboardCheck],['486 / 500','Weekly score','Rank 8',Award],['92.4%','Monthly average','+4.1%',TrendingUp],['₹12,500','Pending fees','Due 08 Aug',WalletCards]]
  return <main className="dash-content"><div className="page-title"><div><span>Monday, 27 July</span><h1>{admin?'Good morning, Admin.':facultyRole?'Good morning, Dr. Kumar.':'Good morning, Aadhya.'}</h1><p>{admin?'Here’s what’s happening across your institution today.':facultyRole?'Your classes and evaluations are on track.':'You’re making excellent progress. Keep the momentum going.'}</p></div><button className="btn primary">{admin?'Export report':facultyRole?'Take attendance':'View timetable'} <ArrowRight size={16}/></button></div>
    <div className="dash-metrics">{metrics.map(([v,l,s,I])=><article key={l}><span><I/></span><div><small>{l}</small><b>{v}</b><em>{s}</em></div></article>)}</div>
    <div className="dash-grid"><section className="performance-card"><div className="widget-head"><div><small>Performance</small><h3>{admin?'Academic performance':'Progress overview'}</h3></div><select><option>Last 6 months</option></select></div><div className="line-chart"><div className="y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><svg viewBox="0 0 700 220" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#635bff" stopOpacity=".25"/><stop offset="1" stopColor="#635bff" stopOpacity="0"/></linearGradient></defs><path d="M0 190 C80 180 80 135 150 145 S260 105 330 112 S430 65 500 80 S610 32 700 45 L700 220 L0 220Z" fill="url(#fill)"/><path d="M0 190 C80 180 80 135 150 145 S260 105 330 112 S430 65 500 80 S610 32 700 45" fill="none" stroke="#635bff" strokeWidth="4" strokeLinecap="round"/></svg><div className="x-labels">{['Feb','Mar','Apr','May','Jun','Jul'].map(x=><span key={x}>{x}</span>)}</div></div></section>
    <section className="schedule-card"><div className="widget-head"><div><small>Today</small><h3>{admin?'Campus activity':'Up next'}</h3></div><button>View all</button></div>{[['09:00','Mathematics','Room 204'],['10:30','Physics','Science Lab'],['12:15','Chemistry','Room 106']].map((x,i)=><div className="schedule-item" key={x[0]}><span className={`dot d${i}`}/><time>{x[0]}</time><div><b>{x[1]}</b><small>{x[2]}</small></div><ChevronRight/></div>)}</section></div>
    <div className="dash-lower"><section><div className="widget-head"><div><small>Overview</small><h3>{admin?'Recent applications':'Subject performance'}</h3></div><button>View details</button></div>{[['Mathematics',96,'Excellent'],['Physics',91,'Strong'],['Chemistry',88,'On track'],['English',94,'Excellent']].map((x,i)=><div className="subject-row" key={x[0]}><span className={`subject-icon s${i}`}>{x[0][0]}</span><div><b>{x[0]}</b><span><i style={{width:`${x[1]}%`}}/></span></div><strong>{x[1]}%</strong><small>{x[2]}</small></div>)}</section><section><div className="widget-head"><div><small>Updates</small><h3>Recent notices</h3></div><button>View all</button></div>{notices.map(n=><div className="dash-notice" key={n.title}><span><Bell/></span><div><b>{n.title}</b><small>{n.type} · {n.date}</small></div></div>)}</section></div>
  </main>
}

const SESSION_WARNING_MS = 14 * 60 * 1000
const SESSION_LOGOUT_MS = 15 * 60 * 1000

function SessionGuard({children}) {
  const {logout}=useAuth(), navigate=useNavigate()
  const [warning,setWarning]=useState(false), [resetKey,setResetKey]=useState(0)
  useEffect(()=>{
    const warn=setTimeout(()=>setWarning(true),SESSION_WARNING_MS)
    const end=setTimeout(()=>{logout();navigate('/login')},SESSION_LOGOUT_MS)
    return()=>{clearTimeout(warn);clearTimeout(end)}
  },[resetKey,logout,navigate])
  return <>{children}<AnimatePresence>{warning&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}}><div className="session-modal" role="alertdialog" aria-modal="true"><Clock3/><h2>Still working?</h2><p>Your demo session will close soon due to inactivity.</p><button className="btn primary full" onClick={()=>{setWarning(false);setResetKey(x=>x+1)}}>Continue session</button><button className="btn ghost full" onClick={()=>{logout();navigate('/')}}>Sign out now</button></div></motion.div>}</AnimatePresence></>
}
function Protected({roles,children}) {
  const {user,checking}=useAuth()
  if(checking) return <div className="route-loading"><span className="skeleton"/></div>
  if(!user) return <Navigate to="/login" replace/>
  if(roles&&!roles.includes(user.role)) return <Navigate to="/unauthorized" replace/>
  // This client guard improves navigation UX; the API must independently enforce role permissions.
  return <SessionGuard>{children}</SessionGuard>
}
function RoutedLogin({ forcedRole, mode='login' }) {
  const {role='student'}=useParams(), navigate=useNavigate(), {user,login,logout}=useAuth()
  const safeRole=forcedRole || (portalTypes.some(x=>x.id===role)?role:'student')
  if(safeRole==='faculty'&&mode==='login') return <Navigate to="/faculty/login" replace/>
  if(user) return <Navigate to={portalHome(user.role)} replace/>
  return <PremiumAuth mode={mode} role={safeRole} onBack={()=>navigate('/')} onRole={next=>navigate(`/login/${next}`)} onMode={next=>navigate(next==='login'?`/login/${safeRole}`:next==='forgot'?'/forgot-password':'/signup')} onLogin={async(email,password)=>{const next=await login(email,password);if(next.role!==safeRole.toUpperCase()){await logout();throw new Error(`This account cannot access the ${safeRole} portal`)}navigate(portalHome(next.role))}}/>
}
function RoutedFacultyLogin() {
  const navigate=useNavigate(), {user,login,logout}=useAuth()
  if(user) return <Navigate to={portalHome(user.role)} replace/>
  return <FacultyLogin onBack={()=>navigate('/')} onForgot={()=>navigate('/forgot-password')} onLogin={async(identity,password)=>{const next=await login(identity,password);if(next.role!==UserRole.FACULTY){await logout();throw new Error('Only Faculty accounts can access this portal')}navigate('/faculty/dashboard')}}/>
}
function RoutedDashboard({role}) {
  const {logout}=useAuth(),navigate=useNavigate()
  const onExit=()=>{logout();navigate('/')}
  return <Protected roles={[role.toUpperCase()]}>{role==='student'?<StudentDashboard onLogout={onExit}/>:role==='faculty'?<FacultyPortal onLogout={onExit}/>:<Dashboard role={role} onExit={onExit}/>}</Protected>
}
function Unauthorized() {
  const navigate=useNavigate()
  return <div className="status-page"><span><ShieldCheck/></span><h1>Access restricted</h1><p>Your account does not have permission to view this workspace.</p><button className="btn primary" onClick={()=>navigate(-1)}>Return safely</button></div>
}
function NotFound() {
  const {user}=useAuth(),navigate=useNavigate()
  return <div className="status-page"><div className="lost-orbit"><i/><b>404</b></div><h1>This page took a study break.</h1><p>The address may have changed, or the page does not exist.</p><div className="button-row"><button className="btn primary" onClick={()=>navigate('/')}>Go home</button>{user&&<button className="btn ghost" onClick={()=>navigate(portalHome(user.role))}>Open dashboard</button>}</div></div>
}
function PublicRoute() {
  const [portal,setPortal]=useState(false),navigate=useNavigate()
  return <><PublicSite onPortal={()=>setPortal(true)}/><AnimatePresence>{portal&&<PortalPicker onClose={()=>setPortal(false)} onSelect={role=>{setPortal(false);navigate(role==='admin'?'/admin/login':'/login')}}/>}</AnimatePresence></>
}
function InternalRoute() {
  const [portal,setPortal]=useState(false),navigate=useNavigate()
  return <><InternalPublicPage onLogin={()=>setPortal(true)}/><AnimatePresence>{portal&&<PortalPicker onClose={()=>setPortal(false)} onSelect={role=>{setPortal(false);navigate(role==='admin'?'/admin/login':`/login/${role}`)}}/>}</AnimatePresence></>
}
export default function App() {
  const location=useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  return <><RouteMetadata/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.22}}>
    <Routes>
      <Route path="/" element={<PublicRoute/>}/>
      {['/about','/courses','/faculty','/results','/gallery','/campus-life','/admissions','/contact','/notices','/events'].map(path=><Route key={path} path={path} element={<InternalRoute/>}/>)}
      <Route path="/courses/:course" element={<InternalRoute/>}/>
      <Route path="/login" element={<RoutedLogin forcedRole="student"/>}/><Route path="/admin/login" element={<RoutedLogin forcedRole="admin"/>}/><Route path="/faculty/login" element={<RoutedFacultyLogin/>}/><Route path="/login/:role" element={<RoutedLogin/>}/><Route path="/signup" element={<RoutedLogin mode="signup"/>}/><Route path="/forgot-password" element={<RoutedLogin mode="forgot"/>}/>
      <Route path="/unauthorized" element={<Unauthorized/>}/>
      {['','dashboard','attendance','tests','assignments','performance','subjects','fees','calendar','downloads','announcements','profile','settings'].map(path=><Route key={path} path={`/student${path?`/${path}`:''}`} element={<RoutedDashboard role="student"/>}/>)}
      {['','overview','dashboard','attendance','performance','tests','fees','remarks','announcements','calendar','profile','settings'].map(path=><Route key={path} path={`/parent${path?`/${path}`:''}`} element={<RoutedDashboard role="parent"/>}/>)}
      {['dashboard','attendance','weekly-tests','assignments','study-materials','students','timetable','announcements','profile'].map(path=><Route key={path} path={`/faculty/${path}`} element={<RoutedDashboard role="faculty"/>}/>)}
      <Route path="/faculty-dashboard/*" element={<Navigate to="/faculty/dashboard" replace/>}/>
      {['','admissions','students','faculty','attendance','weekly-tests','assignments','study-materials','timetable','fees','reports','analytics','communication','settings'].map(path=><Route key={path} path={`/admin${path?`/${path}`:''}`} element={<RoutedDashboard role="admin"/>}/>)}
      <Route path="/principal/dashboard" element={<RoutedDashboard role="admin"/>}/>
      <Route path="/correspondent/dashboard" element={<RoutedDashboard role="admin"/>}/>
      <Route path="/system-admin" element={<Protected roles={[UserRole.SUPER_ADMIN]}><SystemAdminDashboard/></Protected>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
  </motion.div></AnimatePresence></>
}
