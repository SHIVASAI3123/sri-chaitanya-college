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
  {name:'Smt. Swetha Reddy',role:'Principal',subject:'Academic Leadership',image:'/images/faculty-1.svg',message:'At Sri Chaitanya Junior College, we believe every student has the potential to succeed. Through discipline, personal attention, regular guidance and encouragement, we help students build confidence, knowledge and a strong academic foundation.'},
  {name:'Sri Shekar Reddy',role:'Correspondent',subject:'Institutional Leadership',image:'/images/faculty-2.svg',message:'Our vision is to provide quality education in a supportive and disciplined environment where students receive the right guidance to achieve academic success and prepare for a responsible future.'},
  {name:'Senior Lecturer',role:'Faculty',subject:'Mathematics',image:'/images/faculty-3.svg'}, {name:'Senior Lecturer',role:'Faculty',subject:'Physics',image:'/images/faculty-4.svg'}, {name:'Senior Lecturer',role:'Faculty',subject:'Chemistry',image:'/images/faculty-5.svg'}, {name:'Senior Lecturer',role:'Faculty',subject:'Commerce',image:'/images/faculty-6.svg'},
]
export const gallery = [1,2,3,4,5,6].map((n)=>({src:`/images/gallery-${n}.svg`,alt:['Classroom learning','Student activity','Faculty guidance','College event','Academic celebration','Student life'][n-1]}))
