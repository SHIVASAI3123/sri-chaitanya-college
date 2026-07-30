import { useMemo, useState } from 'react'
import {
  BadgeIndianRupee, Banknote, BarChart3, CalendarClock, CheckCircle2, CircleDollarSign,
  Download, FilePlus2, FileText, GraduationCap, HandCoins, IndianRupee, Percent,
  Printer, ReceiptText, Search, ShieldCheck, TrendingDown, TrendingUp, Users, WalletCards
} from 'lucide-react'
import { feeAdjustmentsSeed, feeOptions, feeStructureSeed, feeStudentsSeed, receiptsSeed } from '../../data/feeManagementData'
import { calculateLateFine, feePaymentService, paymentModes } from '../../services/feePaymentService'

const tabs = [
  ['dashboard', 'Dashboard', BarChart3], ['structure', 'Fee Structure', FilePlus2],
  ['students', 'Student Fees', Users], ['collect', 'Collect Fee', HandCoins],
  ['receipts', 'Receipts', ReceiptText], ['pending', 'Pending Fees', TrendingDown],
  ['discounts', 'Discounts', Percent], ['scholarships', 'Scholarships', GraduationCap],
  ['reports', 'Reports', FileText],
]
const money = value => `₹${Number(value).toLocaleString('en-IN')}`
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')

