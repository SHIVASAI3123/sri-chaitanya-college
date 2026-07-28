import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'

const links = ['Home','About','Courses','Results','Gallery','Admissions','Contact']

export default function PremiumNavbar({ onLogin }) {
  const [open,setOpen]=useState(false)
  useEffect(()=>{
    document.body.style.overflow=open?'hidden':''
    const close=e=>e.key==='Escape'&&setOpen(false)
    addEventListener('keydown',close)
    return()=>{document.body.style.overflow='';removeEventListener('keydown',close)}
  },[open])
  const href=x=>`#${x.toLowerCase()}`
  return <>
    <div className="premium-topbar"><div><a href="tel:+919052534757"><Phone/>90525 34757</a><span>Admissions Open 2026–27</span><button onClick={onLogin}>Login</button></div></div>
    <header className="premium-nav-shell">
      <div className="premium-navbar">
        <a className="premium-brand" href="#home" aria-label="Sri Chaitanya Junior College home">
          <span className="premium-monogram"><i>S</i><i>C</i></span>
          <span><b><em>Sri Chaitanya</em> Junior College</b><small>KORUTLA · EST. 2019</small></span>
        </a>
        <nav>{links.map(x=><a key={x} href={href(x)}>{x}</a>)}</nav>
        <div className="premium-nav-actions"><button className="premium-login" onClick={onLogin}>Login</button><a className="premium-apply" href="#admissions">Apply Now <ArrowUpRight/></a></div>
        <button className="premium-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <AnimatePresence>{open&&<><motion.button className="drawer-backdrop" aria-label="Close menu" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><motion.aside className="premium-drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:30,stiffness:320}}><div><span>Navigate</span><button onClick={()=>setOpen(false)} aria-label="Close menu"><X/></button></div>{links.map((x,i)=><a onClick={()=>setOpen(false)} key={x} href={href(x)}><small>0{i+1}</small>{x}<ArrowUpRight/></a>)}<button className="premium-login" onClick={()=>{setOpen(false);onLogin()}}>Login</button><a className="premium-apply" href="#admissions" onClick={()=>setOpen(false)}>Apply Now</a></motion.aside></>}</AnimatePresence>
    </header>
  </>
}
