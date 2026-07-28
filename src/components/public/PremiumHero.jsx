import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react'

export default function PremiumHero() {
  return <section className="signature-hero" id="home">
    <div className="hero-aura blue"/><div className="hero-aura red"/><div className="hero-grid-pattern"/>
    <div className="signature-hero-inner">
      <motion.div className="signature-copy" initial={{opacity:0,y:28,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.75}}>
        <span className="signature-badge"><Sparkles/> Admissions Open 2026–27</span>
        <h1><span>Sri Chaitanya</span><b>Junior College</b><small>KORUTLA</small></h1>
        <div className="signature-rule"/>
        <h2>Focused Learning.<br/>Disciplined Environment.<br/>Successful Future.</h2>
        <p>Sri Chaitanya Junior College, Korutla, provides quality intermediate education through experienced faculty, personal attention, regular assessments and a disciplined learning environment.</p>
        <div className="signature-actions"><a href="#admissions" className="signature-primary">Apply for Admission <ArrowRight/></a><a href="tel:+919052534757" className="signature-secondary"><Phone/> Call Now</a><a href="https://wa.me/919052534757" className="signature-whatsapp">WhatsApp Us <ArrowRight/></a></div>
        <div className="signature-trust">{['Established in 2019','MPC · BiPC · MEC · CEC','Separate Learning Blocks'].map(x=><span key={x}><CheckCircle2/>{x}</span>)}</div>
      </motion.div>
      <motion.div className="signature-visual" initial={{opacity:0,scale:.94,x:25}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.85,delay:.12}}>
        <div className="image-orbit"/>
        <div className="hero-main-frame"><img src="/images/college-hero.png" alt="Sri Chaitanya Junior College campus with students"/></div>
        <div className="hero-detail-frame"><img src="/images/gallery-1.svg" alt="Students learning at Sri Chaitanya Junior College"/></div>
        <div className="hero-glass-card"><small>ACADEMIC PATHWAYS</small><b>MPC · BiPC · MEC · CEC</b><span>Personal guidance. Regular assessment.</span></div>
        <div className="hero-year-pill"><b>2019</b><span>Established</span></div>
      </motion.div>
    </div>
  </section>
}
