import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Award, BarChart3, Bell, BookOpen, CalendarDays, CheckCircle2, ChevronDown,
  ClipboardCheck, Clock3, CreditCard, FileText, GraduationCap, LayoutDashboard,
  LogOut, Menu, Moon, ReceiptIndianRupee, Sparkles, TrendingUp, UserRound,
  WalletCards, X
} from 'lucide-react'
import { attendanceDays, feeHistory, performanceTrend, student, subjectAnalytics } from '../../data/erpData'
import { useTheme } from '../../context/AppContexts'

const navigation = [
  ['Dashboard','',LayoutDashboard],['My Attendance','attendance',CalendarDays],
  ['Weekly Tests','tests',ClipboardCheck],['Performance','performance',TrendingUp],
  ['Subjects','subjects',BookOpen],['Fees','fees',WalletCards],
  ['Notifications','announcements',Bell],['Profile','profile',UserRound],
]

// Sample UI data. Replace with the student tests API when it is available.
const weeklyTests = [
  {name:'Weekly Test 06',subject:'MPC Combined',date:'25 Jul 2026',max:500,score:462,percentage:92.4,rank:8,status:'Excellent'},
  {name:'Weekly Test 05',subject:'MPC Combined',date:'18 Jul 2026',max:500,score:448,percentage:89.6,rank:11,status:'Strong'},
  {name:'Weekly Test 04',subject:'MPC Combined',date:'11 Jul 2026',max:500,score:431,percentage:86.2,rank:14,status:'Good'},
]
const upcomingTests = [
  {subject:'Mathematics A',title:'Weekly Test 07',date:'01 Aug',time:'9:00 AM',syllabus:'Functions and Matrices',status:'Revision in progress'},
  {subject:'Physics',title:'Unit Assessment',date:'03 Aug',time:'10:30 AM',syllabus:'Motion and Laws',status:'2 chapters remaining'},
  {subject:'Chemistry',title:'Chapter Test',date:'05 Aug',time:'9:00 AM',syllabus:'Atomic Structure',status:'Practice scheduled'},
]
const announcements = [
  {title:'Weekly assessment schedule updated',date:'28 Jul',category:'Academic',text:'The revised test timetable is now available.',unread:true},
  {title:'Parent interaction meeting',date:'02 Aug',category:'Campus',text:'Meeting slots will be shared by the class mentor.',unread:true},
  {title:'Laboratory record submission',date:'05 Aug',category:'Reminder',text:'Submit completed records before the practical session.',unread:false},
]
const mpcSubjects = [
  {subject:'Mathematics A',marks:96,average:91,status:'Excellent'},
  {subject:'Mathematics B',marks:92,average:88,status:'Excellent'},
  ...subjectAnalytics.filter(item=>['Physics','Chemistry','English'].includes(item.subject)).map(item=>({subject:item.subject,marks:item.marks,average:item.average,status:item.marks>=90?'Excellent':'Good'})),
  {subject:'Sanskrit',marks:86,average:82,status:'Good'},
]

