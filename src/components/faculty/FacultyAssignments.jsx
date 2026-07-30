import { useMemo, useState } from 'react'
import {
  BarChart3, CheckCircle2, ChevronRight, ClipboardList, Download, Eye, FileCheck2,
  FilePlus2, FileText, GraduationCap, Image, Megaphone, Paperclip, Pencil,
  Save, Search, Send, ShieldCheck, Trash2, Upload, Users
} from 'lucide-react'
import { assignmentOptions, assignmentStudents, initialAssignments } from '../../data/facultyAssignmentsData'

const moduleTabs = [
  ['create', 'Create Assignment', FilePlus2], ['list', 'Assignment List', ClipboardList],
  ['submissions', 'Student Submissions', Users], ['grade', 'Grade Assignments', GraduationCap],
  ['reports', 'Assignment Reports', BarChart3],
]
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')

function AssignmentTabs({ active, onChange }) {
  return <nav className="assignment-tabs" aria-label="Assignment sections">{moduleTabs.map(([id, label, Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => onChange(id)}><Icon/>{label}</button>)}</nav>
}

function FormField({ label, type = 'select', value, onChange, options = [], ...props }) {
  return <label className="assignment-field"><span>{label}</span>{type === 'select' ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select> : type === 'textarea' ? <textarea value={value} onChange={onChange} {...props}/> : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function CreateAssignment({ setAssignments, onCreated }) {
  const options = assignmentOptions
  const initial = { academicYear: options.academicYears[0], course: options.courses[0], year: options.years[0], section: options.sections[0], subject: options.subjects[1], title: '', description: '', instructions: '', attachment: '', maxMarks: 20, assignDate: new Date().toISOString().slice(0, 10), dueDate: '', allowLate: options.lateSubmission[0], visibility: options.visibility[0] }
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setError('') }
  const submit = event => {
    event.preventDefault()
    if (!form.title.trim() || !form.description.trim() || !form.instructions.trim() || !form.dueDate || Number(form.maxMarks) <= 0) { setError('Complete all required assignment details.'); return }
    if (form.dueDate < form.assignDate) { setError('Due date cannot be earlier than the assign date.'); return }
    const assignment = { ...form, id: `ASG-${Date.now()}`, maxMarks: Number(form.maxMarks), allowLate: form.allowLate === 'Yes', status: form.visibility === 'Publish' ? 'Published' : 'Draft', submissions: 0, totalStudents: assignmentStudents.length }
    setAssignments(current => [assignment, ...current]); onCreated(assignment)
  }
  const selects = [['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses], ['Year', 'year', options.years], ['Section', 'section', options.sections], ['Subject', 'subject', options.subjects], ['Allow Late Submission', 'allowLate', options.lateSubmission], ['Visibility', 'visibility', options.visibility]]
  return <form className="faculty-card assignment-create" onSubmit={submit}><header><div><small>New coursework</small><h2>Create Assignment</h2><p>Publish structured homework with clear deadlines and supporting material.</p></div><span><FilePlus2/> Faculty authoring</span></header>
    <div className="assignment-form-grid">{selects.slice(0, 5).map(([label, key, values]) => <FormField key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}
      <FormField label="Assignment Title" type="text" value={form.title} placeholder="Enter a clear assignment title" onChange={event => update('title', event.target.value)}/>
      <FormField label="Maximum Marks" type="number" min="1" value={form.maxMarks} onChange={event => update('maxMarks', event.target.value)}/>
      <FormField label="Assign Date" type="date" value={form.assignDate} onChange={event => update('assignDate', event.target.value)}/>
      <FormField label="Due Date" type="date" value={form.dueDate} min={form.assignDate} onChange={event => update('dueDate', event.target.value)}/>
      {selects.slice(5).map(([label, key, values]) => <FormField key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}
      <FormField label="Description" type="textarea" value={form.description} placeholder="What should students complete?" onChange={event => update('description', event.target.value)}/>
      <FormField label="Instructions" type="textarea" value={form.instructions} placeholder="Submission format and marking instructions" onChange={event => update('instructions', event.target.value)}/>
      <label className="assignment-upload"><span>Attachment (PDF/Image)</span><input type="file" accept=".pdf,image/*" onChange={event => update('attachment', event.target.files?.[0]?.name || '')}/><div><Upload/><b>{form.attachment || 'Choose PDF or image'}</b><small>PDF, JPG or PNG</small></div></label>
    </div>{error && <div className="assignment-error" role="alert"><ShieldCheck/>{error}</div>}<footer><span>Publishing prepares a “New Assignment” notification hook.</span><button className="faculty-primary" type="submit"><Send/> {form.visibility === 'Publish' ? 'Publish Assignment' : 'Save Draft'}</button></footer>
  </form>
}

function AssignmentList({ assignments, setAssignments, openSubmissions }) {
  const [search, setSearch] = useState('')
  const filtered = assignments.filter(item => `${item.title} ${item.subject} ${item.course}`.toLowerCase().includes(search.toLowerCase()))
  const remove = id => setAssignments(current => current.filter(item => item.id !== id))
  return <section className="faculty-card assignment-list"><header><div><small>Coursework register</small><h2>Assignment List</h2></div><label className="assignment-search"><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search assignments"/></label></header><div className="assignment-table"><div className="assignment-row assignment-head"><span>Title</span><span>Subject</span><span>Class</span><span>Due Date</span><span>Status</span><span>Submissions</span><span>Actions</span></div>{filtered.map(item => <article className="assignment-row" key={item.id}><strong data-label="Title">{item.title}<small>{item.id}</small></strong><span data-label="Subject">{item.subject}</span><span data-label="Class">{item.course} {item.year} · {item.section}</span><time data-label="Due Date">{item.dueDate}</time><em data-label="Status" className={`assignment-status ${statusClass(item.status)}`}>{item.status}</em><b data-label="Submissions">{item.submissions}/{item.totalStudents}</b><div data-label="Actions"><button title="Edit assignment"><Pencil/></button><button onClick={() => openSubmissions(item.id)} title="View submissions"><Eye/></button><button onClick={() => remove(item.id)} title="Delete assignment"><Trash2/></button></div></article>)}</div></section>
}

function AssignmentSelector({ assignments, selectedId, setSelectedId }) {
  return <label className="assignment-selector"><span>Assignment</span><select value={selectedId} onChange={event => setSelectedId(event.target.value)}>{assignments.filter(item => item.status !== 'Draft').map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
}

function SubmissionTable({ students, grading = false, onGrade }) {
  return <div className="submission-table"><div className="submission-row submission-head"><span>Photo</span><span>Roll Number</span><span>Student Name</span><span>Submission Time</span><span>Status</span><span>Attachment</span><span>Grade</span><span>Remarks</span></div>{students.map(student => <article className="submission-row" key={student.rollNumber}><span className="submission-avatar" data-label="Photo">{student.initials}</span><b data-label="Roll Number">{student.rollNumber}</b><strong data-label="Student Name">{student.name}</strong><time data-label="Submission Time">{student.submittedAt}</time><em data-label="Status" className={`submission-status ${statusClass(student.status)}`}>{student.status}</em><span data-label="Attachment">{student.attachment ? <button className="submission-file"><Download/>{student.attachment}</button> : '—'}</span>{grading ? <label data-label="Grade"><input type="number" min="0" max="20" value={student.grade} disabled={student.status === 'Pending'} onChange={event => onGrade(student.rollNumber, 'grade', event.target.value)}/></label> : <b data-label="Grade">{student.grade === '' ? 'Not graded' : `${student.grade}/20`}</b>}{grading ? <label data-label="Remarks"><input value={student.remarks} disabled={student.status === 'Pending'} onChange={event => onGrade(student.rollNumber, 'remarks', event.target.value)} placeholder="Faculty remarks"/></label> : <span data-label="Remarks">{student.remarks || '—'}</span>}</article>)}</div>
}

function Submissions({ assignments, selectedId: incomingId, openGrade }) {
  const available = assignments.filter(item => item.status !== 'Draft')
  const [selectedId, setSelectedId] = useState(incomingId || available[0]?.id || '')
  const [status, setStatus] = useState('All')
  const students = assignmentStudents.filter(student => status === 'All' || student.status === status)
  const current = assignments.find(item => item.id === selectedId) || available[0]
  return <section className="faculty-card assignment-submissions"><header><div><small>Live submission tracker</small><h2>Student Submissions</h2><p>{current?.course} {current?.year} · Section {current?.section}</p></div><button className="faculty-primary" onClick={() => openGrade(selectedId)}><GraduationCap/> Grade Assignment</button></header><div className="submission-filters"><AssignmentSelector assignments={assignments} selectedId={selectedId} setSelectedId={setSelectedId}/><label><span>Status</span><select value={status} onChange={event => setStatus(event.target.value)}>{['All', 'Submitted', 'Pending', 'Late Submission'].map(value => <option key={value}>{value}</option>)}</select></label><div><b>{students.length}</b><span>Students shown</span></div></div><SubmissionTable students={students}/></section>
}

function GradeAssignments({ assignments, selectedId: incomingId }) {
  const available = assignments.filter(item => item.status !== 'Draft')
  const [selectedId, setSelectedId] = useState(incomingId || available[0]?.id || '')
  const [students, setStudents] = useState(assignmentStudents)
  const [notice, setNotice] = useState('')
  const current = assignments.find(item => item.id === selectedId) || available[0]
  const update = (roll, key, value) => {
    if (key === 'grade' && value !== '' && (Number(value) < 0 || Number(value) > current.maxMarks)) { setNotice(`Marks cannot exceed ${current.maxMarks}.`); return }
    setStudents(items => items.map(student => student.rollNumber === roll ? { ...student, [key]: value } : student)); setNotice('')
  }
  const save = publish => {
    const ungraded = students.filter(student => student.status !== 'Pending' && student.grade === '').length
    if (ungraded) { setNotice(`${ungraded} submitted work item(s) still need grades.`); return }
    if (publish) setStudents(items => items.map(student => student.status === 'Pending' ? student : { ...student, gradePublished: true }))
    setNotice(publish ? 'Grades published successfully. Student and parent views can now display them.' : 'Grades saved successfully.')
  }
  return <div className="assignment-grade-workspace"><section className="faculty-card assignment-submissions"><header><div><small>Evaluation workspace</small><h2>Grade Assignments</h2><p>Save privately, then publish results when evaluation is complete.</p></div><AssignmentSelector assignments={assignments} selectedId={selectedId} setSelectedId={setSelectedId}/></header><SubmissionTable students={students} grading onGrade={update}/></section>{notice && <div className={notice.includes('successfully') ? 'assignment-notice' : 'assignment-error'} role="alert"><ShieldCheck/>{notice}</div>}<section className="assignment-save-bar"><span>Published grades prepare the Marks Published notification hook.</span><div><button onClick={() => save(false)}><Save/> Save Grade</button><button className="faculty-primary" onClick={() => save(true)}><Megaphone/> Publish Results</button></div></section></div>
}

function Reports({ assignments }) {
  const submitted = assignmentStudents.filter(student => student.status === 'Submitted').length
  const pending = assignmentStudents.filter(student => student.status === 'Pending').length
  const late = assignmentStudents.filter(student => student.status === 'Late Submission').length
  const grades = assignmentStudents.map(student => Number(student.grade)).filter(Boolean)
  const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length
  const cards = [['Total Assignments', assignments.length, FileText], ['Submitted', submitted, CheckCircle2], ['Pending', pending, ClipboardList], ['Late', late, FileCheck2], ['Average Marks', average.toFixed(1), GraduationCap]]
  return <div className="assignment-reports"><section className="assignment-report-cards">{cards.map(([label, value, Icon]) => <article key={label}><span><Icon/></span><small>{label}</small><b>{value}</b></article>)}</section><section className="assignment-chart-grid"><article className="faculty-card assignment-chart"><header><div><small>Weekly activity</small><h2>Submission Trend</h2></div><span>Chart ready</span></header><div className="assignment-trend-bars">{[48, 72, 58, 84, 76, 92].map((height, index) => <i key={height + index} style={{ height: `${height}%` }}/>)}</div><p>Submission volume trend placeholder prepared for live records.</p></article><article className="faculty-card assignment-chart"><header><div><small>Current assignment</small><h2>Completion Percentage</h2></div><span>Chart ready</span></header><div className="assignment-completion"><span>{Math.round(((submitted + late) / assignmentStudents.length) * 100)}%<small>Completed</small></span></div><p>Submitted, pending and late work distribution.</p></article></section></div>
}

export default function FacultyAssignments() {
  const [active, setActive] = useState('create')
  const [assignments, setAssignments] = useState(initialAssignments)
  const [selectedId, setSelectedId] = useState('')
  const openSubmissions = id => { setSelectedId(id); setActive('submissions') }
  const openGrade = id => { setSelectedId(id); setActive('grade') }
  const publishedCount = useMemo(() => assignments.filter(item => item.status === 'Published').length, [assignments])
  return <div className="faculty-page faculty-assignment-page"><header className="faculty-heading assignment-heading"><div><span>Faculty · Coursework Management</span><h1>Assignments</h1><p>Create, track and evaluate homework from one structured workspace.</p></div><div className="assignment-heading-stat"><Paperclip/><b>{publishedCount}</b><span>Published</span></div></header><AssignmentTabs active={active} onChange={setActive}/>{active === 'create' ? <CreateAssignment setAssignments={setAssignments} onCreated={item => openSubmissions(item.id)}/> : active === 'list' ? <AssignmentList assignments={assignments} setAssignments={setAssignments} openSubmissions={openSubmissions}/> : active === 'submissions' ? <Submissions assignments={assignments} selectedId={selectedId} openGrade={openGrade}/> : active === 'grade' ? <GradeAssignments assignments={assignments} selectedId={selectedId}/> : <Reports assignments={assignments}/>}<aside className="assignment-hooks"><span><Megaphone/></span><div><b>Notification hooks ready</b><small>New assignment · Due tomorrow · Overdue · Marks published</small></div><ChevronRight/></aside></div>
}
