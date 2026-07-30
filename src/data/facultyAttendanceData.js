export const attendanceOptions = [
  { value: 'PRESENT', label: 'Present' },
  { value: 'ABSENT', label: 'Absent' },
  { value: 'LEAVE', label: 'Leave' },
  { value: 'LATE', label: 'Late' },
]

export const facultyAttendanceStudents = [
  ['SCJC26001','Aadhya Sharma','AS'], ['SCJC26002','Arjun Reddy','AR'],
  ['SCJC26003','Meera Nair','MN'], ['SCJC26004','Rohan Kumar','RK'],
  ['SCJC26005','Saanvi Rao','SR'], ['SCJC26006','Vihaan Patel','VP'],
  ['SCJC26007','Ananya Gupta','AG'], ['SCJC26008','Dhruv Verma','DV'],
  ['SCJC26009','Ishita Reddy','IR'], ['SCJC26010','Karthik Rao','KR'],
].map(([rollNumber,name,initials])=>({ rollNumber,name,initials }))

export const attendanceHistory = [
  { id:'ATT-260729-01',date:'29 Jul 2026',isoDate:'2026-07-29',className:'MPC 1st Year',section:'A',subject:'Physics',period:'P1',present:44,absent:2,leave:1,late:1,status:'LOCKED' },
  { id:'ATT-260728-04',date:'28 Jul 2026',isoDate:'2026-07-28',className:'MPC 2nd Year',section:'B',subject:'Physics',period:'P3',present:41,absent:3,leave:2,late:0,status:'LOCKED' },
  { id:'ATT-260727-02',date:'27 Jul 2026',isoDate:'2026-07-27',className:'BiPC 1st Year',section:'A',subject:'Physics',period:'P2',present:43,absent:1,leave:1,late:2,status:'LOCKED' },
  { id:'ATT-260725-01',date:'25 Jul 2026',isoDate:'2026-07-25',className:'MPC 1st Year',section:'A',subject:'Physics',period:'P1',present:45,absent:1,leave:1,late:1,status:'LOCKED' },
]

export const attendanceFilterOptions = {
  academicYears:['2026–27','2025–26'],
  classes:['MPC 1st Year','MPC 2nd Year','BiPC 1st Year'],
  sections:['A','B'],
  subjects:['Physics'],
  periods:['P1 · 09:00 AM','P2 · 10:30 AM','P3 · 12:15 PM','P4 · 02:00 PM'],
}

export const attendanceReport = {
  totalStudents:48,
  present:92.1,
  absent:4.2,
  late:2.1,
  leave:1.6,
}
