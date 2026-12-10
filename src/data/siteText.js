// Headings and sentences of every page. Editable in /studio. "{year}" becomes the admission year.
const head = (eyebrow, title, text = '') => ({ eyebrow, title, text })
const hero = (photo, eyebrow, title, text = '') => ({ photo, eyebrow, title, text })

export const text = {
  brand: { name: 'Sri Chaitanya', line: 'Junior College', town: 'Korutla' },
  home: {
    badge: 'Admissions open {year}',
    titleStart: 'Your child’s',
    titleHighlight: 'bright future',
    titleEnd: 'starts right here.',
    telugu: 'మీ పిల్లల బంగారు భవిష్యత్తుకు మొదటి అడుగు — శ్రీ చైతన్య, కోరుట్ల',
    sub: 'Sri Chaitanya Junior College, Korutla. MPC · BiPC · CEC · MEC with IIT-JEE, EAPCET, NEET and CA Foundation coaching.',
    separate: 'Separate classrooms',
    ticks: ['Weekly tests', 'Parent updates'],
    spaces: head('Girls & boys study separately', 'Two spaces. Equal care.', 'Separate classrooms for girls and for boys, so every student studies comfortably.'),
    toppers: head('2025 Intermediate results', 'Our toppers.', 'Marks announced by the college for the 2025 results.'),
    courses: head('Our courses', 'Four groups. Clear goals.', 'Open a group to see its subjects, full chapter list and career paths.'),
    about: head('About the college', 'A focused, disciplined place to study.', 'Recognised by the Government of Telangana, our college in Chinnathota Wada, Korutla offers intermediate education with competitive exam coaching, personal guidance and separate classrooms for girls and boys.'),
    why: head('Why parents choose us', 'Everything a student needs, in one place.'),
    faculty: head('Our management', 'The people who lead our college.'),
    photos: head('Campus in photos', 'See the college.'),
    videos: head('Videos', 'Watch our college.', 'Our classrooms, reels, and what students and parents say.'),
  },
  banner: { title: 'Admissions open for {year}', text: 'Fill the form in one minute. Your details come to us on WhatsApp.' },
  about: {
    hero: hero('building', 'About us', 'Sri Chaitanya Junior College, Korutla', 'Intermediate education with discipline, regular tests and personal guidance since 2019.'),
    photo: 'entrance',
    who: head('Who we are', 'Close to home. Serious about results.', 'We are a junior college in Chinnathota Wada, Korutla, recognised by the Government of Telangana (college code 36230).'),
    whoMore: 'Students study MPC, BiPC, CEC or MEC, with IIT-JEE, EAPCET, NEET or CA Foundation coaching, in separate classrooms for girls and boys.',
    video: head('College video', 'Take a look inside.'),
    leaders: head('Leadership', 'Messages from our leaders.'),
    approach: head('Our approach', 'How we support students.'),
    facilities: head('Facilities', 'Around the campus.'),
  },
  courses: { hero: hero('class-boys-2', 'Courses', 'Choose your group', 'MPC, BiPC, CEC and MEC with competitive exam coaching.') },
  faculty: {
    hero: hero('class-teaching', 'Faculty', 'The people who teach and guide', 'Leadership and subject teachers for every group.'),
    leaders: head('Our management', 'Correspondent and Principal.'),
    all: head('All faculty', 'Teachers for every group.', 'Tap a group to see its teachers.'),
    inClass: head('In class', 'Teaching at work.'),
  },
  results: {
    hero: hero('reception', 'Results', '2025 Intermediate toppers', 'Marks announced by the college for the 2025 results.'),
    prepare: head('How we prepare', 'Steady work, all year.', 'Weekly tests, error review, revision before exams and regular updates to parents.'),
  },
  gallery: { hero: hero('entrance', 'Photo gallery', 'Our college in photos') },
  videos: { hero: hero('class-teaching', 'Video gallery', 'Watch our college', 'Campus tour, student and parent reviews, reels and messages.') },
  admissions: {
    hero: hero('office', 'Admissions {year}', 'Admission form', 'Fill your details and send them to the college on WhatsApp.'),
    stepsTitle: 'Four simple steps',
    faq: head('Questions parents ask', 'Quick answers.'),
  },
  contact: { hero: hero('gate', 'Contact', 'Visit or call us'), visit: head('Visit us', 'We are happy to help.'), photo: 'entrance' },
  footer: { about: 'Intermediate college in Korutla, recognised by the Government of Telangana. MPC, BiPC, CEC and MEC, with separate classrooms for girls and boys.' },
}
