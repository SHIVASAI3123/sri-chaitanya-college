import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpenCheck, BrainCircuit, BriefcaseBusiness, Check, FlaskConical, GraduationCap, LineChart, MonitorPlay, Target, UserRoundCheck, Users } from 'lucide-react'

const benefits = [
  {icon:Users,title:'Experienced Faculty',text:'Subject experts with strong academic and competitive examination experience.'},
  {icon:BookOpenCheck,title:'Weekly Assessments',text:'Regular tests measure understanding, progress and consistency.'},
  {icon:Target,title:'Competitive Exam Preparation',text:'Structured preparation for EAPCET, JEE Mains, NEET and CA Foundation.'},
  {icon:UserRoundCheck,title:'Individual Student Guidance',text:'Personal attention based on each student’s strengths and improvement areas.'},
  {icon:BriefcaseBusiness,title:'Focused Revision Plans',text:'Planned revision sessions before every important examination.'},
  {icon:LineChart,title:'Performance Tracking',text:'Continuous monitoring of tests, attendance and subject-wise progress.'},
  {icon:MonitorPlay,title:'Parent Communication',text:'Regular academic updates and transparent student progress reports.'},
  {icon:GraduationCap,title:'Modern Learning Environment',text:'A disciplined, supportive and student-focused campus atmosphere.'},
]
const programs = [
  {code:'MPC',icon:LineChart,title:'Mathematics, Physics & Chemistry',focus:'Integrated EAPCET + JEE Main Coaching',subjects:'Mathematics · Physics · Chemistry',highlights:'Weekly problem solving · Exam strategy',careers:'Engineering · Technology · Research',tone:'blue'},
  {code:'BiPC',icon:FlaskConical,title:'Botany, Zoology, Physics & Chemistry',focus:'Integrated NEET Coaching',subjects:'Botany · Zoology · Physics · Chemistry',highlights:'NEET practice · Concept revision',careers:'Medicine · Life Sciences · Pharmacy',tone:'green'},
  {code:'MEC',icon:BrainCircuit,title:'Mathematics, Economics & Commerce',focus:'Integrated CA Foundation Coaching',subjects:'Mathematics · Economics · Commerce',highlights:'Commerce fundamentals · CA preparation',careers:'Chartered Accountancy · Finance · Business',tone:'gold'},
  {code:'CEC',icon:GraduationCap,title:'Civics, Economics & Commerce',focus:'Integrated CA Foundation Coaching',subjects:'Civics · Economics · Commerce',highlights:'Commercial awareness · CA preparation',careers:'Accountancy · Law · Public Service',tone:'red'},
]
const reveal={initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.18},transition:{duration:.65,ease:[.22,1,.36,1]}}

export default function PremiumHomeSections(){
  return <>
    <section className="story-about" id="about"><div className="story-shell">
      <motion.div className="story-visual" {...reveal}><div className="story-image-frame"><img loading="lazy" width="1200" height="1500" src="/images/placeholders/about-mentoring-placeholder.png" alt="Faculty mentor speaking with students at Sri Chaitanya Junior College"/></div><div className="story-number"><span>ESTABLISHED</span><b>2019</b></div><div className="story-chips">{['5000+ Students Guided','Experienced Faculty','Weekly Assessments','Parent Progress Updates'].map(x=><span key={x}><Check/>{x}</span>)}</div></motion.div>
      <motion.div className="story-copy" {...reveal}><span className="story-eyebrow">Our story</span><h2>Building Bright Futures Since 2019</h2><p>Sri Chaitanya Junior College, Korutla, brings disciplined teaching and personal guidance together in one focused learning environment. Regular assessments, thoughtful mentoring and clear parent communication help students move forward with confidence.</p><blockquote>Education becomes meaningful when every student is seen, supported and encouraged to aim higher.</blockquote><div><a className="story-primary" href="#courses">Learn More <ArrowUpRight/></a><a className="story-link" href="#contact">Contact Admissions <ArrowUpRight/></a></div></motion.div>
    </div></section>
    <section className="bento-benefits"><div className="story-shell difference-layout"><motion.div className="bento-heading" {...reveal}><span className="story-eyebrow">The Chaitanya Difference</span><h2>What Makes Chaitanya Different?</h2><p>A focused academic system that combines expert teaching, continuous assessment, competitive exam preparation and personal student guidance.</p><figure className="difference-visual"><img src="/images/placeholders/difference-classroom-placeholder.png" alt="Students learning with experienced faculty at Sri Chaitanya Junior College"/><figcaption>Focused teaching · Personal guidance</figcaption></figure></motion.div><div className="bento-grid">{benefits.map((item,i)=><motion.article className="bento-card" key={item.title} {...reveal} transition={{...reveal.transition,delay:i*.045}}><span className="bento-icon"><item.icon/></span><div><h3>{item.title}</h3><p>{item.text}</p></div></motion.article>)}</div></div></section>
    <section className="program-showcase" id="courses"><div className="story-shell"><motion.div className="program-heading" {...reveal}><div><span className="story-eyebrow">Our programs</span><h2>Four pathways.<br/>One standard of excellence.</h2></div><p>Focused intermediate programs designed to build strong subject foundations and prepare students for ambitious next steps.</p></motion.div><div className="program-grid">{programs.map((p,i)=><motion.article className={`program-card ${p.tone}`} key={p.code} {...reveal} transition={{...reveal.transition,delay:i*.06}}><div className="program-top"><span><p.icon/></span><b>{p.code}</b><small>0{i+1}</small></div><div className="program-body"><span>{p.focus}</span><h3>{p.title}</h3><p>Focused instruction, regular practice and individual academic guidance.</p><small>{p.subjects}</small><ul><li>{p.highlights}</li><li>{p.careers}</li></ul><a href={`/courses/${p.code.toLowerCase()}`}>Explore Program <ArrowUpRight/></a></div></motion.article>)}</div></div></section>
  </>
}
