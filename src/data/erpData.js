export const student = {
  id: 'SCJC24018', name: 'Aadhya Sharma', group: 'MPC', year: '2026–27',
  rollNumber: '24018', attendance: 94.8, presentDays: 113, absentDays: 6,
  leaveDays: 2, workingDays: 121, feePending: 12500,
}

export const attendanceDays = Array.from({ length: 31 }, (_, index) => {
  const day = index + 1
  if ([5, 12, 19, 26].includes(day)) return { day, status: 'holiday' }
  if ([9, 22].includes(day)) return { day, status: 'absent' }
  if (day === 16) return { day, status: 'leave' }
  return { day, status: day <= 27 ? 'present' : 'future' }
})

export const performanceTrend = [
  { test: 'W1', weekly: 78, monthly: 76 }, { test: 'W2', weekly: 82, monthly: 79 },
  { test: 'W3', weekly: 80, monthly: 82 }, { test: 'W4', weekly: 88, monthly: 84 },
  { test: 'W5', weekly: 91, monthly: 87 }, { test: 'W6', weekly: 94, monthly: 90 },
]

export const subjectAnalytics = [
  { subject: 'Mathematics', marks: 96, attendance: 97, average: 91, highest: 98, lowest: 82, improvement: 8.4, remark: 'Exceptional analytical consistency.' },
  { subject: 'Physics', marks: 91, attendance: 95, average: 87, highest: 95, lowest: 79, improvement: 6.2, remark: 'Strong concepts; practise numericals.' },
  { subject: 'Chemistry', marks: 88, attendance: 93, average: 84, highest: 93, lowest: 76, improvement: 4.8, remark: 'Revise organic reaction mechanisms.' },
  { subject: 'English', marks: 94, attendance: 96, average: 89, highest: 96, lowest: 84, improvement: 7.1, remark: 'Excellent written communication.' },
]

export const feeHistory = [
  { id: 'RCPT-26041', date: '12 Jun 2026', label: 'Term I tuition', amount: 25000, status: 'Paid' },
  { id: 'RCPT-25892', date: '08 Apr 2026', label: 'Admission fee', amount: 10000, status: 'Paid' },
]

export const adminMetrics = {
  cards: [
    ['2,486', 'Total students', '+8.2%'], ['2,431', 'Active students', '97.8%'],
    ['142', 'Total faculty', '+6 this year'], ['184', 'Admissions', '+12.4%'],
    ['₹18.4L', 'Fees collected', '82% target'], ['₹4.1L', 'Pending fees', '146 students'],
    ['94.6%', 'Today’s attendance', '+1.8%'], ['92.8%', 'Average attendance', '+2.1%'],
    ['38.6K', 'Website visitors', '+18.7%'],
  ],
  attendance: [
    { day: 'Mon', present: 2310, absent: 121 }, { day: 'Tue', present: 2286, absent: 145 },
    { day: 'Wed', present: 2342, absent: 89 }, { day: 'Thu', present: 2301, absent: 130 },
    { day: 'Fri', present: 2358, absent: 73 }, { day: 'Sat', present: 2268, absent: 163 },
  ],
  admissions: [
    { month: 'Apr', MPC: 18, BiPC: 14, MEC: 8, CEC: 6 }, { month: 'May', MPC: 25, BiPC: 19, MEC: 11, CEC: 9 },
    { month: 'Jun', MPC: 32, BiPC: 24, MEC: 16, CEC: 12 }, { month: 'Jul', MPC: 28, BiPC: 21, MEC: 13, CEC: 10 },
  ],
  fees: [
    { month: 'Apr', collected: 12.4, pending: 5.8 }, { month: 'May', collected: 15.8, pending: 5.1 },
    { month: 'Jun', collected: 18.2, pending: 4.6 }, { month: 'Jul', collected: 18.4, pending: 4.1 },
  ],
  visitors: [
    { page: 'Home', views: 12640 }, { page: 'Admissions', views: 8940 },
    { page: 'Results', views: 7120 }, { page: 'Courses', views: 5860 },
  ],
}

export const demoAccounts = {
  'student@scjc.demo': { role: 'STUDENT', name: 'Aadhya Sharma' },
  'parent@scjc.demo': { role: 'PARENT', name: 'Rajesh Sharma' },
  'faculty@scjc.demo': { role: 'FACULTY', name: 'Dr. S. Kumar' },
  'admin@scjc.demo': { role: 'ADMIN', name: 'Administrator' },
}
export const DEMO_PASSWORD = 'SCJC@2026'
