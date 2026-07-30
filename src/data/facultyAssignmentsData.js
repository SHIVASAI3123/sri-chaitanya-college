export const assignmentOptions = {
  academicYears: ['2026-27', '2025-26'],
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  years: ['1st Year', '2nd Year'],
  sections: ['A', 'B', 'C'],
  subjects: ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology', 'Economics', 'Commerce'],
  lateSubmission: ['Yes', 'No'],
  visibility: ['Draft', 'Publish'],
}

export const initialAssignments = [
  { id: 'ASG-108', title: 'Newton’s Laws Problem Set', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', description: 'Apply Newton’s laws to real-world mechanics problems.', instructions: 'Show every calculation and upload one combined PDF.', attachment: 'newtons-laws-guide.pdf', maxMarks: 20, assignDate: '2026-07-29', dueDate: '2026-08-03', allowLate: true, status: 'Published', submissions: 8, totalStudents: 10 },
  { id: 'ASG-107', title: 'Motion Graph Analysis', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', description: 'Interpret displacement and velocity graphs.', instructions: 'Answer all questions in the worksheet.', attachment: 'motion-graphs.png', maxMarks: 15, assignDate: '2026-07-24', dueDate: '2026-07-30', allowLate: true, status: 'Closed', submissions: 9, totalStudents: 10 },
  { id: 'ASG-106', title: 'Units and Measurements', academicYear: '2026-27', course: 'MPC', year: '2nd Year', section: 'B', subject: 'Physics', description: 'Practice significant figures and dimensional analysis.', instructions: 'Use the prescribed format.', attachment: 'units-worksheet.pdf', maxMarks: 25, assignDate: '2026-07-18', dueDate: '2026-07-25', allowLate: false, status: 'Expired', submissions: 7, totalStudents: 10 },
  { id: 'ASG-109', title: 'Work and Energy Notes', academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', subject: 'Physics', description: 'Prepare concise chapter notes.', instructions: 'Include diagrams and formula summary.', attachment: '', maxMarks: 20, assignDate: '2026-07-30', dueDate: '2026-08-06', allowLate: false, status: 'Draft', submissions: 0, totalStudents: 10 },
]

export const assignmentStudents = [
  ['26MPC101', 'Aarav Reddy', 'AR', 'Submitted', '29 Jul, 6:42 PM', 'aarav-homework.pdf', 18, 'Excellent application.'],
  ['26MPC102', 'Akhila Sharma', 'AS', 'Submitted', '30 Jul, 8:15 AM', 'akhila-assignment.pdf', 17, 'Clear presentation.'],
  ['26MPC103', 'Charan Teja', 'CT', 'Pending', '—', '', '', ''],
  ['26MPC104', 'Deepika Rao', 'DR', 'Late Submission', '30 Jul, 10:48 PM', 'deepika-work.pdf', 15, 'Review question 4.'],
  ['26MPC105', 'Harsha Vardhan', 'HV', 'Submitted', '29 Jul, 4:20 PM', 'harsha-homework.pdf', 16, 'Good work.'],
  ['26MPC106', 'Jahnavi Reddy', 'JR', 'Submitted', '29 Jul, 7:05 PM', 'jahnavi-work.pdf', 19, 'Outstanding.'],
  ['26MPC107', 'Karthik Sai', 'KS', 'Pending', '—', '', '', ''],
  ['26MPC108', 'Meghana Sri', 'MS', 'Submitted', '30 Jul, 9:30 AM', 'meghana-homework.pdf', 18, 'Well explained.'],
  ['26MPC109', 'Nikhil Kumar', 'NK', 'Late Submission', '31 Jul, 7:10 AM', 'nikhil-work.pdf', 14, 'Late submission accepted.'],
  ['26MPC110', 'Pavani Rao', 'PR', 'Submitted', '29 Jul, 5:55 PM', 'pavani-homework.pdf', 17, 'Accurate answers.'],
].map(([rollNumber, name, initials, status, submittedAt, attachment, grade, remarks]) => ({ rollNumber, name, initials, status, submittedAt, attachment, grade, remarks, gradePublished: false }))

export const assignmentNotificationHooks = Object.freeze({
  ASSIGNMENT_PUBLISHED: 'new-assignment',
  DUE_TOMORROW: 'assignment-due-tomorrow',
  ASSIGNMENT_OVERDUE: 'assignment-overdue',
  MARKS_PUBLISHED: 'assignment-marks-published',
})

export const assignmentRoleCapabilities = Object.freeze({
  FACULTY: ['create', 'edit', 'delete', 'grade', 'publish', 'reports'],
  ADMIN: ['full-access', 'lock', 'unlock'],
  STUDENT: ['view-published', 'download', 'submit', 'view-published-grade'],
  PARENT: ['view-published', 'view-child-status', 'view-published-grade', 'view-faculty-remarks'],
})
