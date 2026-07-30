export const materialOptions = {
  academicYears: ['2026-27', '2025-26'],
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  years: ['1st Year', '2nd Year'],
  sections: ['A', 'B', 'C'],
  subjects: ['Physics'],
  types: ['Notes', 'PDF', 'PPT', 'Question Bank', 'Previous Paper', 'Formula Sheet', 'Lab Manual', 'Video Link'],
  visibility: ['All Assigned Students', 'Selected Section', 'Faculty Only'],
  statuses: ['Draft', 'Published'],
}

export const initialMaterials = [
  ['MAT-201', 'Newton’s Laws Complete Notes', 'Physics', 'Notes', 'Dr. S. Kumar', '30 Jul 2026', 184, '2.4 MB', 'Published', 'MPC', '1st Year', 'A', 'Document'],
  ['MAT-202', 'Mechanics Formula Sheet', 'Physics', 'Formula Sheet', 'Dr. S. Kumar', '29 Jul 2026', 267, '860 KB', 'Published', 'MPC', '1st Year', 'A', 'Formula'],
  ['MAT-203', 'Kinematics Visual Lecture', 'Physics', 'Video Link', 'Dr. S. Kumar', '28 Jul 2026', 312, '18 min', 'Published', 'MPC', '1st Year', 'A', 'Video'],
  ['MAT-204', 'Motion in a Plane Slides', 'Physics', 'PPT', 'Dr. S. Kumar', '26 Jul 2026', 142, '6.1 MB', 'Published', 'MPC', '1st Year', 'B', 'Slides'],
  ['MAT-205', 'Physics Question Bank — Unit 1', 'Physics', 'Question Bank', 'Dr. S. Kumar', '25 Jul 2026', 229, '3.8 MB', 'Published', 'MPC', '1st Year', 'A', 'Questions'],
  ['MAT-206', '2025 Pre Final Physics Paper', 'Physics', 'Previous Paper', 'Dr. S. Kumar', '22 Jul 2026', 198, '1.9 MB', 'Published', 'MPC', '2nd Year', 'A', 'Paper'],
  ['MAT-207', 'Practical Lab Manual', 'Physics', 'Lab Manual', 'Dr. S. Kumar', '20 Jul 2026', 111, '8.2 MB', 'Draft', 'MPC', '1st Year', 'C', 'Lab'],
].map(([id, title, subject, type, faculty, uploadedAt, downloads, fileSize, status, course, year, section, category]) => ({ id, title, subject, type, faculty, uploadedAt, downloads, fileSize, status, course, year, section, category, favorite: id === 'MAT-202' || id === 'MAT-205', description: `${title} learning resource for assigned ${course} students.` }))

export const previousPapers = [
  { id: 'P-01', title: 'Physics Pre Final 2025', subject: 'Physics', year: '2025', examType: 'Pre Final', downloads: 198 },
  { id: 'P-02', title: 'Physics Model Paper Set A', subject: 'Physics', year: '2026', examType: 'Model Paper', downloads: 246 },
  { id: 'P-03', title: 'Weekly Test 08 Paper', subject: 'Physics', year: '2026', examType: 'Weekly Test', downloads: 133 },
  { id: 'P-04', title: 'Mid Exam Physics Paper', subject: 'Physics', year: '2025', examType: 'Mid Exam', downloads: 174 },
]

export const videoResources = [
  { id: 'V-01', title: 'Kinematics: Motion in One Dimension', source: 'YouTube', duration: '24:18', faculty: 'Dr. S. Kumar', views: 438 },
  { id: 'V-02', title: 'Newton’s Laws — Recorded Class', source: 'Recorded Class', duration: '42:10', faculty: 'Dr. S. Kumar', views: 316 },
  { id: 'V-03', title: 'Work, Energy and Power Revision', source: 'Educational Video', duration: '18:45', faculty: 'Dr. S. Kumar', views: 287 },
]
