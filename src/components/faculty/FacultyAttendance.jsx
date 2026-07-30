import { useMemo, useState } from 'react'
import {
  BarChart3, CalendarDays, Check, CheckCircle2, ClipboardCheck, Clock3,
  History, LockKeyhole, Search, ShieldAlert, Sparkles, Users, X
} from 'lucide-react'
import {
  attendanceFilterOptions, attendanceHistory, attendanceOptions,
  attendanceReport, facultyAttendanceStudents
} from '../../data/facultyAttendanceData'

const today='2026-07-30'
const emptyStatuses=()=>Object.fromEntries(facultyAttendanceStudents.map(student=>[student.rollNumber,{status:'',remarks:''}]))

function ModuleHeader({tab,setTab}) {
  const tabs=[['mark','Mark Attendance',ClipboardCheck],['history','Attendance History',History],['reports','Class Attendance Reports',BarChart3]]
  return <><header className="faculty-heading attendance-heading"><div><span>Faculty · Attendance Management</span><h1>Attendance</h1><p>Record daily attendance, review locked registers and monitor class-level trends.</p></div><div className="attendance-access"><LockKeyhole/> Faculty &amp; Admin access</div></header><nav className="attendance-tabs" aria-label="Attendance sections">{tabs.map(([id,label,Icon])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><Icon/>{label}</button>)}</nav></>
}

function SelectField({label,value,onChange,children,type='select'}) {
  return <label className="attendance-field"><span>{label}</span>{type==='date'?<input type="date" value={value} max={today} onChange={onChange}/>:<select value={value} onChange={onChange}>{children}</select>}</label>
}

function StatusPicker({value,onChange,disabled=false}) {
  return <div className="attendance-status-picker">{attendanceOptions.map(option=><button type="button" disabled={disabled} key={option.value} className={`${option.value.toLowerCase()} ${value===option.value?'active':''}`} onClick={()=>onChange(option.value)}>{option.label}</button>)}</div>
}

function AttendanceSummary({records}) {
  const counts=attendanceOptions.map(option=>[option.value,option.label,Object.values(records).filter(record=>record.status===option.value).length])
  return <section className="attendance-live-summary">{counts.map(([value,label,count])=><article className={value.toLowerCase()} key={value}><span>{count}</span><div><b>{label}</b><small>Students</small></div></article>)}</section>
}

