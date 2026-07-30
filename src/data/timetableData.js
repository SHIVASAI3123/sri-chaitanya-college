export const timetableOptions = {
  academicYears: ['2026-27', '2025-26'],
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  years: ['1st Year', '2nd Year'],
  sections: ['A', 'B', 'C'],
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  periods: ['Period 1', 'Period 2', 'Period 3', 'Period 4', 'Period 5', 'Period 6', 'Period 7'],
  subjects: ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology', 'English'],
  faculty: ['Dr. S. Kumar', 'Mrs. P. Kavitha', 'Mr. R. Mohan', 'Dr. N. Sridevi', 'Mr. A. Ramesh'],
  rooms: ['Room 101', 'Room 108', 'Room 203', 'Room 204', 'Science Lab', 'Smart Hall'],
}

const subjects = [
  ['Physics', 'Dr. S. Kumar', 'Room 203'],
  ['Mathematics', 'Mrs. P. Kavitha', 'Room 101'],
  ['Chemistry', 'Mr. R. Mohan', 'Science Lab'],
  ['English', 'Mr. A. Ramesh', 'Room 108'],
  ['Physics', 'Dr. S. Kumar', 'Smart Hall'],
  ['Mathematics', 'Mrs. P. Kavitha', 'Room 204'],
  ['Chemistry', 'Mr. R. Mohan', 'Room 203'],
]

export const periodSlots = [
  ['Period 1', '09:00 AM', '09:50 AM'], ['Period 2', '09:50 AM', '10:40 AM'],
  ['Period 3', '10:55 AM', '11:45 AM'], ['Period 4', '11:45 AM', '12:35 PM'],
  ['Period 5', '01:20 PM', '02:10 PM'], ['Period 6', '02:10 PM', '03:00 PM'],
  ['Period 7', '03:00 PM', '03:50 PM'],
]

export const weeklySchedule = timetableOptions.days.flatMap((day, dayIndex) =>
  periodSlots.map(([period, startTime, endTime], periodIndex) => {
    const [subject, faculty, room] = subjects[(periodIndex + dayIndex) % subjects.length]
    return { id: `${day}-${period}`, academicYear: '2026-27', course: 'MPC', year: '1st Year', section: 'A', day, period, startTime, endTime, subject, faculty, room, remarks: '', published: true, locked: true }
  })
)

export const todaysSchedule = [
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 1'), status: 'Completed' },
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 2'), status: 'Completed' },
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 3'), status: 'Current' },
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 4'), status: 'Upcoming' },
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 5'), status: 'Upcoming' },
  { ...weeklySchedule.find(item => item.day === 'Thursday' && item.period === 'Period 6'), status: 'Upcoming' },
]

export const examSchedule = [
  { id: 'EX-01', exam: 'Weekly Test 09', date: '2026-08-03', time: '09:00 AM – 10:00 AM', subject: 'Physics', room: 'Room 203', instructions: 'Report 15 minutes early with hall ticket.' },
  { id: 'EX-02', exam: 'Mid Term Examination', date: '2026-08-17', time: '09:30 AM – 12:30 PM', subject: 'Mathematics', room: 'Smart Hall', instructions: 'Calculators are not permitted.' },
  { id: 'EX-03', exam: 'Mid Term Examination', date: '2026-08-19', time: '09:30 AM – 12:30 PM', subject: 'Chemistry', room: 'Science Lab', instructions: 'Bring required stationery.' },
]

export const roomAllocations = [
  { room: 'Room 101', className: 'MPC 1st Year · A', faculty: 'Mrs. P. Kavitha', status: 'Occupied', capacity: 48 },
  { room: 'Room 108', className: '—', faculty: '—', status: 'Available', capacity: 45 },
  { room: 'Room 203', className: 'MPC 2nd Year · B', faculty: 'Dr. S. Kumar', status: 'Occupied', capacity: 50 },
  { room: 'Room 204', className: '—', faculty: '—', status: 'Available', capacity: 48 },
  { room: 'Science Lab', className: 'BiPC 1st Year · A', faculty: 'Mr. R. Mohan', status: 'Occupied', capacity: 36 },
  { room: 'Smart Hall', className: '—', faculty: '—', status: 'Available', capacity: 120 },
]

export const timetableNotificationHooks = Object.freeze({
  TIMETABLE_UPDATED: 'timetable-updated',
  EXAM_SCHEDULED: 'new-exam-schedule',
  ROOM_CHANGED: 'timetable-room-changed',
  FACULTY_CHANGED: 'timetable-faculty-changed',
})

export const timetableRoleAccess = Object.freeze({
  ADMIN: ['create', 'edit', 'delete', 'assign', 'publish', 'lock'],
  FACULTY: ['view-own'],
  STUDENT: ['view-class'],
  PARENT: ['view-child-class'],
})
