// All public-website content lives here. Only add facts the college has confirmed.

// A built-in photo is known by name; a photo uploaded in /studio is a full address.
export const img = (name, small = false) => /^(\/|https?:)/.test(name || '') ? name : `/images/college/${name || 'building'}${small ? '-sm' : ''}.webp`

export const contact = {
  phoneDisplay: '+91 90525 34757',
  phoneLink: '+919052534757',
  whatsapp: '919052534757',
  address: 'Opp. Indian Oil Petrol Pump, Chinnathota Wada, Korutla – 505 326, Telangana',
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
}

// HOME PAGE BACKGROUND VIDEO: put a silent MP4 in public/videos/ and write '/videos/hero.mp4' here.
// While it is empty, the home page slowly changes between the photos in `heroPhotos`.
export const heroVideo = ''
export const heroPhotos = ['building', 'class-girls-1', 'class-boys-2', 'entrance']

// INSTAGRAM REELS (vertical videos): paste each reel link in `url`,
// for example 'https://www.instagram.com/reel/XXXXXXXX/'
export const reels = [
  { title: 'Visit SCJC Korutla', poster: 'building', url: 'https://www.instagram.com/reel/DXgyKnAEnzG/' },
  { title: 'Girls’ classroom', poster: 'class-girls-3', url: '' },
  { title: 'Boys’ classroom', poster: 'class-boys-2', url: '' },
  { title: 'Principal’s message', poster: 'principal', url: '' },
]

// REVIEW VIDEOS from students and parents (take their permission first).
// `url`: an Instagram reel link, or a file such as '/videos/student-1.mp4'
export const studentReviews = [
  { title: 'Student review 1', poster: 'class-girls-2', url: 'https://www.instagram.com/reel/DUdLovsiU5m/' },
  { title: 'Student review 2 · Hindi', poster: 'class-boys-3', url: 'https://www.instagram.com/reel/DVRFGVuCWnU/' },
  { title: 'Student review 3', poster: 'class-girls-4', url: 'https://www.instagram.com/reel/DU8HJbHiRIY/' },
  { title: 'Student review 4', poster: 'class-boys-4', url: 'https://www.instagram.com/reel/DVdryFniRyA/' },
]
export const parentReviews = [
  { title: 'Parent review 1', poster: 'reception', url: '' },
  { title: 'Parent review 2', poster: 'entrance', url: '' },
  { title: 'Parent review 3', poster: 'office', url: '' },
  { title: 'Parent review 4', poster: 'gate', url: '' },
]

export const spaces = [
  { who: 'Girls', title: 'Girls’ classrooms', photo: 'class-girls-1', tone: 'girls', points: ['Separate classrooms for girls', 'A safe, caring place to study', 'Weekly tests and regular monitoring'] },
  { who: 'Boys', title: 'Boys’ classrooms', photo: 'class-boys-2', tone: 'boys', points: ['Separate classrooms for boys', 'A disciplined, focused place to study', 'Weekly tests and regular monitoring'] },
]

export const facts = [
  { value: '2019', label: 'Established in Korutla', short: 'Since' },
  { value: '4', label: 'Groups: MPC · BiPC · CEC · MEC', short: 'Groups' },
  { value: 'Govt.', label: 'Recognised by Government of Telangana', short: 'Recognised' },
  { value: '36230', label: 'College code', short: 'College code' },
]

export const programs = [
  { code: 'MPC', title: 'Engineering & Technology', tracks: ['IIT-JEE Advanced', 'IIT-JEE Mains', 'EAPCET'], subjects: ['Mathematics', 'Physics', 'Chemistry'], photo: 'class-boys-2', girls: 'class-girls-1', boys: 'class-boys-2', tone: 'blue' },
  { code: 'BiPC', title: 'Medical & Life Sciences', tracks: ['NEET', 'EAPCET'], subjects: ['Botany', 'Zoology', 'Physics', 'Chemistry'], photo: 'class-boys-4', girls: 'class-girls-2', boys: 'class-boys-4', tone: 'green' },
  { code: 'CEC', title: 'Commerce & Civics', tracks: ['CA Foundation'], subjects: ['Civics', 'Economics', 'Commerce'], photo: 'class-boys-3', girls: 'class-girls-4', boys: 'class-boys-3', tone: 'red' },
  { code: 'MEC', title: 'Commerce & Finance', tracks: ['CA Foundation'], subjects: ['Mathematics', 'Economics', 'Commerce'], photo: 'class-boys-1', girls: 'class-girls-3', boys: 'class-boys-1', tone: 'gold' },
]
export const languages = ['English', 'Sanskrit or Arabic (second language)']

