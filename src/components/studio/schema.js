// What the owner can change. Each section is one screen of the dashboard.
const f = (key, label, type = 'text', extra) => ({ key, label, type, ...extra })
const list = (key, label, item, title, blank, extra) => ({ key, label, type: 'list', item, title, blank, ...extra })
const group = (label, fields) => ({ label, type: 'group', fields })

const head = (key, label, withText = true) => group(label, [
  f(`${key}.eyebrow`, 'Small line above'), f(`${key}.title`, 'Heading'), ...(withText ? [f(`${key}.text`, 'Sentence', 'area')] : []),
])
const hero = (key, label) => group(label, [
  f(`${key}.photo`, 'Top photo', 'photo'), f(`${key}.eyebrow`, 'Small line above'), f(`${key}.title`, 'Heading'), f(`${key}.text`, 'Sentence', 'area'),
])

const videoFields = [f('title', 'Title'), f('hint', 'One line under it'), f('src', 'Video', 'video', { link: 'or paste a YouTube link' }), f('poster', 'Cover photo', 'photo')]
const reelFields = [f('title', 'Title'), f('url', 'Video', 'video', { link: 'or paste an Instagram reel link' }), f('poster', 'Cover photo', 'photo')]
const reelList = (key, label) => list(key, label, reelFields, x => x.title, { title: 'New video', url: '', poster: 'building' })
const videoGroup = (key, label) => group(label, videoFields.map(x => ({ ...x, key: `videos.${key}.${x.key}` })))

