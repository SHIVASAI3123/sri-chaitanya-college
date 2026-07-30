export const admissionOptions = {
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  academicYears: ['2026-27', '2027-28'],
  sources: ['Walk-in', 'Instagram', 'Facebook', 'Google', 'Website', 'Reference', 'Royal Korutla', 'Newspaper', 'Banner', 'Phone Call'],
  statuses: ['New', 'Contacted', 'Interested', 'Follow-up Required', 'Demo Attended', 'Documents Pending', 'Admission Confirmed', 'Admission Rejected', 'Not Interested'],
  counsellors: ['Anusha Reddy', 'Ravi Kumar', 'Sowmya Devi'],
  priorities: ['High', 'Medium', 'Low'],
  pipeline: ['New Leads', 'Contacted', 'Interested', 'Documents Pending', 'Fee Pending', 'Admission Completed'],
}

export const admissionLeadsSeed = [
  ['LD-1001', 'Sanjay Kumar', 'Ramesh Kumar', '9876543210', 'MPC', '2026-27', 'Instagram', 'New', 'Anusha Reddy', 'High', '2026-07-30', 92],
  ['LD-1002', 'Bhavya Reddy', 'Mahesh Reddy', '9848123456', 'BiPC', '2026-27', 'Walk-in', 'Interested', 'Ravi Kumar', 'High', '2026-07-30', 94],
  ['LD-1003', 'Aditya Varma', 'Suresh Varma', '9988776655', 'MPC', '2026-27', 'Reference', 'Contacted', 'Sowmya Devi', 'Medium', '2026-07-31', 88],
  ['LD-1004', 'Keerthana Rao', 'Venkat Rao', '9123456780', 'CEC', '2026-27', 'Google', 'Documents Pending', 'Anusha Reddy', 'Medium', '2026-08-01', 86],
  ['LD-1005', 'Rahul Teja', 'Prasad', '9012345678', 'MEC', '2026-27', 'Phone Call', 'Follow-up Required', 'Ravi Kumar', 'High', '2026-07-30', 79],
  ['LD-1006', 'Nandini Sri', 'Raghu', '9345678901', 'BiPC', '2026-27', 'Website', 'Admission Confirmed', 'Sowmya Devi', 'Low', '2026-07-29', 96],
].map(([id, student, father, mobile, course, academicYear, source, status, counsellor, priority, followUpDate, percentage]) => ({ id, student, father, mother: '—', mobile, alternate: '', email: '', course, academicYear, source, status, counsellor, priority, followUpDate, followUpTime: '10:30', percentage, school: 'Previous institution', address: 'Korutla', remarks: 'Initial counselling completed.' }))

export const pipelineSeed = {
  'New Leads': ['LD-1001'], Contacted: ['LD-1003'], Interested: ['LD-1002'],
  'Documents Pending': ['LD-1004'], 'Fee Pending': ['LD-1005'], 'Admission Completed': ['LD-1006'],
}

export const admissionDocuments = [
  { leadId: 'LD-1002', student: 'Bhavya Reddy', completed: ['SSC Memo', 'Aadhaar', 'Photos'], missing: ['Transfer Certificate', 'Income Certificate', 'Caste Certificate', 'Other Documents'] },
  { leadId: 'LD-1004', student: 'Keerthana Rao', completed: ['SSC Memo', 'Transfer Certificate', 'Aadhaar', 'Photos', 'Caste Certificate'], missing: ['Income Certificate', 'Other Documents'] },
  { leadId: 'LD-1006', student: 'Nandini Sri', completed: ['SSC Memo', 'Transfer Certificate', 'Aadhaar', 'Photos', 'Income Certificate', 'Caste Certificate', 'Other Documents'], missing: [] },
]

export const confirmedAdmissions = [
  { id: 'ADM-260041', student: 'Nandini Sri', course: 'BiPC', year: '1st Year', section: 'A', admissionDate: '29 Jul 2026', feeStatus: 'Paid' },
  { id: 'ADM-260040', student: 'Vishal Reddy', course: 'MPC', year: '1st Year', section: 'B', admissionDate: '28 Jul 2026', feeStatus: 'Partially Paid' },
  { id: 'ADM-260039', student: 'Sneha Rao', course: 'CEC', year: '1st Year', section: 'A', admissionDate: '27 Jul 2026', feeStatus: 'Pending' },
]

export const admissionRoleAccess = Object.freeze({ ADMIN: ['full-access'], SUPER_ADMIN: ['full-access'], FACULTY: [], STUDENT: [], PARENT: [] })
