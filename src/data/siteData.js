// All public-website content lives here. Only add facts the college has confirmed.

export const img = (name, small = false) => `/images/college/${name}${small ? '-sm' : ''}.webp`

export const contact = {
  phoneDisplay: '+91 90525 34757',
  phoneLink: '+919052534757',
  whatsapp: '919052534757',
  address: 'Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla, Telangana',
  hours: 'Mon–Sat · 9 AM–6 PM',
  mapUrl: 'https://maps.google.com/?q=Sri+Chaitanya+Junior+College+Korutla',
}

export const nav = [
  ['Home', '/'], ['About', '/about'], ['Courses', '/courses'], ['Faculty', '/faculty'], ['Results', '/results'],
  ['Photos', '/gallery'], ['Videos', '/videos'], ['Contact', '/contact'],
]

// ---------------------------------------------------------------------------
// VIDEOS: to add a video, fill `src` with either
//   a YouTube link  (https://youtu.be/XXXX  or  https://www.youtube.com/watch?v=XXXX)
//   or a file path  (put the file in public/videos/ and write '/videos/tour.mp4')
// An empty `src` shows a "coming soon" box with the poster photo.
export const videos = {
  tour: { title: 'Campus tour', hint: 'Gate, reception, classrooms and corridors', poster: 'building', src: '' },
  principal: { title: 'Principal’s message', hint: 'A short welcome to parents and students', poster: 'principal', src: '' },
  correspondent: { title: 'Correspondent’s message', hint: 'Vision of the college', poster: 'correspondent', src: '' },
  classroom: { title: 'Inside our classrooms', hint: 'Real teaching in progress', poster: 'class-teaching', src: '' },
  results: { title: 'Result celebrations', hint: 'Our toppers and their parents', poster: 'reception', src: '' },
  parents: { title: 'Parents speak', hint: 'What families say about the college', poster: 'entrance', src: '' },
}

export const facts = [
  { value: '2019', label: 'Established in Korutla' },
  { value: '4', label: 'Groups: MPC · BiPC · MEC · CEC' },
  { value: 'Govt.', label: 'Recognised by Government of Telangana' },
  { value: '36230', label: 'College code' },
]

export const programs = [
  { code: 'MPC', title: 'Engineering & Technology', tracks: ['IIT-JEE Advanced', 'IIT-JEE Mains', 'EAPCET'], subjects: ['Mathematics', 'Physics', 'Chemistry'], photo: 'class-boys-2', tone: 'blue' },
  { code: 'BiPC', title: 'Medical & Life Sciences', tracks: ['NEET', 'EAPCET'], subjects: ['Botany', 'Zoology', 'Physics', 'Chemistry'], photo: 'class-girls-1', tone: 'green' },
  { code: 'MEC', title: 'Commerce & Finance', tracks: ['CA Foundation'], subjects: ['Mathematics', 'Economics', 'Commerce'], photo: 'class-boys-4', tone: 'gold' },
  { code: 'CEC', title: 'Commerce & Civics', tracks: ['CA Foundation'], subjects: ['Civics', 'Economics', 'Commerce'], photo: 'class-girls-2', tone: 'red' },
]
export const languages = ['English', 'Sanskrit']

export const reasons = [
  { icon: 'users', title: 'Experienced faculty', text: 'Subject teachers who guide students in class and clear doubts.' },
  { icon: 'clipboard', title: 'Weekly assessments', text: 'Regular tests that show exactly where your child stands.' },
  { icon: 'target', title: 'Exam-focused coaching', text: 'IIT-JEE, EAPCET, NEET and CA Foundation preparation.' },
  { icon: 'heart', title: 'Personal guidance', text: 'Attention based on each student’s strengths and gaps.' },
  { icon: 'chart', title: 'Progress tracking', text: 'Attendance and test progress, followed continuously.' },
  { icon: 'phone', title: 'Parent updates', text: 'Clear communication so parents are never in the dark.' },
]

// 2025 Intermediate results as shown on the college's own banner (published with the college's approval).
export const toppers = [
  { marks: '992', group: 'MPC', name: 'Uppu Akhila' },
  { marks: '980', group: 'BiPC', name: 'Bandi Srisharanya' },
  { marks: '970', group: 'MEC', name: 'Chiluka Harshini' },
  { marks: '966', group: 'CEC', name: 'P. Saikumar' },
]

export const leaders = [
  { name: 'Sri Shekar Reddy', role: 'Correspondent', photo: 'correspondent', message: 'We aim to provide focused education that prepares students for responsible and successful futures.' },
  { name: 'Smt. Swetha Reddy', role: 'Principal', photo: 'principal', message: 'Every student receives guidance, encouragement and a clear path toward academic confidence.' },
]

export const photos = [
  { name: 'building', title: 'Our college building', cat: 'Campus' },
  { name: 'entrance', title: 'Main entrance', cat: 'Campus' },
  { name: 'gate', title: 'Entry gate', cat: 'Campus' },
  { name: 'reception', title: 'Reception and office', cat: 'Campus' },
  { name: 'office', title: 'Admissions desk', cat: 'Campus' },
  { name: 'corridor', title: 'Classroom corridor', cat: 'Campus' },
  { name: 'corridor-2', title: 'Open corridor', cat: 'Campus' },
  { name: 'stairs', title: 'Staircase', cat: 'Campus' },
  { name: 'class-teaching', title: 'Teaching in progress', cat: 'Classrooms' },
  { name: 'class-boys-1', title: 'Boys’ classroom', cat: 'Classrooms' },
  { name: 'class-boys-2', title: 'Test session', cat: 'Classrooms' },
  { name: 'class-boys-3', title: 'Supervised practice', cat: 'Classrooms' },
  { name: 'class-boys-4', title: 'Study hour', cat: 'Classrooms' },
  { name: 'class-boys-5', title: 'Class in session', cat: 'Classrooms' },
  { name: 'class-girls-1', title: 'Girls’ classroom', cat: 'Girls block' },
  { name: 'class-girls-2', title: 'Girls’ test session', cat: 'Girls block' },
  { name: 'class-girls-3', title: 'Focused study', cat: 'Girls block' },
  { name: 'class-girls-4', title: 'Guided practice', cat: 'Girls block' },
]

export const steps = [
  { n: '01', title: 'Fill the admission form', text: 'It opens WhatsApp with your details. Press send.' },
  { n: '02', title: 'We call you', text: 'The admissions team answers your questions.' },
  { n: '03', title: 'Visit the campus', text: 'See the classrooms and meet the team.' },
  { n: '04', title: 'Join', text: 'Choose your group and complete admission.' },
]

export const faqs = [
  { q: 'Which groups are available?', a: 'MPC (IIT-JEE / EAPCET), BiPC (NEET / EAPCET), MEC and CEC (CA Foundation).' },
  { q: 'Are there separate classes for girls and boys?', a: 'Yes. Girls and boys study in separate classrooms with regular monitoring.' },
  { q: 'How do I apply?', a: 'Fill the admission form on this website. Your details open in WhatsApp; press send and our team will contact you.' },
  { q: 'What about fees and seats?', a: 'Call or WhatsApp the admissions team for the latest fee and seat details.' },
  { q: 'Where is the college?', a: 'Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla, Telangana.' },
]
