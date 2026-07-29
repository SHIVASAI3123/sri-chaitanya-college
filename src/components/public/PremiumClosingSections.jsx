import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Clock3, Download, GraduationCap, MapPin, MessageCircle, Phone, Star, Trophy } from 'lucide-react'

const faculty = [
  {name:'Smt. Swetha Reddy',subject:'Academic Leadership',experience:'15+ Years',qualification:'M.Sc · B.Ed',image:'/images/faculty-1.svg',quote:'Every student deserves to be seen, guided and challenged with care.'},
  {name:'Sri Shekar Reddy',subject:'Institutional Leadership',experience:'18+ Years',qualification:'M.A · B.Ed',image:'/images/faculty-2.svg',quote:'Discipline and encouragement build confidence that lasts beyond college.'},
  {name:'Senior Mathematics Faculty',subject:'Mathematics',experience:'12+ Years',qualification:'M.Sc Mathematics',image:'/images/faculty-3.svg',quote:'Clear concepts turn difficult problems into achievable goals.'},
  {name:'Senior Science Faculty',subject:'Physics & Chemistry',experience:'10+ Years',qualification:'M.Sc · B.Ed',image:'/images/faculty-4.svg',quote:'Curiosity becomes excellence through consistent practice.'},
]
const rankers = [
  {name:'Harika',course:'MPC',achievement:'Outstanding Performance',image:'/images/faculty-5.svg'},
  {name:'Aadhya',course:'BiPC',achievement:'Academic Excellence',image:'/images/faculty-6.svg'},
  {name:'Rahul',course:'MEC',achievement:'Consistent Top Performer',image:'/images/faculty-3.svg'},
]
const stories = [
  {name:'Harika',course:'MPC',achievement:'Top academic performer',story:'Weekly reviews helped me understand where to improve and approach every examination with a clear plan.',parent:'The mentoring gave her focus, confidence and a dependable routine.',image:'/images/faculty-5.svg'},
  {name:'Aadhya',course:'BiPC',achievement:'Future medical aspirant',story:'My teachers made complex topics approachable and always found time for individual doubts.',parent:'We value the regular updates and the personal attention she receives.',image:'/images/faculty-6.svg'},
  {name:'Rahul',course:'MEC',achievement:'Commerce excellence',story:'The structured environment helped me become more disciplined and ambitious about my future.',parent:'His progress has been visible both academically and personally.',image:'/images/faculty-3.svg'},
]
const life = [
  ['Academic Excellence','Focused classrooms and purposeful weekly assessments.','/images/gallery-1.svg'],
  ['Sports','Confidence, teamwork and healthy competition.','/images/gallery-2.svg'],
  ['Cultural Activities','A stage for expression, creativity and belonging.','/images/gallery-3.svg'],
  ['Seminars','Ideas and guidance beyond the prescribed syllabus.','/images/gallery-4.svg'],
  ['Laboratories','Learning through observation, practice and discovery.','/images/gallery-5.svg'],
  ['Campus Events','Shared moments that shape the college experience.','/images/gallery-6.svg'],
]
const reveal = {initial:{opacity:0,y:35},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.16},transition:{duration:.7,ease:[.22,1,.36,1]}}