export const sections = [
  {
    id: 'hero', label: 'Home top & video', hint: 'Big video, photos, headline',
    fields: [
      f('heroVideo', 'Home page video (16:9, sideways)', 'video', { help: 'While this is empty, the photos below change one by one.' }),
      f('heroPhotos', 'Home page photos', 'photos'),
      f('text.home.badge', 'Badge line', 'text', { help: '{year} shows the admission year.' }),
      f('text.home.titleStart', 'Headline: first words'),
      f('text.home.titleHighlight', 'Headline: coloured words'),
      f('text.home.titleEnd', 'Headline: last words'),
      f('text.home.telugu', 'Telugu line', 'area'),
      f('text.home.sub', 'Sentence under it', 'area'),
      f('text.home.separate', 'Girls/Boys label'),
      f('text.home.ticks', 'Ticked points (one per line)', 'lines'),
    ],
  },
  {
    id: 'contact', label: 'Admission year & numbers', hint: 'Year, phone, WhatsApp, address, links',
    fields: [
      f('admissionYear', 'Admission year'),
      f('contact.phoneDisplay', 'Phone number', 'text', { input: 'tel' }),
      f('contact.whatsapp', 'WhatsApp number (with 91)', 'text', { input: 'tel' }),
      f('contact.enquiry', 'Admission form goes to (WhatsApp with 91)', 'text', { input: 'tel', help: 'For example Madam’s number. Empty means the WhatsApp number above.' }),
      f('contact.address', 'Address', 'area'),
      f('contact.hours', 'Office hours'),
      f('contact.mapUrl', 'Google Maps link'),
      f('social.instagram', 'College Instagram link'),
      f('social.facebook', 'College Facebook link'),
      f('social.youtube', 'College YouTube link'),
    ],
  },
  {
    id: 'toppers', label: 'Toppers', hint: 'Name, group, marks, photo',
    fields: [
      list('toppers', 'Toppers', [f('photo', 'Photo', 'photo'), f('name', 'Name'), f('group', 'Group'), f('marks', 'Marks')],
        x => [x.name, x.group, x.marks].filter(Boolean).join(' · '), { photo: '', name: '', group: 'MPC', marks: '' }),
      head('text.home.toppers', 'Heading on home page'),
      hero('text.results.hero', 'Top of Results page'),
    ],
  },
  {
    id: 'faculty', label: 'Faculty', hint: 'Photo, name, subject, experience',
    fields: [
      list('faculty', 'Teachers', [
        f('photo', 'Photo', 'photo'), f('name', 'Name'), f('designation', 'Designation'), f('subject', 'Subject'),
        f('qualification', 'Qualification'), f('experience', 'Experience'), f('groups', 'Teaches', 'groups'),
      ], x => [x.subject, x.name].filter(Boolean).join(' · '), { photo: '', name: '', designation: '', subject: '', qualification: '', experience: '', groups: [] }),
    ],
  },
  {
    id: 'leaders', label: 'Correspondent & Principal', hint: 'Photo, name, message',
    fields: [list('leaders', 'Leaders', [f('photo', 'Photo', 'photo'), f('name', 'Name'), f('role', 'Designation'), f('message', 'Message', 'area')],
      x => [x.role, x.name].filter(Boolean).join(' · '), { photo: '', name: '', role: '', message: '' })],
  },
  {
    id: 'photos', label: 'College photos', hint: 'Gallery and page photos',
    fields: [
      list('photos', 'Gallery (top one shows first)', [
        f('title', 'Title (for example: Wonderla trip)'), f('cat', 'Section (Campus, Trips, Girls, Boys…)'), f('name', 'Cover photo', 'photo'),
        f('more', 'More photos of the same event', 'photos', { help: 'Tapping the cover on the website opens all of these.' }),
      ], x => [x.title || 'Photo', x.more?.length ? `${x.more.length + 1} photos` : ''].filter(Boolean).join(' · '), { name: '', title: '', cat: 'Campus', more: [] }, { bulk: url => ({ name: url, title: '', cat: 'Campus', more: [] }), thumb: 'name', newFirst: true }),
      f('homePhotos', 'Photos on Home page', 'photos'),
      f('aboutPhotos', 'Photos on About page', 'photos'),
      f('facultyPhotos', 'Photos on Faculty page', 'photos'),
      f('text.about.photo', 'Big photo on About page', 'photo'),
      f('text.contact.photo', 'Big photo on Contact page', 'photo'),
    ],
  },
  {
    id: 'videos', label: 'Videos & reels', hint: 'Tour, messages, reels, reviews',
    fields: [
      videoGroup('tour', 'Campus tour'), videoGroup('principal', 'Principal’s message'), videoGroup('correspondent', 'Correspondent’s message'),
      videoGroup('classroom', 'Classroom video'), videoGroup('results', 'Results video'),
      reelList('reels', 'Reels'), reelList('studentReviews', 'Student reviews'), reelList('parentReviews', 'Parent reviews'),
      list('videoSections', 'Your own video sections', [f('title', 'Section name'), reelList('reels', 'Videos in this section')], x => x.title || 'New section', { title: '', reels: [] }),
    ],
  },
  {
    id: 'courses', label: 'Courses', hint: 'MPC, BiPC, CEC, MEC',
    fields: [
      list('programs', 'Groups', [
        f('code', 'Short name'), f('title', 'Full title'), f('tracks', 'Coaching (one per line)', 'lines'), f('subjects', 'Subjects (one per line)', 'lines'),
        f('girls', 'Girls photo', 'photo'), f('boys', 'Boys photo', 'photo'), f('tone', 'Colour', 'select', { options: ['blue', 'green', 'red', 'gold'] }),
        f('intro', 'Introduction', 'area'), f('overview', 'What you get (one per line)', 'lines'), f('journey', 'Learning steps (one per line)', 'lines'),
        f('careers', 'Careers (one per line)', 'lines'),
      ], x => x.code || 'New group', { code: '', title: '', tracks: [], subjects: [], photo: '', girls: 'class-girls-1', boys: 'class-boys-1', tone: 'blue', intro: '', overview: [], journey: [], careers: [] }),
      f('languages', 'Languages (one per line)', 'lines'),
      hero('text.courses.hero', 'Top of Courses page'),
    ],
  },
  {
    id: 'syllabus', label: 'Syllabus', hint: 'Chapters for each subject',
    fields: [list('syllabus', 'Subjects', [
      f('name', 'Subject'), f('groups', 'Groups', 'groups'), f('year1', '1st year chapters (one per line)', 'lines'), f('year2', '2nd year chapters (one per line)', 'lines'),
    ], x => x.name || 'New subject', { name: '', groups: [], year1: [], year2: [] })],
  },
  {
    id: 'why', label: 'Girls, boys & why us', hint: 'Number strip, spaces, reasons',
    fields: [
      list('facts', 'Number strip', [f('value', 'Big value'), f('label', 'Full label'), f('short', 'Short label (phone)')], x => `${x.value} · ${x.short}`, { value: '', label: '', short: '' }),
      list('spaces', 'Girls & boys cards', [f('who', 'Girls / Boys'), f('title', 'Title'), f('photo', 'Photo', 'photo'), f('tone', 'Colour', 'select', { options: ['girls', 'boys'] }), f('points', 'Points (one per line)', 'lines')],
        x => x.title, { who: '', title: '', photo: '', tone: 'girls', points: [] }),
      list('reasons', 'Why parents choose us', [f('title', 'Title'), f('text', 'Sentence', 'area'), f('icon', 'Icon', 'select', { options: ['users', 'clipboard', 'target', 'heart', 'chart', 'phone'] })],
        x => x.title, { title: '', text: '', icon: 'users' }),
    ],
  },
  {
    id: 'admission', label: 'Admission steps & questions', hint: 'Steps and FAQ',
    fields: [
      list('steps', 'Steps', [f('n', 'Number'), f('title', 'Title'), f('text', 'Sentence', 'area')], x => `${x.n} ${x.title}`, { n: '', title: '', text: '' }),
      list('faqs', 'Questions', [f('q', 'Question'), f('a', 'Answer', 'area')], x => x.q || 'New question', { q: '', a: '' }),
    ],
  },
  {
    id: 'pages', label: 'Page headings', hint: 'Every other title and sentence',
    fields: [
      head('text.home.spaces', 'Home: girls & boys'), head('text.home.courses', 'Home: courses'), head('text.home.about', 'Home: about'),
      head('text.home.why', 'Home: why us'), head('text.home.faculty', 'Home: management & faculty', false), head('text.home.photos', 'Home: photos', false),
      head('text.home.videos', 'Home: videos'),
      group('Admissions banner', [f('text.banner.title', 'Heading'), f('text.banner.text', 'Sentence', 'area')]),
      hero('text.about.hero', 'Top of About page'), head('text.about.who', 'About: who we are'), f('text.about.whoMore', 'About: second paragraph', 'area'),
      head('text.about.video', 'About: video', false), head('text.about.leaders', 'About: leaders', false), head('text.about.approach', 'About: approach', false),
      head('text.about.facilities', 'About: facilities', false),
      hero('text.faculty.hero', 'Top of Faculty page'), head('text.faculty.leaders', 'Faculty: leaders', false), head('text.faculty.all', 'Faculty: all teachers'),
      head('text.faculty.inClass', 'Faculty: in class', false),
      head('text.results.prepare', 'Results: how we prepare'),
      hero('text.gallery.hero', 'Top of Photos page'), hero('text.videos.hero', 'Top of Videos page'),
      hero('text.admissions.hero', 'Top of Admission form page'), f('text.admissions.stepsTitle', 'Steps heading'), head('text.admissions.faq', 'Admissions: questions', false),
      hero('text.contact.hero', 'Top of Contact page'), head('text.contact.visit', 'Contact: visit us', false),
      group('Footer', [f('text.footer.about', 'About the college', 'area')]),
    ],
  },
  {
    id: 'brand', label: 'Logo, name & developer card', hint: 'Header name, logo, your card',
    fields: [
      f('logo', 'Logo', 'photo', { keepPng: true }), f('text.brand.name', 'College name (red)'), f('text.brand.line', 'Second line'), f('text.brand.town', 'Town badge'),
      group('Your developer card', [
        f('developer.show', 'Show the card', 'select', { options: ['yes', 'no'] }), f('developer.name', 'Name'), f('developer.initials', 'Letters in the circle'),
        f('developer.roles', 'Roles', 'area'), f('developer.bio', 'About you', 'area'), f('developer.skills', 'Skills (one per line)', 'lines'),
        f('developer.instagram', 'Instagram link'), f('developer.whatsapp', 'WhatsApp (with 91)', 'text', { input: 'tel' }),
        f('developer.facebook', 'Facebook link'), f('developer.email', 'Email', 'text', { input: 'email' }),
      ]),
    ],
  },
]
