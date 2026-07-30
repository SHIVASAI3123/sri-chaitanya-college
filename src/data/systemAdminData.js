export const systemAdminNavigation = [
  'Dashboard', 'Organizations', 'Users', 'Role Management', 'Website CMS', 'Admissions CRM',
  'Analytics', 'Storage', 'Media Library', 'Announcements', 'Settings', 'Security',
  'Audit Logs', 'Backup', 'Subscriptions', 'Integrations', 'System Health', 'Developer Tools',
]

export const systemKpis = [
  ['Total Colleges', '5', '+1 this month'], ['Total Students', '8,426', '+6.8%'],
  ['Total Parents', '12,184', '94% active'], ['Total Faculty', '364', '351 active'],
  ['Total Active Users', '18,921', '+4.2%'], ["Today's Logins", '2,814', 'Across all tenants'],
  ['Storage Used', '284 GB', '57% of 500 GB'], ['Server Status', 'Operational', '99.99% uptime'],
  ['System Version', 'v2.8.4', 'Production'],
]

export const organizations = [
  ['ORG-01', 'Sri Chaitanya Korutla', 'SC', '2026-27', '#17479a', 'Swetha Reddy', 'Ramesh Reddy', 'Active', '84 GB', 2486, 53],
  ['ORG-02', 'Nalanda School', 'NS', '2026-27', '#6d4aff', 'Srilatha Devi', 'Mohan Rao', 'Active', '61 GB', 1842, 72],
  ['ORG-03', 'Goutham School', 'GS', '2026-27', '#15946a', 'N. Kavitha', 'Goutham Rao', 'Active', '55 GB', 1634, 64],
  ['ORG-04', 'ABC College', 'AC', '2026-27', '#d66a20', 'S. Prakash', 'Arun Kumar', 'Trial', '43 GB', 1384, 81],
  ['ORG-05', 'XYZ School', 'XS', '2026-27', '#ca3650', 'P. Anitha', 'Vijay Singh', 'Suspended', '41 GB', 1080, 94],
].map(([id, name, logo, academicYear, color, principal, correspondent, status, storage, students, faculty]) => ({ id, name, logo, academicYear, color, principal, correspondent, status, storage, students, faculty }))

export const globalUsers = [
  ['USR-1001', 'Swetha Reddy', 'swetha@scjc.edu.in', 'Admin', 'Sri Chaitanya Korutla', 'Active', '2 min ago'],
  ['USR-1002', 'Dr. S. Kumar', 'faculty@scjc.edu.in', 'Faculty', 'Sri Chaitanya Korutla', 'Active', '8 min ago'],
  ['USR-1003', 'Aadhya Sharma', 'student@scjc.edu.in', 'Student', 'Sri Chaitanya Korutla', 'Active', '12 min ago'],
  ['USR-1004', 'Mohan Rao', 'admin@nalanda.edu.in', 'Admin', 'Nalanda School', 'Locked', '1 day ago'],
  ['USR-1005', 'Vijay Singh', 'owner@xyz.edu.in', 'Admin', 'XYZ School', 'Disabled', '8 days ago'],
].map(([id, name, email, role, organization, status, login]) => ({ id, name, email, role, organization, status, login }))

export const systemRoles = [
  ['Super Admin', 2, 18], ['Admin', 14, 12], ['Faculty', 364, 7], ['Student', 8426, 4], ['Parent', 12184, 3], ['Custom Role', 0, 0],
]
export const cmsSections = ['Homepage', 'Hero Section', 'Courses', 'Faculty', 'Gallery', 'Testimonials', 'Achievements', 'Admissions', 'Contact', 'Footer', 'SEO']
export const mediaSummary = [['Images', 1842, '96 GB'], ['Videos', 218, '124 GB'], ['PDF', 3264, '48 GB'], ['Documents', 1486, '16 GB']]
export const securityMetrics = [['Two Factor Authentication', 'Enabled', '84% enrolled'], ['Password Policy', 'Strong', '12 character minimum'], ['Session Timeout', '15 minutes', 'Enforced'], ['Login Attempts', '26 failed', 'Last 24 hours'], ['Blocked Users', '7', 'Requires review'], ['Active Sessions', '1,842', 'Across all colleges']]
export const auditEvents = [
  ['Login', 'Swetha Reddy signed in', '10.10.4.18', 'Chrome · Windows', '2 min ago'],
  ['Marks', 'Dr. S. Kumar updated Weekly Test 08', '10.10.4.22', 'Edge · Windows', '14 min ago'],
  ['Fees', 'Administrator edited fee receipt RCP-1842', '10.10.4.10', 'Chrome · Windows', '28 min ago'],
  ['Admission', 'Anusha created admission ADM-260041', '10.10.4.31', 'Safari · iOS', '42 min ago'],
  ['Delete', 'System Admin deleted expired media file', '10.10.4.1', 'Chrome · macOS', '1 hr ago'],
]
export const backupPoints = [['Automated Daily', '30 Jul 2026 · 02:00 AM', 'Completed', '8.4 GB'], ['Weekly Full', '27 Jul 2026 · 01:00 AM', 'Completed', '42.8 GB'], ['Pre-release v2.8.4', '24 Jul 2026 · 08:30 PM', 'Completed', '41.9 GB']]
export const healthMetrics = [['CPU Usage', 34, 'Healthy'], ['Memory Usage', 61, 'Healthy'], ['Storage', 57, 'Healthy'], ['Database', 22, 'Operational'], ['API Status', 99, 'Operational'], ['Application Version', 100, 'v2.8.4']]
export const developerChecks = [['Application Logs', 'Streaming'], ['Environment Status', 'Production'], ['Cache Status', 'Healthy'], ['Storage Status', 'Connected'], ['Queue Status', '4 pending'], ['Database Connection', 'Connected']]