function FeeTabs({ active, setActive }) {
  return <nav className="fee-tabs" aria-label="Fee management sections">{tabs.map(([id, label, Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => setActive(id)}><Icon/>{label}</button>)}</nav>
}
function Field({ label, type = 'select', value, onChange, options = [], ...props }) {
  return <label className="fee-field"><span>{label}</span>{type === 'select' ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select> : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function FeeDashboard({ students, receipts }) {
  const total = students.reduce((sum, item) => sum + item.total, 0), collected = students.reduce((sum, item) => sum + item.paid, 0), pending = total - collected
  const overdue = students.filter(item => item.status === 'Overdue').reduce((sum, item) => sum + item.pending, 0)
  const today = receipts[0]?.amount || 0
  const cards = [['Total Fee Collection', collected, WalletCards, 'yearly'], ["Today's Collection", today, Banknote, 'today'], ['Pending Amount', pending, CalendarClock, 'pending'], ['Overdue Amount', overdue, TrendingDown, 'overdue'], ['Students Paid', students.filter(item => item.status === 'Paid').length, CheckCircle2, 'students'], ['Students Pending', students.filter(item => item.status !== 'Paid').length, Users, 'students']]
  return <div className="fee-dashboard"><section className="fee-stat-grid">{cards.map(([label, value, Icon, kind]) => <article key={label}><span><Icon/></span><small>{label}</small><b>{kind === 'students' ? value : money(value)}</b><em>{kind === 'today' ? 'Updated today' : kind === 'yearly' ? 'Academic year 2026-27' : 'Action required'}</em></article>)}</section><section className="fee-dashboard-grid"><article className="fee-panel fee-collection-chart"><header><div><small>Collection performance</small><h2>Monthly Collection</h2></div><span>2026-27</span></header><div>{[58, 76, 69, 88, 74, 93].map((height, index) => <i key={index} style={{ height: `${height}%` }}><small>{['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][index]}</small></i>)}</div><footer><span><i/> Collected {money(collected)}</span><span>Yearly target {money(total)}</span></footer></article><article className="fee-panel fee-progress"><header><div><small>Yearly overview</small><h2>Collection Progress</h2></div></header><div style={{ '--fee-progress': `${Math.round(collected / total * 100)}%` }}><span>{Math.round(collected / total * 100)}%<small>Collected</small></span></div><dl><div><dt>Yearly Collection</dt><dd>{money(collected)}</dd></div><div><dt>Outstanding</dt><dd>{money(pending)}</dd></div></dl></article></section></div>
}

function FeeStructure({ structures, setStructures }) {
  const options = feeOptions
  const initial = { academicYear: options.academicYears[0], course: options.courses[0], year: options.years[0], admission: 10000, tuition: 65000, lab: 8000, exam: 4000, library: 2000, miscellaneous: 1000, installments: 4, dueDates: ['2026-06-15', '2026-08-15', '2026-11-15', '2027-01-15'] }
  const [form, setForm] = useState(initial), [message, setMessage] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setMessage('') }
  const total = ['admission', 'tuition', 'lab', 'exam', 'library', 'miscellaneous'].reduce((sum, key) => sum + Number(form[key]), 0)
  const save = event => {
    event.preventDefault()
    if (structures.some(item => item.academicYear === form.academicYear && item.course === form.course && item.year === form.year)) { setMessage('A fee structure already exists for this academic year, course and year.'); return }
    setStructures(current => [...current, { ...form, id: `FS-${Date.now()}` }]); setMessage('Fee structure created successfully.')
  }
  return <div className="fee-structure-layout"><form className="fee-panel fee-structure-form" onSubmit={save}><header><div><small>Admin configuration</small><h2>Create Fee Structure</h2></div><span>{money(total)} total</span></header><div>{[['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses], ['Year', 'year', options.years]].map(([label, key, values]) => <Field key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}{[['Admission Fee', 'admission'], ['Tuition Fee', 'tuition'], ['Lab Fee', 'lab'], ['Exam Fee', 'exam'], ['Library Fee', 'library'], ['Miscellaneous Fee', 'miscellaneous']].map(([label, key]) => <Field key={key} label={label} type="number" min="0" value={form[key]} onChange={event => update(key, event.target.value)}/>)}<Field label="Installment Options" value={`${form.installments} Installments`} options={options.installments} onChange={event => update('installments', Number(event.target.value[0]))}/>{form.dueDates.slice(0, form.installments).map((date, index) => <Field key={index} label={`Installment ${index + 1} Due Date`} type="date" value={date} onChange={event => update('dueDates', form.dueDates.map((item, dateIndex) => dateIndex === index ? event.target.value : item))}/>)}</div>{message && <p className={message.includes('successfully') ? 'fee-success' : 'fee-error'}>{message}</p>}<footer><button className="btn primary" type="submit"><FilePlus2/> Create Fee Structure</button></footer></form><section className="fee-panel structure-list"><header><div><small>Active structures</small><h2>Fee Plans</h2></div><span>{structures.length}</span></header>{structures.map(item => { const amount = ['admission', 'tuition', 'lab', 'exam', 'library', 'miscellaneous'].reduce((sum, key) => sum + item[key], 0); return <article key={item.id}><span>{item.course}</span><div><b>{item.course} · {item.year}</b><small>{item.academicYear} · {item.installments} installments</small></div><strong>{money(amount)}</strong></article>})}</section></div>
}

function StudentFees({ students }) {
  const [search, setSearch] = useState('')
  const result = students.filter(item => `${item.name} ${item.roll} ${item.course}`.toLowerCase().includes(search.toLowerCase()))
  return <section className="fee-panel student-fees"><header><div><small>Student ledger</small><h2>Student Fee Details</h2></div><label><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search name, roll number or course"/></label></header><div className="fee-student-table"><div className="fee-student-row fee-table-head"><span>Photo</span><span>Roll Number</span><span>Student Name</span><span>Course</span><span>Year</span><span>Total Fee</span><span>Paid</span><span>Pending</span><span>Status</span></div>{result.map(item => <article className="fee-student-row" key={item.id}><span className="fee-avatar" data-label="Photo">{item.initials}</span><b data-label="Roll Number">{item.roll}</b><strong data-label="Student Name">{item.name}</strong><span data-label="Course">{item.course} · {item.section}</span><span data-label="Year">{item.year}</span><span data-label="Total Fee">{money(item.total)}</span><span data-label="Paid" className="paid-value">{money(item.paid)}</span><span data-label="Pending" className="pending-value">{money(item.pending)}</span><em data-label="Status" className={`fee-status ${statusClass(item.status)}`}>{item.status}</em></article>)}</div></section>
}

function CollectFee({ students, setStudents, addReceipt }) {
  const [studentId, setStudentId] = useState(students[0].id), [amount, setAmount] = useState(''), [mode, setMode] = useState(paymentModes[0]), [remarks, setRemarks] = useState(''), [message, setMessage] = useState('')
  const student = students.find(item => item.id === studentId)
  const installments = Array.from({ length: 4 }, (_, index) => ({ label: `Installment ${index + 1}`, amount: student.total / 4, paid: student.paid >= student.total / 4 * (index + 1), due: ['15 Jun', '15 Aug', '15 Nov', '15 Jan'][index] }))
  const collect = async () => {
    if (Number(amount) <= 0 || Number(amount) > student.pending) { setMessage(`Payment must be between ₹1 and ${money(student.pending)}.`); return }
    try {
      const transaction = await feePaymentService.receive({ studentId, amount: Number(amount), mode, remarks })
      const newPaid = student.paid + Number(amount), balance = student.total - newPaid
      setStudents(current => current.map(item => item.id === studentId ? { ...item, paid: newPaid, pending: balance, status: balance === 0 ? 'Paid' : 'Partially Paid' } : item))
      addReceipt({ id: transaction.transactionId.replace('TXN-', 'RCP-'), studentId, student: student.name, roll: student.roll, amount: Number(amount), balance, mode, date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), preparedBy: 'Administrator' })
      setMessage('Payment received and receipt generated successfully.'); setAmount('')
    } catch (error) { setMessage(error.message) }
  }
  return <div className="collect-fee-layout"><section className="fee-panel collect-student"><header><div><small>Payment counter</small><h2>Collect Fee</h2></div><BadgeIndianRupee/></header><Field label="Search Student" value={studentId} options={students.map(item => item.id)} onChange={event => { setStudentId(event.target.value); setMessage('') }}/><div className="collect-profile"><span>{student.initials}</span><div><h3>{student.name}</h3><p>{student.roll} · {student.course} {student.year} · Section {student.section}</p></div></div><dl><div><dt>Total Fee</dt><dd>{money(student.total)}</dd></div><div><dt>Paid Amount</dt><dd>{money(student.paid)}</dd></div><div><dt>Pending Amount</dt><dd>{money(student.pending)}</dd></div></dl><div className="installment-list">{installments.map(item => <div key={item.label} className={item.paid ? 'paid' : ''}><CheckCircle2/><span><b>{item.label}</b><small>Due {item.due}</small></span><em>{money(item.amount)}</em></div>)}</div></section><section className="fee-panel payment-form"><header><div><small>Secure transaction</small><h2>Receive Payment</h2></div><ShieldCheck/></header><Field label="Amount" type="number" min="1" max={student.pending} value={amount} onChange={event => { setAmount(event.target.value); setMessage('') }}/><Field label="Payment Mode" value={mode} options={paymentModes} onChange={event => setMode(event.target.value)}/><Field label="Remarks" type="text" value={remarks} placeholder="Optional payment remarks" onChange={event => setRemarks(event.target.value)}/><button className="btn primary" onClick={collect}><HandCoins/> Receive Payment & Generate Receipt</button>{message && <p className={message.includes('successfully') ? 'fee-success' : 'fee-error'}>{message}</p>}<aside><CircleDollarSign/><span><b>Gateway-ready architecture</b><small>Online provider can be connected without changing this form.</small></span></aside></section></div>
}

function Receipts({ receipts }) {
  const [selected, setSelected] = useState(receipts[0])
  return <div className="receipt-layout"><section className="fee-panel receipt-list"><header><div><small>Payment history</small><h2>Receipts</h2></div><span>{receipts.length}</span></header>{receipts.map(item => <button key={item.id} className={selected.id === item.id ? 'active' : ''} onClick={() => setSelected(item)}><ReceiptText/><span><b>{item.id}</b><small>{item.student} · {item.date}</small></span><strong>{money(item.amount)}</strong></button>)}</section><article className="fee-receipt"><header><div className="receipt-logo">SC</div><div><b>Sri Chaitanya Junior College</b><small>Korutla · Official Fee Receipt</small></div><span>PAID</span></header><h2>PAYMENT RECEIPT</h2><dl><div><dt>Receipt Number</dt><dd>{selected.id}</dd></div><div><dt>Date</dt><dd>{selected.date}</dd></div><div><dt>Student</dt><dd>{selected.student}</dd></div><div><dt>Roll Number</dt><dd>{selected.roll}</dd></div><div><dt>Payment Mode</dt><dd>{selected.mode}</dd></div><div><dt>Prepared By</dt><dd>{selected.preparedBy}</dd></div></dl><section><span>Amount Paid</span><b>{money(selected.amount)}</b><small>Balance: {money(selected.balance)}</small></section><footer><button><Download/> Download PDF <small>Placeholder</small></button><button><Printer/> Print <small>Placeholder</small></button></footer></article></div>
}

function PendingFees({ students }) {
  const options = feeOptions, [filters, setFilters] = useState({ course: 'All', year: 'All', section: 'All' }), [rate, setRate] = useState(20)
  const result = students.filter(item => item.pending > 0 && ['course', 'year', 'section'].every(key => filters[key] === 'All' || item[key] === filters[key]))
  return <section className="fee-panel pending-fees"><header><div><small>Recovery workspace</small><h2>Pending & Overdue Fees</h2></div><label>Fine / day <span>₹</span><input type="number" min="0" value={rate} onChange={event => setRate(event.target.value)}/></label></header><div className="pending-filter-row">{[['Course', 'course', options.courses], ['Year', 'year', options.years], ['Section', 'section', options.sections]].map(([label, key, values]) => <Field key={key} label={label} value={filters[key]} options={['All', ...values]} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}/>)}</div><div className="pending-grid">{result.map(item => { const fine = calculateLateFine(item.nextDue, '2026-07-30', rate); return <article key={item.id}><header><span>{item.initials}</span><div><b>{item.name}</b><small>{item.roll} · {item.course} {item.year}</small></div><em>{fine.days ? 'Overdue' : 'Upcoming'}</em></header><dl><div><dt>Pending Amount</dt><dd>{money(item.pending)}</dd></div><div><dt>Due Date</dt><dd>{item.nextDue}</dd></div><div><dt>Days Overdue</dt><dd>{fine.days}</dd></div><div><dt>Calculated Fine</dt><dd>{money(fine.amount)}</dd></div></dl></article>})}</div></section>
}

function Adjustments({ type }) {
  const options = feeOptions, seed = type === 'discounts' ? feeAdjustmentsSeed.discounts : feeAdjustmentsSeed.scholarships
  const [items, setItems] = useState(seed), [form, setForm] = useState(type === 'discounts' ? { student: '', type: options.discountTypes[0], amount: '', reason: '' } : { student: '', percentage: '', amount: '', reason: '' })
  const add = event => { event.preventDefault(); if (!form.student || !form.amount || !form.reason) return; setItems(current => [...current, { ...form, id: `${type}-${Date.now()}`, status: 'Pending' }]); setForm(current => ({ ...current, student: '', amount: '', reason: '' })) }
  return <div className="adjustment-layout"><form className="fee-panel adjustment-form" onSubmit={add}><header><div><small>Fee concession</small><h2>Add {type === 'discounts' ? 'Discount' : 'Scholarship'}</h2></div><Percent/></header><Field label="Student Name" type="text" value={form.student} onChange={event => setForm({ ...form, student: event.target.value })}/>{type === 'discounts' ? <Field label="Discount Type" value={form.type} options={options.discountTypes} onChange={event => setForm({ ...form, type: event.target.value })}/> : <Field label="Scholarship %" type="number" min="0" max="100" value={form.percentage} onChange={event => setForm({ ...form, percentage: event.target.value })}/>}<Field label={`${type === 'discounts' ? 'Discount' : 'Scholarship'} Amount`} type="number" min="1" value={form.amount} onChange={event => setForm({ ...form, amount: event.target.value })}/><Field label="Reason" type="text" value={form.reason} onChange={event => setForm({ ...form, reason: event.target.value })}/><button className="btn primary"><FilePlus2/> Add Record</button></form><section className="fee-panel adjustment-list"><header><div><small>Concession register</small><h2>{type === 'discounts' ? 'Discounts' : 'Scholarships'}</h2></div><span>{items.length}</span></header>{items.map(item => <article key={item.id}><span><Percent/></span><div><b>{item.student}</b><small>{item.type || `${item.percentage}% Scholarship`} · {item.reason}</small></div><strong>{money(item.amount)}</strong><em>{item.status}</em></article>)}</section></div>
}

function FeeReports({ students }) {
  const totalPending = students.reduce((sum, item) => sum + item.pending, 0)
  const reports = [['Monthly Collection', 'July 2026', '₹4.82L', TrendingUp], ['Course Wise Collection', '4 active courses', '₹5.20L', Users], ['Pending Report', `${students.filter(item => item.pending).length} students`, money(totalPending), TrendingDown], ['Fine Report', '2 overdue cases', '₹12,460', CalendarClock], ['Scholarship Report', '2 beneficiaries', '₹29,500', GraduationCap], ['Discount Report', '2 approved', '₹12,500', Percent]]
  return <div className="fee-reports"><section className="fee-report-grid">{reports.map(([title, note, value, Icon]) => <article key={title}><span><Icon/></span><small>{note}</small><h3>{title}</h3><b>{value}</b><button><Download/> Export Report</button></article>)}</section><section className="fee-panel report-placeholder"><header><div><small>Financial analytics</small><h2>Collection by Course</h2></div><span>Live chart ready</span></header><div>{[['MPC', 88], ['BiPC', 76], ['CEC', 69], ['MEC', 62]].map(([course, value]) => <div key={course}><b>{course}</b><span><i style={{ width: `${value}%` }}/></span><em>{value}%</em></div>)}</div></section></div>
}

export default function FeeManagement() {
  const [active, setActive] = useState('dashboard'), [structures, setStructures] = useState(feeStructureSeed), [students, setStudents] = useState(feeStudentsSeed), [receipts, setReceipts] = useState(receiptsSeed)
  const summary = useMemo(() => students.reduce((sum, item) => sum + item.paid, 0), [students])
  return <div className="fee-management"><header className="fee-heading"><div><span>Admin · Financial Operations</span><h1>Fee Management</h1><p>Structures, collections, installments, concessions and reports in one secure workspace.</p></div><aside><IndianRupee/><span><b>{money(summary)}</b>Collected this year</span></aside></header><FeeTabs active={active} setActive={setActive}/>{active === 'dashboard' ? <FeeDashboard students={students} receipts={receipts}/> : active === 'structure' ? <FeeStructure structures={structures} setStructures={setStructures}/> : active === 'students' ? <StudentFees students={students}/> : active === 'collect' ? <CollectFee students={students} setStudents={setStudents} addReceipt={receipt => setReceipts(current => [receipt, ...current])}/> : active === 'receipts' ? <Receipts receipts={receipts}/> : active === 'pending' ? <PendingFees students={students}/> : active === 'discounts' || active === 'scholarships' ? <Adjustments type={active}/> : <FeeReports students={students}/>}</div>
}