function MarkAttendance() {
  const options=attendanceFilterOptions
  const [filters,setFilters]=useState({academicYear:options.academicYears[0],className:options.classes[0],section:options.sections[0],subject:options.subjects[0],period:options.periods[0],date:today})
  const [loaded,setLoaded]=useState(false),[records,setRecords]=useState(emptyStatuses),[search,setSearch]=useState(''),[error,setError]=useState(''),[submitted,setSubmitted]=useState(false),[success,setSuccess]=useState(false),[submittedKeys,setSubmittedKeys]=useState(()=>new Set())
  const registerKey=`${filters.academicYear}|${filters.className}|${filters.section}|${filters.subject}|${filters.period}|${filters.date}`
  const updateFilter=(key,value)=>{setFilters({...filters,[key]:value});setLoaded(false);setSubmitted(false);setSuccess(false);setError('')}
  const visible=useMemo(()=>facultyAttendanceStudents.filter(student=>`${student.name} ${student.rollNumber}`.toLowerCase().includes(search.toLowerCase())),[search])
  const bulk=status=>{if(submitted)return;setRecords(current=>Object.fromEntries(Object.entries(current).map(([roll,record])=>[roll,{...record,status}])));setError('')}
  const submit=()=>{
    if(submitted||submittedKeys.has(registerKey)){setError('Duplicate attendance is not allowed. Contact Admin if this register must be unlocked.');return}
    const incomplete=Object.values(records).filter(record=>!record.status).length
    if(incomplete){setError(`Select an attendance status for all students. ${incomplete} remaining.`);return}
    setSubmittedKeys(current=>new Set(current).add(registerKey))
    setSubmitted(true);setSuccess(true);setError('')
  }
  const loadStudents=()=>{
    if(submittedKeys.has(registerKey)){setLoaded(false);setError('Attendance has already been submitted for this class, subject, period and date. Contact Admin to unlock it.');return}
    setRecords(emptyStatuses());setSearch('');setLoaded(true);setError('')
  }
  return <div className="attendance-workspace">
    <section className="faculty-card attendance-loader"><header><div><small>Step 1</small><h2>Choose class details</h2></div><span><CalendarDays/> Today’s register</span></header><div className="attendance-filter-grid">
      <SelectField label="Academic Year" value={filters.academicYear} onChange={e=>updateFilter('academicYear',e.target.value)}>{options.academicYears.map(x=><option key={x}>{x}</option>)}</SelectField>
      <SelectField label="Class" value={filters.className} onChange={e=>updateFilter('className',e.target.value)}>{options.classes.map(x=><option key={x}>{x}</option>)}</SelectField>
      <SelectField label="Section" value={filters.section} onChange={e=>updateFilter('section',e.target.value)}>{options.sections.map(x=><option key={x}>{x}</option>)}</SelectField>
      <SelectField label="Subject" value={filters.subject} onChange={e=>updateFilter('subject',e.target.value)}>{options.subjects.map(x=><option key={x}>{x}</option>)}</SelectField>
      <SelectField label="Period" value={filters.period} onChange={e=>updateFilter('period',e.target.value)}>{options.periods.map(x=><option key={x}>{x}</option>)}</SelectField>
      <SelectField type="date" label="Date" value={filters.date} onChange={e=>updateFilter('date',e.target.value)}/>
    </div><button className="faculty-primary attendance-load" onClick={loadStudents}><Users/> Load Students</button></section>
    {!loaded&&error&&<div className="attendance-validation" role="alert"><ShieldAlert/>{error}</div>}
    {loaded&&<><section className="faculty-card attendance-register-card"><header className="attendance-register-head"><div><small>Step 2</small><h2>{filters.className} · Section {filters.section}</h2><p>{filters.subject} · {filters.period} · {filters.date}</p></div><div className="attendance-search"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or roll number"/></div></header>
      <div className="attendance-bulk"><span>Quick actions</span><button disabled={submitted} onClick={()=>bulk('PRESENT')}><Check/> Mark All Present</button><button disabled={submitted} onClick={()=>bulk('ABSENT')}><X/> Mark All Absent</button><button disabled={submitted} onClick={()=>bulk('')}><Sparkles/> Clear Selection</button>{submitted&&<em><LockKeyhole/> Locked after submission</em>}</div>
      <div className="faculty-attendance-table" role="table"><div className="faculty-attendance-row table-header" role="row"><span>Profile</span><span>Roll Number</span><span>Student Name</span><span>Attendance Status</span><span>Remarks</span></div>{visible.map(student=>{const record=records[student.rollNumber];return <div className="faculty-attendance-row" role="row" key={student.rollNumber}><span className="attendance-avatar" data-label="Profile">{student.initials}</span><b data-label="Roll Number">{student.rollNumber}</b><strong data-label="Student Name">{student.name}</strong><div data-label="Attendance Status"><StatusPicker disabled={submitted} value={record.status} onChange={status=>{setRecords({...records,[student.rollNumber]:{...record,status}});setError('')}}/></div><label data-label="Remarks"><input disabled={submitted} value={record.remarks} onChange={e=>setRecords({...records,[student.rollNumber]:{...record,remarks:e.target.value}})} placeholder="Optional remark"/></label></div>})}</div>
    </section><AttendanceSummary records={records}/>{error&&<div className="attendance-validation" role="alert"><ShieldAlert/>{error}</div>}<section className="attendance-submit-bar"><div><b>{Object.values(records).filter(record=>record.status).length}/{facultyAttendanceStudents.length}</b><span>Students completed</span></div><button disabled={submitted} className="faculty-primary" onClick={submit}>{submitted?<><LockKeyhole/> Attendance Locked</>:<><ClipboardCheck/> Submit Attendance</>}</button></section></>}
    {success&&<div className="attendance-success" role="status"><span><CheckCircle2/></span><small>REGISTER LOCKED</small><h2>Attendance Saved Successfully</h2><p>This register is now locked. Only an Admin can unlock it after the allowed edit window.</p><button onClick={()=>setSuccess(false)}>Done</button></div>}
  </div>
}

