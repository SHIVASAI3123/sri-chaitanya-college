export const feeOptions = {
  academicYears: ['2026-27', '2025-26'],
  courses: ['MPC', 'BiPC', 'CEC', 'MEC'],
  years: ['1st Year', '2nd Year'],
  sections: ['A', 'B', 'C'],
  installments: ['1 Installment', '2 Installments', '3 Installments', '4 Installments'],
  discountTypes: ['Sibling Discount', 'Merit Discount', 'Special Discount'],
}

export const feeStructureSeed = [
  { id: 'FS-MPC-1', academicYear: '2026-27', course: 'MPC', year: '1st Year', admission: 10000, tuition: 65000, lab: 8000, exam: 4000, library: 2000, miscellaneous: 1000, installments: 4, dueDates: ['2026-06-15', '2026-08-15', '2026-11-15', '2027-01-15'] },
  { id: 'FS-BPC-1', academicYear: '2026-27', course: 'BiPC', year: '1st Year', admission: 10000, tuition: 68000, lab: 10000, exam: 4000, library: 2000, miscellaneous: 1000, installments: 4, dueDates: ['2026-06-15', '2026-08-15', '2026-11-15', '2027-01-15'] },
  { id: 'FS-CEC-1', academicYear: '2026-27', course: 'CEC', year: '1st Year', admission: 8000, tuition: 52000, lab: 2000, exam: 4000, library: 2000, miscellaneous: 2000, installments: 3, dueDates: ['2026-06-15', '2026-10-15', '2027-01-15'] },
]

export const feeStudentsSeed = [
  ['ST-101', '26MPC101', 'Aarav Reddy', 'AR', 'MPC', '1st Year', 'A', 90000, 90000, 'Paid', '2026-08-15'],
  ['ST-102', '26MPC102', 'Akhila Sharma', 'AS', 'MPC', '1st Year', 'A', 90000, 65000, 'Partially Paid', '2026-08-15'],
  ['ST-103', '26MPC103', 'Charan Teja', 'CT', 'MPC', '1st Year', 'A', 90000, 45000, 'Partially Paid', '2026-07-15'],
  ['ST-104', '26MPC104', 'Deepika Rao', 'DR', 'MPC', '1st Year', 'A', 90000, 0, 'Overdue', '2026-06-15'],
  ['ST-105', '26MPC105', 'Harsha Vardhan', 'HV', 'MPC', '1st Year', 'A', 90000, 25000, 'Pending', '2026-08-15'],
  ['ST-106', '26BPC101', 'Jahnavi Reddy', 'JR', 'BiPC', '1st Year', 'B', 95000, 70000, 'Partially Paid', '2026-08-15'],
  ['ST-107', '26BPC102', 'Karthik Sai', 'KS', 'BiPC', '1st Year', 'B', 95000, 95000, 'Paid', '2026-08-15'],
  ['ST-108', '26CEC101', 'Meghana Sri', 'MS', 'CEC', '1st Year', 'A', 70000, 30000, 'Overdue', '2026-07-20'],
].map(([id, roll, name, initials, course, year, section, total, paid, status, nextDue]) => ({ id, roll, name, initials, course, year, section, total, paid, pending: total - paid, status, nextDue }))

export const receiptsSeed = [
  { id: 'RCP-2026-1842', studentId: 'ST-101', student: 'Aarav Reddy', roll: '26MPC101', amount: 45000, balance: 0, mode: 'UPI', date: '30 Jul 2026', preparedBy: 'Administrator' },
  { id: 'RCP-2026-1841', studentId: 'ST-102', student: 'Akhila Sharma', roll: '26MPC102', amount: 25000, balance: 25000, mode: 'Bank Transfer', date: '29 Jul 2026', preparedBy: 'Administrator' },
  { id: 'RCP-2026-1840', studentId: 'ST-106', student: 'Jahnavi Reddy', roll: '26BPC101', amount: 30000, balance: 25000, mode: 'Cheque', date: '28 Jul 2026', preparedBy: 'Administrator' },
]

export const feeAdjustmentsSeed = {
  discounts: [
    { id: 'DS-01', student: 'Akhila Sharma', type: 'Sibling Discount', amount: 5000, reason: 'Sibling enrolled in the same institution', status: 'Approved' },
    { id: 'DS-02', student: 'Harsha Vardhan', type: 'Merit Discount', amount: 7500, reason: 'Academic merit award', status: 'Approved' },
  ],
  scholarships: [
    { id: 'SC-01', student: 'Jahnavi Reddy', percentage: 20, amount: 19000, reason: 'Merit scholarship', status: 'Approved' },
    { id: 'SC-02', student: 'Meghana Sri', percentage: 15, amount: 10500, reason: 'Sports achievement', status: 'Pending' },
  ],
}

export const feeRoleAccess = Object.freeze({
  ADMIN: ['full-access', 'collect', 'receipt', 'adjustments', 'reports'],
  FACULTY: ['view-summary'],
  STUDENT: ['view-own-structure', 'view-own-history', 'view-own-receipts'],
  PARENT: ['view-child-fees', 'view-child-history', 'view-child-receipts'],
})
