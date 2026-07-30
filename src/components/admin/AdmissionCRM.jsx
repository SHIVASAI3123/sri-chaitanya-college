import { useMemo, useState } from 'react'
import {
  BarChart3, CalendarClock, CheckCircle2, ChevronRight, ClipboardCheck, FilePlus2,
  FileSearch, FileText, Flame, GripVertical, KanbanSquare, Phone, Search,
  ShieldCheck, TrendingUp, UserCheck, UserPlus, Users
} from 'lucide-react'
import { admissionDocuments, admissionLeadsSeed, admissionOptions, confirmedAdmissions, pipelineSeed } from '../../data/admissionCrmData'

const tabs = [
  ['dashboard', 'Dashboard', BarChart3], ['new', 'New Enquiry', UserPlus], ['leads', 'Leads', Users],
  ['followups', 'Follow Ups', CalendarClock], ['pipeline', 'Admission Pipeline', KanbanSquare],
  ['documents', 'Documents', FileText], ['confirmed', 'Confirmed Admissions', UserCheck], ['reports', 'Reports', TrendingUp],
]
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')

function CrmTabs({ active, setActive }) {
  return <nav className="crm-tabs">{tabs.map(([id, label, Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => setActive(id)}><Icon/>{label}</button>)}</nav>
}
function Field({ label, type = 'select', value, onChange, options = [], ...props }) {
  return <label className="crm-field"><span>{label}</span>{type === 'select' ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select> : type === 'textarea' ? <textarea value={value} onChange={onChange} {...props}/> : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function CrmDashboard({ leads }) {
  const confirmed = leads.filter(item => item.status === 'Admission Confirmed').length
  const cards = [["Today's Enquiries", 8, UserPlus], ['Total Leads', leads.length, Users], ['Hot Leads', leads.filter(item => item.priority === 'High').length, Flame], ['Follow Ups Today', leads.filter(item => item.followUpDate === '2026-07-30').length, CalendarClock], ['Admissions Confirmed', confirmed, CheckCircle2], ['Admissions Pending', leads.length - confirmed, ClipboardCheck], ['Conversion Rate', `${Math.round(confirmed / leads.length * 100)}%`, TrendingUp], ['Monthly Admissions', 42, UserCheck]]
  const upcoming = leads.filter(item => item.followUpDate >= '2026-07-30').slice(0, 4)
  return <div className="crm-dashboard"><section className="crm-stats">{cards.map(([label, value, Icon]) => <article key={label}><span><Icon/></span><small>{label}</small><b>{value}</b></article>)}</section><section className="crm-dashboard-grid"><article className="crm-panel crm-funnel"><header><div><small>Admission journey</small><h2>Lead Conversion Funnel</h2></div><span>Live pipeline</span></header>{[['New Leads', leads.length, 100], ['Interested', 4, 72], ['Documents', 3, 54], ['Confirmed', confirmed, 31]].map(([label, count, width]) => <div key={label}><span>{label}</span><i style={{ width: `${width}%` }}/><b>{count}</b></div>)}</article><article className="crm-panel crm-upcoming"><header><div><small>Priority queue</small><h2>Upcoming Follow Ups</h2></div><span>{upcoming.length}</span></header>{upcoming.map(item => <div key={item.id}><span className={item.priority.toLowerCase()}>{item.priority[0]}</span><p><b>{item.student}</b><small>{item.course} · {item.mobile}</small></p><time>{item.followUpDate}<small>{item.followUpTime}</small></time></div>)}</article></section></div>
}

function NewEnquiry({ addLead }) {
  const options = admissionOptions
  const initial = { student: '', father: '', mother: '', mobile: '', alternate: '', email: '', course: options.courses[0], academicYear: options.academicYears[0], school: '', percentage: '', address: '', source: options.sources[0], remarks: '', status: options.statuses[0], counsellor: options.counsellors[0], priority: options.priorities[1], followUpDate: '', followUpTime: '10:30' }
  const [form, setForm] = useState(initial), [message, setMessage] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setMessage('') }
  const submit = event => {
    event.preventDefault()
    if (!form.student || !form.father || !/^\d{10}$/.test(form.mobile) || !form.percentage) { setMessage('Enter student, parent, valid 10-digit mobile and percentage details.'); return }
    addLead({ ...form, id: `LD-${crypto.randomUUID().slice(0, 8).toUpperCase()}` }); setMessage('New enquiry added successfully.')
  }
  const fields = [['Student Name', 'student', 'text'], ['Father Name', 'father', 'text'], ['Mother Name', 'mother', 'text'], ['Mobile Number', 'mobile', 'tel'], ['Alternate Number', 'alternate', 'tel'], ['Email', 'email', 'email'], ['Course Interested', 'course', 'select', options.courses], ['Academic Year', 'academicYear', 'select', options.academicYears], ['Previous School/College', 'school', 'text'], ['Current Percentage', 'percentage', 'number'], ['Source', 'source', 'select', options.sources], ['Lead Status', 'status', 'select', options.statuses], ['Counsellor', 'counsellor', 'select', options.counsellors], ['Priority', 'priority', 'select', options.priorities], ['Follow-up Date', 'followUpDate', 'date'], ['Follow-up Time', 'followUpTime', 'time']]
  return <form className="crm-panel enquiry-form" onSubmit={submit}><header><div><small>Lead capture</small><h2>New Student Enquiry</h2><p>Capture the complete enquiry and assign the next counselling action.</p></div><span><UserPlus/> New lead</span></header><div>{fields.map(([label, key, type, values]) => <Field key={key} label={label} type={type} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}<Field label="Address" type="textarea" value={form.address} onChange={event => update('address', event.target.value)}/><Field label="Remarks" type="textarea" value={form.remarks} onChange={event => update('remarks', event.target.value)}/></div>{message && <p className={message.includes('successfully') ? 'crm-success' : 'crm-error'}>{message}</p>}<footer><button className="btn primary"><UserPlus/> Save Enquiry</button></footer></form>
}

function LeadFilters({ filters, setFilters }) {
  const options = admissionOptions
  return <div className="crm-filter-grid"><label className="crm-search"><Search/><input value={filters.search} onChange={event => setFilters(current => ({ ...current, search: event.target.value }))} placeholder="Search student, mobile, father or admission number"/></label>{[['Course', 'course', options.courses], ['Status', 'status', options.statuses], ['Source', 'source', options.sources], ['Academic Year', 'academicYear', options.academicYears], ['Counsellor', 'counsellor', options.counsellors]].map(([label, key, values]) => <Field key={key} label={label} value={filters[key]} options={['All', ...values]} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}/>)}</div>
}

function Leads({ leads }) {
  const [filters, setFilters] = useState({ search: '', course: 'All', status: 'All', source: 'All', academicYear: 'All', counsellor: 'All' })
  const result = useMemo(() => leads.filter(item => `${item.student} ${item.mobile} ${item.father} ${item.id}`.toLowerCase().includes(filters.search.toLowerCase()) && ['course', 'status', 'source', 'academicYear', 'counsellor'].every(key => filters[key] === 'All' || item[key] === filters[key])), [leads, filters])
  return <section className="crm-panel crm-leads"><header><div><small>Lead intelligence</small><h2>All Admission Leads</h2></div><span>{result.length} leads</span></header><LeadFilters filters={filters} setFilters={setFilters}/><div className="crm-lead-table"><div className="crm-lead-row crm-table-head"><span>Student</span><span>Mobile</span><span>Course</span><span>Source</span><span>Status</span><span>Counsellor</span><span>Priority</span></div>{result.map(item => <article className="crm-lead-row" key={item.id}><strong data-label="Student">{item.student}<small>{item.father}</small></strong><span data-label="Mobile">{item.mobile}</span><b data-label="Course">{item.course}</b><span data-label="Source">{item.source}</span><em data-label="Status" className={`crm-status ${statusClass(item.status)}`}>{item.status}</em><span data-label="Counsellor">{item.counsellor}</span><i data-label="Priority" className={item.priority.toLowerCase()}>{item.priority}</i></article>)}</div></section>
}

function FollowUps({ leads, setLeads }) {
  const [selected, setSelected] = useState(leads[0].id), [form, setForm] = useState({ date: '2026-07-31', time: '10:30', remarks: '', counsellor: admissionOptions.counsellors[0], priority: 'Medium' }), [message, setMessage] = useState('')
  const schedule = event => { event.preventDefault(); setLeads(current => current.map(item => item.id === selected ? { ...item, followUpDate: form.date, followUpTime: form.time, remarks: form.remarks, counsellor: form.counsellor, priority: form.priority, status: 'Follow-up Required' } : item)); setMessage('Follow-up scheduled successfully.') }
  return <div className="followup-layout"><form className="crm-panel followup-form" onSubmit={schedule}><header><div><small>Counsellor action</small><h2>Schedule Follow Up</h2></div><CalendarClock/></header><Field label="Lead" value={selected} options={leads.map(item => item.id)} onChange={event => setSelected(event.target.value)}/><Field label="Date" type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })}/><Field label="Time" type="time" value={form.time} onChange={event => setForm({ ...form, time: event.target.value })}/><Field label="Counsellor" value={form.counsellor} options={admissionOptions.counsellors} onChange={event => setForm({ ...form, counsellor: event.target.value })}/><Field label="Priority" value={form.priority} options={admissionOptions.priorities} onChange={event => setForm({ ...form, priority: event.target.value })}/><Field label="Remarks" type="textarea" value={form.remarks} onChange={event => setForm({ ...form, remarks: event.target.value })}/>{message && <p className="crm-success">{message}</p>}<button className="btn primary"><CalendarClock/> Schedule Follow Up</button></form><section className="crm-panel followup-list"><header><div><small>Upcoming actions</small><h2>Follow Up Queue</h2></div><span>{leads.length}</span></header>{[...leads].sort((a, b) => a.followUpDate.localeCompare(b.followUpDate)).map(item => <article key={item.id}><span className={item.priority.toLowerCase()}>{item.priority[0]}</span><div><b>{item.student}</b><small>{item.mobile} · {item.counsellor}</small></div><time>{item.followUpDate}<small>{item.followUpTime}</small></time><button><Phone/> Call</button></article>)}</section></div>
}