function HistoryView() {
  const [filters,setFilters]=useState({date:'',className:'All',section:'All',subject:'All',status:'All'})
  const records=attendanceHistory.filter(record=>(!filters.date||record.isoDate===filters.date)&&(filters.className==='All'||record.className===filters.className)&&(filters.section==='All'||record.section===filters.section)&&(filters.subject==='All'||record.subject===filters.subject)&&(filters.status==='All'||record.status===filters.status))
  return <section className="faculty-card attendance-history"><header><div><small>Previous registers</small><h2>Attendance History</h2></div><span>{records.length} records</span></header><div className="history-filters"><SelectField type="date" label="Date" value={filters.date} onChange={e=>setFilters({...filters,date:e.target.value})}/>{[['Class','className',['All',...attendanceFilterOptions.classes]],['Section','section',['All',...attendanceFilterOptions.sections]],['Subject','subject',['All',...attendanceFilterOptions.subjects]],['Status','status',['All','LOCKED']]].map(([label,key,values])=><SelectField key={key} label={label} value={filters[key]} onChange={e=>setFilters({...filters,[key]:e.target.value})}>{values.map(x=><option key={x}>{x}</option>)}</SelectField>)}</div><div className="history-table"><div className="history-row history-header"><span>Date</span><span>Class</span><span>Subject</span><span>Present</span><span>Absent</span><span>Leave</span><span>Late</span><span>Status</span></div>{records.map(record=><div className="history-row" key={record.id}><time data-label="Date">{record.date}<small>{record.period}</small></time><b data-label="Class">{record.className}<small>Section {record.section}</small></b><span data-label="Subject">{record.subject}</span><span data-label="Present" className="present">{record.present}</span><span data-label="Absent" className="absent">{record.absent}</span><span data-label="Leave" className="leave">{record.leave}</span><span data-label="Late" className="late">{record.late}</span><em data-label="Status"><LockKeyhole/> Locked</em></div>)}</div></section>
}

function ReportsView() {
  const report=attendanceReport
  const cards=[['Total Students',report.totalStudents,'students',Users],['Present',report.present,'%',CheckCircle2],['Absent',report.absent,'%',X],['Late',report.late,'%',Clock3],['Leave',report.leave,'%',CalendarDays]]
  return <div className="attendance-reports"><section className="attendance-report-stats">{cards.map(([label,value,suffix,Icon])=><article key={label}><span><Icon/></span><div><small>{label}</small><b>{value}{suffix==='%'?'%':''}</b><em>{suffix==='students'?'Enrolled students':'Class average'}</em></div></article>)}</section><section className="attendance-report-grid"><article className="faculty-card report-placeholder"><header><div><small>Monthly overview</small><h2>Attendance trend</h2></div><span>Chart ready</span></header><div className="chart-skeleton"><i/><i/><i/><i/><i/><i/><i/></div><p>Daily attendance percentages will appear here when connected to live records.</p></article><article className="faculty-card report-placeholder"><header><div><small>Status distribution</small><h2>Class composition</h2></div><span>Chart ready</span></header><div className="donut-skeleton"><span>{report.present}%<small>Present</small></span></div><p>Status distribution for the selected class and reporting period.</p></article></section></div>
}

export default function FacultyAttendance() {
  const [tab,setTab]=useState('mark')
  return <div className="faculty-page faculty-attendance-page"><ModuleHeader tab={tab} setTab={setTab}/>{tab==='mark'?<MarkAttendance/>:tab==='history'?<HistoryView/>:<ReportsView/>}</div>
}
