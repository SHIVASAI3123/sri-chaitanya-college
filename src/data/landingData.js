// Content for the premium admissions landing page.
// Items marked DEMO are sample content and MUST be replaced with college-approved data
// before the site is promoted. Set SHOW_SAMPLE_TAGS to false once real data is in.
export const SHOW_SAMPLE_TAGS = true

export const contact = {
  phoneDisplay: '+91 90525 34757',
  phoneLink: '+919052534757',
  whatsapp: '919052534757',
  address: 'Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla, Telangana',
  hours: 'Mon–Sat · 9 AM–6 PM',
  mapUrl: 'https://maps.google.com/?q=Sri+Chaitanya+Junior+College+Korutla',
}

// Real, taken from the existing site content.
export const stats = [
  { value: '2019', label: 'Established in Korutla' },
  { value: '4', label: 'Focused programs' },
  { value: 'Weekly', label: 'Tests & progress reports' },
  { value: '5000+', label: 'Students guided (reported)' },
]

export const programs = [
  { code: 'MPC', exam: 'EAPCET · JEE Main', title: 'Engineering & Technology', subjects: 'Mathematics · Physics · Chemistry', careers: 'Engineering · Technology · Research', tone: 'blue' },
  { code: 'BiPC', exam: 'NEET', title: 'Medical & Life Sciences', subjects: 'Botany · Zoology · Physics · Chemistry', careers: 'Medicine · Pharmacy · Life Sciences', tone: 'green' },
  { code: 'MEC', exam: 'CA Foundation', title: 'Commerce & Finance', subjects: 'Mathematics · Economics · Commerce', careers: 'Chartered Accountancy · Finance · Business', tone: 'gold' },
  { code: 'CEC', exam: 'CA Foundation', title: 'Commerce & Civics', subjects: 'Civics · Economics · Commerce', careers: 'Accountancy · Law · Public Service', tone: 'red' },
]

export const reasons = [
  { icon: 'users', title: 'Experienced faculty', text: 'Subject experts with strong academic and competitive-exam experience.' },
  { icon: 'clipboard', title: 'Weekly assessments', text: 'Regular tests that show exactly where your child stands.' },
  { icon: 'target', title: 'Exam-focused coaching', text: 'Integrated EAPCET, JEE Main, NEET and CA Foundation preparation.' },
  { icon: 'heart', title: 'Personal guidance', text: 'Individual attention based on each student’s strengths and gaps.' },
  { icon: 'chart', title: 'Progress tracking', text: 'Attendance, tests and subject-wise progress, monitored continuously.' },
  { icon: 'phone', title: 'Parent updates', text: 'Clear, regular communication so parents are never in the dark.' },
]

export const steps = [
  { n: '01', title: 'Send an enquiry', text: 'Fill the short form or message us on WhatsApp.' },
  { n: '02', title: 'Visit the campus', text: 'Meet the team, see the classrooms and ask every question.' },
  { n: '03', title: 'Choose a program', text: 'Pick MPC, BiPC, MEC or CEC with personal guidance.' },
  { n: '04', title: 'Begin the journey', text: 'Complete admission and start with a clear study plan.' },
]

// DEMO: sample result highlights. Replace with verified, management-approved records.
export const results = [
  { name: 'Student name', course: 'MPC', year: '2026', note: 'Sample highlight — replace with verified result' },
  { name: 'Student name', course: 'BiPC', year: '2026', note: 'Sample highlight — replace with verified result' },
  { name: 'Student name', course: 'MEC', year: '2026', note: 'Sample highlight — replace with verified result' },
]

// DEMO: sample parent/student voices. Replace with real, permitted testimonials.
export const voices = [
  { quote: 'The weekly tests and regular updates help us understand exactly how our child is progressing.', who: 'Parent of an MPC student' },
  { quote: 'Teachers give time for every doubt. I feel more confident about my exams now.', who: 'BiPC student' },
  { quote: 'A disciplined and caring environment, with clear academic direction at every step.', who: 'Parent of an MEC student' },
]

export const leaders = [
  { name: 'Sri Shekar Reddy', role: 'Correspondent', crop: '0% 0%' },
  { name: 'Smt. Swetha Reddy', role: 'Principal', crop: '33.333% 0%' },
]

// Faculty roster. Names are PLACEHOLDERS ("Name to be updated") until the college supplies them.
// `groups` says which program(s) the subject belongs to; `crop` points into the placeholder portrait sheet.
export const facultyList = [
  { subject: 'Mathematics A', groups: ['MPC'], crop: '66.667% 0%' },
  { subject: 'Mathematics B', groups: ['MPC', 'MEC'], crop: '100% 0%' },
  { subject: 'Physics', groups: ['MPC', 'BiPC'], crop: '0% 33.333%' },
  { subject: 'Chemistry', groups: ['MPC', 'BiPC'], crop: '33.333% 33.333%' },
  { subject: 'Botany', groups: ['BiPC'], crop: '66.667% 33.333%' },
  { subject: 'Zoology', groups: ['BiPC'], crop: '100% 33.333%' },
  { subject: 'Commerce', groups: ['MEC', 'CEC'], crop: '0% 66.667%' },
  { subject: 'Economics', groups: ['MEC', 'CEC'], crop: '33.333% 66.667%' },
  { subject: 'Civics', groups: ['CEC'], crop: '66.667% 66.667%' },
  { subject: 'English', groups: ['MPC', 'BiPC', 'MEC', 'CEC'], crop: '100% 66.667%' },
  { subject: 'Sanskrit', groups: ['MPC', 'BiPC', 'MEC', 'CEC'], crop: '0% 100%' },
]

export const gallery = [
  { title: 'Classroom learning', crop: '0% 0%' },
  { title: 'Saturday activities', crop: '50% 0%' },
  { title: 'Campus celebrations', crop: '100% 0%' },
  { title: 'Student interaction', crop: '0% 100%' },
  { title: 'Academic sessions', crop: '50% 100%' },
]

export const faqs = [
  { q: 'Which programs are available?', a: 'MPC (EAPCET + JEE Main), BiPC (NEET), MEC and CEC (CA Foundation).' },
  { q: 'Are there separate learning blocks for girls and boys?', a: 'Yes. Girls and boys study in separate learning blocks, with special care and regular monitoring.' },
  { q: 'How do I apply?', a: 'Submit the enquiry form on this page or message us on WhatsApp. Our admissions team will contact you.' },
  { q: 'What about fees and seat availability?', a: 'Our admissions team shares the latest fee and seat details directly. Call or WhatsApp us to confirm.' },
  { q: 'Where is the college?', a: 'Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla, Telangana.' },
]
