import {
  Activity, ArrowUpRight, BellRing, BookOpen, CalendarDays, CheckCircle2, CircleDollarSign,
  ClipboardCheck, Clock3, FilePlus2, GraduationCap, Megaphone, Search, ShieldCheck,
  Sparkles, TrendingDown, TrendingUp, UserCheck, UserPlus, Users, WalletCards
} from 'lucide-react'
import {
  academicAnalytics, activityLog, admissionAnalytics, communicationItems, executiveActions,
  executiveAttendance, executiveEvents, executiveKpis, executiveProfile, executiveTasks,
  facultyPerformance, feeAnalytics
} from '../../data/executiveDashboardData'

const kpiIcons = [Users, UserCheck, ShieldCheck, UserPlus, ClipboardCheck, WalletCards, CircleDollarSign, GraduationCap, BookOpen, CalendarDays]

function ExecutiveCard({ title, eyebrow, action, children, className = '' }) {
  return <section className={`executive-card ${className}`}><header><div><small>{eyebrow}</small><h2>{title}</h2></div>{action && <button>{action}<ArrowUpRight/></button>}</header>{children}</section>
}
function Donut({ value, label, color = '#17479a' }) {
  return <div className="exec-donut" style={{ '--value': `${value}%`, '--donut-color': color }}><span>{value}%<small>{label}</small></span></div>
}

export default function ExecutiveDashboard() {
  return <div className="executive-dashboard">
    <section className="executive-welcome"><div><span>EXECUTIVE COMMAND CENTER</span><h1>Good morning,<br/><em>{executiveProfile.name}.</em></h1><p>{executiveProfile.role} · Academic Year {executiveProfile.academicYear}</p><blockquote>“{executiveProfile.quote}”</blockquote></div><aside><CalendarDays/><small>TODAY</small><b>{executiveProfile.date}</b><span><i/> Institution systems operational</span></aside></section>
    <label className="executive-search"><Search/><input placeholder="Search students, faculty, admissions, fees and announcements"/><kbd>⌘ K</kbd></label>
    <section className="executive-kpis">{executiveKpis.map(([label, value, note], index) => { const Icon = kpiIcons[index]; return <article key={label}><span><Icon/></span><small>{label}</small><b>{value}</b><em>{note}</em></article> })}</section>
    <div className="executive-main-grid">
      <ExecutiveCard title="Live Attendance" eyebrow="Campus presence" action="View attendance" className="exec-attendance"><div className="exec-donuts"><Donut value={executiveAttendance.students} label="Students"/><Donut value={executiveAttendance.faculty} label="Faculty" color="#168150"/></div><dl><div><dt>Late Students</dt><dd>{executiveAttendance.late}</dd></div><div><dt>Leave Students</dt><dd>{executiveAttendance.leave}</dd></div></dl></ExecutiveCard>
      <ExecutiveCard title="Academic Performance" eyebrow="Weekly assessments" action="Full analytics" className="exec-academic"><div className="academic-summary"><span><small>Average</small><b>{academicAnalytics.average}%</b></span><span><small>Top Class</small><b>{academicAnalytics.topClass}</b></span><span><small>Needs Support</small><b>{academicAnalytics.lowestClass}</b></span></div><div className="subject-bars">{academicAnalytics.subjects.map(([subject, value]) => <div key={subject}><b>{subject}</b><span><i style={{ width: `${value}%` }}/></span><em>{value}%</em></div>)}</div></ExecutiveCard>
      <ExecutiveCard title="Fee Analytics" eyebrow="Financial health" action="Fee management" className="exec-fees"><div className="fee-mini-stats">{[['Today', feeAnalytics.today], ['Monthly', feeAnalytics.monthly], ['Pending', feeAnalytics.pending], ['Overdue', feeAnalytics.overdue]].map(([label, value]) => <span key={label}><small>{label}</small><b>{value}</b></span>)}</div><div className="exec-bar-chart">{feeAnalytics.months.map((height, index) => <i key={index} style={{ height: `${height}%` }}><small>{['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][index]}</small></i>)}</div><footer><span>Collection Percentage</span><b>{feeAnalytics.collection}%</b></footer></ExecutiveCard>
      <ExecutiveCard title="Admission Analytics" eyebrow="Enquiry conversion" action="Open CRM" className="exec-admissions"><div className="admission-mini-stats">{[['Enquiries', admissionAnalytics.enquiries], ['Confirmed', admissionAnalytics.confirmed], ['Pending', admissionAnalytics.pending], ['Conversion', `${admissionAnalytics.conversion}%`]].map(([label, value]) => <span key={label}><small>{label}</small><b>{value}</b></span>)}</div><div className="funnel-chart">{admissionAnalytics.funnel.map((value, index) => <div key={value} style={{ width: `${100 - index * 16}%` }}><span>{['Enquiries', 'Interested', 'Documents', 'Confirmed'][index]}</span><b>{value}</b></div>)}</div><footer>Top lead source <b>{admissionAnalytics.source}</b></footer></ExecutiveCard>
    </div>
    <section className="executive-lower-grid">
      <ExecutiveCard title="Faculty Performance" eyebrow="Teaching operations" className="exec-faculty">{facultyPerformance.map(([label, value], index) => <div key={label}><span>{index + 1}</span><p><small>{label}</small><b>{value}</b></p><CheckCircle2/></div>)}</ExecutiveCard>
      <ExecutiveCard title="Task Center" eyebrow="Today's pending work" className="exec-tasks">{executiveTasks.map(([label, count]) => <button key={label}><span>{count}</span>{label}<ArrowUpRight/></button>)}</ExecutiveCard>
      <ExecutiveCard title="Communication Center" eyebrow="College updates" action="View all" className="exec-communication">{communicationItems.map(([type, title, date]) => <article key={title}><span><Megaphone/></span><p><small>{type}</small><b>{title}</b></p><time>{date}</time></article>)}</ExecutiveCard>
    </section>
    <ExecutiveCard title="Quick Actions" eyebrow="One-click operations" className="exec-actions"><div>{executiveActions.map((label, index) => { const icons = [UserPlus, Users, Megaphone, WalletCards, GraduationCap, UserCheck, FilePlus2]; const Icon = icons[index]; return <button key={label}><span><Icon/></span>{label}<ArrowUpRight/></button> })}</div></ExecutiveCard>
    <section className="executive-bottom-grid">
      <ExecutiveCard title="Upcoming Events" eyebrow="College calendar" action="View calendar" className="exec-events">{executiveEvents.map(([day, month, title, type]) => <article key={title}><time><b>{day}</b>{month}</time><span><small>{type}</small><b>{title}</b></span><ArrowUpRight/></article>)}</ExecutiveCard>
      <ExecutiveCard title="Latest Activity" eyebrow="Live institution log" action="View audit log" className="exec-activity">{activityLog.map(([type, text, time], index) => <article key={text}><span className={`a${index}`}><Activity/></span><p><small>{type}</small><b>{text}</b></p><time>{time}</time></article>)}</ExecutiveCard>
    </section>
    <aside className="executive-notice"><BellRing/><div><b>3 unread executive notifications</b><small>Attendance pending · Fee approval · Admission follow-up</small></div><button>Open Center</button></aside>
  </div>
}
