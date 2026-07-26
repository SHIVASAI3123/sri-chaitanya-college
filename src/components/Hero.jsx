import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, MessageCircle, Phone, Sparkles } from 'lucide-react'
import { college } from '../data/collegeData'

const spring = { type: 'spring', stiffness: 72, damping: 16 }
export default function Hero() {
  const reduce = useReducedMotion()
  return <section id="home" className="hero-grid relative isolate overflow-hidden pt-24">
    <div className="hero-orb hero-orb-one"/><div className="hero-orb hero-orb-two"/>
    <div className="container-shell relative grid min-h-[760px] items-center gap-12 py-14 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
      <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="relative z-10 text-center lg:text-left">
        <span className="eyebrow"><Sparkles size={14}/> Admissions open {college.admissionsYear}</span>
        <h1 className="hero-title mt-6"><span>Sri Chaitanya</span><br/>Junior College</h1>
        <p className="mt-4 text-sm font-extrabold uppercase tracking-[.28em] text-brand-red sm:text-base">Korutla</p>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">Providing quality intermediate education with discipline, experienced faculty and personal guidance to help every student build a successful future.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
          <motion.a whileHover={reduce ? {} : { y: -3 }} whileTap={{ scale: .98 }} href="#admissions" className="button-primary">Explore admissions <ArrowUpRight size={18}/></motion.a>
          <motion.a whileHover={reduce ? {} : { y: -3 }} whileTap={{ scale: .98 }} href={`tel:${college.phone.replace(/\s/g,'')}`} className="button-secondary"><Phone size={18}/> Call college</motion.a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600 lg:justify-start">{['MPC • BiPC','MEC • CEC','Individual guidance'].map(x=><span key={x} className="inline-flex items-center gap-2"><Check className="text-brand-red" size={15}/>{x}</span>)}</div>
      </motion.div>
      <motion.div initial={reduce ? false : { opacity: 0, scale: .94, x: 24 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ ...spring, delay: .12 }} className="relative mx-auto w-full max-w-[620px]">
        <div className="relative rounded-[2rem] border border-white/80 bg-white/55 p-2.5 shadow-premium backdrop-blur-xl sm:rounded-[2.5rem] sm:p-3">
          <div className="overflow-hidden rounded-[1.55rem] sm:rounded-[2rem]"><img src="/images/campus.svg" alt="Sri Chaitanya Junior College learning environment" fetchPriority="high" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.025]"/></div>
          <div className="absolute -bottom-5 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-premium backdrop-blur-xl sm:-left-7 sm:bottom-8 sm:right-auto sm:w-60"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">Since 2019</p><p className="mt-1 font-extrabold text-brand-blue">Built for progress</p></div><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red text-white"><ArrowUpRight size={18}/></span></div>
          <a href={`https://wa.me/${college.whatsapp}`} aria-label="Chat on WhatsApp" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/70 bg-white/90 text-brand-blue shadow-lg backdrop-blur transition hover:-translate-y-1 hover:text-brand-red"><MessageCircle/></a>
        </div>
      </motion.div>
    </div>
  </section>
}