export const reasons = [
  { icon: 'users', title: 'Experienced faculty', text: 'Subject teachers who guide students in class and clear doubts.' },
  { icon: 'clipboard', title: 'Weekly assessments', text: 'Regular tests that show exactly where your child stands.' },
  { icon: 'target', title: 'Exam-focused coaching', text: 'IIT-JEE, EAPCET, NEET and CA Foundation preparation.' },
  { icon: 'heart', title: 'Personal guidance', text: 'Attention based on each student’s strengths and gaps.' },
  { icon: 'chart', title: 'Progress tracking', text: 'Attendance and test progress, followed continuously.' },
  { icon: 'phone', title: 'Parent updates', text: 'Clear communication so parents are never in the dark.' },
]

// 2025 Intermediate results as shown on the college's own banner (published with the college's approval).
// Topper photo: put it in public/images/toppers/ and write e.g. photo: '/images/toppers/akhila.jpg'
export const toppers = [
  { marks: '992', group: 'MPC', name: 'Uppu Akhila', photo: '' },
  { marks: '980', group: 'BiPC', name: 'Bandi Srisharanya', photo: '' },
  { marks: '966', group: 'CEC', name: 'P. Saikumar', photo: '' },
  { marks: '970', group: 'MEC', name: 'Chiluka Harshini', photo: '' },
]

export const leaders = [
  { name: 'Sri Shekar Reddy', role: 'Correspondent', photo: 'correspondent', message: 'We aim to provide focused education that prepares students for responsible and successful futures.' },
  { name: 'Smt. Swetha Reddy', role: 'Principal', photo: 'principal', message: 'Every student receives guidance, encouragement and a clear path toward academic confidence.' },
]

// FACULTY: one entry per teacher. Fill `name`, `qualification` (for example 'M.Sc, B.Ed') and `experience` (for example '8 years'), and put the photo in public/images/faculty/
// (for example photo: '/images/faculty/ramesh.jpg'). Add more entries for more teachers.
export const faculty = [
  { subject: 'Mathematics', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'MEC'] },
  { subject: 'Physics', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'BiPC'] },
  { subject: 'Chemistry', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'BiPC'] },
  { subject: 'Botany', name: '', qualification: '', experience: '', photo: '', groups: ['BiPC'] },
  { subject: 'Zoology', name: '', qualification: '', experience: '', photo: '', groups: ['BiPC'] },
  { subject: 'Economics', name: '', qualification: '', experience: '', photo: '', groups: ['CEC', 'MEC'] },
  { subject: 'Commerce', name: '', qualification: '', experience: '', photo: '', groups: ['CEC', 'MEC'] },
  { subject: 'Civics', name: '', qualification: '', experience: '', photo: '', groups: ['CEC'] },
  { subject: 'English', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'BiPC', 'MEC', 'CEC'] },
  { subject: 'Sanskrit', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'BiPC', 'MEC', 'CEC'] },
  { subject: 'Arabic', name: '', qualification: '', experience: '', photo: '', groups: ['MPC', 'BiPC', 'MEC', 'CEC'] },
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
  { name: 'class-boys-1', title: 'Boys’ classroom', cat: 'Boys' },
  { name: 'class-boys-2', title: 'Test session', cat: 'Boys' },
  { name: 'class-boys-3', title: 'Supervised practice', cat: 'Boys' },
  { name: 'class-boys-4', title: 'Study hour', cat: 'Boys' },
  { name: 'class-boys-5', title: 'Class in session', cat: 'Boys' },
  { name: 'class-girls-1', title: 'Girls’ classroom', cat: 'Girls' },
  { name: 'class-girls-2', title: 'Girls’ test session', cat: 'Girls' },
  { name: 'class-girls-3', title: 'Focused study', cat: 'Girls' },
  { name: 'class-girls-4', title: 'Guided practice', cat: 'Girls' },
]

export const steps = [
  { n: '01', title: 'Fill the admission form', text: 'It opens WhatsApp with your details. Press send.' },
  { n: '02', title: 'We call you', text: 'The admissions team answers your questions.' },
  { n: '03', title: 'Visit the campus', text: 'See the classrooms and meet the team.' },
  { n: '04', title: 'Join', text: 'Choose your group and complete admission.' },
]

export const faqs = [
  { q: 'Which groups are available?', a: 'MPC (IIT-JEE / EAPCET), BiPC (NEET / EAPCET), CEC and MEC (CA Foundation).' },
  { q: 'Are there separate classes for girls and boys?', a: 'Yes. Girls and boys study in separate classrooms with regular monitoring.' },
  { q: 'How do I apply?', a: 'Fill the admission form on this website. Your details open in WhatsApp; press send and our team will contact you.' },
  { q: 'What about fees and seats?', a: 'Call or WhatsApp the admissions team for the latest fee and seat details.' },
  { q: 'Where is the college?', a: 'Opp. Indian Oil Petrol Pump, Chinnathota Wada, Korutla – 505 326, Telangana.' },
]