function DashboardCard({children,className=''}) {
  return <section className={`student-card ${className}`}>{children}</section>
}
function CardHeader({eyebrow,title,action}) {
  return <header className="student-card-head"><div><span>{eyebrow}</span><h2>{title}</h2></div>{action}</header>
}
function StudentSidebar({open,onClose,onLogout}) {
  const location=useLocation(),navigate=useNavigate(),{theme,resolvedTheme,toggleTheme}=useTheme()
  const active=location.pathname.split('/').filter(Boolean)[1]||''
  const select=slug=>{navigate(`/student${slug?`/${slug}`:''}`);onClose()}
  return <>
    {open&&<button className="student-drawer-backdrop" onClick={onClose} aria-label="Close student navigation"/>}
    <aside className={`student-sidebar ${open?'open':''}`} aria-label="Student portal navigation">
      <div className="student-brand"><span>SC</span><div><b>SCJC</b><small>Student Portal</small></div><button onClick={onClose} aria-label="Close menu"><X/></button></div>
      <div className="student-sidebar-profile"><span>AS</span><div><b>{student.name}</b><small>{student.group} · {student.rollNumber}</small></div></div>
      <nav>{navigation.map(([label,slug,Icon])=><button key={label} className={active===slug?'active':''} onClick={()=>select(slug)}><Icon/><span>{label}</span></button>)}</nav>
      <div className="student-sidebar-bottom">
        <button onClick={toggleTheme}><Moon/><span>Theme: {theme}</span><i className={resolvedTheme==='dark'?'on':''}/></button>
        <button onClick={onLogout}><LogOut/><span>Logout</span></button>
      </div>
    </aside>
  </>
}
function StudentTopbar({onMenu}) {
  return <header className="student-topbar">
    <button className="student-menu-button" onClick={onMenu} aria-label="Open student navigation"><Menu/></button>
    <div className="student-topbar-title"><b>Student Dashboard</b><small>Welcome back, {student.name}</small></div>
    <div className="student-topbar-actions"><span>2026–27</span><button className="student-notification-button" aria-label="Open notifications"><Bell/><i>2</i></button><button className="student-profile-button"><span>AS</span><div><b>{student.name}</b><small>{student.group}</small></div><ChevronDown/></button></div>
  </header>
}
function StudentProfileCard() {
  const details=[['Student ID',student.id],['Course',student.group],['Year','First Year'],['Section','A'],['Roll Number',student.rollNumber],['Academic Year','2026–27']]
  return <DashboardCard className="student-profile-card"><div className="student-profile-primary"><div className="student-avatar">AS</div><div><span>Student profile</span><h2>{student.name}</h2><p>{student.group} · First Year · Section A</p></div></div><dl>{details.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="student-profile-status"><span><CheckCircle2/> Academic status</span><b>On Track</b><small>Attendance and assessment goals are being met.</small></div></DashboardCard>
}
function StatCards() {
  const stats=[
    ['Overall Attendance',`${student.attendance}%`,'113 of 121 working days',ClipboardCheck,'green'],
    ['Weekly Test Average','89.4%','↑ 3.2% across six tests',TrendingUp,'blue'],
    ['Pending Fees',`₹${student.feePending.toLocaleString('en-IN')}`,'Due 08 August',WalletCards,'red'],
    ['Current Rank','12','Latest weekly assessment',Award,'gold'],
  ]
  return <div className="student-stat-grid">{stats.map(([label,value,note,Icon,tone])=><article className={`student-stat ${tone}`} key={label}><span><Icon/></span><div><small>{label}</small><b>{value}</b><p>{note}</p></div></article>)}</div>
}
function AttendanceCalendarCard() {
  return <DashboardCard className="student-attendance-calendar"><CardHeader eyebrow="Attendance" title="July 2026" action={<button>View report</button>}/><div className="student-calendar-week">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=><span key={day}>{day}</span>)}</div><div className="student-calendar-days">{attendanceDays.map(({day,status})=><span className={status} key={day}>{day}</span>)}</div><div className="student-calendar-legend">{['present','absent','leave','holiday'].map(item=><span key={item}><i className={item}/>{item}</span>)}</div></DashboardCard>
}
function AttendanceSummaryCard() {
  const items=[['Present',student.presentDays],['Absent',student.absentDays],['Leave',student.leaveDays],['Working Days',student.workingDays]]
  return <DashboardCard className="student-attendance-summary"><CardHeader eyebrow="Summary" title="Attendance overview"/><div className="attendance-ring" style={{'--attendance':`${student.attendance * 3.6}deg`}}><div><b>{student.attendance}%</b><small>Overall</small></div></div><div className="attendance-counts">{items.map(([label,value])=><div key={label}><b>{value}</b><span>{label}</span></div>)}</div><p>Maintain at least 90% attendance to stay eligible for all assessments.</p></DashboardCard>
}
function UpcomingTestsCard() {
  return <DashboardCard className="student-upcoming"><CardHeader eyebrow="Schedule" title="Upcoming tests" action={<CalendarDays/>}/><div>{upcomingTests.map(test=><article key={test.title}><time><b>{test.date.split(' ')[0]}</b><span>{test.date.split(' ')[1]}</span></time><div><small>{test.subject}</small><h3>{test.title}</h3><p>{test.time} · {test.syllabus}</p><span>{test.status}</span></div></article>)}</div></DashboardCard>
}
function WeeklyTestsCard() {
  return <DashboardCard className="student-weekly-tests"><CardHeader eyebrow="Assessments" title="Weekly test performance" action={<span className="sample-badge">Sample data</span>}/><div className="student-test-table"><table><thead><tr><th>Test</th><th>Date</th><th>Marks</th><th>Percentage</th><th>Rank</th><th>Status</th></tr></thead><tbody>{weeklyTests.map(test=><tr key={test.name}><td>{test.name}</td><td>{test.date}</td><td>{test.score} / {test.max}</td><td>{test.percentage}%</td><td>#{test.rank}</td><td><span>{test.status}</span></td></tr>)}</tbody></table></div><div className="student-test-cards">{weeklyTests.map(test=><article key={test.name}><header><div><small>{test.date}</small><h3>{test.name}</h3></div><span>{test.status}</span></header><dl><div><dt>Subject</dt><dd>{test.subject}</dd></div><div><dt>Marks</dt><dd>{test.score} / {test.max}</dd></div><div><dt>Percentage</dt><dd>{test.percentage}%</dd></div><div><dt>Rank</dt><dd>#{test.rank}</dd></div></dl></article>)}</div></DashboardCard>
}
function SubjectPerformance() {
  return <DashboardCard className="student-subjects"><CardHeader eyebrow={`${student.group} subjects`} title="Subject-wise performance"/><div>{mpcSubjects.map(subject=><article key={subject.subject}><header><div><small>Latest test</small><h3>{subject.subject}</h3></div><b>{subject.marks}%</b></header><div className="subject-progress"><i style={{width:`${subject.marks}%`}}/></div><footer><span>Average {subject.average}%</span><strong>{subject.status}</strong></footer></article>)}</div></DashboardCard>
}
function PerformanceChart() {
  const points=performanceTrend.map((item,index)=>`${index*20},${100-item.weekly}`).join(' ')
  return <DashboardCard className="student-analytics"><CardHeader eyebrow="Analytics" title="Weekly performance trend" action={<span className="positive-chip">↑ Improving</span>}/><div className="student-chart" role="img" aria-label="Sample weekly test trend increasing from 78 to 94 percent"><svg viewBox="0 0 100 35" preserveAspectRatio="none"><defs><linearGradient id="student-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2454c4" stopOpacity=".3"/><stop offset="1" stopColor="#2454c4" stopOpacity="0"/></linearGradient></defs><polygon points={`0,35 ${points} 100,35`} fill="url(#student-chart-fill)"/><polyline points={points} fill="none" stroke="#2454c4" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg><div>{performanceTrend.map(item=><span key={item.test}>{item.test}</span>)}</div></div><p className="student-chart-note">Sample trend data for interface preview. Replace with verified assessment records.</p></DashboardCard>
}
function FeesCard() {
  const total=72500,paid=60000,percent=Math.round(paid/total*100)
  return <DashboardCard className="student-fees"><CardHeader eyebrow="Fee information" title="Payment overview" action={<ReceiptIndianRupee/>}/><div className="fee-summary"><div><small>Total annual fee</small><b>₹{total.toLocaleString('en-IN')}</b><span>₹{paid.toLocaleString('en-IN')} paid</span></div><div><small>Pending amount</small><b>₹{student.feePending.toLocaleString('en-IN')}</b><span className="fee-status">Due 08 August</span></div></div><div className="fee-progress"><i style={{width:`${percent}%`}}/></div><div className="fee-progress-label"><span>{percent}% paid</span><span>Payment status: Partially paid</span></div><div className="fee-history">{feeHistory.map(item=><div key={item.id}><span><CreditCard/></span><div><b>{item.label}</b><small>{item.date} · {item.id}</small></div><strong>₹{item.amount.toLocaleString('en-IN')}</strong></div>)}</div><button className="student-outline-button">View payment history</button></DashboardCard>
}
function NotificationsCard() {
  return <DashboardCard className="student-announcements"><CardHeader eyebrow="Campus updates" title="Notifications" action={<Bell/>}/><div>{announcements.map(item=><article key={item.title} className={item.unread?'unread':''}><i/><div><span>{item.category} · {item.date}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></DashboardCard>
}
function RankPredictionCard() {
  return <DashboardCard className="student-rank-coming"><span><Sparkles/></span><div><small>Feature preview</small><h2>Rank Prediction — Coming Soon</h2><p>This feature will use verified assessment data to provide responsible academic guidance. No predicted rank is displayed yet.</p><b>Coming soon</b></div></DashboardCard>
}

export default function StudentDashboard({onLogout}) {
  const [menuOpen,setMenuOpen]=useState(false)
  const {resolvedTheme}=useTheme()
  useEffect(()=>{document.body.style.overflow=menuOpen?'hidden':'';const close=event=>event.key==='Escape'&&setMenuOpen(false);addEventListener('keydown',close);return()=>{document.body.style.overflow='';removeEventListener('keydown',close)}},[menuOpen])
  return <div className={`student-dashboard ${resolvedTheme==='dark'?'dark':''}`}>
    <StudentSidebar open={menuOpen} onClose={()=>setMenuOpen(false)} onLogout={onLogout}/>
    <div className="student-main">
      <StudentTopbar onMenu={()=>setMenuOpen(true)}/>
      <main className="student-content">
        <div className="student-content-inner">
          <header className="student-welcome"><div><span>Student Portal</span><h1>Good Morning, {student.name}</h1><p>Here is your academic overview, attendance, test performance and fee information.</p></div><b><GraduationCap/> Academic Year 2026–27</b></header>
          <StudentProfileCard/>
          <StatCards/>
          <div className="student-major-grid"><div className="student-attendance-grid"><AttendanceCalendarCard/><AttendanceSummaryCard/></div><UpcomingTestsCard/></div>
          <WeeklyTestsCard/>
          <div className="student-analysis-grid"><PerformanceChart/><SubjectPerformance/></div>
          <div className="student-bottom-grid"><FeesCard/><NotificationsCard/></div>
          <RankPredictionCard/>
        </div>
      </main>
    </div>
  </div>
}
