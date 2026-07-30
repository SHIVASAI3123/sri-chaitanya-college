export const weeklyTestOptions = {
  academicYears: ['2026-27', '2025-26'],
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  years: ['1st Year', '2nd Year'],
  sections: ['A', 'B', 'C'],
  subjects: ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology', 'Economics', 'Commerce'],
  weeks: Array.from({ length: 12 }, (_, index) => `Week ${index + 1}`),
  durations: ['30 Minutes', '45 Minutes', '60 Minutes', '90 Minutes'],
}

export const initialWeeklyTests = [
  { id: 'WT-2026-08', name: 'Weekly Test 08', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', week: 'Week 8', maxMarks: 40, date: '2026-08-03', duration: '60 Minutes', instructions: 'Answer all questions. Show calculations clearly.', status: 'Marks Pending', locked: false, published: false },
  { id: 'WT-2026-07', name: 'Weekly Test 07', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', week: 'Week 7', maxMarks: 40, date: '2026-07-27', duration: '60 Minutes', instructions: 'Attempt every section.', status: 'Completed', locked: false, published: false },
  { id: 'WT-2026-06', name: 'Weekly Test 06', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', week: 'Week 6', maxMarks: 40, date: '2026-07-20', duration: '60 Minutes', instructions: 'Use SI units.', status: 'Published', locked: true, published: true },
  { id: 'WT-2026-05', name: 'Weekly Test 05', academicYear: '2026-27', course: 'BiPC', year: '2nd Year', section: 'B', subject: 'Zoology', week: 'Week 5', maxMarks: 50, date: '2026-07-13', duration: '60 Minutes', instructions: 'Draw labelled diagrams where required.', status: 'Draft', locked: false, published: false },
]

export const weeklyTestStudents = [
  ['26MPC101', 'Aarav Reddy', 'AR'], ['26MPC102', 'Akhila Sharma', 'AS'],
  ['26MPC103', 'Charan Teja', 'CT'], ['26MPC104', 'Deepika Rao', 'DR'],
  ['26MPC105', 'Harsha Vardhan', 'HV'], ['26MPC106', 'Jahnavi Reddy', 'JR'],
  ['26MPC107', 'Karthik Sai', 'KS'], ['26MPC108', 'Meghana Sri', 'MS'],
  ['26MPC109', 'Nikhil Kumar', 'NK'], ['26MPC110', 'Pavani Rao', 'PR'],
].map(([rollNumber, name, initials]) => ({ rollNumber, name, initials }))

export const publishedResults = [
  { rollNumber: '26MPC101', name: 'Aarav Reddy', marks: 38, maxMarks: 40 },
  { rollNumber: '26MPC102', name: 'Akhila Sharma', marks: 36, maxMarks: 40 },
  { rollNumber: '26MPC103', name: 'Charan Teja', marks: 29, maxMarks: 40 },
  { rollNumber: '26MPC104', name: 'Deepika Rao', marks: 35, maxMarks: 40 },
  { rollNumber: '26MPC105', name: 'Harsha Vardhan', marks: 31, maxMarks: 40 },
  { rollNumber: '26MPC106', name: 'Jahnavi Reddy', marks: 39, maxMarks: 40 },
  { rollNumber: '26MPC107', name: 'Karthik Sai', marks: 22, maxMarks: 40 },
  { rollNumber: '26MPC108', name: 'Meghana Sri', marks: 34, maxMarks: 40 },
  { rollNumber: '26MPC109', name: 'Nikhil Kumar', marks: 27, maxMarks: 40 },
  { rollNumber: '26MPC110', name: 'Pavani Rao', marks: 37, maxMarks: 40 },
]

export const weeklyTestReportFilters = {
  ...weeklyTestOptions,
  classes: ['MPC 1st Year', 'MPC 2nd Year', 'BiPC 1st Year', 'BiPC 2nd Year', 'CEC 1st Year', 'MEC 2nd Year'],
}
