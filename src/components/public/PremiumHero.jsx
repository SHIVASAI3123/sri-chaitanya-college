import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Check, GraduationCap, Phone, Sparkles, Trophy } from 'lucide-react'

const proof = ['Established 2019','Experienced Faculty','Weekly Assessments','Parent Progress Updates','Focused Mentoring']

export default function PremiumHero() {
  return <section className="keynote-hero" id="home">
    <div className="keynote-mesh"/><div className="keynote-grid"/>
    <motion.div className="keynote-stage" initial={{opacity:0,y:24,scale:.985}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
      <div className="keynote-copy">
        <motion.span className="keynote-badge" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.12}}><Sparkles/> Admissions Open 2026–27</motion.span>
        <h1 aria-label="Sri Chaitanya Junior College Korutla"><motion.span initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.18}}>Sri Chaitanya</motion.span><motion.b initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.25}}>Junior College</motion.b><motion.small initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.32}}>KORUTLA</motion.small></h1>
        <motion.figure className="keynote-mobile-campus" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.35}}>
          <img src="/images/college-hero.png" alt="Sri Chaitanya Junior College Korutla campus building" width="1600" height="1067" fetchPriority="high"/>
          <figcaption><Check/> Separate Campuses for Girls &amp; Boys</figcaption>
        </motion.figure>
        <motion.div className="keynote-statement" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.38}}><i/><h2>Shaping Future Leaders Through Excellence.</h2></motion.div>
        <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.43}}>Academic excellence, competitive exam preparation and individual guidance—delivered by experienced faculty in a modern learning environment.</motion.p>
        <motion.div className="keynote-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.5}}><a href="#admissions" className="keynote-primary">Apply Now <ArrowRight/></a><a href="#courses" className="keynote-secondary">Explore Courses <ArrowRight/></a><a href="tel:+919052534757" className="keynote-call"><Phone/> Call Admissions</a></motion.div>
        <motion.div className="keynote-trust" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.045,delayChildren:.56}}}}>{proof.map(x=><motion.span variants={{hidden:{opacity:0,y:8},show:{opacity:1,y:0}}} key={x}><Check/>{x}</motion.span>)}</motion.div>
      </div>
      <motion.div className="keynote-gallery" initial={{opacity:0,clipPath:'inset(9% 7% 9% 7% round 32px)'}} animate={{opacity:1,clipPath:'inset(0% 0% 0% 0% round 32px)'}} transition={{duration:.85,delay:.28,ease:[.22,1,.36,1]}}>
        <div className="keynote-main-image"><img src="/images/college-hero.png" alt="Sri Chaitanya Junior College campus and students" width="1600" height="1067" fetchPriority="high"/></div>
        <div className="keynote-campus-badge"><Check/> Separate Campuses for Girls &amp; Boys</div>
        <div className="keynote-side-image"><img src="/images/gallery-2.svg" alt="Students in a supportive learning environment" width="900" height="1100"/></div>
        <motion.div className="hero-stat hero-stat-students" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.78}}><GraduationCap/><b>5000+</b><small>Students Guided · Placeholder</small></motion.div>
        <motion.div className="hero-stat hero-stat-results" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.86}}><Trophy/><b>Weekly</b><small>Assessments & Progress</small></motion.div>
        <motion.div className="keynote-pathways" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.94}}><BookOpen/><small>PROGRAMS</small><b>MPC · BiPC</b><b>MEC · CEC</b></motion.div>
      </motion.div>
    </motion.div>
    <div className="keynote-scroll"><span>Explore the college</span><i/></div>
  </section>
}