function Pipeline({ leads }) {
  const [board, setBoard] = useState(pipelineSeed), [dragged, setDragged] = useState(null)
  const move = column => { if (!dragged) return; setBoard(current => Object.fromEntries(Object.entries(current).map(([key, ids]) => [key, key === column ? [...ids.filter(id => id !== dragged), dragged] : ids.filter(id => id !== dragged)]))); setDragged(null) }
  return <section className="crm-pipeline"><header><div><small>Visual admissions workflow</small><h2>Admission Pipeline</h2></div><span><GripVertical/> Drag & drop ready</span></header><div>{admissionOptions.pipeline.map(column => <section key={column} onDragOver={event => event.preventDefault()} onDrop={() => move(column)}><header><b>{column}</b><span>{board[column].length}</span></header>{board[column].map(id => { const lead = leads.find(item => item.id === id); return lead && <article draggable onDragStart={() => setDragged(id)} key={id}><GripVertical/><small>{lead.id}</small><h3>{lead.student}</h3><p>{lead.course} · {lead.source}</p><footer><span className={lead.priority.toLowerCase()}>{lead.priority}</span><b>{lead.counsellor.split(' ')[0]}</b></footer></article>})}</section>)}</div></section>
}

function Documents() {
  const total = 7
  return <section className="crm-panel crm-documents"><header><div><small>Admission checklist</small><h2>Document Completion</h2></div><span>{admissionDocuments.length} applicants</span></header><div>{admissionDocuments.map(item => { const percent = Math.round(item.completed.length / total * 100); return <article key={item.leadId}><header><span>{item.student.split(' ').map(word => word[0]).join('')}</span><div><b>{item.student}</b><small>{item.leadId}</small></div><strong>{percent}%</strong></header><div className="doc-progress"><i style={{ width: `${percent}%` }}/></div><section>{[...item.completed, ...item.missing].map(doc => <span className={item.completed.includes(doc) ? 'complete' : ''} key={doc}><CheckCircle2/>{doc}</span>)}</section></article>})}</div></section>
}