function Count({value,suffix=''}) {
  const [count,setCount]=useState(0)
  const ref=useRef(null), visible=useInView(ref,{once:true,amount:.6}), reduce=useReducedMotion()
  useEffect(()=>{if(!visible||reduce)return;let frame;const start=performance.now();const tick=t=>{setCount(Math.min(value,Math.round(value*Math.min(1,(t-start)/1100))));if(t-start<1100)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[value,visible,reduce])
  return <span ref={ref}>{(reduce&&visible?value:count).toLocaleString('en-IN')}{suffix}</span>
}

export default function PremiumClosingSections() {
  const [story,setStory]=useState(0)
  const [paused,setPaused]=useState(false)
  const [sent,setSent]=useState(false)
  const reduceMotion=useReducedMotion()
  useEffect(()=>{if(paused||reduceMotion)return;const timer=setInterval(()=>setStory(x=>(x+1)%stories.length),6500);return()=>clearInterval(timer)},[paused,reduceMotion])
  return <>
    <section className="educators" id="faculty"><div className="closing-shell">
      <motion.div className="closing-heading" {...reveal}><span>Our guiding team</span><h2>Meet the educators<br/><em>behind every success story.</em></h2></motion.div>
      <motion.article className="faculty-feature" {...reveal}><div className="faculty-feature-image"><img src={faculty[0].image} alt={faculty[0].name}/><span>Principal · Korutla Campus</span></div><div><GraduationCap/><small>{faculty[0].subject}</small><h3>{faculty[0].name}</h3><p>“{faculty[0].quote}”</p><div><span>{faculty[0].experience}</span><span>{faculty[0].qualification}</span></div></div></motion.article>
      <div className="faculty-rail">{faculty.slice(1).map((f,i)=><motion.article key={f.name} {...reveal} transition={{...reveal.transition,delay:i*.08}}><div><img src={f.image} alt={f.name}/><span>{f.experience}</span></div><small>{f.subject}</small><h3>{f.name}</h3><b>{f.qualification}</b><p>“{f.quote}”</p></motion.article>)}</div>
    </div></section>

    <section className="results-lab" id="results"><div className="closing-shell results-layout">
      <motion.div className="results-metrics" {...reveal}><span>Academic results</span><h2>Consistent results.<br/><em>Driven by excellence.</em></h2><div className="metric-hero"><b><Count value={5000} suffix="+"/></b><small>Students Guided</small></div><div className="metric-list">{['100% Dedicated Faculty','Weekly Tests','Personal Mentoring','Competitive Coaching'].map((x,i)=><div key={x}><small>0{i+1}</small><b>{x}</b><Check/></div>)}</div></motion.div>
      <motion.div className="ranker-stage" initial={{opacity:0,x:45}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.8}}><div className="ranker-title"><span>Top performers</span><Trophy/></div>{rankers.map((r,i)=><article key={r.name} className={i===0?'featured':''}><span>0{i+1}</span><img src={r.image} alt={r.name}/><div><small>{r.course}</small><h3>{r.name}</h3><p>{r.achievement}</p></div><ArrowRight/></article>)}</motion.div>
    </div></section>

    <section className="success-stories"><div className="closing-shell">
      <div className="story-slider-head"><div><span>Student success stories</span><h2>Progress, told personally.</h2></div><div><button onClick={()=>{setPaused(true);setStory((story+2)%3)}} aria-label="Previous story"><ChevronLeft/></button><b aria-live="polite">0{story+1} / 03</b><button onClick={()=>{setPaused(true);setStory((story+1)%3)}} aria-label="Next story"><ChevronRight/></button></div></div>
      <motion.article className="success-slide" key={story} initial={{opacity:0,x:reduceMotion?0:30,filter:reduceMotion?'none':'blur(8px)'}} animate={{opacity:1,x:0,filter:'blur(0px)'}} drag={reduceMotion?false:'x'} dragConstraints={{left:0,right:0}} onPointerDown={()=>setPaused(true)} onFocus={()=>setPaused(true)} onDragEnd={(_,info)=>Math.abs(info.offset.x)>70&&setStory((story+(info.offset.x<0?1:2))%3)}><div className="success-portrait"><img loading="lazy" src={stories[story].image} alt={stories[story].name}/><span>{stories[story].achievement}</span></div><div className="success-copy"><small>{stories[story].course} · Student Story</small><h3>“{stories[story].story}”</h3><b>{stories[story].name}</b><blockquote><span>Parent feedback</span>{stories[story].parent}</blockquote></div></motion.article>
    </div></section>

    <section className="parent-voices"><div className="closing-shell"><motion.div className="parent-editorial" {...reveal}><div><span>What parents say</span><h2>Trusted by<br/>students & parents.</h2><div className="five-stars">{[1,2,3,4,5].map(x=><Star key={x}/>)}</div></div><blockquote>“The college combines discipline with genuine care. We are kept informed, our child feels supported, and the academic direction is always clear.”<footer>Parent of an MPC student</footer></blockquote></motion.div><div className="review-row">{['Consistent communication','Personal academic care','A disciplined environment'].map((x,i)=><motion.article key={x} {...reveal} transition={{...reveal.transition,delay:i*.08}}><div className="review-avatar">P{i+1}</div><div className="review-stars">{[1,2,3,4,5].map(n=><Star key={n}/>)}</div><h3>{x}</h3><p>“We can see steady progress and greater confidence in our child.”</p><small>Verified parent · {['MPC','BiPC','MEC'][i]}</small></motion.article>)}</div></div></section>

    <section className="life-magazine" id="gallery"><div className="closing-shell"><div className="magazine-heading"><span>Life at Sri Chaitanya</span><h2>Learning has many dimensions.</h2></div><div className="magazine-grid">{life.map((x,i)=><motion.article key={x[0]} className={`magazine-item item-${i+1}`} initial={{opacity:0,scale:.96}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}><img src={x[2]} alt={x[0]}/><div><small>0{i+1}</small><h3>{x[0]}</h3><p>{x[1]}</p><a href="#contact">Read more <ArrowRight/></a></div></motion.article>)}</div></div></section>

    <section className="admission-cta"><div className="cta-orb one"/><div className="cta-orb two"/><motion.div className="closing-shell cta-inner" {...reveal}><span>Admissions Open</span><h2>2026–2027</h2><p>Take the first step towards a successful academic future with Sri Chaitanya Junior College, Korutla.</p><div><a href="#contact">Apply Now <ArrowRight/></a><a href="#contact">Book Campus Visit</a><a href="tel:+919052534757"><Phone/> Call Admissions</a><button><Download/> Download Brochure</button></div></motion.div></section>

    <section className="premium-contact" id="contact"><div className="closing-shell contact-premium-grid"><motion.a className="contact-map" href="https://maps.google.com/?q=Sri+Chaitanya+Junior+College+Korutla" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><div><MapPin/><span>Korutla Campus</span><h2>Come experience<br/>the difference.</h2><p>Chinnathotawada, Opposite Indian Oil Petrol Bunk, Korutla</p><b>Open in Google Maps <ArrowRight/></b></div></motion.a><motion.div className="contact-panel" initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><span>Quick contact</span><h2>Let’s talk about your child’s future.</h2><div className="contact-facts"><a href="tel:+919052534757"><Phone/><b>+91 90525 34757</b></a><a href="https://wa.me/919052534757"><MessageCircle/><b>WhatsApp Admissions</b></a><span><Clock3/><b>Mon–Sat · 9 AM–6 PM</b></span></div><form onSubmit={e=>{e.preventDefault();setSent(true);e.currentTarget.reset()}}><input required placeholder="Name"/><input required inputMode="tel" placeholder="Phone"/><select required defaultValue=""><option value="" disabled>Course interested</option><option>MPC</option><option>BiPC</option><option>MEC</option><option>CEC</option></select><textarea required placeholder="Message"/><button>{sent?'Enquiry sent ✓':'Submit enquiry'} <ArrowRight/></button></form></motion.div></div></section>

    <footer className="signature-footer"><div className="closing-shell footer-premium-grid"><div className="footer-story"><a href="#home"><span>SC</span><b>SCJC<small>Sri Chaitanya · Korutla</small></b></a><p>A focused, caring and disciplined environment where students gain the confidence to aim higher.</p></div><div><b>Explore</b>{['Home','About','Courses','Results','Gallery','Admissions'].map(x=><a href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}</div><div><b>Programs</b>{['MPC','BiPC','MEC','CEC'].map(x=><a href="#courses" key={x}>{x}</a>)}</div><div><b>Contact</b><a href="tel:+919052534757">+91 90525 34757</a><a href="mailto:admissions@scjc.edu.in">admissions@scjc.edu.in</a><p>Chinnathotawada, Korutla</p><a href="https://wa.me/919052534757">WhatsApp</a></div></div><div className="footer-signoff"><span>© 2026 Sri Chaitanya Junior College</span><div><a href="#">Privacy Policy</a><a href="#">Terms</a><span>Designed with ♥ in Korutla</span></div></div></footer>
  </>
}
