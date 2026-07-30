import { useMemo, useState } from 'react'
import {
  BellRing, Building2, CalendarClock, CheckCircle2, ChevronRight,
  Clock3, Edit3, FileLock2, GraduationCap, LayoutGrid, LockKeyhole, MapPin,
  Plus, Search, ShieldCheck, Trash2, UserRound
} from 'lucide-react'
import {
  examSchedule, periodSlots, roomAllocations, timetableOptions,
  todaysSchedule, weeklySchedule
} from '../../data/timetableData'

const baseTabs = [
  ['today', "Today's Timetable", CalendarClock], ['weekly', 'Weekly Timetable', LayoutGrid],
  ['faculty', 'Faculty Timetable', UserRound], ['exams', 'Exam Timetable', GraduationCap],
  ['rooms', 'Room Allocation', Building2],
]
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')

function TimetableTabs({ active, setActive }) {
  return <nav className="timetable-tabs" aria-label="Timetable sections">{baseTabs.map(([id, label, Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => setActive(id)}><Icon/>{label}</button>)}</nav>
}

function Field({ label, value, onChange, options, type = 'select', ...props }) {
  return <label className="timetable-field"><span>{label}</span>{type === 'select' ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select> : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function SearchFilters({ filters, setFilters }) {
  const options = timetableOptions
  return <section className="faculty-card timetable-filters"><label className="timetable-search"><Search/><input value={filters.search} onChange={event => setFilters(current => ({ ...current, search: event.target.value }))} placeholder="Search faculty, subject, room, class or section"/></label><div>{[
    ['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses],
    ['Year', 'year', options.years], ['Section', 'section', options.sections],
    ['Faculty', 'faculty', options.faculty], ['Subject', 'subject', options.subjects],
  ].map(([label, key, values]) => <Field key={key} label={label} value={filters[key]} options={['All', ...values]} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}/>)}</div></section>
}

function TodayView() {
  return <div className="today-timetable"><header className="timetable-section-head"><div><small>Thursday · 30 July 2026</small><h2>Today’s Teaching Timeline</h2></div><span><Clock3/> 6 periods</span></header><section className="timeline-list">{todaysSchedule.map(item => <article className={`timeline-card ${statusClass(item.status)}`} key={item.id}><div className="timeline-time"><b>{item.startTime}</b><span>{item.endTime}</span></div><i/><div className="timeline-main"><small>{item.period}</small><h3>{item.subject}</h3><p>{item.course} {item.year} · Section {item.section}</p></div><dl><div><dt><UserRound/> Faculty</dt><dd>{item.faculty}</dd></div><div><dt><MapPin/> Room</dt><dd>{item.room}</dd></div></dl><em>{item.status === 'Current' && <span/>}{item.status}</em></article>)}</section></div>
}

function WeeklyGrid({ schedule }) {
  const days = timetableOptions.days
  return <section className="faculty-card weekly-timetable-card"><header><div><small>Class schedule</small><h2>MPC 1st Year · Section A</h2></div><span><FileLock2/> Published & locked</span></header><div className="weekly-timetable-grid"><div className="weekly-grid-head"><b>Period</b>{days.map(day => <b key={day}>{day}</b>)}</div>{periodSlots.map(([period, start, end], index) => <div className="weekly-grid-row" key={period}><header><b>{period}</b><small>{start} – {end}</small></header>{days.map(day => { const item = schedule.find(entry => entry.day === day && entry.period === period); return <article key={day} data-day={day}><small>{day}</small><b>{item?.subject}</b><span>{item?.faculty}</span><em><MapPin/>{item?.room}</em></article>})}{index === 2 && <div className="weekly-break"><span>Lunch Break · 12:35 PM – 01:20 PM</span></div>}</div>)}</div></section>
}

function FacultyView() {
  const own = weeklySchedule.filter(item => item.faculty === 'Dr. S. Kumar')
  return <div className="faculty-own-timetable"><section className="faculty-card timetable-profile-strip"><span>SK</span><div><small>READ-ONLY FACULTY SCHEDULE</small><h2>Dr. S. Kumar</h2><p>Senior Physics Faculty · {own.length} weekly classes</p></div><em><LockKeyhole/> View only</em></section><section className="faculty-class-grid">{timetableOptions.days.map(day => { const classes = own.filter(item => item.day === day); return <article key={day}><header><b>{day}</b><span>{classes.length} classes</span></header>{classes.length ? classes.map(item => <div key={item.id}><time>{item.startTime}</time><span><b>{item.subject}</b><small>{item.course} {item.year} · Section {item.section}</small></span><em>{item.room}</em></div>) : <p>No classes assigned</p>}</article>})}</section></div>
}

function ExamView() {
  const now = new Date('2026-07-30T00:00:00')
  return <section className="exam-timetable"><header className="timetable-section-head"><div><small>Published schedules</small><h2>Upcoming Examinations</h2></div><span><BellRing/> Notifications ready</span></header><div className="exam-grid">{examSchedule.map(item => { const days = Math.max(0, Math.ceil((new Date(`${item.date}T00:00:00`) - now) / 86400000)); return <article key={item.id}><div className="exam-date"><b>{new Date(`${item.date}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit' })}</b><span>{new Date(`${item.date}T00:00:00`).toLocaleDateString('en-GB', { month: 'short' })}</span></div><div><small>{item.exam}</small><h3>{item.subject}</h3><p><Clock3/>{item.time}</p><p><MapPin/>{item.room}</p></div><aside><b>{days}</b><span>Days to exam</span></aside><footer><ShieldCheck/><span>{item.instructions}</span></footer></article>})}</div></section>
}

function RoomView() {
  const [search, setSearch] = useState('')
  const rooms = roomAllocations.filter(item => `${item.room} ${item.className} ${item.faculty}`.toLowerCase().includes(search.toLowerCase()))
  return <section className="room-allocation"><header className="timetable-section-head"><div><small>Live campus allocation</small><h2>Rooms & Classrooms</h2></div><label><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search room, class or faculty"/></label></header><div className="room-grid">{rooms.map(item => <article className={statusClass(item.status)} key={item.room}><header><span><Building2/></span><em>{item.status}</em></header><h3>{item.room}</h3><dl><div><dt>Current Class</dt><dd>{item.className}</dd></div><div><dt>Faculty</dt><dd>{item.faculty}</dd></div><div><dt>Capacity</dt><dd>{item.capacity} seats</dd></div></dl><footer><span>{item.status === 'Occupied' ? 'In use now' : 'Ready for allocation'}</span><ChevronRight/></footer></article>)}</div></section>
}

export function AdminTimetableManager({ entries = weeklySchedule, onChange = () => {} }) {
  const options = timetableOptions
  const initial = { academicYear: options.academicYears[0], course: options.courses[0], year: options.years[0], section: options.sections[0], day: options.days[0], period: options.periods[0], startTime: '09:00', endTime: '09:50', subject: options.subjects[0], faculty: options.faculty[0], room: options.rooms[0], remarks: '' }
  const [form, setForm] = useState(initial)
  const [message, setMessage] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setMessage('') }
  const create = event => {
    event.preventDefault()
    const sameSlot = entry => entry.day === form.day && entry.startTime === form.startTime
    if (entries.some(entry => sameSlot(entry) && entry.faculty === form.faculty)) { setMessage('Faculty conflict: this faculty member is already assigned at that time.'); return }
    if (entries.some(entry => sameSlot(entry) && entry.room === form.room)) { setMessage('Room conflict: this room is already occupied at that time.'); return }
    if (entries.some(entry => entry.day === form.day && entry.course === form.course && entry.year === form.year && entry.section === form.section && entry.period === form.period)) { setMessage('Duplicate period: this class already has a period assignment.'); return }
    onChange([...entries, { ...form, id: `TT-${Date.now()}`, published: false, locked: false }]); setMessage('Timetable period created successfully.')
  }
  const fields = [['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses], ['Year', 'year', options.years], ['Section', 'section', options.sections], ['Day', 'day', options.days], ['Period Number', 'period', options.periods], ['Subject', 'subject', options.subjects], ['Faculty', 'faculty', options.faculty], ['Room Number', 'room', options.rooms]]
  return <form className="faculty-card timetable-manager" onSubmit={create}><header><div><small>Admin controls</small><h2>Create Timetable Period</h2></div><span><Plus/> Full access</span></header><div>{fields.map(([label, key, values]) => <Field key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}<Field label="Start Time" type="time" value={form.startTime} onChange={event => update('startTime', event.target.value)}/><Field label="End Time" type="time" value={form.endTime} onChange={event => update('endTime', event.target.value)}/><Field label="Remarks" type="text" value={form.remarks} onChange={event => update('remarks', event.target.value)}/></div>{message && <p className={message.includes('successfully') ? 'timetable-success' : 'timetable-error'}>{message}</p>}<footer><span><Edit3/> Edit</span><span><Trash2/> Delete</span><span><CheckCircle2/> Publish</span><span><LockKeyhole/> Lock</span><button className="faculty-primary" type="submit"><Plus/> Add Period</button></footer></form>
}

export default function FacultyTimetable() {
  const [active, setActive] = useState('today')
  const [filters, setFilters] = useState({ search: '', academicYear: 'All', course: 'All', year: 'All', section: 'All', faculty: 'All', subject: 'All' })
  const filtered = useMemo(() => weeklySchedule.filter(item => {
    const text = `${item.faculty} ${item.subject} ${item.room} ${item.course} ${item.year} ${item.section}`.toLowerCase()
    return text.includes(filters.search.toLowerCase()) && ['academicYear', 'course', 'year', 'section', 'faculty', 'subject'].every(key => filters[key] === 'All' || item[key] === filters[key])
  }), [filters])
  return <div className="faculty-page faculty-timetable-page"><header className="faculty-heading timetable-heading"><div><span>Faculty · Academic Scheduling</span><h1>Timetable</h1><p>Your complete teaching schedule, exam calendar and room visibility.</p></div><div className="timetable-role"><LockKeyhole/><span><b>Faculty view</b>Read only</span></div></header><TimetableTabs active={active} setActive={setActive}/>{['weekly', 'faculty'].includes(active) && <SearchFilters filters={filters} setFilters={setFilters}/>} {active === 'today' ? <TodayView/> : active === 'weekly' ? <WeeklyGrid schedule={filtered}/> : active === 'faculty' ? <FacultyView/> : active === 'exams' ? <ExamView/> : <RoomView/>}<aside className="timetable-hooks"><BellRing/><div><b>Notification hooks prepared</b><small>Timetable Updated · New Exam Schedule · Room Changed · Faculty Changed</small></div></aside></div>
}