function Confirmed() {
  return <section className="crm-panel confirmed-admissions"><header><div><small>Enrolled students</small><h2>Confirmed Admissions</h2></div><span>{confirmedAdmissions.length}</span></header><div className="confirmed-table"><div className="confirmed-row crm-table-head"><span>Student Name</span><span>Admission Number</span><span>Course</span><span>Year</span><span>Section</span><span>Admission Date</span><span>Fee Status</span></div>{confirmedAdmissions.map(item => <article className="confirmed-row" key={item.id}><strong data-label="Student Name">{item.student}</strong><b data-label="Admission Number">{item.id}</b><span data-label="Course">{item.course}</span><span data-label="Year">{item.year}</span><span data-label="Section">{item.section}</span><time data-label="Admission Date">{item.admissionDate}</time><em data-label="Fee Status">{item.feeStatus}</em></article>)}</div></section>
}

function Reports({ leads }) {
  const reports = [['Daily Enquiries', '8 today', UserPlus], ['Monthly Admissions', '42 confirmed', UserCheck], ['Conversion Rate', '31.4%', TrendingUp], ['Lead Source Analysis', 'Instagram leads', BarChart3], ['Course Wise Admissions', 'MPC leading', Users], ['Counsellor Performance', 'Anusha · 18', ShieldCheck]]
  return <div className="crm-reports"><section>{reports.map(([title, value, Icon]) => <article key={title}><span><Icon/></span><small>{title}</small><b>{value}</b><button>View Report <ChevronRight/></button></article>)}</section><article className="crm-panel source-chart"><header><div><small>Acquisition channels</small><h2>Lead Source Analysis</h2></div><span>{leads.length} leads</span></header>{admissionOptions.sources.slice(0, 6).map(source => { const count = leads.filter(item => item.source === source).length; return <div key={source}><b>{source}</b><span><i style={{ width: `${Math.max(count * 32, 8)}%` }}/></span><em>{count}</em></div> })}</article></div>
}

export default function AdmissionCRM() {
  const [active, setActive] = useState('dashboard'), [leads, setLeads] = useState(admissionLeadsSeed)
  return <div className="admission-crm"><header className="crm-heading"><div><span>Admin · Admissions Command Center</span><h1>Admission CRM</h1><p>Manage every enquiry from first conversation to confirmed admission.</p></div><aside><Flame/><span><b>{leads.filter(item => item.priority === 'High').length}</b>Hot leads</span></aside></header><CrmTabs active={active} setActive={setActive}/>{active === 'dashboard' ? <CrmDashboard leads={leads}/> : active === 'new' ? <NewEnquiry addLead={lead => setLeads(current => [lead, ...current])}/> : active === 'leads' ? <Leads leads={leads}/> : active === 'followups' ? <FollowUps leads={leads} setLeads={setLeads}/> : active === 'pipeline' ? <Pipeline leads={leads}/> : active === 'documents' ? <Documents/> : active === 'confirmed' ? <Confirmed/> : <Reports leads={leads}/>}</div>
}
