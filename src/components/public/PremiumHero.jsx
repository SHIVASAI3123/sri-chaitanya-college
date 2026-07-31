import { motion } from 'framer-motion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { SocialIconLink } from '../SocialIcons'
import { socialLinks } from '../../data/socialLinks'

function SocialLinks() {
  return <nav className="hero-socials" aria-label="Sri Chaitanya social media">
    <SocialIconLink platform="instagram" href={socialLinks.college.instagram} label="Open Sri Chaitanya on Instagram"/>
    <SocialIconLink platform="whatsapp" href={socialLinks.college.whatsapp} label="Open Sri Chaitanya admissions on WhatsApp"/>
    <SocialIconLink platform="facebook" href={socialLinks.college.facebook} label="Open Sri Chaitanya on Facebook"/>
  </nav>
}

export default function PremiumHero() {
  return <section className="keynote-hero" id="home">
    <div className="keynote-mesh"/><div className="keynote-grid"/>
    <motion.div className="keynote-stage hero-reordered" initial={{opacity:0,y:24,scale:.985}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
      <div className="keynote-copy">
        <motion.span className="keynote-badge" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.12}}><Sparkles/> Admissions Open 2026–27</motion.span>
        <h1 aria-label="Sri Chaitanya Junior College Korutla"><motion.span initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.18}}>Sri Chaitanya</motion.span><motion.b initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.25}}>Junior College</motion.b><motion.small initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.32}}>KORUTLA</motion.small></h1>
        <SocialLinks/>
        <motion.figure className="hero-campus-photo" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.35}}>
          <img src="/images/placeholders/college-hero.png" alt="Sri Chaitanya Junior College Korutla campus" width="2500" height="2000" fetchPriority="high"/>
          <figcaption><Check/> Separate Campuses for Girls &amp; Boys</figcaption>
        </motion.figure>
        <motion.h2 className="hero-mission" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.4}}>Shaping Future Leaders Through Excellence.</motion.h2>
        <motion.p className="hero-supporting-copy" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.43}}>Academic excellence, competitive exam preparation and individual guidance—delivered by experienced faculty in a modern learning environment.</motion.p>
        <motion.div className="keynote-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.5}}>
          <a href="#courses" className="hero-cta hero-cta-primary">Explore Courses <ArrowRight/></a>
        </motion.div>
      </div>
    </motion.div>
  </section>
}
