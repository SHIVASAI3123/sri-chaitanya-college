import { motion } from 'framer-motion'
import { ArrowRight, Check, Phone, Sparkles } from 'lucide-react'

const proof = ['Established 2019','Four intermediate groups','Separate learning blocks']

export default function PremiumHero() {
  return <section className="keynote-hero" id="home">
    <div className="keynote-mesh"/><div className="keynote-grid"/>
    <motion.div className="keynote-stage" initial={{opacity:0,y:24,scale:.985}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
      <div className="keynote-copy">
        <motion.span className="keynote-badge" initial={{opacity:0,x:-15}} animate={{opacity:1,x:0}} transition={{delay:.18}}><Sparkles/> Admissions Open 2026–27</motion.span>
        <h1 aria-label="Sri Chaitanya Junior College Korutla"><motion.span initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.12}}>Sri Chaitanya</motion.span><motion.b initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.2}}>Junior College</motion.b><motion.small initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.28}}>KORUTLA</motion.small></h1>
        <div className="keynote-statement"><i/><h2>Focused Learning.<br/>Disciplined Environment.<br/>Successful Future.</h2></div>
        <p>Sri Chaitanya Junior College, Korutla, provides quality intermediate education through experienced faculty, personal attention, regular assessments and a disciplined learning environment.</p>
        <div className="keynote-actions"><a href="#admissions" className="keynote-primary">Apply for Admission <ArrowRight/></a><a href="tel:+919052534757" className="keynote-call"><Phone/> Call Now</a><a href="https://wa.me/919052534757">WhatsApp Us <ArrowRight/></a></div>
      </div>
      <motion.div className="keynote-gallery" initial={{opacity:0,clipPath:'inset(12% 8% 12% 8% round 32px)'}} animate={{opacity:1,clipPath:'inset(0% 0% 0% 0% round 32px)'}} transition={{duration:1,delay:.18,ease:[.22,1,.36,1]}}>
        <div className="keynote-main-image"><img src="/images/college-hero.png" alt="Sri Chaitanya Junior College campus and students"/></div>
        <div className="keynote-side-image"><img src="/images/gallery-2.svg" alt="Students in a supportive learning environment"/></div>
        <div className="keynote-index"><span>SCJC</span><b>01</b><small>Korutla · Telangana</small></div>
        <div className="keynote-pathways"><small>PATHWAYS</small><b>MPC · BiPC</b><b>MEC · CEC</b></div>
      </motion.div>
      <div className="keynote-proof">{proof.map((x,i)=><span key={x}><i>0{i+1}</i><b>{x}</b><Check/></span>)}</div>
    </motion.div>
    <div className="keynote-scroll"><span>Explore the college</span><i/></div>
  </section>
}
