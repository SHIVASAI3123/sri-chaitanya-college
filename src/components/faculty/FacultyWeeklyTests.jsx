import { useRef, useState } from 'react'
import {
  BarChart3, BookOpenCheck, CheckCircle2, ChevronRight, ClipboardEdit, Download,
  FilePlus2, FileSpreadsheet, FileText, LockKeyhole, Pencil, Save, Search,
  Send, ShieldCheck, Sparkles, Trophy, Users
} from 'lucide-react'
import {
  initialWeeklyTests, publishedResults, weeklyTestOptions,
  weeklyTestReportFilters, weeklyTestStudents
} from '../../data/facultyWeeklyTestsData'

const tabs = [
  ['create', 'Create Test', FilePlus2], ['list', 'Test List', FileText],
  ['marks', 'Enter Marks', ClipboardEdit], ['results', 'Results', Trophy],
  ['reports', 'Reports', BarChart3],
]
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')
const blankMarks = () => Object.fromEntries(weeklyTestStudents.map(student => [student.rollNumber, { marks: '', remarks: '' }]))

function Field({ label, value, onChange, options, type = 'select', ...props }) {
  return <label className="weekly-field"><span>{label}</span>{type === 'select'
    ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select>
    : type === 'textarea' ? <textarea value={value} onChange={onChange} {...props}/>
      : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function TestTabs({ active, onChange }) {
  return <nav className="weekly-tabs" aria-label="Weekly test sections">{tabs.map(([id, label, Icon]) =>
    <button key={id} className={active === id ? 'active' : ''} onClick={() => onChange(id)}><Icon/>{label}</button>)}</nav>
}

function CreateTest({ tests, setTests, onCreated }) {
  const options = weeklyTestOptions
  const initial = { academicYear: options.academicYears[0], course: options.courses[0], year: options.years[0], section: options.sections[0], subject: options.subjects[1], name: '', week: options.weeks[0], maxMarks: 40, date: new Date().toISOString().slice(0, 10), duration: options.durations[2], instructions: '' }
  const [form, setForm] = useState(initial)
  const [message, setMessage] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setMessage('') }
  const create = event => {
    event.preventDefault()
    if (!form.name.trim() || !form.instructions.trim() || !form.date || Number(form.maxMarks) <= 0) {
      setMessage('Complete every field and enter valid maximum marks.')
      return
    }
    const duplicate = tests.some(test => test.academicYear === form.academicYear && test.course === form.course && test.year === form.year && test.section === form.section && test.subject === form.subject && test.week === form.week)
    if (duplicate) {
      setMessage('A test already exists for the selected class, subject and week.')
      return
    }
    const test = { ...form, maxMarks: Number(form.maxMarks), id: `WT-${Date.now()}`, status: 'Draft', locked: false, published: false }
    setTests(current => [test, ...current])
    onCreated(test)
  }
  const selectFields = [
    ['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses],
    ['Year', 'year', options.years], ['Section', 'section', options.sections],
    ['Subject', 'subject', options.subjects], ['Week Number', 'week', options.weeks],
  ]
  return <form className="faculty-card weekly-create" onSubmit={create}>
    <header><div><small>New assessment</small><h2>Create Weekly Test</h2><p>Configure the test once; marks entry will use the same class roster.</p></div><span><Sparkles/> Draft workspace</span></header>
    <div className="weekly-form-grid">{selectFields.map(([label, key, values]) => <Field key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}
      <Field label="Test Name" type="text" value={form.name} placeholder="Example: Weekly Test 09" onChange={event => update('name', event.target.value)}/>
      <Field label="Maximum Marks" type="number" min="1" value={form.maxMarks} onChange={event => update('maxMarks', event.target.value)}/>
      <Field label="Test Date" type="date" value={form.date} onChange={event => update('date', event.target.value)}/>
      <Field label="Duration" value={form.duration} options={options.durations} onChange={event => update('duration', event.target.value)}/>
      <Field label="Instructions" type="textarea" className="weekly-wide" value={form.instructions} placeholder="Instructions visible during marks entry" onChange={event => update('instructions', event.target.value)}/>
    </div>
    {message && <div className="weekly-error" role="alert"><ShieldCheck/>{message}</div>}
    <footer><span>Duplicate class + subject + week combinations are blocked.</span><button className="faculty-primary" type="submit"><FilePlus2/> Create Test</button></footer>
  </form>
}

function TestList({ tests, openMarks }) {
  const [search, setSearch] = useState('')
  const filtered = tests.filter(test => `${test.name} ${test.subject} ${test.course}`.toLowerCase().includes(search.toLowerCase()))
  return <section className="faculty-card weekly-list">
    <header><div><small>Assessment register</small><h2>Created Tests</h2></div><label className="weekly-search"><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search tests"/></label></header>
    <div className="weekly-test-table"><div className="weekly-test-row weekly-test-head"><span>Test Name</span><span>Subject</span><span>Class</span><span>Section</span><span>Date</span><span>Max Marks</span><span>Status</span><span>Actions</span></div>
      {filtered.map(test => <article className="weekly-test-row" key={test.id}>
        <strong data-label="Test Name">{test.name}<small>{test.week}</small></strong><span data-label="Subject">{test.subject}</span><span data-label="Class">{test.course} {test.year}</span><b data-label="Section">{test.section}</b><time data-label="Date">{test.date}</time><span data-label="Max Marks">{test.maxMarks}</span><em data-label="Status" className={`weekly-status ${statusClass(test.status)}`}>{test.status}</em>
        <button data-label="Actions" onClick={() => openMarks(test.id)}>{test.locked ? <LockKeyhole/> : <Pencil/>}{test.locked ? 'View' : 'Marks'}<ChevronRight/></button>
      </article>)}
    </div>
  </section>
}

function MarksSummary({ records, maxMarks }) {
  const entered = Object.values(records).map(record => Number(record.marks)).filter(mark => Number.isFinite(mark) && mark >= 0)
  const highest = entered.length ? Math.max(...entered) : 0
  const lowest = entered.length ? Math.min(...entered) : 0
  const average = entered.length ? entered.reduce((sum, mark) => sum + mark, 0) / entered.length : 0
  const passed = entered.filter(mark => mark >= maxMarks * .35).length
  return <section className="weekly-marks-summary">{[
    ['Highest', highest, `/${maxMarks}`], ['Lowest', lowest, `/${maxMarks}`],
    ['Average', average.toFixed(1), `/${maxMarks}`], ['Pass Rate', entered.length ? ((passed / entered.length) * 100).toFixed(1) : 0, '%'],
  ].map(([label, value, suffix]) => <article key={label}><small>{label}</small><b>{value}<em>{suffix}</em></b></article>)}</section>
}

function EnterMarks({ tests, setTests, selectedId }) {
  const available = tests.filter(test => test.status !== 'Draft' || test.id === selectedId)
  const [testId, setTestId] = useState(selectedId || available[0]?.id || '')
  const [loaded, setLoaded] = useState(false)
  const [records, setRecords] = useState(blankMarks)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const inputsRef = useRef([])
  const test = tests.find(item => item.id === testId) || tests[0]
  const filters = test || { course: '', year: '', section: '', subject: '', maxMarks: 0, locked: false }
  const setRecord = (roll, key, value) => {
    if (filters.locked) return
    if (key === 'marks' && value !== '' && (Number(value) < 0 || Number(value) > filters.maxMarks)) {
      setMessage(`Marks must be between 0 and ${filters.maxMarks}.`)
      return
    }
    setRecords(current => ({ ...current, [roll]: { ...current[roll], [key]: value } })); setMessage('')
  }
  const save = submit => {
    const incomplete = Object.values(records).filter(record => record.marks === '').length
    if (submit && incomplete) { setMessage(`Enter marks for every student. ${incomplete} remaining.`); return }
    if (filters.locked) { setMessage('This test is locked by Admin and is read only.'); return }
    setTests(current => current.map(item => item.id === testId ? { ...item, status: submit ? 'Completed' : 'Marks Pending' } : item))
    setMessage(submit ? '' : 'Draft marks saved successfully.')
    if (submit) setSuccess(true)
  }
  return <div className="weekly-marks-workspace">
    <section className="faculty-card weekly-marks-loader"><header><div><small>Marks workspace</small><h2>Select Test</h2></div>{filters.locked && <span className="weekly-lock"><LockKeyhole/> Admin locked</span>}</header>
      <div className="weekly-mark-filters"><Field label="Course" value={filters.course} options={[filters.course]} onChange={() => {}}/><Field label="Year" value={filters.year} options={[filters.year]} onChange={() => {}}/><Field label="Section" value={filters.section} options={[filters.section]} onChange={() => {}}/><Field label="Subject" value={filters.subject} options={[filters.subject]} onChange={() => {}}/><Field label="Test" value={testId} options={available.map(item => item.id)} onChange={event => { setTestId(event.target.value); setLoaded(false); setRecords(blankMarks()); setMessage('') }}/></div>
      <button className="faculty-primary" onClick={() => { setLoaded(true); setMessage('') }}><Users/> Load Students</button>
    </section>
    {loaded && <><section className="faculty-card weekly-marks-card"><header><div><small>{filters.course} · {filters.year} · Section {filters.section}</small><h2>{filters.name}</h2><p>{filters.subject} · Maximum {filters.maxMarks} marks</p></div><span>{filters.locked ? 'Read only' : 'Editable'}</span></header>
      <div className="weekly-student-table"><div className="weekly-student-row weekly-student-head"><span>Photo</span><span>Roll Number</span><span>Student Name</span><span>Marks Obtained</span><span>Percentage</span><span>Result</span><span>Remarks</span></div>
        {weeklyTestStudents.map((student, index) => {
          const record = records[student.rollNumber]
          const percentage = record.marks === '' ? '—' : `${((Number(record.marks) / filters.maxMarks) * 100).toFixed(1)}%`
          const passed = record.marks !== '' && Number(record.marks) >= filters.maxMarks * .35
          return <div className="weekly-student-row" key={student.rollNumber}><span className="weekly-avatar" data-label="Photo">{student.initials}</span><b data-label="Roll Number">{student.rollNumber}</b><strong data-label="Student Name">{student.name}</strong><label data-label="Marks Obtained"><input ref={node => { inputsRef.current[index] = node }} disabled={filters.locked} inputMode="decimal" value={record.marks} onChange={event => setRecord(student.rollNumber, 'marks', event.target.value)} onKeyDown={event => { if (event.key === 'Enter' || event.key === 'ArrowDown') { event.preventDefault(); inputsRef.current[index + 1]?.focus() } if (event.key === 'ArrowUp') { event.preventDefault(); inputsRef.current[index - 1]?.focus() } }} placeholder={`0–${filters.maxMarks}`}/></label><span data-label="Percentage">{percentage}</span><em data-label="Result" className={record.marks === '' ? '' : passed ? 'pass' : 'fail'}>{record.marks === '' ? 'Pending' : passed ? 'Pass' : 'Fail'}</em><label data-label="Remarks"><input disabled={filters.locked} value={record.remarks} onChange={event => setRecord(student.rollNumber, 'remarks', event.target.value)} placeholder="Optional"/></label></div>
        })}
      </div>
    </section><MarksSummary records={records} maxMarks={filters.maxMarks}/>{message && <div className={message.includes('successfully') ? 'weekly-notice' : 'weekly-error'} role="alert"><ShieldCheck/>{message}</div>}<section className="weekly-save-bar"><span>{filters.locked ? 'Only Admin can unlock this test.' : 'Marks remain editable until Admin locks the test.'}</span><div><button disabled={filters.locked} onClick={() => save(false)}><Save/> Save Draft</button><button disabled={filters.locked} className="faculty-primary" onClick={() => save(true)}><Send/> Submit Marks</button></div></section></>}
    {success && <div className="weekly-success" role="status"><span><CheckCircle2/></span><small>MARKS REGISTER UPDATED</small><h2>Marks Submitted Successfully</h2><p>The register remains editable until Admin locks the test.</p><button onClick={() => setSuccess(false)}>Done</button></div>}
  </div>
}

function Results() {
  const max = Math.max(...publishedResults.map(item => item.marks))
  const average = publishedResults.reduce((sum, item) => sum + item.marks, 0) / publishedResults.length
  const passed = publishedResults.filter(item => item.marks >= item.maxMarks * .35).length
  const topper = publishedResults.find(item => item.marks === max)
  const distribution = [[0, 10], [11, 20], [21, 30], [31, 35], [36, 40]].map(([from, to]) => publishedResults.filter(item => item.marks >= from && item.marks <= to).length)
  const cards = [['Highest Score', `${max}/40`, 'Published test', Trophy], ['Average Score', average.toFixed(1), 'Class average', BarChart3], ['Pass Percentage', `${((passed / publishedResults.length) * 100).toFixed(0)}%`, `${passed} students passed`, CheckCircle2], ['Top Performer', topper.name, `${topper.marks}/40 marks`, Users]]
  return <div className="weekly-results"><section className="weekly-result-cards">{cards.map(([label, value, note, Icon]) => <article key={label}><span><Icon/></span><small>{label}</small><b>{value}</b><em>{note}</em></article>)}</section><section className="weekly-chart-grid"><article className="faculty-card weekly-chart"><header><div><small>Published results</small><h2>Marks Distribution</h2></div><span>Weekly Test 06</span></header><div className="weekly-bars">{distribution.map((value, index) => <i key={index} style={{ height: `${Math.max(value, 1) * 18}px` }}><small>{value}</small></i>)}</div><footer><span>0–10</span><span>11–20</span><span>21–30</span><span>31–35</span><span>36–40</span></footer></article><article className="faculty-card weekly-chart weekly-trend"><header><div><small>Six-week overview</small><h2>Performance Trend</h2></div><span>Class average</span></header><div><i/><i/><i/><i/><i/><i/></div><p>Trend visualization placeholder prepared for live assessment data.</p></article></section></div>
}

function Reports() {
  const options = weeklyTestReportFilters
  const [filters, setFilters] = useState({ academicYear: options.academicYears[0], course: options.courses[0], className: options.classes[0], section: options.sections[0], subject: options.subjects[1], week: options.weeks[5] })
  const fields = [['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses], ['Class', 'className', options.classes], ['Section', 'section', options.sections], ['Subject', 'subject', options.subjects], ['Week', 'week', options.weeks]]
  return <section className="faculty-card weekly-reports"><header><div><small>Analysis workspace</small><h2>Weekly Test Reports</h2><p>Filter assessment performance and prepare records for export.</p></div><span><BarChart3/> Faculty reports</span></header><div className="weekly-report-filters">{fields.map(([label, key, values]) => <Field key={key} label={label} value={filters[key]} options={values} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}/>)}</div><div className="weekly-report-preview"><span><FileSpreadsheet/></span><div><small>REPORT READY</small><h3>{filters.course} · {filters.className} · Section {filters.section}</h3><p>{filters.subject} · {filters.week} · Academic Year {filters.academicYear}</p></div><b>10 students</b></div><footer><button title="PDF export will be connected to the reporting service"><Download/> Export PDF <small>Placeholder</small></button><button title="Excel export will be connected to the reporting service"><FileSpreadsheet/> Export Excel <small>Placeholder</small></button></footer></section>
}

export default function FacultyWeeklyTests() {
  const [active, setActive] = useState('create')
  const [tests, setTests] = useState(initialWeeklyTests)
  const [selectedId, setSelectedId] = useState('')
  const openMarks = id => { setSelectedId(id); setActive('marks') }
  return <div className="faculty-page faculty-weekly-page"><header className="faculty-heading weekly-heading"><div><span>Faculty · Assessment Management</span><h1>Weekly Tests</h1><p>Create assessments, capture marks and review published class performance.</p></div><div className="weekly-role"><BookOpenCheck/> Faculty workspace</div></header><TestTabs active={active} onChange={setActive}/>{active === 'create' ? <CreateTest tests={tests} setTests={setTests} onCreated={test => openMarks(test.id)}/> : active === 'list' ? <TestList tests={tests} openMarks={openMarks}/> : active === 'marks' ? <EnterMarks tests={tests} setTests={setTests} selectedId={selectedId}/> : active === 'results' ? <Results/> : <Reports/>}</div>
}
