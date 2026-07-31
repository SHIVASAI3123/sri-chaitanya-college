export const college = { name: 'Sri Chaitanya Junior College', city: 'Korutla', phone: '+91 90525 34757', whatsapp: '919052534757', address: 'Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla, Telangana', admissionsYear: '2026–27', established: 2019 }
// Temporary promotional figures. Management should verify these before public launch.
export const stats = [{ value:5000,suffix:'+',label:'Successful Students'},{ value:100,suffix:'%',label:'Pass Results'},{ value:2019,suffix:'',label:'Established'},{ value:1,suffix:'',label:'Experienced Faculty Team'}]
export const courses = [
  {code:'MPC',title:'Mathematics, Physics & Chemistry',text:'A rigorous foundation for engineering, technology and competitive examinations.',tag:'Engineering pathway'},
  {code:'BiPC',title:'Biology, Physics & Chemistry',text:'Focused preparation for medicine, life sciences and allied careers.',tag:'Medical pathway'},
  {code:'MEC',title:'Mathematics, Economics & Commerce',text:'A balanced route into commerce, management and professional courses.',tag:'Commerce pathway'},
  {code:'CEC',title:'Civics, Economics & Commerce',text:'A practical foundation for law, public service and social sciences.',tag:'Civil pathway'},
]
export const faculty = [
  {name:'Smt. Swetha Reddy',role:'Principal',subject:'Academic Leadership',image:'/images/principal/principal.svg',message:'At Sri Chaitanya Junior College, we believe every student has the potential to succeed. Through discipline, personal attention, regular guidance and encouragement, we help students build confidence, knowledge and a strong academic foundation.'},
  {name:'Sri Shekar Reddy',role:'Correspondent',subject:'Institutional Leadership',image:'/images/correspondent/correspondent.svg',message:'Our vision is to provide quality education in a supportive and disciplined environment where students receive the right guidance to achieve academic success and prepare for a responsible future.'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Mathematics A',image:'/images/faculty/maths-a.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Mathematics B',image:'/images/faculty/maths-b.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Physics',image:'/images/faculty/physics.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Chemistry',image:'/images/faculty/chemistry.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Botany',image:'/images/faculty/botany.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Zoology',image:'/images/faculty/zoology.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Commerce',image:'/images/faculty/commerce.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Civics',image:'/images/faculty/civics.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'English',image:'/images/faculty/english.svg'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Sanskrit',image:'/images/faculty/sanskrit.svg'},
]
export const gallery = [1,2,3,4,5,6].map((n)=>({src:`/images/gallery-${n}.svg`,alt:['Classroom learning','Student activity','Faculty guidance','College event','Academic celebration','Student life'][n-1],category:['Classrooms','Activities','Classrooms','Events','Events','Campus'][n-1]}))

// Temporary preview content. Replace with management-approved student records.
export const resultHighlights = [
  { name:'Student Profile A', group:'MPC', year:'2026', note:'Academic excellence highlight' },
  { name:'Student Profile B', group:'BiPC', year:'2026', note:'Consistent performance highlight' },
  { name:'Student Profile C', group:'MEC', year:'2026', note:'Strong progress highlight' },
]

// Temporary testimonials and notices. Replace before the final public launch.
export const testimonials = [
  { category:'Student', name:'Student voice', quote:'The regular assessments and personal guidance helped me study with greater clarity and confidence.' },
  { category:'Parent', name:'Parent voice', quote:'Consistent communication and individual attention make us feel closely connected to academic progress.' },
  { category:'Alumni', name:'Alumni voice', quote:'The disciplined environment helped me build strong habits and prepare confidently for my next step.' },
]
export const publicNotices = [
  { category:'Admissions Update', title:'Admissions open for the 2026–27 academic year', date:'28 July 2026' },
  { category:'Exam Notification', title:'Weekly assessment schedule available', date:'28 July 2026' },
  { category:'College Event', title:'Student academic orientation programme', date:'28 July 2026' },
]
