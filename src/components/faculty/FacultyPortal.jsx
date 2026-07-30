import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Bell, BookOpen, CalendarDays, ChevronRight, ClipboardCheck, Clock3, FileText,
  GraduationCap, LayoutDashboard, Library, LogOut, Menu, Megaphone, Phone,
  Search, Upload, UserRound, Users, X
} from 'lucide-react'
import FacultyAttendance from './FacultyAttendance'
import FacultyWeeklyTests from './FacultyWeeklyTests'
import FacultyAssignments from './FacultyAssignments'
import FacultyStudyMaterials from './FacultyStudyMaterials'
import FacultyTimetable from './FacultyTimetable'

const navigation = [
  ['Dashboard','dashboard',LayoutDashboard], ['Attendance','attendance',ClipboardCheck],
  ['Weekly Tests','weekly-tests',FileText], ['Assignments','assignments',BookOpen],
  ['Study Materials','study-materials',Library], ['Students','students',Users],
  ['Timetable','timetable',CalendarDays], ['Announcements','announcements',Megaphone],
  ['Profile','profile',UserRound],
]
const schedule = [
  ['09:00 AM','MPC 1st Year','Section A','Room 203','Physics'],
  ['10:30 AM','MPC 2nd Year','Section B','Science Lab','Physics'],
  ['12:15 PM','BiPC 1st Year','Section A','Room 108','Physics'],
  ['02:00 PM','MPC 2nd Year','Section A','Smart Hall','JEE Practice'],
]

function Dashboard({go}) {
  const stats = [
    ['4',"Today's Classes",'Next at 9:00 AM',CalendarDays],
    ['2','Pending Attendance','Requires action',ClipboardCheck],
    ['3','Upcoming Tests','This week',FileText],
    ['8','Assignments Pending','Awaiting review',BookOpen],
  ]
  return <div className="faculty-page">
    <section className="faculty-hero">
      <div><span>Faculty workspace · 30 July 2026</span><h1>Good morning,<br/><em>Dr. S. Kumar.</em></h1><p>Senior Physics Faculty · Science Department</p><div><b>4 classes today</b><i/>Your first class begins at 9:00 AM</div></div>
      <span className="faculty-hero-mark">SK<small>FACULTY</small></span>
    </section>
    <section className="faculty-summary">{stats.map(([value,label,note,Icon])=><article key={label}><span><Icon/></span><div><b>{value}</b><strong>{label}</strong><small>{note}</small></div></article>)}</section>
    <section className="faculty-grid">
      <article className="faculty-card faculty-schedule"><header><div><small>Thursday</small><h2>Today’s schedule</h2></div><button onClick={()=>go('timetable')}>View timetable</button></header>{schedule.map(([time,group,section,room,subject],i)=><div key={time}><time>{time}</time><i className={`faculty-dot d${i}`}/><span><b>{subject}</b><small>{group} · {section} · {room}</small></span><ChevronRight/></div>)}</article>
      <article className="faculty-card faculty-actions"><header><div><small>Shortcuts</small><h2>Quick actions</h2></div></header><div>{[
        ['Mark Attendance','attendance',ClipboardCheck],['Enter Test Marks','weekly-tests',FileText],
        ['Upload Notes','study-materials',Upload],['Create Assignment','assignments',BookOpen],
      ].map(([label,slug,Icon])=><button key={label} onClick={()=>go(slug)}><Icon/><span>{label}</span><ChevronRight/></button>)}</div></article>
      <article className="faculty-card faculty-news"><header><div><small>From the office</small><h2>Recent announcements</h2></div></header>{[
        ['Principal Notice','Faculty review meeting at 4:15 PM'],['Exam Notice','Weekly Test 08 schedule published'],['Holiday Notice','Bonalu holiday circular updated'],
      ].map(([type,title])=><div key={title}><span><Bell/></span><div><small>{type}</small><b>{title}</b></div><button>Read more</button></div>)}</article>
      <article className="faculty-card faculty-events"><header><div><small>College calendar</small><h2>Upcoming events</h2></div></header>{[
        ['03','AUG','Weekly Test'],['08','AUG','Parent Meeting'],['12','AUG','Science Seminar'],['19','AUG','Sports Day'],
      ].map(([day,month,title])=><div key={title}><time><b>{day}</b>{month}</time><span><b>{title}</b><small>College campus</small></span></div>)}</article>
      <article className="faculty-card faculty-profile-summary"><header><div><small>Faculty record</small><h2>Profile summary</h2></div></header><div className="faculty-profile-main"><span>SK</span><div><h3>Dr. S. Kumar</h3><p>Senior Physics Faculty</p><small>Science Department · 12 years experience</small></div></div><dl><div><Phone/><dt>Phone</dt><dd>+91 98765 43210</dd></div><div><Megaphone/><dt>Email</dt><dd>faculty@scjc.edu.in</dd></div></dl><button onClick={()=>go('profile')}>Edit profile <ChevronRight/></button></article>
    </section>
  </div>
}

function Placeholder({active}) {
  const item=navigation.find(item=>item[1]===active)
  const Icon=item?.[2]||GraduationCap
  return <div className="faculty-page"><header className="faculty-heading"><div><span>Faculty workspace</span><h1>{item?.[0]||'Module'}</h1><p>This area is already protected and connected to Faculty navigation.</p></div></header><section className="faculty-card faculty-phase-placeholder"><span><Icon/></span><small>Phase 2 module</small><h2>{item?.[0]}</h2><p>This module will be implemented in the next phase.</p><div><i/>Faculty access only</div></section></div>
}

export default function FacultyPortal({onLogout}) {
  const location=useLocation(), navigate=useNavigate()
  const [drawer,setDrawer]=useState(false)
  const active=location.pathname.split('/').filter(Boolean)[1]||'dashboard'
  const go=slug=>{setDrawer(false);navigate(`/faculty/${slug}`)}
  return <div className="faculty-portal">
    {drawer&&<button className="faculty-backdrop" aria-label="Close navigation" onClick={()=>setDrawer(false)}/>}
    <aside className={drawer?'open':''}>
      <header><span>SC</span><b>Sri Chaitanya<small>Faculty Portal · Korutla</small></b><button onClick={()=>setDrawer(false)} aria-label="Close menu"><X/></button></header>
      <div className="faculty-person"><span>SK</span><div><b>Dr. S. Kumar</b><small>Senior Physics Faculty</small></div></div>
      <nav>{navigation.map(([label,slug,Icon])=><button key={slug} className={active===slug?'active':''} onClick={()=>go(slug)}><Icon/>{label}{active===slug&&<i/>}</button>)}</nav>
      <footer><button onClick={onLogout}><LogOut/> Logout</button></footer>
    </aside>
    <main><header className="faculty-topbar"><button className="faculty-menu" onClick={()=>setDrawer(true)} aria-label="Open navigation"><Menu/></button><div><small>Faculty workspace</small><b>{navigation.find(x=>x[1]===active)?.[0]||'Dashboard'}</b></div><label><Search/><input placeholder="Search faculty workspace"/></label><button aria-label="Notifications"><Bell/><i/></button><div className="faculty-top-profile"><span>SK</span><p><b>Dr. S. Kumar</b><small>FACULTY</small></p></div></header>{active==='dashboard'?<Dashboard go={go}/>:active==='attendance'?<FacultyAttendance/>:active==='weekly-tests'?<FacultyWeeklyTests/>:active==='assignments'?<FacultyAssignments/>:active==='study-materials'?<FacultyStudyMaterials/>:active==='timetable'?<FacultyTimetable/>:<Placeholder active={active}/>}</main>
  </div>
}
